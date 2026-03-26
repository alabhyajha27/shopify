/* ─── Product Data ──────────────────────────────── */
const products = [
    { id:1, title:"Artisan Ceramic Vase Set", category:"Home Décor", price:2499, was:3299, badge:"Sale", img:"https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=600&q=80", stars:5, reviews:128 },
    { id:2, title:"Natural Linen Table Runner", category:"Kitchen & Dining", price:899, was:null, badge:"New", img:"https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80", stars:4, reviews:76 },
    { id:3, title:"Handwoven Jute Basket", category:"Storage", price:1299, was:1599, badge:"Sale", img:"https://images.unsplash.com/photo-1533090161767-e6ffed986c88?w=600&q=80", stars:5, reviews:214 },
    { id:4, title:"Marble & Brass Coaster Set", category:"Kitchen & Dining", price:1799, was:null, badge:null, img:"https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80", stars:5, reviews:93 },
    { id:5, title:"Beeswax Pillar Candle Trio", category:"Ambiance", price:699, was:999, badge:"Sale", img:"https://images.unsplash.com/photo-1602028915047-37269d1a73f7?w=600&q=80", stars:4, reviews:55 },
    { id:6, title:"Terracotta Planter Collection", category:"Garden", price:1599, was:null, badge:"New", img:"https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600&q=80", stars:5, reviews:170 },
  ];
  
  let cart = [];
  
  /* ─── Render Products ───────────────────────────── */
  function renderProducts() {
    const grid = document.getElementById('productsGrid');
    if(!grid) return;
    grid.innerHTML = products.map(p => `
      <div class="product-card">
        <div class="product-img-wrap">
          <img src="${p.img}" alt="${p.title}" loading="lazy">
          ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
        </div>
        <div class="product-info">
          <p class="product-meta">${p.category}</p>
          <h3 class="product-title">${p.title}</h3>
          <div class="product-price-row">
            <span class="product-price">₹${p.price.toLocaleString()}</span>
            <button class="btn-cart" id="cartBtn-${p.id}" onclick="addToCart(${p.id})">Add to Cart</button>
          </div>
        </div>
      </div>
    `).join('');
  }
  
  /* ─── Cart Logic ────────────────────────────────── */
  window.addToCart = function(id) {
    const product = products.find(p => p.id === id);
    const existing = cart.find(c => c.id === id);
    if (existing) { existing.qty++; }
    else { cart.push({ ...product, qty: 1 }); }
  
    updateCartUI();
    const btn = document.getElementById(`cartBtn-${id}`);
    if (btn) {
      btn.textContent = '✓ Added';
      btn.classList.add('added');
      setTimeout(() => { btn.textContent = 'Add to Cart'; btn.classList.remove('added'); }, 1800);
    }
    showToast(`🛍️ ${product.title} added to cart`);
  }
  
  window.addHighlightToCart = function() {
    showToast('🛍️ Product added to cart');
    const countEl = document.getElementById('cartCount');
    countEl.textContent = parseInt(countEl.textContent) + 1;
  }
  
  function updateCartUI() {
    const count = cart.reduce((s, c) => s + c.qty, 0);
    document.getElementById('cartCount').textContent = count;
    renderCartItems();
  }
  
  function renderCartItems() {
    const el = document.getElementById('cartItems');
    const footer = document.getElementById('cartFooter');
    if (!cart.length) {
      el.innerHTML = '<p class="cart-empty">Your cart is empty.</p>';
      footer.style.display = 'none';
      return;
    }
    footer.style.display = 'block';
    el.innerHTML = cart.map(item => `
      <div class="cart-item">
        <img src="${item.img}" alt="${item.title}">
        <div class="cart-item-info">
          <p class="cart-item-title">${item.title}</p>
          <p class="cart-item-price">₹${(item.price * item.qty).toLocaleString()}</p>
        </div>
        <button onclick="removeFromCart(${item.id})">×</button>
      </div>
    `).join('');
    const total = cart.reduce((s, c) => s + c.price * c.qty, 0);
    document.getElementById('cartTotal').textContent = `₹${total.toLocaleString()}`;
  }
  
  window.removeFromCart = function(id) {
    cart = cart.filter(c => c.id !== id);
    updateCartUI();
  }
  
  /* ─── UI Interactions ───────────────────────────── */
  document.getElementById('cartBtn').addEventListener('click', () => {
    document.getElementById('cartDrawer').classList.add('open');
    document.getElementById('cartOverlay').classList.add('open');
  });
  
  window.closeCart = function() {
    document.getElementById('cartDrawer').classList.remove('open');
    document.getElementById('cartOverlay').classList.remove('open');
  }
  
  document.getElementById('hamburger').addEventListener('click', () => {
    document.getElementById('mobileMenu').classList.toggle('open');
  });
  
  let toastTimer;
  window.showToast = function(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2800);
  }
  
  window.subscribeNewsletter = function(e) {
    e.preventDefault();
    showToast(`✉️ Subscribed successfully!`);
    e.target.reset();
  }
  
  /* ─── Init ───────────────────────────────────────── */
  renderProducts();