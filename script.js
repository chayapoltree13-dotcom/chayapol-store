const products = [
  {id:1,name:"Essential Oversized Tee",category:"เสื้อ",price:390,tag:"BEST SELLER",image:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=700&q=85"},
  {id:2,name:"Everyday Linen Shirt",category:"เสื้อ",price:590,tag:"NEW",image:"https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=700&q=85"},
  {id:3,name:"Relaxed Straight Pants",category:"กางเกง",price:690,tag:"POPULAR",image:"https://images.unsplash.com/photo-151 shut?auto=format&fit=crop&w=700&q=85"},
  {id:4,name:"Classic Denim",category:"กางเกง",price:790,tag:"",image:"https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=700&q=85"},
  {id:5,name:"Soft Knit Cardigan",category:"เสื้อ",price:850,tag:"NEW",image:"https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=700&q=85"},
  {id:6,name:"Daily Canvas Tote",category:"แอ็กเซสซอรี",price:290,tag:"",image:"https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=700&q=85"},
  {id:7,name:"Minimal Cap",category:"แอ็กเซสซอรี",price:250,tag:"",image:"https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=700&q=85"},
  {id:8,name:"Modern Basic Tee",category:"เสื้อ",price:350,tag:"",image:"https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=700&q=85"}
];
// หมายเหตุ: แก้ URL รูปสินค้าได้ในรายการ products ด้านบน
products[2].image = "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=700&q=85";

let activeCategory = "all";
let cart = [];
const grid = document.getElementById("productGrid");
const money = value => "฿" + value.toLocaleString("th-TH");

function renderProducts(){
  const keyword = document.getElementById("searchInput").value.trim().toLowerCase();
  const shown = products.filter(p => (activeCategory === "all" || p.category === activeCategory) && p.name.toLowerCase().includes(keyword));
  grid.innerHTML = shown.length ? shown.map(p => `
    <article class="product-card">
      <div class="product-image-wrap">
        <img class="product-image" src="${p.image}" alt="${p.name}" loading="lazy">
        ${p.tag ? `<span class="product-tag">${p.tag}</span>` : ""}
        <button class="add-button" onclick="addToCart(${p.id})">+ เพิ่มลงตะกร้า</button>
      </div>
      <div class="product-info"><h3>${p.name}</h3><div class="product-meta"><span>${p.category}</span><span class="price">${money(p.price)}</span></div></div>
    </article>`).join("") : `<p class="empty-cart">ไม่พบสินค้าที่ค้นหา ลองใช้คำค้นอื่น</p>`;
}
document.querySelectorAll(".filter").forEach(button => button.addEventListener("click", () => {
  document.querySelectorAll(".filter").forEach(b => b.classList.remove("active"));
  button.classList.add("active"); activeCategory = button.dataset.category; renderProducts();
}));
document.getElementById("searchInput").addEventListener("input", renderProducts);

function addToCart(id){
  const item = cart.find(p => p.id === id);
  if(item) item.qty++; else cart.push({...products.find(p => p.id === id),qty:1});
  renderCart(); showToast("เพิ่มสินค้าลงตะกร้าแล้ว");
}
function changeQty(id,amount){
  const item = cart.find(p => p.id === id); if(!item) return;
  item.qty += amount; if(item.qty <= 0) cart = cart.filter(p => p.id !== id);
  renderCart();
}
function removeItem(id){cart = cart.filter(p => p.id !== id);renderCart();}
function renderCart(){
  const count = cart.reduce((sum,p)=>sum+p.qty,0);
  const total = cart.reduce((sum,p)=>sum+p.price*p.qty,0);
  document.getElementById("cartCount").textContent = count;
  document.getElementById("cartTotal").textContent = money(total);
  document.getElementById("cartItems").innerHTML = cart.length ? cart.map(p=>`
    <div class="cart-item"><img src="${p.image}" alt="${p.name}"><div><h4>${p.name}</h4><p>${money(p.price)}</p><div class="quantity-controls"><button onclick="changeQty(${p.id},-1)" aria-label="ลดจำนวน">−</button><span>${p.qty}</span><button onclick="changeQty(${p.id},1)" aria-label="เพิ่มจำนวน">+</button></div></div><button class="remove-item" onclick="removeItem(${p.id})">ลบ</button></div>`).join("") : `<p class="empty-cart">ยังไม่มีสินค้าในตะกร้า</p>`;
}
const drawer = document.getElementById("cartDrawer"), overlay = document.getElementById("cartOverlay");
function openCart(){drawer.classList.add("open");overlay.classList.add("open");drawer.setAttribute("aria-hidden","false");}
function closeCart(){drawer.classList.remove("open");overlay.classList.remove("open");drawer.setAttribute("aria-hidden","true");}
document.getElementById("cartOpen").addEventListener("click",openCart);
document.getElementById("cartClose").addEventListener("click",closeCart);
overlay.addEventListener("click",closeCart);
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeCart();});
let toastTimer;
function showToast(message){const toast=document.getElementById("toast");toast.textContent=message;toast.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),2200);}
document.getElementById("checkoutButton").addEventListener("click",()=>{
  if(!cart.length){showToast("กรุณาเลือกสินค้าก่อน");return;}
  showToast("นี่คือตัวอย่างหน้าร้าน กรุณาติดต่อร้านเพื่อสั่งซื้อ");
});
renderProducts();renderCart();
