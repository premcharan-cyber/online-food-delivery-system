import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { resolve, sep, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const FRONTEND_DIR = resolve(
  fileURLToPath(new URL('../frontend/', import.meta.url))
);

const MIME_TYPES = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp'
};

const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://localhost');

    if (req.method === 'POST' && url.pathname === '/api/order') {
      if (!req.headers['content-type']?.startsWith('application/json')) {
        return res.writeHead(415).end('JSON required');
      }

      let body = '';

      for await (const chunk of req) {
        body += chunk;
        if (body.length > 10000) {
          return res.writeHead(413).end('Request too large');
        }
      }

      let order;

      try {
        order = JSON.parse(body);
      } catch {
        return res.writeHead(400).end('Invalid JSON');
      }

      const phone = String(order.phone ?? '').replace(/\s/g, '');
      const total = Number(order.total);

      if (!/^\d{10}$/.test(phone) ||
          !Number.isFinite(total) || total <= 0 ||
          !order.bill) {
        return res.writeHead(400).end('Invalid order details');
      }

      // AWS SNS SMS integration will be added in the next stage.
      return res.writeHead(503, {
        'Content-Type': 'application/json'
      }).end(JSON.stringify({
        ok: false,
        message: 'SMS service is not configured yet.'
      }));
    }

    if (req.method !== 'GET' && req.method !== 'HEAD') {
      return res.writeHead(405).end('Method not allowed');
    }

    const pathname = decodeURIComponent(url.pathname);
    const relativePath = pathname === '/' ? 'index.html' : pathname.slice(1);
    const filePath = resolve(FRONTEND_DIR, relativePath);

    if (!filePath.startsWith(FRONTEND_DIR + sep)) {
      return res.writeHead(403).end('Forbidden');
    }

    const fileInfo = await stat(filePath);

    if (!fileInfo.isFile()) {
      return res.writeHead(404).end('Not found');
    }

    const content = await readFile(filePath);

    res.writeHead(200, {
      'Content-Type': MIME_TYPES[extname(filePath)] || 'application/octet-stream'
    });

    return res.end(req.method === 'HEAD' ? undefined : content);

  } catch (error) {
    if (error.code === 'ENOENT') {
      return res.writeHead(404).end('File not found');
    }

    console.error(error);
    return res.writeHead(500).end('Internal server error');
  }
});

server.listen(3000, '127.0.0.1', () => {
  console.log('Smart Meal running at http://localhost:3000');
});
