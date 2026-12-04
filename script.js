const WHATSAPP = "2347083435170";
const sizes = ["500g", "1kg", "2kg", "5kg", "10kg", "Bulk — discuss quantity"];
const products = [
  {id:"whole-smoked",name:"Whole Smoked Catfish",tag:"Smoked",image:"assets/whole-smoked.webp",desc:"Quality smoked catfish, properly processed and cleanly packaged."},
  {id:"smoked-cutlet",name:"Smoked Cutlet Catfish",tag:"Smoked",image:"assets/cutlet.webp",desc:"Convenient smoked cutlet catfish for households and food businesses."},
  {id:"boneless",name:"Boneless Catfish",tag:"Processed",image:"assets/packaged.webp",desc:"Convenient boneless catfish for easier preparation and cooking."},
  {id:"fresh",name:"Fresh / Live Catfish",tag:"Fresh",image:"assets/fresh.webp",desc:"Fresh farm-raised catfish. Availability and final price are confirmed with the farm."}
];
let cart = [];
try {
  const savedCart = JSON.parse(localStorage.getItem("abCart") || "[]");
  cart = Array.isArray(savedCart) ? savedCart.flatMap(item => {
    if (!item || typeof item.id !== "string" || !Number.isInteger(Number(item.qty)) || Number(item.qty) < 1) return [];
    const product = products.find(entry => entry.id === item.id);
    const allowedSizes = product?.id === "fresh" ? ["By weight — confirm with farm","Bulk quantity — discuss"] : sizes;
    if (!product || !allowedSizes.includes(item.size)) return [];
    return [{id:product.id,name:product.name,size:item.size,qty:Number(item.qty),price:null}];
  }) : [];
} catch (error) {
  cart = [];
}
const naira = n => new Intl.NumberFormat("en-NG",{style:"currency",currency:"NGN",maximumFractionDigits:0}).format(n);

function renderProducts(){
  const grid=document.querySelector("#productGrid");
  grid.innerHTML=products.map(p=>`
    <article class="product-card">
      <div class="product-image"><img src="${p.image}" alt="${p.name}" loading="lazy"><span class="image-tag">${p.tag}</span></div>
      <div class="product-body">
        <span class="tag">${p.tag}</span><h3>${p.name}</h3><p>${p.desc}</p>
        <div class="price">Price confirmed on WhatsApp</div>
        <div class="product-controls">
          <select data-size="${p.id}" aria-label="Choose size for ${p.name}">
            <option value="" selected disabled>Choose size / quantity</option>
            ${ (p.id==="fresh" ? ["By weight — confirm with farm","Bulk quantity — discuss"] : sizes).map(s=>`<option value="${s}">${s}</option>`).join("")}
          </select>
          <input type="number" min="1" value="1" data-qty="${p.id}">
        </div>
        <button class="btn primary full" style="margin-top:10px" data-add="${p.id}">Add to order</button>
      </div>
    </article>`).join("");
  grid.querySelectorAll("[data-add]").forEach(btn=>btn.addEventListener("click",()=>{
    const id=btn.dataset.add, product=products.find(p=>p.id===id);
    const qtyInput=grid.querySelector(`[data-qty="${id}"]`);
    const qty=Number(qtyInput.value);
    if(!Number.isInteger(qty)||qty<1){alert("Please enter a quantity of at least 1.");qtyInput.focus();return}
    const sizeSelect=grid.querySelector(`[data-size="${id}"]`);
    const size=sizeSelect.value;
    if(!size){alert("Please choose a product size first.");sizeSelect.focus();return}
    const price=null;
    const existing=cart.find(x=>x.id===id&&x.size===size);
    if(existing) existing.qty+=qty; else cart.push({id,size,qty,name:product.name,price});
    saveCart(); openCart();
  }));
}
function saveCart(){
  try { localStorage.setItem("abCart",JSON.stringify(cart)); } catch (error) { console.warn("Cart could not be saved on this device.", error); }
  renderCart();
}
function renderCart(){
  const box=document.querySelector("#cartItems");
  document.querySelector("#cartCount").textContent=cart.reduce((sum,item)=>sum+Number(item.qty||0),0);
  if(!cart.length){box.innerHTML='<p class="small-note">Your order is empty. Add products from the catalog.</p>';document.querySelector("#cartTotal").textContent="—";return}
  box.innerHTML=cart.map((x,i)=>`<div class="cart-item"><div><strong>${x.name}</strong><br><small>${x.size} × ${x.qty} — ${x.price==null?"Price to confirm":naira(x.price*x.qty)}</small></div><div class="qty"><button data-minus="${i}" aria-label="Decrease">−</button><span>${x.qty}</span><button data-plus="${i}" aria-label="Increase">+</button><button data-remove="${i}" aria-label="Remove">×</button></div></div>`).join("");
  document.querySelector("#cartTotal").textContent="Confirm on WhatsApp";
  box.querySelectorAll("[data-minus]").forEach(b=>b.onclick=()=>{cart[+b.dataset.minus].qty--;if(cart[+b.dataset.minus].qty<=0)cart.splice(+b.dataset.minus,1);saveCart()});
  box.querySelectorAll("[data-plus]").forEach(b=>b.onclick=()=>{cart[+b.dataset.plus].qty++;saveCart()});
  box.querySelectorAll("[data-remove]").forEach(b=>b.onclick=()=>{cart.splice(+b.dataset.remove,1);saveCart()});
}
function openCart(){
  const drawer=document.querySelector("#cartDrawer");
  drawer.classList.add("open");drawer.setAttribute("aria-hidden","false");
  document.querySelector("#overlay").classList.add("show");
  document.body.classList.add("drawer-open");
  document.querySelector("#closeCart").focus();
}
function closeCart(){
  const drawer=document.querySelector("#cartDrawer");
  drawer.classList.remove("open");drawer.setAttribute("aria-hidden","true");
  document.querySelector("#overlay").classList.remove("show");
  document.body.classList.remove("drawer-open");
  document.querySelector("#openCart").focus();
}
function sendWhatsApp(message){window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`,"_blank")}

document.querySelectorAll("[data-whatsapp]").forEach(b=>b.addEventListener("click",()=>sendWhatsApp("Hello AB AgroWorld 👋\n\nI would like to make an enquiry/order.")));
document.querySelector("#closeCart").onclick=closeCart;
document.querySelector("#openCart").onclick=openCart;
document.querySelector("#overlay").onclick=closeCart;
document.addEventListener("keydown",event=>{if(event.key==="Escape")closeCart()});
const dateField=document.querySelector("#deliveryDate");
const today=new Date();
dateField.min=new Date(today.getTime()-today.getTimezoneOffset()*60000).toISOString().slice(0,10);
document.querySelector("#orderType").addEventListener("change",event=>{
  const pickup=event.target.value==="Pickup";
  document.querySelector("#deliveryLocation").placeholder=pickup?"Optional: preferred pickup time or arrangement":"Enter your delivery area or address";
  document.querySelector("#locationLabel").firstChild.textContent=pickup?"Pickup arrangement":"Delivery location";
});
const menuToggle=document.querySelector(".menu-toggle");
const siteNav=document.querySelector("#siteNav");
function setMenuOpen(open){
  if(!menuToggle||!siteNav)return;
  siteNav.classList.toggle("open",open);
  menuToggle.setAttribute("aria-expanded",String(open));
  menuToggle.setAttribute("aria-label",open?"Close menu":"Open menu");
  const icon=menuToggle.querySelector(".menu-icon");
  if(icon)icon.textContent=open?"×":"☰";
}
menuToggle?.addEventListener("click",()=>setMenuOpen(menuToggle.getAttribute("aria-expanded")!=="true"));
siteNav?.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>setMenuOpen(false)));
siteNav?.querySelectorAll("[data-whatsapp]").forEach(button=>button.addEventListener("click",()=>setMenuOpen(false)));
document.addEventListener("keydown",event=>{if(event.key==="Escape")setMenuOpen(false)});
document.addEventListener("click",event=>{
  if(siteNav?.classList.contains("open")&&!siteNav.contains(event.target)&&!menuToggle.contains(event.target))setMenuOpen(false);
});
document.querySelector("[data-scroll-gallery]").onclick=()=>document.querySelector("#gallery").scrollIntoView({behavior:"smooth"});

document.querySelector("#sendOrder").onclick=()=>{
  if(!cart.length){alert("Please add at least one product.");return}
  const name=document.querySelector("#customerName").value.trim()||"Not provided";
  const phone=document.querySelector("#customerPhone").value.trim()||"Not provided";
  const type=document.querySelector("#orderType").value;
  const loc=document.querySelector("#deliveryLocation").value.trim()||"Not provided";
  const date=document.querySelector("#deliveryDate").value||"Not provided";
  const time=document.querySelector("#deliveryTime").value||"Not provided";
  const lines=cart.map(x=>`• ${x.name} — ${x.size} × ${x.qty} = ${x.price==null?"Price to confirm":naira(x.price*x.qty)}`).join("\n");
  const total="To be confirmed by AB AgroWorld";
  const msg=`Hello AB AgroWorld 👋\n\nI would like to place an order:\n\n${lines}\n\nEstimated subtotal: ${total}\n\nCustomer name: ${name}\nPhone number: ${phone}\nOrder type: ${type}\nLocation: ${loc}\nPreferred date: ${date}\nPreferred time: ${time}\n\nPlease confirm product availability, final price, delivery fee and bank-transfer payment details before payment.\n\nThank you.`;
  sendWhatsApp(msg);
};

document.querySelector("#contactForm").onsubmit=e=>{
  e.preventDefault();
  const f=new FormData(e.target);
  const message=`Hello AB AgroWorld 👋\n\nI have an enquiry.\n\nName: ${f.get("name")}\nPhone: ${f.get("phone")||"Not provided"}\nEmail: ${f.get("email")||"Not provided"}\nEnquiry: ${f.get("subject")}\nMessage: ${f.get("message")}\n\nThank you.`;
  sendWhatsApp(message);
};
renderProducts();renderCart();
