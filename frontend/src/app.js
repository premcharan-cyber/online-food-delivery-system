const accounts={customer:['9876543210','demo123'],admin:['smartmeal','smartmeal123']};
const menu={"South Indian": {"Masala dosa": 90, "Idli sambar": 60, "Medu vada": 50, "Ven pongal": 80, "Onion tomato uttapam": 100, "Rava kesari": 60}, "North Indian": {"Paneer tikka": 220, "Butter chicken": 280, "Biryani": 250, "Chole bhature": 140, "Dal makhani": 180, "Rogan josh": 320, "Naan": 45, "Fish curry": 260, "Palak paneer": 200}, "Chinese": {"Paneer Manchurian": 190, "Chilli paneer": 200, "Paneer fried rice": 180, "Paneer noodles": 170, "Paneer Schezwan rice": 190, "Veg paneer Hakka noodles": 180, "Paneer 65": 200, "Paneer chowmein": 170}, "Snacks and chaat": {"Samosa": 30, "Pani puri": 50, "Vada pav": 35, "Dhokla": 60, "Aloo tikki chaat": 80}, "Sweets": {"Jalebi": 60, "Gulab jamun": 60, "Rasgulla": 60}, "Healthy bowls": {"Sprouted moong and paneer salad": 150}, "Fruit bowls": {"Fruit salad": 120, "Tropical bowl": 120, "Berry bowl": 120, "Breakfast bowl": 120, "Citrus mint bowl": 120, "Watermelon bowl": 120, "Exotic bowl": 120, "Melon bowl": 120, "Mango kiwi bowl": 120}, "Drinks": {"Lassi": 60, "Mango lassi": 80, "Masala chai": 20, "Filter coffee": 40, "Jaljeera": 40, "Rose sharbat": 50, "Thandai": 80, "Coconut water": 60, "Sugarcane juice": 40, "Badam milk": 70}};
const pic={"Medu vada": "images/medu-vada.jpg", "Ven pongal": "images/ven-pongal.jpg", "Onion tomato uttapam": "images/onion-tomato-uttapam.jpg", "Rava kesari": "images/rava-kesari.jpg", "Samosa": "images/samosa.jpg", "Pani puri": "images/pani-puri.jpg", "Paneer tikka": "images/paneer-tikka.jpg", "Butter chicken": "images/butter-chicken.jpg", "Masala dosa": "images/masala-dosa.jpg", "Biryani": "images/biryani.jpg", "Chole bhature": "images/chole-bhature.jpg", "Vada pav": "images/vada-pav.jpg", "Dhokla": "images/dhokla.jpg", "Aloo tikki chaat": "images/aloo-tikki-chaat.jpg", "Dal makhani": "images/dal-makhani.jpg", "Rogan josh": "images/rogan-josh.jpg", "Idli sambar": "images/idli-sambar.jpg", "Naan": "images/naan.jpg", "Fish curry": "images/fish-curry.jpg", "Palak paneer": "images/palak-paneer.jpg", "Jalebi": "images/jalebi.jpg", "Gulab jamun": "images/gulab-jamun.jpg", "Rasgulla": "images/rasgulla.jpg", "Lassi": "images/lassi.jpg", "Paneer Manchurian": "images/paneer-manchurian.jpg", "Chilli paneer": "images/chilli-paneer.jpg", "Paneer fried rice": "images/paneer-fried-rice.jpg", "Paneer noodles": "images/paneer-noodles.jpg", "Paneer Schezwan rice": "images/paneer-schezwan-rice.jpg", "Veg paneer Hakka noodles": "images/veg-paneer-hakka-noodles.jpg", "Paneer 65": "images/paneer-65.jpg", "Paneer chowmein": "images/paneer-chowmein.jpg", "Sprouted moong and paneer salad": "images/sprouted-moong-and-paneer-salad.jpg", "Fruit salad": "images/fruit-salad.jpg", "Tropical bowl": "images/tropical-bowl.jpg", "Berry bowl": "images/berry-bowl.jpg", "Breakfast bowl": "images/breakfast-bowl.jpg", "Citrus mint bowl": "images/citrus-mint-bowl.jpg", "Watermelon bowl": "images/watermelon-bowl.jpg", "Exotic bowl": "images/exotic-bowl.jpg", "Melon bowl": "images/melon-bowl.jpg", "Mango kiwi bowl": "images/mango-kiwi-bowl.jpg", "Mango lassi": "images/mango-lassi.jpg", "Masala chai": "images/masala-chai.jpg", "Filter coffee": "images/filter-coffee.jpg", "Jaljeera": "images/jaljeera.jpg", "Rose sharbat": "images/rose-sharbat.jpg", "Thandai": "images/thandai.jpg", "Coconut water": "images/coconut-water.jpg", "Sugarcane juice": "images/sugarcane-juice.jpg", "Badam milk": "images/badam-milk.jpg"};
const al={};
const photo=(i,w)=>!pic[al[i]||i]?`<div role="img" aria-label="No photo" style="width:${w};aspect-ratio:4/3;border-radius:6px;background:var(--sand)"></div>`:`<img src="${pic[al[i]||i]}" alt="${i}" loading="lazy" style="width:${w};aspect-ratio:4/3;border-radius:6px;display:block">`;
const orders=[["#1042", "Asha", "Delivered", {"Masala dosa": 2, "Filter coffee": 2}], ["#1043", "Ravi", "On the way", {"Butter chicken": 1, "Naan": 4, "Lassi": 1}], ["#1044", "Meera", "Preparing", {"Paneer fried rice": 1, "Paneer Manchurian": 1, "Jaljeera": 2}], ["#1045", "Kiran", "Preparing", {"Idli sambar": 2, "Sprouted moong and paneer salad": 1}], ["#1046", "Farah", "Delivered", {"Chole bhature": 2, "Fruit salad": 1}]];
const catOf=i=>Object.keys(menu).find(c=>i in menu[c]);
const table=(head,rows)=>`<div class="scroll"><table><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</table></div>`;
const signedIn={};
const logo='<img class="logo" alt="Smart Meal" src="images/logo.jpg">';
const app=document.getElementById('app');
const home=`<section class="mid">${logo}</section><section class="hero"><h1>Healthy meals,<br>picked for you</h1><p>Order nutritious meals, follow their progress and get help from our team.</p><a class="btn" href="#customer">Sign in as customer</a> <a class="btn alt" href="#admin">Sign in as admin</a></section>
<section class="bands"><div><h3>Order</h3>Choose your meals and confirm in a few steps.</div><div><h3>Track</h3>See the status of every order whenever you like.</div><div><h3>Get help</h3>Reach our team about any delivery or bill.</div></section>`;
function login(role){
  const admin=role==='admin';
  return `<section class="login ${role}"><div class="side"><h1>${admin?'Admin sign in':'Welcome back'}</h1><p>${admin?'For staff only. Manage orders and customers.':'Sign in to see your orders and their status.'}</p></div>
  <form class="panel" novalidate>${logo}<h2>${admin?'Admin':'Customer'} login</h2>
  <label for="em">${admin?'Admin name':'Mobile number or admin name'}</label><input id="em" type="text" autocomplete="off">
  <label for="pw">Password</label><input id="pw" type="password" autocomplete="off">
  <button class="btn">Sign in</button><p class="err" role="alert"></p>
  <p class="hint">${admin?`Demo account: ${accounts.admin[0]} / ${accounts.admin[1]}`:'Demo: use any 10-digit number and any password.'}</p>
  <p class="hint"><a style="color:inherit" href="#${admin?'customer':'admin'}">Go to ${admin?'customer':'admin'} login</a></p></form></section>`;
}
let hidden=[],cart={},msg='';
const price=i=>menu[catOf(i)][i];
const total=items=>Object.entries(items).reduce((t,[i,q])=>t+price(i)*q,0);
orders.forEach(o=>o[4]=total(o[3]));
try{const d=JSON.parse(localStorage.getItem('sm'));if(d){Object.keys(menu).forEach(k=>delete menu[k]);Object.assign(menu,d.menu);Object.assign(al,d.al);orders.splice(0,orders.length,...d.orders);hidden=d.hidden}}catch(e){}
const save=()=>{try{localStorage.setItem('sm',JSON.stringify({menu,al,orders,hidden}))}catch(e){}};
const spots=[['Madhapur',1.2,'Smart Meal Kitchen'],['Gachibowli',4.5,'Punjabi Rasoi'],['Kondapur',3.1,'Wok Garden'],['Jubilee Hills',5.4,'Green Sprout Cafe'],['Banjara Hills',7.8,'Fresh Orchard'],['Kukatpally',8.6,'Dakshin Tiffins'],['Ameerpet',9.3,'Chaat Corner']];
const where=i=>{const [a,km,shop]=spots[[...(al[i]||i)].reduce((t,c)=>t+c.charCodeAt(0),0)%spots.length];return `<small style="display:block"><b>${shop}</b><br>📍 ${a}, ${km} km away</small>`};
const live=c=>Object.entries(menu[c]).filter(([i])=>!hidden.includes(i));
const clean=v=>v.replace(/[<>"'`&]/g,'').trim();
let co=false,bill=null,info={name:'',phone:'',address:'',pay:'Cash'};
const linesOf=o=>(o[5]&&o[5].lines)||Object.entries(o[3]).map(([i,q])=>[i,q,price(i)]);
const STEPS=['Order placed','Preparing','Out for delivery','Delivered'];
const stage=d=>Math.min(3,Math.floor((Date.now()-d.t)/20000));
const track=o=>{const n=stage(o[5]);return `<div class="track" id="track" data-id="${o[0]}"><h2>Live tracking</h2><p role="status"><strong>${STEPS[n]}</strong></p><div class="road"><i style="width:${n*100/3}%"><span>🛵</span></i></div><ol>${STEPS.map((x,i)=>`<li class="${i<=n?'done':''}">${x}</li>`).join('')}</ol><small>Demo tracking: moves one step every 20 seconds.</small></div>`};
setInterval(()=>{const el=document.getElementById('track');if(!el)return;const o=orders.find(x=>x[0]===el.dataset.id),n=stage(o[5]),t=el.querySelector('strong');if(t.textContent===STEPS[n])return;t.textContent=STEPS[n];el.querySelector('i').style.width=n*100/3+'%';el.querySelectorAll('li').forEach((l,i)=>l.className=i<=n?'done':'')},1000);
const SMS_API='/api/order'; // handled by server.mjs
const notify=o=>{if(!SMS_API)return;fetch(SMS_API,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({phone:o[5].phone.replace(/\s/g,''),bill:o[0],total:o[4]})}).then(r=>{if(!r.ok)throw 0}).catch(()=>alert('Your order is placed, but the SMS could not be sent.'))};
const qrBox=o=>{const text=`DEMO ONLY, not a payment. Smart Meal Kitchen bill ${o[0]}, Rs ${o[4]}`;return `<div class="upi"><h2>UPI payment: ₹${o[4]}</h2><div id="qr" data-text="${text}"></div><p>Sample QR code. It cannot take money.</p><a class="btn" target="_blank" rel="noopener" href="https://wa.me/91${o[5].phone}?text=${encodeURIComponent(text)}">Send details to ${o[5].phone} on WhatsApp</a></div>`};
function billView(o){
  const d=o[5]||{};
  return `<section class="dash">${d.t?track(o):''}${d.pay==='UPI'?qrBox(o):''}<div class="bill"><h2>Smart Meal Kitchen</h2><p>Madhapur, Hyderabad, Telangana</p><p>Bill no. ${o[0]}<br>${d.date||'Sample order'}</p><p><strong>${o[1]}</strong><br>${d.phone||'Phone not recorded'}<br>${d.address||'Address not recorded'}</p>${table(['Food item','Qty','Price','Amount'],linesOf(o).map(([i,q,p])=>[i,q,'₹'+p,'₹'+q*p]))}<h2>Total: ₹${o[4]}</h2><p>Payment method: ${d.pay||'Not recorded'}</p></div><p><button class="btn" data-back>Back</button></p></section>`;
}
function checkout(){
  const f=(k,label,type)=>`<label for="c-${k}">${label}</label><input id="c-${k}" data-f="${k}" type="${type}" value="${info[k]}">`;
  return `<h1>Your details and payment</h1><div class="co">${f('name','Name','text')}${f('phone','Phone number (10 digits)','tel')}${f('address','Delivery address','text')}<label for="c-pay">Payment method</label><select id="c-pay" data-f="pay">${['Cash','Card','UPI'].map(m=>`<option value="${m}"${info.pay===m?' selected':''}>${m}</option>`).join('')}</select><div class="upi"><h3>Scan to pay ₹${total(cart)}</h3><div class="qr" role="img" aria-label="Sample QR code, not scannable"><span>DEMO</span></div><p>UPI ID: smartmeal@demo<br><small>Sample only. No money is taken.</small></p></div><p>Cash and card are paid on delivery. UPI shows a demo QR code after you confirm.</p><button class="btn" data-pay>Confirm order and show bill</button> <button class="btn" data-back>Back to menu</button></div>`;
}
function dash(role){
  const shown=orders.find(o=>o[0]===bill);if(shown)return billView(shown);
  const admin=role==='admin';
  const rows=(admin?orders:orders.filter(o=>o[5]&&o[5].by===user)).map(([id,name,status,items,sum,d={}])=>[id,name+(d.phone?`<br><small>${d.phone}<br>${d.address}</small>`:''),Object.entries(items).map(([i,q])=>`${i} × ${q} <small>(${catOf(i)})</small>`).join('<br>'),'₹'+sum,d.pay||'Not recorded',d.t?STEPS[stage(d)]:status,`<button class="btn" data-bill="${id}">View bill</button>`]);
  const history=`<h1>${admin?'All orders':'Your orders'}</h1>${table(['Order','Customer','Items','Total','Payment','Status','Bill'],rows)}`;
  const out='<p></p><button class="btn" id="out">Sign out</button>';
  if(admin){
    const edit=Object.keys(menu).map(c=>`<h3 class="cat">${c}</h3>`+table(['Photo','Food item','Price (₹)','Ordered',''],live(c).map(([i,p])=>[photo(i,'70px'),`<input class="n" aria-label="Name of ${i}" value="${i}">${where(i)}`,`<input class="p" type="number" min="1" aria-label="Price of ${i}" value="${p}">`,orders.reduce((t,o)=>t+(o[3][i]||0),0),`<button class="btn" data-save="${i}">Save</button> <button class="btn" data-del="${i}">Remove</button>`]))).join('');
    return `<section class="dash">${history}<h2>Edit food items and prices</h2><div class="add"><select id="ac" aria-label="Category">${Object.keys(menu).map(c=>`<option>${c}</option>`).join('')}</select><input id="an" placeholder="New food item" aria-label="New food item"><input id="ap" type="number" min="1" placeholder="Price (₹)" aria-label="Price"><button class="btn" data-new>Add item</button></div>${edit}${out}</section>`;
  }
  const food=Object.keys(menu).map(c=>`<h2 class="cat">${c}</h2><div class="cards">`+live(c).map(([i,p])=>`<div class="card">${photo(i,'100%')}<strong>${i}</strong>₹${p}${where(i)}<button class="btn" data-add="${i}">Add to cart</button></div>`).join('')+'</div>').join('');
  const inCart=Object.entries(cart).map(([i,q])=>`<li><span>${i}<br>₹${price(i)*q}</span><span><button data-less="${i}" aria-label="Remove one ${i}">−</button> ${q} <button data-add="${i}" aria-label="Add one ${i}">+</button></span></li>`).join('');
  return `<section class="dash">${logo.replace('class="logo"','class="float" aria-hidden="true"')}<div class="shop"><div>${co?checkout():'<h1>Our menu</h1>'+food+'<div class="place"><h2>Smart Meal Kitchen</h2><p>Madhapur, Hyderabad, Telangana</p></div>'}</div><aside><h2>Your cart</h2>${inCart?`<ul>${inCart}</ul><p><strong>Total: ₹${total(cart)}</strong></p><button class="btn" data-order>Proceed to payment</button>`:'<p>Your cart is empty. Add a dish from the menu.</p>'}</aside></div>${history}${out}</section>`;
}
app.oninput=e=>{const k=e.target.dataset.f;if(k)info[k]=e.target.value};
app.onclick=e=>{
  const b=e.target.closest('button'); if(!b)return;
  const d=b.dataset; msg='';
  if('add' in d)cart[d.add]=(cart[d.add]||0)+1;
  else if('less' in d){if(!--cart[d.less])delete cart[d.less]}
  else if('order' in d)co=true;
  else if('back' in d){co=false;bill=null}
  else if('bill' in d)bill=d.bill;
  else if('pay' in d){
    const name=clean(info.name),phone=info.phone.replace(/\s/g,''),address=clean(info.address);
    if(!Object.keys(cart).length)msg='Your cart is empty.';
    else if(!name||!/^\d{10}$/.test(phone)||!address)msg='Enter your name, a 10-digit phone number and your address.';
    else{bill='#'+(1042+orders.length);orders.push([bill,name,'Preparing',cart,total(cart),{by:user,t:Date.now(),phone,address,pay:info.pay,date:new Date().toLocaleString('en-IN'),lines:Object.entries(cart).map(([i,q])=>[i,q,price(i)])}]);notify(orders[orders.length-1]);cart={};co=false;msg='Order placed.'}
  }
  else if('del' in d){hidden.push(d.del);delete cart[d.del];msg=d.del+' removed.'}
  else if('save' in d){
    const row=b.closest('tr'),old=d.save,neu=clean(row.querySelector('.n').value),p=Number(row.querySelector('.p').value),c=catOf(old);
    if(!neu||!(p>0)||(neu!==old&&catOf(neu)))msg='Enter a new, unused name and a price above 0.';
    else{const swap=o=>Object.fromEntries(Object.entries(o).map(([k,v])=>[k===old?neu:k,v]));
      menu[c]=swap(menu[c]);menu[c][neu]=p;
      if(neu!==old){al[neu]=al[old]||old;orders.forEach(o=>o[3]=swap(o[3]));cart=swap(cart)}
      msg=neu+' saved.'}
  }else if('new' in d){
    const get=id=>document.getElementById(id),n=clean(get('an').value),p=Number(get('ap').value),was=catOf(n);
    if(!n||!(p>0)||(was&&!hidden.includes(n)))msg='Enter a new, unused name and a price above 0.';
    else{menu[was||get('ac').value][n]=p;hidden=hidden.filter(h=>h!==n);msg=n+' added.'}
  }else return;
  save();const y=scrollY;show();scrollTo(0,['bill','back','order','pay'].some(k=>k in d&&!(k==='pay'&&co))?0:y);
  if(msg){const t=document.createElement('div');t.className='toast';t.setAttribute('role','status');t.textContent=msg;app.append(t)}
};
function otpStep(f){
  const code=String(Math.floor(1000+Math.random()*9000));
  f.innerHTML=`${logo}<h2>Enter OTP</h2><p class="otp">Demo OTP: <strong>${code}</strong><br><small>No SMS is sent.</small></p><label for="otp">4-digit OTP</label><input id="otp" inputmode="numeric" maxlength="4" autocomplete="off"><button class="btn">Verify and sign in</button><p class="err" role="alert"></p>`;
  f.classList.add('pop');f.otp.focus();
  f.onsubmit=e=>{e.preventDefault();if(f.otp.value.trim()===code){signedIn.customer=true;show()}else f.querySelector('.err').textContent='Wrong OTP. Enter the code shown above.'};
}
let last='',user='';
function show(){
  const view=['customer','admin'].includes(location.hash.slice(1))?location.hash.slice(1):'home';
  app.innerHTML=view==='home'?home:signedIn[view]?dash(view):login(view);
  const key=[view,signedIn[view],co,bill].join();app.classList.toggle('enter',key!==last);last=key;
  const q=document.getElementById('qr');if(q){if(window.QRCode)new QRCode(q,{text:q.dataset.text,width:180,height:180});else q.textContent='QR code could not load.'}
  document.querySelectorAll('nav a:not(.brand)').forEach(a=>a.hash==='#'+view?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  const f=app.querySelector('form');
  if(f)f.onsubmit=e=>{e.preventDefault();
    const id=f.em.value.trim().toLowerCase(),num=id.replace(/\s/g,'');
    if(view==='customer'&&/^\d{10}$/.test(num)&&f.pw.value){user=num;otpStep(f)}
    else if(id===accounts.admin[0]&&f.pw.value===accounts.admin[1]){signedIn.admin=true;if(view==='admin')show();else location.hash='admin'}
    else f.querySelector('.err').textContent=view==='admin'?'Name or password doesn’t match. Use the demo account below.':'Enter a 10-digit mobile number and any password.'};
  const out=document.getElementById('out');
  if(out)out.onclick=()=>{msg='';cart={};co=false;bill=null;info={name:'',phone:'',address:'',pay:'Cash'};signedIn[view]=false;show()};
}
addEventListener('hashchange',()=>{co=false;bill=null;show();scrollTo(0,0)});
show();

