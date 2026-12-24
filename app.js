const cart = new Map();
const menu = [
  {id:'burger',name:'Classic Veg Burger',price:129,emoji:'🍔'},
  {id:'pizza',name:'Margherita Pizza',price:249,emoji:'🍕'},
  {id:'biryani',name:'Veg Dum Biryani',price:189,emoji:'🍛'},
  {id:'fries',name:'Peri Peri Fries',price:99,emoji:'🍟'},
  {id:'sandwich',name:'Grilled Sandwich',price:119,emoji:'🥪'},
  {id:'shake',name:'Chocolate Milkshake',price:109,emoji:'🥤'}
];
const money = n => `₹${n}`;
function renderCart(){
  const wrap=document.getElementById('cartItems'); let count=0,total=0;
  if(!cart.size){wrap.innerHTML='<p class="empty">Your cart is empty. Add something delicious!</p>';}
  else {wrap.innerHTML=''; cart.forEach((qty,id)=>{const item=menu.find(x=>x.id===id);count+=qty;total+=item.price*qty;const row=document.createElement('div');row.className='cart-line';row.innerHTML=`<div><strong>${item.emoji} ${item.name}</strong><small>${money(item.price)} each</small></div><div class="qty"><button type="button" aria-label="Decrease ${item.name}" data-change="-1" data-id="${id}">−</button><span>${qty}</span><button type="button" aria-label="Increase ${item.name}" data-change="1" data-id="${id}">+</button></div><strong>${money(item.price*qty)}</strong>`;wrap.appendChild(row);});}
  document.getElementById('cartCount').textContent=count;document.getElementById('cartTotal').textContent=money(total);
}
document.querySelectorAll('.add-button').forEach(button=>button.addEventListener('click',()=>{const id=button.dataset.id;cart.set(id,Math.min(20,(cart.get(id)||0)+1));renderCart();button.textContent='Added ✓';setTimeout(()=>button.textContent='Add +',900);}));
document.getElementById('cartItems').addEventListener('click',event=>{const button=event.target.closest('button[data-change]');if(!button)return;const id=button.dataset.id;const next=(cart.get(id)||0)+Number(button.dataset.change);if(next<=0)cart.delete(id);else cart.set(id,Math.min(20,next));renderCart();});
document.getElementById('cartButton').addEventListener('click',()=>document.getElementById('checkout').scrollIntoView({behavior:'smooth'}));
document.getElementById('orderForm').addEventListener('submit',async event=>{event.preventDefault();const message=document.getElementById('orderMessage');const button=event.currentTarget.querySelector('button[type=submit]');if(!cart.size){message.textContent='Please add at least one item to your cart.';return;}const form=new FormData(event.currentTarget);const payload={customer:form.get('customer'),phone:form.get('phone'),address:form.get('address'),items:[...cart].map(([id,quantity])=>({id,quantity}))};button.disabled=true;button.textContent='Placing order…';message.textContent='';try{const response=await fetch('/api/orders',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});const result=await response.json();if(!response.ok)throw new Error(result.error||'Could not place order');message.textContent=`Order received! Reference: ${result.order_id} · Total: ${money(result.total)}`;cart.clear();renderCart();event.currentTarget.reset();}catch(error){message.textContent=error.message;}finally{button.disabled=false;button.textContent='Place order';}});
renderCart();
