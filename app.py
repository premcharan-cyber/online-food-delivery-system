"""FoodExpress: student-friendly food ordering app with local and AWS storage."""
import json
import os
import sqlite3
import uuid
from datetime import datetime, timezone
from decimal import Decimal
from pathlib import Path

import boto3
from botocore.exceptions import BotoCoreError, ClientError
from flask import Flask, jsonify, render_template, request

BASE_DIR = Path(__file__).resolve().parent
app = Flask(__name__)
app.config["MAX_CONTENT_LENGTH"] = 64 * 1024

AWS_REGION = os.getenv("AWS_REGION", "ap-south-1")
TABLE_NAME = os.getenv("ORDERS_TABLE", "FoodExpressOrders")
STORAGE_MODE = os.getenv("FOODEXPRESS_STORAGE", "local").strip().lower()
SQLITE_PATH = Path(os.getenv("FOODEXPRESS_DB", str(BASE_DIR / "foodexpress.db")))

MENU = [
    {"id": "burger", "name": "Classic Veg Burger", "description": "Crispy patty, lettuce and house sauce", "price": 129, "category": "Burgers", "emoji": "🍔", "tag": "Bestseller"},
    {"id": "pizza", "name": "Margherita Pizza", "description": "Tomato, mozzarella and fresh basil", "price": 249, "category": "Pizza", "emoji": "🍕", "tag": "Popular"},
    {"id": "biryani", "name": "Veg Dum Biryani", "description": "Fragrant rice, aromatic spices and raita", "price": 189, "category": "Biryani", "emoji": "🍛", "tag": "Chef's pick"},
    {"id": "fries", "name": "Peri Peri Fries", "description": "Golden fries tossed in peri peri seasoning", "price": 99, "category": "Sides", "emoji": "🍟", "tag": "Snack"},
    {"id": "sandwich", "name": "Grilled Sandwich", "description": "Toasted bread, garden vegetables and cheese", "price": 119, "category": "Snacks", "emoji": "🥪", "tag": "Fresh"},
    {"id": "shake", "name": "Chocolate Milkshake", "description": "A cool and creamy chocolate treat", "price": 109, "category": "Drinks", "emoji": "🥤", "tag": "Cool down"},
]


def init_local_db():
    SQLITE_PATH.parent.mkdir(parents=True, exist_ok=True)
    with sqlite3.connect(SQLITE_PATH) as conn:
        conn.execute("""CREATE TABLE IF NOT EXISTS orders (
            order_id TEXT PRIMARY KEY, created_at TEXT NOT NULL, customer TEXT NOT NULL,
            phone TEXT NOT NULL, address TEXT NOT NULL, items_json TEXT NOT NULL,
            total INTEGER NOT NULL, status TEXT NOT NULL
        )""")


def save_local_order(order):
    init_local_db()
    with sqlite3.connect(SQLITE_PATH) as conn:
        conn.execute(
            "INSERT INTO orders VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
            (order["order_id"], order["created_at"], order["customer"], order["phone"],
             order["address"], json.dumps(order["items"], ensure_ascii=False), order["total"], order["status"]),
        )


def save_dynamodb_order(order):
    table = boto3.resource("dynamodb", region_name=AWS_REGION).Table(TABLE_NAME)
    db_order = dict(order)
    db_order["total"] = Decimal(order["total"])
    db_order["items"] = [
        {key: Decimal(value) if isinstance(value, int) else value for key, value in item.items()}
        for item in order["items"]
    ]
    table.put_item(Item=db_order, ConditionExpression="attribute_not_exists(order_id)")


@app.get("/")
def home():
    return render_template("index.html", menu=MENU, storage_mode=STORAGE_MODE)


@app.get("/api/menu")
def get_menu():
    return jsonify(MENU)


@app.post("/api/orders")
def create_order():
    data = request.get_json(silent=True) or {}
    customer = str(data.get("customer", "")).strip()
    phone = str(data.get("phone", "")).strip()
    address = str(data.get("address", "")).strip()
    items = data.get("items", [])

    if not customer or not phone or not address or not isinstance(items, list) or not items:
        return jsonify(error="Enter your name, phone number, delivery address and at least one food item."), 400
    if len(customer) > 80 or len(phone) > 25 or len(address) > 500 or len(items) > len(MENU):
        return jsonify(error="Please check the length of your details and cart."), 400
    if not any(ch.isdigit() for ch in phone) or len(phone) < 7:
        return jsonify(error="Please enter a valid phone number."), 400

    menu_by_id = {item["id"]: item for item in MENU}
    clean_items, total = [], 0
    seen = set()
    for item in items:
        if not isinstance(item, dict):
            return jsonify(error="Invalid cart item."), 400
        menu_item = menu_by_id.get(item.get("id"))
        quantity = item.get("quantity")
        if (not menu_item or menu_item["id"] in seen or isinstance(quantity, bool)
                or not isinstance(quantity, int) or not 1 <= quantity <= 20):
            return jsonify(error="One or more cart items are invalid."), 400
        seen.add(menu_item["id"])
        line_total = menu_item["price"] * quantity
        total += line_total
        clean_items.append({"id": menu_item["id"], "name": menu_item["name"],
                            "quantity": quantity, "unit_price": menu_item["price"], "line_total": line_total})

    order = {
        "order_id": str(uuid.uuid4()).split("-")[0].upper(),
        "created_at": datetime.now(timezone.utc).isoformat(),
        "customer": customer, "phone": phone, "address": address,
        "items": clean_items, "total": total, "status": "Order received",
    }
    try:
        if STORAGE_MODE == "dynamodb":
            save_dynamodb_order(order)
        elif STORAGE_MODE == "local":
            save_local_order(order)
        else:
            return jsonify(error="Invalid FOODEXPRESS_STORAGE setting. Use local or dynamodb."), 500
    except (ClientError, BotoCoreError, sqlite3.Error, OSError) as exc:
        app.logger.exception("Order could not be saved")
        if STORAGE_MODE == "dynamodb":
            return jsonify(error="AWS could not save this order. Check the DynamoDB table, region and EC2 IAM role."), 503
        return jsonify(error="The order could not be saved. Please try again."), 500

    return jsonify(message="Your order has been received!", order_id=order["order_id"], total=total,
                   storage=STORAGE_MODE), 201


@app.get("/health")
def health():
    return jsonify(status="ok", service="FoodExpress", storage=STORAGE_MODE)


if __name__ == "__main__":
    port = int(os.getenv("PORT", "5000"))
    app.run(host="127.0.0.1" if os.getenv("PUBLIC_HOST", "0") != "1" else "0.0.0.0",
            port=port, debug=False)
