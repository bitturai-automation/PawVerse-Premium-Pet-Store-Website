/* =========================================================
   PawVerse — shared site logic
   Cart & wishlist are kept in memory for the current page session
   (no backend yet, so state resets on full page navigation —
   wire this up to your cart API / localStorage once you have one).
   ========================================================= */

/* ---------- Product catalog (shared across Shop / Dogs / Cats / Deals) ---------- */
const PRODUCTS = [
  { id:1,  name:"TailWag Rubber Chew Bone",        cat:"dog",   type:"Toys",     price:14.99, old:null,  rating:5, reviews:2140, tag:"best",  img:"https://images.unsplash.com/photo-1535294435445-d7249524ef2e?fm=jpg&q=75&w=500&auto=format&fit=crop" },
  { id:2,  name:"Golden Hour Puppy Kibble, 5lb",   cat:"dog",   type:"Food",     price:28.40, old:35.50, rating:5, reviews:3802, tag:"sale",  img:"https://images.unsplash.com/photo-1591160690555-5debfba289f0?fm=jpg&q=75&w=500&auto=format&fit=crop" },
  { id:3,  name:"Confetti Squeak Trio Set",        cat:"dog",   type:"Toys",     price:19.99, old:null,  rating:4, reviews:981,  tag:"new",   img:"https://images.unsplash.com/photo-1568640347023-a616a30bc3bd?fm=jpg&q=75&w=500&auto=format&fit=crop" },
  { id:4,  name:"Sunbeam Woven Bandana",           cat:"dog",   type:"Apparel",  price:11.50, old:null,  rating:5, reviews:1304, tag:null,    img:"https://images.unsplash.com/photo-1598628461950-268968751a2e?fm=jpg&q=75&w=500&auto=format&fit=crop" },
  { id:5,  name:"Frisbee Flight Disc",              cat:"dog",   type:"Toys",     price:12.99, old:null,  rating:5, reviews:1520, tag:null,    img:"https://images.unsplash.com/photo-1618397360709-9dd900837411?fm=jpg&q=75&w=500&auto=format&fit=crop" },
  { id:6,  name:"Orchard Bear Plush Companion",     cat:"dog",   type:"Toys",     price:16.00, old:20.00, rating:4, reviews:640,  tag:"sale",  img:"https://images.unsplash.com/photo-1587559070757-f72a388edbba?fm=jpg&q=75&w=500&auto=format&fit=crop" },
  { id:7,  name:"Court Bounce Tennis Trio",         cat:"dog",   type:"Toys",     price:9.50,  old:null,  rating:5, reviews:2001, tag:"best",  img:"https://images.unsplash.com/photo-1620074019460-6dcf154706ec?fm=jpg&q=75&w=500&auto=format&fit=crop" },
  { id:8,  name:"Snowfield Puppy Play Mat",         cat:"dog",   type:"Comfort",  price:24.00, old:null,  rating:4, reviews:410,  tag:"new",   img:"https://images.unsplash.com/photo-1615233500064-caa995e2f9dd?fm=jpg&q=75&w=500&auto=format&fit=crop" },

  { id:9,  name:"Tuxedo Tumble Wand Toy",           cat:"cat",   type:"Toys",     price:9.99,  old:null,  rating:5, reviews:1662, tag:"new",   img:"https://images.unsplash.com/photo-1608032364895-0da67af36cd2?fm=jpg&q=75&w=500&auto=format&fit=crop" },
  { id:10, name:"Nimbus Self-Warming Mat",          cat:"cat",   type:"Comfort",  price:34.00, old:null,  rating:5, reviews:2238, tag:"best",  img:"https://images.unsplash.com/photo-1582725461742-8ecd962c260d?fm=jpg&q=75&w=500&auto=format&fit=crop" },
  { id:11, name:"Whisker Broth Toppers, 6pk",       cat:"cat",   type:"Food",     price:16.15, old:19.00, rating:4, reviews:864,  tag:"sale",  img:"https://images.unsplash.com/photo-1596854372745-0906a0593bca?fm=jpg&q=75&w=500&auto=format&fit=crop" },
  { id:12, name:"Velvet Paw Grooming Brush",        cat:"cat",   type:"Grooming", price:21.99, old:null,  rating:5, reviews:1510, tag:null,    img:"https://images.unsplash.com/photo-1559436257-2660d12a8e3a?fm=jpg&q=75&w=500&auto=format&fit=crop" },
  { id:13, name:"Sundrift Window Perch",            cat:"cat",   type:"Comfort",  price:39.00, old:48.00, rating:4, reviews:355,  tag:"sale",  img:"https://images.unsplash.com/photo-1597838816882-4435b1977fbe?fm=jpg&q=75&w=500&auto=format&fit=crop" },
  { id:14, name:"Calico Comfort Kitten Kit",        cat:"cat",   type:"Food",     price:22.30, old:null,  rating:5, reviews:702,  tag:"new",   img:"https://images.unsplash.com/photo-1558201496-a35f22e7fb5c?fm=jpg&q=75&w=500&auto=format&fit=crop" },
  { id:15, name:"Russian Blue Slow-Feed Bowl",      cat:"cat",   type:"Feeding",  price:17.75, old:null,  rating:4, reviews:290,  tag:null,    img:"https://images.unsplash.com/photo-1623963946022-f483257a2189?fm=jpg&q=75&w=500&auto=format&fit=crop" },
  { id:16, name:"Marigold Catnip Cushion",          cat:"cat",   type:"Toys",     price:13.20, old:16.00, rating:5, reviews:980,  tag:"sale",  img:"https://images.unsplash.com/photo-1654673131239-e45496600741?fm=jpg&q=75&w=500&auto=format&fit=crop" },

  { id:17, name:"Everyday Joint Support Chews",     cat:"health",type:"Healthcare",price:26.00, old:null, rating:5, reviews:1190, tag:"best",  img:"https://images.unsplash.com/photo-1637098063179-d73d8034621c?fm=jpg&q=75&w=500&auto=format&fit=crop" },
  { id:18, name:"Puppy Starter Vaccination Kit",    cat:"health",type:"Healthcare",price:44.00, old:null, rating:4, reviews:203,  tag:"new",   img:"https://images.unsplash.com/photo-1546238232-20216dec9f72?fm=jpg&q=75&w=500&auto=format&fit=crop" },
  { id:19, name:"Gentle Oatmeal Shampoo Bar",       cat:"groom", type:"Grooming", price:12.40, old:15.00, rating:5, reviews:874,  tag:"sale",  img:"https://images.unsplash.com/photo-1549297161-14f79605a74c?fm=jpg&q=75&w=500&auto=format&fit=crop" },
  { id:20, name:"Detangle Undercoat Brush",         cat:"groom", type:"Grooming", price:18.90, old:null,  rating:4, reviews:511,  tag:null,    img:"https://images.unsplash.com/photo-1602241628512-459cdd3234fe?fm=jpg&q=75&w=500&auto=format&fit=crop" },
];

/* ---------- State (in-memory for this page load) ---------- */
const state = { cart: [], wishlist: new Set() };

/* ---------- Utility ---------- */
const money = n => `$${n.toFixed(2)}`;
const stars = n => "★".repeat(n) + "☆".repeat(5-n);
const qs = sel => document.querySelector(sel);
const qsa = sel => Array.from(document.querySelectorAll(sel));

/* ---------- Toast ---------- */
function toast(msg){
  let wrap = qs(".toast-wrap");
  if(!wrap){ wrap = document.createElement("div"); wrap.className="toast-wrap"; document.body.appendChild(wrap); }
  const t = document.createElement("div");
  t.className = "toast";
  t.innerHTML = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20 6 9 17l-5-5"/></svg><span>${msg}</span>`;
  wrap.appendChild(t);
  requestAnimationFrame(()=> t.classList.add("show"));
  setTimeout(()=>{ t.classList.remove("show"); setTimeout(()=>t.remove(),300); }, 2400);
}

/* ---------- Cart drawer ---------- */
function ensureDrawer(){
  if(qs("#cartDrawer")) return;
  const overlay = document.createElement("div");
  overlay.className = "overlay"; overlay.id="drawerOverlay";
  const drawer = document.createElement("div");
  drawer.className = "drawer"; drawer.id = "cartDrawer";
  drawer.innerHTML = `
    <div class="drawer-head">
      <h3>Your Cart</h3>
      <button class="drawer-close" id="closeDrawer">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18M6 6l12 12"/></svg>
      </button>
    </div>
    <div class="drawer-body" id="drawerBody"></div>
    <div class="drawer-footer" id="drawerFooter"></div>`;
  document.body.appendChild(overlay);
  document.body.appendChild(drawer);
  overlay.addEventListener("click", closeCart);
  qs("#closeDrawer").addEventListener("click", closeCart);
}
function openCart(){ ensureDrawer(); renderCart(); qs("#drawerOverlay").classList.add("show"); qs("#cartDrawer").classList.add("show"); }
function closeCart(){ const o=qs("#drawerOverlay"), d=qs("#cartDrawer"); if(o)o.classList.remove("show"); if(d)d.classList.remove("show"); }

function addToCart(id, qty=1){
  const p = PRODUCTS.find(p=>p.id===id);
  if(!p) return;
  const line = state.cart.find(c=>c.id===id);
  if(line) line.qty += qty; else state.cart.push({ id, qty });
  updateBadges();
  toast(`${p.name} added to cart`);
}
function removeFromCart(id){ state.cart = state.cart.filter(c=>c.id!==id); updateBadges(); renderCart(); }
function changeQty(id, delta){
  const line = state.cart.find(c=>c.id===id);
  if(!line) return;
  line.qty += delta;
  if(line.qty<=0) return removeFromCart(id);
  updateBadges(); renderCart();
}
function renderCart(){
  const body = qs("#drawerBody"), footer = qs("#drawerFooter");
  if(!body) return;
  if(state.cart.length===0){
    body.innerHTML = `<div class="drawer-empty">
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" style="margin-bottom:14px;color:#D1D5DB;"><circle cx="9" cy="21" r="1.3"/><circle cx="19" cy="21" r="1.3"/><path d="M2.5 3h2.4l2.6 12.2a2 2 0 0 0 2 1.6h8a2 2 0 0 0 2-1.5L21.5 7H6"/></svg>
      <p>Your cart is empty.<br>Time to spoil a pet.</p></div>`;
    footer.innerHTML = `<a href="shop.html" class="btn btn-primary" style="width:100%;justify-content:center;">Browse the shop</a>`;
    return;
  }
  body.innerHTML = state.cart.map(line=>{
    const p = PRODUCTS.find(p=>p.id===line.id);
    return `<div class="drawer-item">
      <img src="${p.img}" alt="${p.name}">
      <div style="flex:1;">
        <span class="cat">${p.type}</span>
        <h5>${p.name}</h5>
        <div class="row-bottom">
          <div class="qty-stepper">
            <button onclick="changeQty(${p.id},-1)">−</button>
            <span>${line.qty}</span>
            <button onclick="changeQty(${p.id},1)">+</button>
          </div>
          <span class="drawer-price">${money(p.price*line.qty)}</span>
        </div>
        <span class="remove" onclick="removeFromCart(${p.id})" style="cursor:pointer;display:inline-block;margin-top:8px;">Remove</span>
      </div>
    </div>`;
  }).join("");
  const subtotal = state.cart.reduce((s,l)=> s + PRODUCTS.find(p=>p.id===l.id).price*l.qty, 0);
  footer.innerHTML = `
    <div class="drawer-sub"><span>Subtotal</span><strong>${money(subtotal)}</strong></div>
    <a href="#" class="btn btn-primary" onclick="handleCheckout(); return false;">Checkout</a>`;
}
function updateBadges(){
  const cartCount = state.cart.reduce((s,l)=>s+l.qty,0);
  qsa(".js-cart-count").forEach(el=>{ el.textContent = cartCount; el.style.display = cartCount>0 ? "flex":"none"; });
  const wishCount = state.wishlist.size;
  qsa(".js-wish-count").forEach(el=>{ el.textContent = wishCount; el.style.display = wishCount>0 ? "flex":"none"; });
}
function toggleWishlist(id, btn){
  const p = PRODUCTS.find(p=>p.id===id);
  if(state.wishlist.has(id)){ state.wishlist.delete(id); toast(`Removed ${p ? p.name : "item"} from wishlist`); }
  else { state.wishlist.add(id); toast(`${p ? p.name : "Item"} saved to wishlist`); }
  if(btn){
    const active = state.wishlist.has(id);
    const svg = btn.querySelector("svg");
    svg.setAttribute("fill", active ? "currentColor":"none");
    btn.style.color = active ? "#EF4444" : "";
  }
  updateBadges();
}

/* ---------- Product card renderer (used by shop/dogs/cats/deals) ---------- */
function tagLabel(tag){
  if(tag==="best") return `<span class="prod-tag tag-best">Bestseller</span>`;
  if(tag==="new") return `<span class="prod-tag tag-new">New</span>`;
  if(tag==="sale") return `<span class="prod-tag tag-sale">Sale</span>`;
  return "";
}
function productCard(p){
  return `<div class="prod-card" data-id="${p.id}" data-cat="${p.cat}" data-type="${p.type}" data-price="${p.price}" data-rating="${p.rating}">
    <div class="prod-img">
      ${tagLabel(p.tag)}
      <button class="prod-wish" onclick="toggleWishlist(${p.id}, this)">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8Z"/></svg>
      </button>
      <img src="${p.img}" alt="${p.name}" loading="lazy">
    </div>
    <span class="prod-cat">${p.type}</span>
    <h4>${p.name}</h4>
    <div class="prod-stars">${stars(p.rating)} <span>(${p.reviews.toLocaleString()})</span></div>
    <div class="prod-bottom">
      <span class="prod-price">${money(p.price)}${p.old?`<del>${money(p.old)}</del>`:""}</span>
      <button class="prod-add" onclick="addToCart(${p.id})">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 5v14M5 12h14"/></svg>
      </button>
    </div>
  </div>`;
}

/* ---------- Generic shop/filter engine (for shop.html / dogs.html / cats.html / deals.html) ---------- */
function initShopPage(opts){
  opts = opts || {};
  const grid = qs("#productGrid");
  if(!grid) return;

  let list = PRODUCTS.slice();
  if(opts.fixedCategory) list = list.filter(p=>p.cat===opts.fixedCategory);
  if(opts.onlyDeals) list = list.filter(p=>p.old);

  let filters = { cats:new Set(), types:new Set(), maxPrice:200, minRating:0 };
  let sort = "featured";
  let view = "grid";
  let visibleCount = 8;

  const urlParams = new URLSearchParams(location.search);
  const searchTerm = (urlParams.get("q")||"").toLowerCase().trim();
  if(searchTerm && qs("#searchNotice")){
    qs("#searchNotice").style.display = "block";
    qs("#searchNoticeTerm").textContent = searchTerm;
  }

  function apply(){
    let out = list.filter(p=>{
      if(searchTerm && !(p.name.toLowerCase().includes(searchTerm) || p.type.toLowerCase().includes(searchTerm) || p.cat.toLowerCase().includes(searchTerm))) return false;
      if(filters.cats.size && !filters.cats.has(p.cat)) return false;
      if(filters.types.size && !filters.types.has(p.type)) return false;
      if(p.price > filters.maxPrice) return false;
      if(p.rating < filters.minRating) return false;
      return true;
    });
    if(sort==="price-low") out.sort((a,b)=>a.price-b.price);
    else if(sort==="price-high") out.sort((a,b)=>b.price-a.price);
    else if(sort==="rating") out.sort((a,b)=>b.rating-a.rating);
    else if(sort==="newest") out.sort((a,b)=> (b.tag==="new")-(a.tag==="new"));

    const shown = out.slice(0, visibleCount);
    grid.className = "prod-grid" + (view==="list" ? " list-view":"");
    grid.innerHTML = shown.length ? shown.map(productCard).join("") :
      `<div class="empty-state" style="grid-column:1/-1;">
        <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>
        <p>No products match those filters yet. Try clearing a few.</p>
      </div>`;
    if(qs("#resultCount")) qs("#resultCount").innerHTML = `<strong>${out.length}</strong> product${out.length!==1?"s":""} found`;
    const loadWrap = qs("#loadMoreWrap");
    if(loadWrap) loadWrap.style.display = out.length > visibleCount ? "block" : "none";
  }

  // Category checkboxes
  qsa(".f-cat").forEach(cb=> cb.addEventListener("change", ()=>{
    cb.checked ? filters.cats.add(cb.value) : filters.cats.delete(cb.value);
    visibleCount = 8; apply();
  }));
  // Type checkboxes
  qsa(".f-type").forEach(cb=> cb.addEventListener("change", ()=>{
    cb.checked ? filters.types.add(cb.value) : filters.types.delete(cb.value);
    visibleCount = 8; apply();
  }));
  // Price range
  const priceInput = qs("#priceRange");
  if(priceInput){
    priceInput.addEventListener("input", ()=>{
      filters.maxPrice = Number(priceInput.value);
      qs("#priceRangeVal").textContent = money(filters.maxPrice);
      visibleCount = 8; apply();
    });
  }
  // Rating filter
  qsa(".f-rating").forEach(r=> r.addEventListener("change", ()=>{
    filters.minRating = Number(r.value); visibleCount = 8; apply();
  }));
  // Sort
  const sortSel = qs("#sortSelect");
  if(sortSel) sortSel.addEventListener("change", ()=>{ sort = sortSel.value; apply(); });
  // View toggle
  qsa(".view-toggle button").forEach(btn=> btn.addEventListener("click", ()=>{
    qsa(".view-toggle button").forEach(b=>b.classList.remove("active"));
    btn.classList.add("active"); view = btn.dataset.view; apply();
  }));
  // Load more
  const loadBtn = qs("#loadMoreBtn");
  if(loadBtn) loadBtn.addEventListener("click", ()=>{ visibleCount += 8; apply(); });
  // Clear filters
  const clearBtn = qs("#clearFilters");
  if(clearBtn) clearBtn.addEventListener("click", ()=>{
    filters = { cats:new Set(), types:new Set(), maxPrice:200, minRating:0 };
    qsa(".f-cat,.f-type").forEach(cb=>cb.checked=false);
    qsa(".f-rating").forEach(r=>r.checked=false);
    if(priceInput){ priceInput.value = 200; qs("#priceRangeVal").textContent = money(200); }
    visibleCount = 8; apply();
  });
  // Mobile filter toggle
  const mfBtn = qs("#mobileFilterBtn"), fbox = qs("#filterBox"), mfClose = qs("#mobileFilterClose");
  if(mfBtn) mfBtn.addEventListener("click", ()=> fbox.classList.add("show"));
  if(mfClose) mfClose.addEventListener("click", ()=> fbox.classList.remove("show"));

  apply();
}

/* ---------- Nav search (redirects to shop with ?q=) ---------- */
function wireSearch(){
  qsa(".nav-search-form").forEach(form=>{
    form.addEventListener("submit", e=>{
      e.preventDefault();
      const val = form.querySelector("input").value.trim();
      window.location.href = "shop.html" + (val ? ("?q="+encodeURIComponent(val)) : "");
    });
  });
}

/* ---------- Mobile nav toggle ---------- */
function wireMobileNav(){
  const btn = qs(".menu-toggle"), links = qs(".nav-links");
  if(!btn || !links) return;
  btn.addEventListener("click", ()=> links.classList.toggle("mobile-open"));
}

/* ---------- Reveal-on-scroll ---------- */
function wireReveal(){
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold:.12 });
  qsa(".reveal").forEach(el=> io.observe(el));
}

/* ---------- Wire cart/wishlist buttons that exist statically in page HTML (e.g. homepage) ---------- */
function wireStaticButtons(){
  qsa("[data-cart-open]").forEach(el=> el.addEventListener("click", e=>{ e.preventDefault(); openCart(); }));
}

/* ---------- Lightbox (Instagram feed image popups) ---------- */
let lightboxItems = [];
let lightboxIndex = 0;

function ensureLightbox(){
  if(qs("#lightboxOverlay")) return;
  const overlay = document.createElement("div");
  overlay.className = "lightbox-overlay";
  overlay.id = "lightboxOverlay";
  overlay.innerHTML = `
    <div class="lightbox-box">
      <button class="lightbox-close" id="lightboxClose" aria-label="Close">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18M6 6l12 12"/></svg>
      </button>
      <button class="lightbox-nav prev" id="lightboxPrev" aria-label="Previous">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m15 18-6-6 6-6"/></svg>
      </button>
      <img id="lightboxImg" src="" alt="">
      <div class="lightbox-caption">
        <span id="lightboxAlt"></span>
        <span class="handle">@PAWVERSE</span>
      </div>
      <button class="lightbox-nav next" id="lightboxNext" aria-label="Next">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 18 6-6-6-6"/></svg>
      </button>
    </div>`;
  document.body.appendChild(overlay);
  overlay.addEventListener("click", e=>{ if(e.target === overlay) closeLightbox(); });
  qs("#lightboxClose").addEventListener("click", closeLightbox);
  qs("#lightboxPrev").addEventListener("click", ()=> stepLightbox(-1));
  qs("#lightboxNext").addEventListener("click", ()=> stepLightbox(1));
  document.addEventListener("keydown", e=>{
    if(!qs("#lightboxOverlay").classList.contains("show")) return;
    if(e.key === "Escape") closeLightbox();
    if(e.key === "ArrowLeft") stepLightbox(-1);
    if(e.key === "ArrowRight") stepLightbox(1);
  });
}
function renderLightbox(){
  const item = lightboxItems[lightboxIndex];
  const img = item.querySelector("img");
  qs("#lightboxImg").src = img.dataset.full || img.src;
  qs("#lightboxImg").alt = img.alt;
  qs("#lightboxAlt").textContent = img.alt;
}
function openLightbox(triggerEl){
  ensureLightbox();
  lightboxItems = qsa(".insta-item");
  lightboxIndex = lightboxItems.indexOf(triggerEl);
  if(lightboxIndex === -1) lightboxIndex = 0;
  renderLightbox();
  qs("#lightboxOverlay").classList.add("show");
  document.body.style.overflow = "hidden";
}
function closeLightbox(){
  const o = qs("#lightboxOverlay");
  if(o) o.classList.remove("show");
  document.body.style.overflow = "";
}
function stepLightbox(delta){
  if(!lightboxItems.length) return;
  lightboxIndex = (lightboxIndex + delta + lightboxItems.length) % lightboxItems.length;
  renderLightbox();
}

/* ---------- Checkout auth gate (require login/signup before checkout) ---------- */
let isLoggedIn = false;
let currentUserName = "";
let authModalCallback = null;

function ensureAuthModal(){
  if(qs("#authModalOverlay")) return;
  const overlay = document.createElement("div");
  overlay.className = "auth-modal-overlay";
  overlay.id = "authModalOverlay";
  overlay.innerHTML = `<div class="auth-modal-box" id="authModalBox"></div>`;
  document.body.appendChild(overlay);
  overlay.addEventListener("click", e=>{ if(e.target === overlay) closeAuthModal(); });
  document.addEventListener("keydown", e=>{
    if(e.key === "Escape" && overlay.classList.contains("show")) closeAuthModal();
  });

  const box = qs("#authModalBox");
  box.addEventListener("click", e=>{
    if(e.target.closest("#authModalClose")){ closeAuthModal(); return; }
    const tabBtn = e.target.closest("[data-auth-tab]");
    if(tabBtn){ renderAuthModalContent(tabBtn.dataset.authTab); return; }
    const switchLink = e.target.closest("[data-auth-switch]");
    if(switchLink){ e.preventDefault(); renderAuthModalContent(switchLink.dataset.authSwitch); return; }
  });
  box.addEventListener("submit", e=>{
    e.preventDefault();
    const form = e.target;
    const emailOk = v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
    if(form.id === "authModalLoginForm"){
      const email = form.querySelector('[name=email]').value.trim();
      const pass = form.querySelector('[name=password]').value;
      if(!emailOk(email)){ toast("Enter a valid email address"); return; }
      if(pass.length < 6){ toast("Password must be at least 6 characters"); return; }
      completeAuth(email.split("@")[0]);
    } else if(form.id === "authModalSignupForm"){
      const name = form.querySelector('[name=name]').value.trim();
      const email = form.querySelector('[name=email]').value.trim();
      const pass = form.querySelector('[name=password]').value;
      if(name.length < 2){ toast("Enter your name"); return; }
      if(!emailOk(email)){ toast("Enter a valid email address"); return; }
      if(pass.length < 6){ toast("Password must be at least 6 characters"); return; }
      completeAuth(name);
    }
  });
}

function renderAuthModalContent(tab){
  const box = qs("#authModalBox");
  const isLogin = tab !== "signup";
  box.innerHTML = `
    <button class="auth-modal-close" id="authModalClose" type="button" aria-label="Close">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18M6 6l12 12"/></svg>
    </button>
    <div class="auth-modal-note">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="flex-shrink:0;margin-top:1px;"><rect x="4" y="10" width="16" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>
      <span>${isLogin ? "Log in" : "Create a free account"} to continue to checkout — takes 10 seconds.</span>
    </div>
    <div class="auth-toggle">
      <button type="button" data-auth-tab="login" class="${isLogin?"active":""}">Log In</button>
      <button type="button" data-auth-tab="signup" class="${!isLogin?"active":""}">Sign Up</button>
    </div>
    ${isLogin ? `
    <h2 style="font-size:19px;margin-bottom:16px;">Welcome back</h2>
    <form id="authModalLoginForm" novalidate>
      <div class="auth-field"><label>Email address</label><input type="email" name="email" placeholder="you@email.com"></div>
      <div class="auth-field"><label>Password</label><input type="password" name="password" placeholder="••••••••"></div>
      <button type="submit" class="btn btn-primary" style="width:100%;justify-content:center;margin-top:6px;">Log In &amp; Checkout</button>
    </form>
    <p class="auth-switch">New here? <a href="#" data-auth-switch="signup">Create an account</a></p>
    ` : `
    <h2 style="font-size:19px;margin-bottom:16px;">Create your account</h2>
    <form id="authModalSignupForm" novalidate>
      <div class="auth-field"><label>Full name</label><input type="text" name="name" placeholder="Jane Appleseed"></div>
      <div class="auth-field"><label>Email address</label><input type="email" name="email" placeholder="you@email.com"></div>
      <div class="auth-field"><label>Password</label><input type="password" name="password" placeholder="At least 6 characters"></div>
      <button type="submit" class="btn btn-primary" style="width:100%;justify-content:center;margin-top:6px;">Sign Up &amp; Checkout</button>
    </form>
    <p class="auth-switch">Already have an account? <a href="#" data-auth-switch="login">Log in</a></p>
    `}`;
}

function openAuthModal(onSuccess){
  ensureAuthModal();
  authModalCallback = onSuccess;
  renderAuthModalContent("login");
  qs("#authModalOverlay").classList.add("show");
}
function closeAuthModal(){
  const o = qs("#authModalOverlay");
  if(o) o.classList.remove("show");
}
function completeAuth(name){
  isLoggedIn = true;
  currentUserName = name;
  closeAuthModal();
  toast(`Welcome, ${name}!`);
  if(typeof authModalCallback === "function"){
    const cb = authModalCallback;
    authModalCallback = null;
    cb();
  }
}
function handleCheckout(){
  if(isLoggedIn){ proceedToCheckout(); }
  else { openAuthModal(proceedToCheckout); }
}
function proceedToCheckout(){
  closeCart();
  toast(`You're all set, ${currentUserName || "friend"} — checkout isn't fully wired up in this preview yet.`);
}

/* ---------- Init ---------- */
document.addEventListener("DOMContentLoaded", ()=>{
  ensureDrawer();
  wireReveal();
  wireSearch();
  wireMobileNav();
  wireStaticButtons();
  updateBadges();
  if(qs("#productGrid")) initShopPage(window.SHOP_OPTS || {});
});
