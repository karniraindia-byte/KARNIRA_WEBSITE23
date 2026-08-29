const products=[
{id:1,n:"Pink Tie-Up Tunic Top",c:"kurti",p:540,i:"assets/pink-tie-up-tunic.jpg",t:"NEW"},
{id:2,n:"Yellow Flared Sleeve Top",c:"kurti",p:549,i:"assets/yellow-flared-sleeve-top.jpg",t:"NEW"},
{id:3,n:"Pink Pearl Hem Tunic",c:"kurti",p:549,i:"assets/pink-pearl-hem-tunic.jpg",t:"NEW"},
{id:4,n:"Blue Printed Short Kurti",c:"kurti",p:599,i:"assets/blue-printed-short-kurti.jpg",t:"NEW ARRIVAL"},
{id:5,n:"Olive Tie-Up Kurti",c:"kurti",p:599,i:"assets/olive-tie-up-kurti.jpg",t:"MUST HAVE"},
{id:6,n:"Blue Side Tie Tunic",c:"kurti",p:599,i:"assets/blue-side-tie-tunic.jpg",t:"NEW"},
{id:7,n:"Ivory Silk Saree",c:"saree",p:1099,i:"https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=700&q=88",t:"NEW"},
{id:8,n:"Golden Muse Saree",c:"saree",p:1199,i:"https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=700&q=88",t:"FESTIVE"},
{id:9,n:"Emerald Evening Saree",c:"saree",p:1299,i:"https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=700&q=88",t:"EDITORIAL"},
{id:10,n:"Midnight Blue Saree",c:"saree",p:1499,i:"https://images.unsplash.com/photo-1597983073493-88cd35cf93f1?auto=format&fit=crop&w=700&q=88",t:"PREMIUM"},
{id:11,n:"Royal Festive Suit Set",c:"suit",p:1199,i:"https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=700&q=85",t:"EDIT"},
{id:12,n:"Ivory Celebration Suit",c:"suit",p:1399,i:"https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=700&q=85",t:"FESTIVE"},
{id:13,n:"Mitti Evening Dress",c:"dress",p:899,i:"https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=700&q=85",t:"EVERYDAY"},
{id:14,n:"Noor Printed Dress",c:"dress",p:999,i:"https://images.unsplash.com/photo-1597983073493-88cd35cf93f1?auto=format&fit=crop&w=700&q=85",t:"NEW"}];
let bag=JSON.parse(localStorage.getItem("karniraBag")||"[]");
const money=n=>"₹"+n.toLocaleString("en-IN");
function render(filter="all"){
 const el=document.getElementById("products");
 el.innerHTML=products.filter(x=>filter==="all"||x.c===filter).map(x=>`<article class="card"><div class="pic"><img loading="lazy" src="${x.i}" alt="${x.n}"><span class="tag">${x.t}</span><button class="wish" aria-label="Add ${x.n} to wishlist">♡</button></div><div class="info"><h3>${x.n}</h3><div class="info-row"><span class="price">${money(x.p)}</span><button class="add" onclick="add(${x.id})">♧ &nbsp; Add to Bag</button></div></div></article>`).join("");
}
function add(id){let x=bag.find(a=>a.id===id);x?x.q++:bag.push({id,q:1});save();openCart()}
function save(){localStorage.setItem("karniraBag",JSON.stringify(bag));document.getElementById("bagCount").textContent=bag.reduce((a,x)=>a+x.q,0);renderCart()}
function renderCart(){let el=document.getElementById("cartItems");el.innerHTML=bag.length?bag.map(a=>{let x=products.find(p=>p.id===a.id);return `<div class="cart-item"><img src="${x.i}"><div><h4>${x.n}</h4><div>${money(x.p)}</div><div class="qty"><button onclick="change(${x.id},-1)">−</button><span>${a.q}</span><button onclick="change(${x.id},1)">+</button></div></div></div>`}).join(""):`<p style="color:#817970;margin-top:40px">Your bag is waiting for something beautiful.</p>`;document.getElementById("total").textContent=money(bag.reduce((t,a)=>t+products.find(x=>x.id===a.id).p*a.q,0))}
function change(id,d){let x=bag.find(a=>a.id===id);x.q+=d;if(x.q<1)bag=bag.filter(a=>a.id!==id);save()}
function openCart(){document.getElementById("cart").classList.add("open");document.getElementById("shade").classList.add("show")}
function closeCart(){document.getElementById("cart").classList.remove("open");document.getElementById("shade").classList.remove("show")}
document.querySelectorAll(".filter-check").forEach(b=>b.onclick=()=>{document.querySelectorAll(".filter-check").forEach(x=>x.classList.remove("active"));b.classList.add("active");render(b.dataset.cat)});
document.getElementById("bagBtn").onclick=openCart;document.getElementById("close").onclick=closeCart;document.getElementById("shade").onclick=closeCart;
document.getElementById("checkout").onclick=()=>{if(!bag.length)return alert("Your bag is empty.");let msg="KARNIRA ORDER%0A%0A"+bag.map(a=>{let x=products.find(p=>p.id===a.id);return `${x.n} x ${a.q} = ${money(x.p*a.q)}`}).join("%0A")+"%0A%0ATotal: "+document.getElementById("total").textContent;window.open("https://wa.me/919602541207?text="+msg,"_blank")};
document.getElementById("sub").onclick=()=>{let e=document.getElementById("email");if(e.value)alert("Welcome to the KARNIRA private list.");else e.focus()};
document.querySelector("[data-saree]").onclick=()=>{document.querySelector('[data-cat="saree"]').click();document.getElementById("shop").scrollIntoView({behavior:"smooth"})};
window.addEventListener("load",()=>{setTimeout(()=>{document.getElementById("loader").style.opacity="0";setTimeout(()=>document.getElementById("loader").remove(),700)},800);render();save()});

const sortSelect=document.getElementById("sortSelect");
if(sortSelect){
 sortSelect.addEventListener("change",()=>{
   const mode=sortSelect.value;
   const list=[...document.querySelectorAll("#products .card")];
   const order=products.filter(x=>document.querySelector("#products .card img[alt='"+CSS.escape(x.n)+"']"));
   // Re-render using the selected order while preserving the active category.
   const active=document.querySelector(".filter-check.active")?.dataset.cat||"all";
   let filtered=products.filter(x=>active==="all"||x.c===active);
   if(mode==="low") filtered.sort((a,b)=>a.p-b.p);
   if(mode==="high") filtered.sort((a,b)=>b.p-a.p);
   document.getElementById("products").innerHTML=filtered.map(x=>`<article class="card"><div class="pic"><img loading="lazy" src="${x.i}" alt="${x.n}"><span class="tag">${x.t}</span><button class="wish" aria-label="Add ${x.n} to wishlist">♡</button></div><div class="info"><h3>${x.n}</h3><div class="info-row"><span class="price">${money(x.p)}</span><button class="add" onclick="add(${x.id})">♧ &nbsp; Add to Bag</button></div></div></article>`).join("");
 });
}
