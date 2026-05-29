/* ═════════════════════════════════════════════════
   VILLEMATIC — app.js  (Full Vanilla JS)
   The City of POVs · Circa 2022
   ═════════════════════════════════════════════════ */

// ─── Mock Database ──────────────────────────────────────────────────────────
const DB = {
  products: [
    {
      id: 1, name: 'Midnight Obsidian Cape', category: 'Cape',
      description: 'A dramatic, floor-length flowing cape crafted from premium matte obsidian fabric with a rich silk lining. Perfect for making an entrance.',
      price: 120.00, stock: 3,
      badge: 'Limited',
      image: 'file:///C:/Users/Yvan/.gemini/antigravity/brain/c116110e-f1cc-4c0a-8003-98f97e98fa9c/obsidian_cape_1780009593496.png',
      colors: ['#111', '#222', '#333'],
      sizes: ['XS','S','M','L','XL'],
    },
    {
      id: 2, name: 'Neon Cyber T-Shirt', category: 'T-Shirt',
      description: 'High-quality 100% Egyptian cotton tee with luminous cyberpunk circuit-board prints. Subtle glow effect under UV light.',
      price: 35.00, stock: 15,
      badge: 'Best Seller',
      image: 'file:///C:/Users/Yvan/.gemini/antigravity/brain/c116110e-f1cc-4c0a-8003-98f97e98fa9c/cyber_tshirt_1780009620852.png',
      colors: ['#000', '#1a1a1a', '#2a2a2a'],
      sizes: ['XS','S','M','L','XL','XXL'],
    },
    {
      id: 3, name: 'Athletic Vapor Shorts', category: 'Short',
      description: 'Ultra-breathable performance shorts with moisture-wicking fabric and a secure zip pocket. Engineered for elite comfort.',
      price: 45.00, stock: 1,
      badge: 'Almost Gone',
      image: 'file:///C:/Users/Yvan/.gemini/antigravity/brain/c116110e-f1cc-4c0a-8003-98f97e98fa9c/vapor_shorts_1780009637311.png',
      colors: ['#111', '#333', '#555'],
      sizes: ['XS','S','M','L','XL'],
    },
  ],

  reviews: [
    { id: 1, name: 'Marcus T.', rating: 5, text: 'Absolutely obsessed with the cape! The silk lining feels luxurious and delivery was right on time. Will definitely order again.', date: '2026-05-20', avatar: 'M', product: 'Midnight Obsidian Cape' },
    { id: 2, name: 'Sophia R.', rating: 5, text: 'The cyber t-shirt is everything — quality is unmatched and the UV glow effect is genuinely stunning. Got so many compliments!', date: '2026-05-15', avatar: 'S', product: 'Neon Cyber T-Shirt' },
    { id: 3, name: 'James K.', rating: 4, text: 'Shorts are comfortable and look great. Packaging was super professional. Took exactly 30 hours to arrive — fast!', date: '2026-05-10', avatar: 'J', product: 'Athletic Vapor Shorts' },
    { id: 4, name: 'Aisha M.', rating: 5, text: 'Customer service is top-notch. Had a size query and they responded in minutes. The product itself is premium quality.', date: '2026-05-08', avatar: 'A', product: 'Neon Cyber T-Shirt' },
    { id: 5, name: 'Leo P.', rating: 4, text: 'Fantastic cape. The fabric weight is perfect — not too heavy, not too light. Very happy with the purchase overall.', date: '2026-05-02', avatar: 'L', product: 'Midnight Obsidian Cape' },
    { id: 6, name: 'Nadia C.', rating: 5, text: 'Ordered two t-shirts and a cape. Everything arrived beautifully packaged and exactly as described. 10/10 experience!', date: '2026-04-28', avatar: 'N', product: 'Various' },
  ],

  // Simulated account store
  account: null,
};

// ─── App State ──────────────────────────────────────────────────────────────
const state = {
  cart: [],
  currentOrder: null,
  pendingReviewRating: 0,
  postOrderRating: 0,
  activeCategory: 'All',
  searchQuery: '',
  countdownInterval: null,
};

// ─── DOM Refs ──────────────────────────────────────────────────────────────
const $ = id => document.getElementById(id);
const $$ = sel => document.querySelectorAll(sel);

// ─── Init ──────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initCart();
  initSearch();
  initCategoryFilters();
  initReviews();
  initScrollReveal();
  initMobileMenu();
  initQuickView();
  initNavbarScroll();
  initBgLogo();
  initPaymentModal();
  initAccountModal();

  setTimeout(renderProducts, 600);
});

// ─── Background logo tiles ───────────────────────────────────────────────────
function initBgLogo() {
  const pattern = document.getElementById('bg-logo-pattern');
  if (!pattern) return;
  const frag = document.createDocumentFragment();
  for (let i = 0; i < 200; i++) {
    const img = document.createElement('img');
    img.src = 'assets/images/villematic_logo.jpg';
    img.alt = '';
    img.draggable = false;
    frag.appendChild(img);
  }
  pattern.appendChild(frag);
}

// ─── Navbar scroll ───────────────────────────────────────────────────────────
function initNavbarScroll() {
  const navbar = document.getElementById('navbar');
  let last = 0;
  window.addEventListener('scroll', () => {
    const pct = window.scrollY / (document.body.scrollHeight - window.innerHeight);
    if (Math.abs(pct - last) < 0.01) return;
    last = pct;
    navbar.classList.toggle('scrolled-dark', pct > 0.40);
  }, { passive: true });
}

// ─── Navigation ──────────────────────────────────────────────────────────────
function showSection(section) {
  $('view-shop').classList.toggle('hidden', section !== 'shop');
  $('view-tracking').classList.toggle('hidden', section !== 'tracking');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function scrollToProducts() {
  $('products-section').scrollIntoView({ behavior: 'smooth' });
}

function scrollToReviews() {
  if ($('view-shop').classList.contains('hidden')) showSection('shop');
  setTimeout(() => $('reviews-section').scrollIntoView({ behavior: 'smooth' }), 100);
}

function initNav() {
  $('btn-back-shop').addEventListener('click', () => showSection('shop'));
  $('nav-account-btn').addEventListener('click', openAccountModal);
}

function initMobileMenu() {
  $('mobile-menu-btn').addEventListener('click', () => {
    $('mobile-menu').classList.toggle('open');
  });
}

function closeMobileMenu() {
  $('mobile-menu').classList.remove('open');
}

// ─── Cart ─────────────────────────────────────────────────────────────────────
function initCart() {
  $('cart-toggle').addEventListener('click', openCart);
  $('close-cart').addEventListener('click', closeCart);
  $('overlay').addEventListener('click', closeCartAndModals);
  $('btn-checkout').addEventListener('click', () => {
    if (state.cart.length === 0) return;
    closeCart();
    openPaymentModal();
  });
}

function openCart() {
  $('cart-sidebar').classList.add('open');
  $('overlay').classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  $('cart-sidebar').classList.remove('open');
  $('overlay').classList.add('hidden');
  document.body.style.overflow = '';
}

function closeCartAndModals() {
  closeCart();
  closePaymentModal();
  closeAccountModal();
  $('quick-view-modal').classList.add('hidden');
}

function addToCart(productId, size = 'M') {
  const product = DB.products.find(p => p.id === productId);
  if (!product || product.stock <= 0) return;

  const existing = state.cart.find(i => i.product.id === productId && i.size === size);
  const currentQty = existing ? existing.quantity : 0;

  if (currentQty >= product.stock) {
    showToast('⚠️', 'Stock Limit', `Only ${product.stock} available.`);
    return;
  }

  if (existing) {
    existing.quantity += 1;
  } else {
    state.cart.push({ product, quantity: 1, size });
  }

  updateCartUI();
  setTimeout(openCart, 50);
  showToast('🛒', 'Added to Cart', `${product.name} (${size})`);
}

function removeFromCart(productId, size) {
  state.cart = state.cart.filter(i => !(i.product.id === productId && i.size === size));
  updateCartUI();
}

function changeQty(productId, size, delta) {
  const item = state.cart.find(i => i.product.id === productId && i.size === size);
  if (!item) return;
  item.quantity = Math.max(1, Math.min(item.product.stock, item.quantity + delta));
  updateCartUI();
}

function updateCartUI() {
  const total = state.cart.reduce((s, i) => s + i.product.price * i.quantity, 0);
  const count = state.cart.reduce((s, i) => s + i.quantity, 0);

  $('cart-count').textContent = count;
  $('cart-item-count-label').textContent = `${count} item${count !== 1 ? 's' : ''}`;
  $('cart-total').textContent = `$${total.toFixed(2)}`;

  const badge = $('cart-badge');
  badge.classList.toggle('hidden', count === 0);
  badge.textContent = count;

  const itemsEl = $('cart-items');
  const emptyMsg = $('empty-cart-msg');
  const checkoutBtn = $('btn-checkout');

  Array.from(itemsEl.children).forEach(c => { if (c !== emptyMsg) c.remove(); });

  if (state.cart.length === 0) {
    emptyMsg.classList.remove('hidden');
    checkoutBtn.disabled = true;
    return;
  }

  emptyMsg.classList.add('hidden');
  checkoutBtn.disabled = false;

  state.cart.forEach(item => {
    const div = document.createElement('div');
    div.className = 'glass-dark rounded-2xl p-4 border border-white/8 flex gap-3';
    div.innerHTML = `
      <div class="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 bg-black">
        <img src="${item.product.image}" alt="${item.product.name}" class="w-full h-full object-cover"
          onerror="this.parentElement.innerHTML='<div class=\\'w-full h-full flex items-center justify-center text-2xl\\'>👕</div>'">
      </div>
      <div class="flex-grow min-w-0">
        <div class="font-bold text-white text-sm truncate" style="font-family:'Bebas Neue',sans-serif;letter-spacing:0.05em">${item.product.name}</div>
        <div class="text-xs text-gray-500 mt-0.5" style="font-family:'Inter',sans-serif">Size: ${item.size}</div>
        <div class="flex items-center gap-2 mt-2">
          <button onclick="changeQty(${item.product.id},'${item.size}',-1)"
            class="w-6 h-6 rounded-lg border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-white/30 transition-all text-sm">−</button>
          <span class="font-bold text-white text-sm min-w-[1.5rem] text-center">${item.quantity}</span>
          <button onclick="changeQty(${item.product.id},'${item.size}',1)"
            class="w-6 h-6 rounded-lg border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-white/30 transition-all text-sm">+</button>
        </div>
      </div>
      <div class="flex flex-col items-end justify-between flex-shrink-0">
        <button onclick="removeFromCart(${item.product.id},'${item.size}')"
          class="text-gray-600 hover:text-white transition-colors">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
          </svg>
        </button>
        <div class="font-bold text-white text-sm" style="font-family:'Bebas Neue',sans-serif">$${(item.product.price * item.quantity).toFixed(2)}</div>
      </div>
    `;
    itemsEl.insertBefore(div, emptyMsg);
  });
}

// ─── Products ─────────────────────────────────────────────────────────────────
function initSearch() {
  $('search-input').addEventListener('input', e => {
    state.searchQuery = e.target.value.toLowerCase();
    renderProducts();
  });
}

function initCategoryFilters() {
  $$('#category-filters .cat-chip, #category-filters .cat-chip-dark').forEach(btn => {
    btn.addEventListener('click', () => {
      $$('#category-filters .cat-chip, #category-filters .cat-chip-dark').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.activeCategory = btn.dataset.cat;
      renderProducts();
    });
  });
}

function getCategoryEmoji(cat) {
  return { 'Cape': '🧥', 'T-Shirt': '👕', 'Short': '🩳' }[cat] || '👗';
}

function renderProducts() {
  const container = $('products-container');
  const noProducts = $('no-products');

  const filtered = DB.products.filter(p => {
    const matchCat = state.activeCategory === 'All' || p.category === state.activeCategory;
    const matchSearch = p.name.toLowerCase().includes(state.searchQuery) || p.category.toLowerCase().includes(state.searchQuery);
    return matchCat && matchSearch;
  });

  container.innerHTML = '';

  if (filtered.length === 0) {
    noProducts.classList.remove('hidden');
    return;
  }
  noProducts.classList.add('hidden');

  filtered.forEach((product, i) => {
    const isOOS = product.stock <= 0;
    const isLow = product.stock > 0 && product.stock <= 3;

    const card = document.createElement('div');
    card.className = 'product-card rounded-3xl overflow-hidden border border-white/8 reveal';
    card.style.background = 'rgba(255,255,255,0.04)';
    card.style.animationDelay = `${i * 0.1}s`;

    const badgeColorClass = {
      'Limited':     'bg-white text-black',
      'Best Seller': 'bg-white text-black',
      'Almost Gone': 'bg-gray-300 text-black',
    }[product.badge] || 'bg-white/80 text-black';

    card.innerHTML = `
      <div class="relative h-64 overflow-hidden bg-black cursor-pointer" onclick="openQuickView(${product.id})">
        <img src="${product.image}" alt="${product.name}" class="card-image w-full h-full object-cover opacity-90"
          onerror="this.style.display='none'; this.nextElementSibling.style.display='flex'">
        <div class="w-full h-full items-center justify-center text-5xl absolute inset-0" style="display:none;background:#0d0d0d">${getCategoryEmoji(product.category)}</div>
        ${isOOS ? `<div class="absolute inset-0 bg-black/75 flex items-center justify-center"><span class="border border-white/20 text-white/80 text-sm font-bold px-5 py-2 rounded-full" style="font-family:'Bebas Neue',sans-serif;letter-spacing:0.15em">OUT OF STOCK</span></div>` : ''}
        <div class="absolute top-3 left-3">
          <span class="${badgeColorClass} text-xs font-bold px-3 py-1 rounded-full" style="font-family:'Bebas Neue',sans-serif;letter-spacing:0.1em">${product.badge}</span>
        </div>
        ${isLow && !isOOS ? `<div class="absolute top-3 right-3 bg-black/60 border border-white/20 text-white/70 rounded-full px-3 py-1 text-xs font-bold">Only ${product.stock} left</div>` : ''}
        <div class="quick-actions absolute inset-0 flex items-end justify-center pb-4" style="background:linear-gradient(to top,rgba(0,0,0,0.75),transparent)">
          <span class="bg-white text-black text-xs font-bold px-5 py-2 rounded-full" style="font-family:'Bebas Neue',sans-serif;letter-spacing:0.12em">QUICK VIEW</span>
        </div>
        <img src="assets/images/villematic_logo.jpg" alt="Villematic" class="card-logo-mark">
      </div>
      <div class="p-5">
        <div class="flex items-start justify-between mb-2">
          <div class="flex-grow min-w-0 pr-3">
            <p class="text-gray-500 text-xs font-bold uppercase tracking-[0.3em] mb-1" style="font-family:'Inter',sans-serif">${product.category}</p>
            <h3 class="text-white font-bold leading-tight" style="font-family:'Bebas Neue',sans-serif;font-size:1.1rem;letter-spacing:0.05em">${product.name.toUpperCase()}</h3>
          </div>
          <div class="text-right flex-shrink-0">
            <div class="text-xl font-bold text-white" style="font-family:'Bebas Neue',sans-serif;letter-spacing:0.05em">$${product.price.toFixed(2)}</div>
          </div>
        </div>
        <p class="text-gray-600 text-xs leading-relaxed mb-4 line-clamp-2" style="font-family:'Inter',sans-serif">${product.description}</p>
        <div class="flex items-center gap-2 mb-4">
          ${product.colors.map(c => `<div class="w-4 h-4 rounded-full border border-white/20 cursor-pointer hover:scale-125 transition-transform" style="background:${c}"></div>`).join('')}
        </div>
        <div class="flex gap-2">
          <button
            class="flex-grow font-bold py-2.5 rounded-xl transition-all tap-target"
            style="font-family:'Bebas Neue',sans-serif;letter-spacing:0.1em;font-size:0.95rem"
            ${isOOS
              ? 'disabled style="background:#1a1a1a;color:#555;cursor:not-allowed;font-family:\'Bebas Neue\',sans-serif;letter-spacing:0.1em;font-size:0.95rem"'
              : `onclick="openQuickView(${product.id})" style="background:#fff;color:#000;font-family:'Bebas Neue',sans-serif;letter-spacing:0.1em;font-size:0.95rem"`
            }
          >${isOOS ? 'OUT OF STOCK' : 'ADD TO CART'}</button>
          <button onclick="openQuickView(${product.id})" class="w-10 h-10 tap-target rounded-xl border border-white/10 flex items-center justify-center text-gray-500 hover:text-white hover:border-white/30 transition-all" style="background:rgba(255,255,255,0.04)">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
          </button>
        </div>
      </div>
    `;
    container.appendChild(card);
  });

  observeReveal();
}

// ─── Quick View ───────────────────────────────────────────────────────────────
function initQuickView() {
  $('close-quick-view').addEventListener('click', () => {
    $('quick-view-modal').classList.add('hidden');
  });
}

function openQuickView(productId) {
  const product = DB.products.find(p => p.id === productId);
  if (!product) return;

  const isOOS = product.stock <= 0;
  let selectedSize = product.sizes[2] || product.sizes[0];

  $('quick-view-body').innerHTML = `
    <div class="flex flex-col sm:flex-row gap-5">
      <div class="w-full sm:w-48 h-48 rounded-2xl overflow-hidden bg-black flex-shrink-0">
        <img src="${product.image}" alt="${product.name}" class="w-full h-full object-cover" onerror="this.style.display='none'">
      </div>
      <div class="flex-grow">
        <p class="text-gray-500 text-xs font-bold uppercase tracking-[0.3em] mb-1" style="font-family:'Inter',sans-serif">${product.category}</p>
        <h3 class="text-white font-bold mb-2" style="font-family:'Bebas Neue',sans-serif;font-size:1.5rem;letter-spacing:0.06em">${product.name.toUpperCase()}</h3>
        <p class="text-gray-500 text-sm leading-relaxed mb-4" style="font-family:'Inter',sans-serif">${product.description}</p>
        <div class="text-white mb-4" style="font-family:'Bebas Neue',sans-serif;font-size:1.8rem;letter-spacing:0.06em">$${product.price.toFixed(2)}</div>
        <div class="mb-4">
          <p class="text-gray-500 text-xs font-bold uppercase tracking-[0.3em] mb-2" style="font-family:'Inter',sans-serif">Select Size</p>
          <div class="flex flex-wrap gap-2" id="qv-size-selector">
            ${product.sizes.map(s => `
              <button onclick="selectSize('${s}',this)" data-size="${s}"
                class="size-btn ${s === selectedSize ? 'bg-white text-black border-white' : 'border-white/15 text-gray-400 hover:border-white/40'} border rounded-lg px-3 py-1.5 transition-all tap-target"
                style="font-family:'Bebas Neue',sans-serif;letter-spacing:0.08em;font-size:0.8rem">${s}</button>
            `).join('')}
          </div>
        </div>
        <div class="flex items-center gap-2 mb-4">
          <div class="w-2 h-2 rounded-full ${isOOS ? 'bg-gray-700' : product.stock <= 3 ? 'bg-gray-400 animate-pulse' : 'bg-white'}"></div>
          <span class="text-gray-500 text-xs" style="font-family:'Inter',sans-serif">${isOOS ? 'Out of stock' : `${product.stock} in stock`}</span>
        </div>
        <button id="qv-add-btn" onclick="qvAddToCart(${product.id})" ${isOOS ? 'disabled' : ''}
          class="w-full py-3 px-6 rounded-xl font-bold transition-all tap-target"
          style="background:${isOOS ? '#1a1a1a' : '#fff'};color:${isOOS ? '#555' : '#000'};cursor:${isOOS ? 'not-allowed' : 'pointer'};font-family:'Bebas Neue',sans-serif;letter-spacing:0.12em;font-size:1rem">
          ${isOOS ? 'OUT OF STOCK' : 'ADD TO CART'}
        </button>
      </div>
    </div>
  `;

  window.__qvProductId = productId;
  window.__qvSize = selectedSize;
  $('quick-view-modal').classList.remove('hidden');
}

function selectSize(size, btn) {
  $$('#qv-size-selector .size-btn').forEach(b => {
    b.classList.remove('bg-white', 'text-black', 'border-white');
    b.classList.add('border-white/15', 'text-gray-400');
  });
  btn.classList.add('bg-white', 'text-black', 'border-white');
  btn.classList.remove('border-white/15', 'text-gray-400');
  window.__qvSize = size;
}

function qvAddToCart(productId) {
  addToCart(productId, window.__qvSize || 'M');
  $('quick-view-modal').classList.add('hidden');
}

// ─── Payment Modal ────────────────────────────────────────────────────────────
function initPaymentModal() {
  $('close-payment-modal').addEventListener('click', closePaymentModal);
  $('payment-overlay').addEventListener('click', closePaymentModal);
  $('btn-pay-now').addEventListener('click', processPayment);

  // Card number formatting
  $('card-number').addEventListener('input', e => {
    let v = e.target.value.replace(/\D/g,'').substring(0,16);
    e.target.value = v.replace(/(.{4})/g,'$1 ').trim();
  });

  // Expiry formatting
  $('card-expiry').addEventListener('input', e => {
    let v = e.target.value.replace(/\D/g,'').substring(0,4);
    if (v.length > 2) v = v.substring(0,2) + '/' + v.substring(2);
    e.target.value = v;
  });

  // CVV — digits only
  $('card-cvv').addEventListener('input', e => {
    e.target.value = e.target.value.replace(/\D/g,'').substring(0,4);
  });
}

function openPaymentModal() {
  // Fill order summary in modal
  const total = state.cart.reduce((s, i) => s + i.product.price * i.quantity, 0);
  const count = state.cart.reduce((s, i) => s + i.quantity, 0);
  $('pay-summary-count').textContent = `${count} item${count !== 1 ? 's' : ''}`;
  $('pay-summary-total').textContent = `$${total.toFixed(2)}`;
  $('pay-btn-total').textContent = `$${total.toFixed(2)}`;

  // Pre-fill email if account exists
  if (DB.account) {
    $('pay-email').value = DB.account.email;
    $('pay-name').value = DB.account.name;
  }

  // Reset payment form state
  $('payment-step-form').classList.remove('hidden');
  $('payment-step-processing').classList.add('hidden');
  $('payment-step-success').classList.add('hidden');
  $('pay-error').classList.add('hidden');
  $('btn-pay-now').disabled = false;
  $('btn-pay-now').textContent = 'PAY NOW';

  $('payment-modal').classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closePaymentModal() {
  $('payment-modal').classList.add('hidden');
  document.body.style.overflow = '';
}

function processPayment() {
  // Validate fields
  const name    = $('pay-name').value.trim();
  const email   = $('pay-email').value.trim();
  const cardNum = $('card-number').value.replace(/\s/g,'');
  const expiry  = $('card-expiry').value.trim();
  const cvv     = $('card-cvv').value.trim();

  const errEl = $('pay-error');
  errEl.classList.add('hidden');

  if (!name)                       return showPayError('Please enter the name on card.');
  if (!email || !email.includes('@')) return showPayError('Please enter a valid email address.');
  if (cardNum.length < 13)         return showPayError('Please enter a valid card number.');
  if (!expiry.match(/^\d{2}\/\d{2}$/)) return showPayError('Expiry must be MM/YY format.');
  if (cvv.length < 3)              return showPayError('CVV must be 3–4 digits.');

  // Show processing animation
  $('payment-step-form').classList.add('hidden');
  $('payment-step-processing').classList.remove('hidden');

  setTimeout(() => {
    // Atomic stock check & decrement
    let failedItems = [];
    state.cart.forEach(item => {
      const dbProduct = DB.products.find(p => p.id === item.product.id);
      if (dbProduct.stock < item.quantity) failedItems.push(dbProduct.name);
    });

    if (failedItems.length > 0) {
      $('payment-step-processing').classList.add('hidden');
      $('payment-step-form').classList.remove('hidden');
      showPayError(`Sorry — "${failedItems[0]}" just sold out. Please remove it from your cart.`);
      renderProducts();
      return;
    }

    state.cart.forEach(item => {
      const dbProduct = DB.products.find(p => p.id === item.product.id);
      dbProduct.stock -= item.quantity;
    });

    const total = state.cart.reduce((s, i) => s + i.product.price * i.quantity, 0);
    const eta = new Date(Date.now() + 36 * 3600 * 1000);

    state.currentOrder = {
      id: Math.floor(Math.random() * 900000 + 100000),
      trackingNum: generateTrackingNumber(),
      email,
      name,
      items: [...state.cart],
      total,
      createdAt: new Date(),
      eta,
    };

    // Reset cart
    state.cart = [];
    updateCartUI();
    renderProducts();

    // Success screen inside modal
    $('payment-step-processing').classList.add('hidden');
    $('payment-step-success').classList.remove('hidden');
    $('pay-success-order-id').textContent = '#' + state.currentOrder.id;
    $('pay-success-tracking').textContent = state.currentOrder.trackingNum;

    $('nav-track-btn').classList.remove('hidden');
    $('mobile-track-btn').classList.remove('hidden');

    // Auto-open tracking after 2.5 s
    setTimeout(() => {
      closePaymentModal();
      showTrackingDashboard(state.currentOrder);
    }, 2500);

  }, 2200);
}

function showPayError(msg) {
  const el = $('pay-error');
  el.textContent = msg;
  el.classList.remove('hidden');
}

function generateTrackingNumber() {
  return 'VLM' + Math.random().toString(36).substring(2, 10).toUpperCase();
}

// ─── Tracking Dashboard ───────────────────────────────────────────────────────
function showTrackingDashboard(order) {
  showSection('tracking');

  $('track-order-id').textContent   = '#' + order.id;
  $('track-num').textContent        = order.trackingNum;
  $('track-email').textContent      = order.email;
  $('track-total').textContent      = `$${order.total.toFixed(2)}`;
  $('track-eta').textContent        = order.eta.toLocaleDateString('en-US', { weekday:'long', month:'short', day:'numeric', hour:'2-digit', minute:'2-digit' });

  // Order items
  const itemsEl = $('track-order-items');
  itemsEl.innerHTML = order.items.map(i => `
    <div class="flex items-center justify-between py-3 border-b border-white/5 last:border-0">
      <div class="flex items-center gap-3">
        <div class="w-12 h-12 rounded-xl overflow-hidden bg-black flex-shrink-0">
          <img src="${i.product.image}" class="w-full h-full object-cover"
            onerror="this.parentElement.innerHTML='<div class=\\'w-full h-full flex items-center justify-center text-lg\\'>👕</div>'">
        </div>
        <div>
          <div class="font-semibold text-white text-sm" style="font-family:'Bebas Neue',sans-serif;letter-spacing:0.05em">${i.product.name}</div>
          <div class="text-xs text-gray-500 mt-0.5" style="font-family:'Inter',sans-serif">×${i.quantity} · Size ${i.size}</div>
        </div>
      </div>
      <div class="font-bold text-white text-sm" style="font-family:'Bebas Neue',sans-serif">$${(i.product.price * i.quantity).toFixed(2)}</div>
    </div>
  `).join('');

  startCountdown(order.eta);
  initPostOrderRating();

  // Show account section only if not already registered
  const acctSection = $('post-purchase-signup');
  if (DB.account) {
    acctSection.innerHTML = `
      <div class="flex flex-col items-center justify-center py-6 text-center gap-3">
        <div class="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center text-2xl">✅</div>
        <div>
          <h3 class="font-display text-xl text-white tracking-wide">Welcome back, ${DB.account.name}!</h3>
          <p class="text-gray-400 text-sm mt-1" style="font-family:'Inter',sans-serif">Your order is linked to your account.</p>
        </div>
      </div>`;
  } else {
    $('signup-email').textContent = order.email;
    $('btn-claim-account').onclick = handleClaimAccount;
  }
}

function startCountdown(eta) {
  if (state.countdownInterval) clearInterval(state.countdownInterval);

  const phases = [
    { label: 'Order Placed',  desc: 'Confirmed',       icon: '📦', hoursStart: 0  },
    { label: 'Packaging',     desc: 'Being prepared',  icon: '🏭', hoursStart: 2  },
    { label: 'Dispatched',    desc: 'Left warehouse',  icon: '🚚', hoursStart: 12 },
    { label: 'In Transit',    desc: 'On the way',      icon: '🛣️', hoursStart: 24 },
    { label: 'Delivered',     desc: 'Arrived!',        icon: '🏠', hoursStart: 36 },
  ];

  function tick() {
    const now       = Date.now();
    const remaining = eta - now;
    const elapsed   = Math.max(0, 36 * 3600000 - Math.max(remaining, 0));
    const elapsedH  = elapsed / 3600000;

    if (remaining <= 0) {
      $('countdown-timer').textContent = 'DELIVERED ✅';
      $('countdown-timer').className = 'font-display text-3xl text-white tracking-widest mt-1';
      renderStepper(phases, phases.length - 1);
      clearInterval(state.countdownInterval);
      return;
    }

    const h = Math.floor(remaining / 3600000);
    const m = Math.floor((remaining % 3600000) / 60000);
    const s = Math.floor((remaining % 60000) / 1000);
    $('countdown-timer').textContent = `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;

    let activePhase = 0;
    for (let i = phases.length - 1; i >= 0; i--) {
      if (elapsedH >= phases[i].hoursStart) { activePhase = i; break; }
    }
    renderStepper(phases, activePhase);
  }

  tick();
  state.countdownInterval = setInterval(tick, 1000);
}

function renderStepper(phases, activeIdx) {
  const container   = $('steps-container');
  const fillMobile  = $('track-fill-mobile');
  const fillDesktop = $('track-fill-desktop');

  const pct = activeIdx === 0 ? 0 : Math.round((activeIdx / (phases.length - 1)) * 100);
  if (fillMobile)  fillMobile.style.height  = `${pct}%`;
  if (fillDesktop) fillDesktop.style.width  = `${pct}%`;

  container.innerHTML = phases.map((phase, i) => {
    const isComplete = i < activeIdx;
    const isActive   = i === activeIdx;

    return `
      <div class="flex md:flex-col items-center md:items-center gap-4 md:gap-3 py-3 md:py-0 relative z-10">
        <div class="step-dot w-10 h-10 rounded-full flex items-center justify-center text-lg flex-shrink-0 border-2 transition-all duration-500
          ${isComplete
            ? 'bg-white border-white text-black shadow-lg'
            : isActive
              ? 'bg-transparent border-white text-white active'
              : 'bg-transparent border-white/20 text-gray-600'}">
          ${isComplete ? '✓' : phase.icon}
        </div>
        <div class="md:text-center">
          <div class="font-bold text-sm ${isComplete || isActive ? 'text-white' : 'text-gray-600'}" style="font-family:'Bebas Neue',sans-serif;letter-spacing:0.06em">${phase.label}</div>
          <div class="text-xs ${isActive ? 'text-gray-300' : 'text-gray-600'}" style="font-family:'Inter',sans-serif">${phase.desc}</div>
        </div>
      </div>
    `;
  }).join('');
}

// ─── Account Claim (post-purchase) ───────────────────────────────────────────
function handleClaimAccount() {
  const pwd = $('signup-password').value;
  if (pwd.length < 6) {
    showToast('⚠️', 'Weak Password', 'Use at least 6 characters.');
    return;
  }

  $('btn-claim-account').textContent = 'Creating Account…';
  $('btn-claim-account').disabled = true;

  setTimeout(() => {
    DB.account = {
      name: state.currentOrder.name || state.currentOrder.email.split('@')[0],
      email: state.currentOrder.email,
      password: pwd,
      orders: [state.currentOrder],
    };

    $('post-purchase-signup').innerHTML = `
      <div class="flex flex-col items-center justify-center py-6 text-center gap-3">
        <div class="w-14 h-14 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-2xl">✅</div>
        <div>
          <h3 class="font-display text-xl text-white tracking-wide">ACCOUNT ACTIVATED!</h3>
          <p class="text-gray-400 text-sm mt-1" style="font-family:'Inter',sans-serif">You can now track all future orders from your account.</p>
        </div>
      </div>`;

    $('nav-account-btn').innerHTML = `<span class="w-6 h-6 rounded-full bg-white/15 flex items-center justify-center text-xs font-bold mr-1.5">${DB.account.name[0].toUpperCase()}</span> My Account`;
    showToast('🎉', 'Account Created!', 'Your orders are now secured.');
  }, 1500);
}

// ─── Account Modal ────────────────────────────────────────────────────────────
function initAccountModal() {
  $('close-account-modal').addEventListener('click', closeAccountModal);
  $('account-overlay').addEventListener('click', closeAccountModal);
  $('btn-login').addEventListener('click', handleLogin);
  $('btn-register').addEventListener('click', handleRegister);
  $('link-show-register').addEventListener('click', () => toggleAccountTab('register'));
  $('link-show-login').addEventListener('click', ()  => toggleAccountTab('login'));
}

function openAccountModal() {
  if (DB.account) {
    // Show account dashboard
    $('account-tab-login').classList.add('hidden');
    $('account-tab-register').classList.add('hidden');
    $('account-tab-dashboard').classList.remove('hidden');
    $('acc-name-display').textContent  = DB.account.name;
    $('acc-email-display').textContent = DB.account.email;
    $('acc-order-count').textContent   = DB.account.orders?.length || 0;
    // Render orders
    const ordersEl = $('acc-orders-list');
    if (DB.account.orders && DB.account.orders.length > 0) {
      ordersEl.innerHTML = DB.account.orders.map(o => `
        <div class="glass-dark rounded-xl p-4 border border-white/8 flex items-center justify-between gap-3 cursor-pointer hover:border-white/20 transition-all"
          onclick="showTrackingDashboard(window.__orders['${o.id}']); closeAccountModal();">
          <div>
            <div class="font-bold text-white text-sm" style="font-family:'Bebas Neue',sans-serif;letter-spacing:0.05em">#${o.id}</div>
            <div class="text-xs text-gray-500 mt-0.5" style="font-family:'Inter',sans-serif">${o.items.length} item${o.items.length > 1 ? 's' : ''} · $${o.total.toFixed(2)}</div>
          </div>
          <span class="text-xs font-bold px-3 py-1 rounded-full border border-white/20 text-gray-300" style="font-family:'Bebas Neue',sans-serif;letter-spacing:0.08em">TRACK →</span>
        </div>
      `).join('');
      // Store orders by id for click handler
      window.__orders = {};
      DB.account.orders.forEach(o => window.__orders[o.id] = o);
    } else {
      ordersEl.innerHTML = `<p class="text-gray-600 text-sm text-center py-4" style="font-family:'Inter',sans-serif">No orders yet.</p>`;
    }
    $('btn-logout').onclick = handleLogout;
  } else {
    toggleAccountTab('login');
  }
  $('account-modal').classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeAccountModal() {
  $('account-modal').classList.add('hidden');
  document.body.style.overflow = '';
}

function toggleAccountTab(tab) {
  $('account-tab-login').classList.toggle('hidden', tab !== 'login');
  $('account-tab-register').classList.toggle('hidden', tab !== 'register');
  $('account-tab-dashboard').classList.add('hidden');
  $('acc-login-error').classList.add('hidden');
  $('acc-reg-error').classList.add('hidden');
}

function handleLogin() {
  const email = $('login-email').value.trim();
  const pwd   = $('login-password').value;
  const err   = $('acc-login-error');
  err.classList.add('hidden');

  if (!email || !pwd) return showAccError(err, 'Please fill in all fields.');
  if (!DB.account)     return showAccError(err, 'No account found. Please register first.');
  if (DB.account.email !== email || DB.account.password !== pwd)
    return showAccError(err, 'Incorrect email or password.');

  closeAccountModal();
  $('nav-account-btn').innerHTML = `<span class="w-6 h-6 rounded-full bg-white/15 flex items-center justify-center text-xs font-bold mr-1.5">${DB.account.name[0].toUpperCase()}</span> My Account`;
  showToast('👋', `Welcome back, ${DB.account.name}!`, 'You are now logged in.');
}

function handleRegister() {
  const name  = $('reg-name').value.trim();
  const email = $('reg-email').value.trim();
  const pwd   = $('reg-password').value;
  const err   = $('acc-reg-error');
  err.classList.add('hidden');

  if (!name)                        return showAccError(err, 'Please enter your name.');
  if (!email || !email.includes('@')) return showAccError(err, 'Please enter a valid email.');
  if (pwd.length < 6)               return showAccError(err, 'Password must be at least 6 characters.');

  DB.account = { name, email, password: pwd, orders: [] };

  closeAccountModal();
  $('nav-account-btn').innerHTML = `<span class="w-6 h-6 rounded-full bg-white/15 flex items-center justify-center text-xs font-bold mr-1.5">${name[0].toUpperCase()}</span> My Account`;
  showToast('🎉', 'Account Created!', `Welcome to Villematic, ${name}!`);
}

function handleLogout() {
  closeAccountModal();
  $('nav-account-btn').innerHTML = 'Account';
  showToast('👋', 'Logged Out', 'See you next time!');
}

function showAccError(el, msg) {
  el.textContent = msg;
  el.classList.remove('hidden');
}

// ─── Reviews ──────────────────────────────────────────────────────────────────
function initReviews() {
  renderReviews();
  initStarInput('star-input', 'pendingReviewRating');
  $('btn-submit-review').addEventListener('click', submitReview);
}

function renderReviews() {
  const container = $('reviews-container');
  container.innerHTML = DB.reviews.map(r => buildReviewCard(r)).join('');
  updateRatingSummary();
}

function buildReviewCard(review) {
  const grayShades = ['#111','#1a1a1a','#222','#2a2a2a','#333'];
  const bg = grayShades[review.id % grayShades.length];
  const stars = '★'.repeat(review.rating) + '☆'.repeat(5 - review.rating);

  return `
    <div class="review-card rounded-2xl p-5 border border-white/8" style="background:rgba(255,255,255,0.04)">
      <div class="flex items-center gap-3 mb-3">
        <div class="w-10 h-10 rounded-full flex items-center justify-center font-bold text-white text-sm flex-shrink-0 border border-white/15"
          style="background:${bg};font-family:'Bebas Neue',sans-serif;font-size:1rem;letter-spacing:0.05em">${review.avatar}</div>
        <div class="flex-grow min-w-0">
          <div class="font-bold text-white text-sm truncate" style="font-family:'Inter',sans-serif">${review.name}</div>
          <div class="text-gray-600 text-xs" style="font-family:'Inter',sans-serif">${review.product} · ${review.date}</div>
        </div>
        <div class="text-sm tracking-wider flex-shrink-0">
          <span style="color:#fff">${'★'.repeat(review.rating)}</span><span style="color:#333">${'★'.repeat(5-review.rating)}</span>
        </div>
      </div>
      <p class="text-gray-400 text-sm leading-relaxed" style="font-family:'Inter',sans-serif">"${review.text}"</p>
    </div>
  `;
}

function updateRatingSummary() {
  const total = DB.reviews.length;
  const avg   = DB.reviews.reduce((s, r) => s + r.rating, 0) / total;

  $('avg-rating-display').textContent  = avg.toFixed(1);
  $('avg-stars-display').innerHTML     = `<span style="color:#fff">${'★'.repeat(Math.round(avg))}</span><span style="color:#333">${'★'.repeat(5-Math.round(avg))}</span>`;
  $('review-count-display').textContent = `Based on ${total} review${total !== 1 ? 's' : ''}`;

  $('rating-bars').innerHTML = [5,4,3,2,1].map(star => {
    const count = DB.reviews.filter(r => r.rating === star).length;
    const pct   = total > 0 ? Math.round((count / total) * 100) : 0;
    return `
      <div class="flex items-center gap-2">
        <span class="text-gray-500 text-xs w-4 flex-shrink-0" style="font-family:'Inter',sans-serif">${star}★</span>
        <div class="flex-grow rounded-full h-1.5" style="background:#1a1a1a">
          <div class="h-1.5 rounded-full transition-all duration-700" style="width:${pct}%;background:#fff"></div>
        </div>
        <span class="text-gray-600 text-xs w-5 text-right flex-shrink-0" style="font-family:'Inter',sans-serif">${count}</span>
      </div>
    `;
  }).join('');
}

function initStarInput(containerId, stateKey) {
  const container = $(containerId);
  if (!container) return;
  const stars = container.querySelectorAll('.star-btn');
  stars.forEach(star => {
    const val = parseInt(star.dataset.val || 0);
    star.addEventListener('mouseover', () => {
      stars.forEach((s, i) => s.className = `star-btn ${i < val ? 'star-filled' : 'star-empty'}`);
    });
    star.addEventListener('mouseleave', () => {
      const cur = state[stateKey];
      stars.forEach((s, i) => s.className = `star-btn ${i < cur ? 'star-filled' : 'star-empty'}`);
    });
    star.addEventListener('click', () => {
      state[stateKey] = val;
      stars.forEach((s, i) => s.className = `star-btn ${i < val ? 'star-filled' : 'star-empty'}`);
    });
  });
}

function submitReview() {
  const name   = $('review-name').value.trim();
  const text   = $('review-text').value.trim();
  const rating = state.pendingReviewRating;
  const errEl  = $('review-error');

  if (!name)          return showError(errEl, 'Please enter your name.');
  if (!rating)        return showError(errEl, 'Please select a star rating.');
  if (text.length < 10) return showError(errEl, 'Write at least 10 characters.');

  errEl.classList.add('hidden');

  DB.reviews.unshift({
    id: DB.reviews.length + 1,
    name, rating, text,
    date: new Date().toISOString().split('T')[0],
    avatar: name[0].toUpperCase(),
    product: 'General',
  });

  renderReviews();
  $('review-name').value = '';
  $('review-text').value = '';
  state.pendingReviewRating = 0;
  $$('#star-input .star-btn').forEach(s => s.className = 'star-btn star-empty');
  showToast('✓', 'Review Posted!', 'Thank you for your feedback!');
  $('reviews-section').scrollIntoView({ behavior: 'smooth' });
}

function showError(el, msg) {
  el.textContent = msg;
  el.classList.remove('hidden');
}

// ─── Post-order rating ────────────────────────────────────────────────────────
function initPostOrderRating() {
  const container = $('post-order-stars');
  if (!container) return;

  const stars = container.querySelectorAll('.star-btn');
  stars.forEach(star => {
    const val = parseInt(star.dataset.poval);
    star.addEventListener('mouseover', () => {
      stars.forEach((s, i) => s.className = `star-btn text-2xl ${i < val ? 'star-filled' : 'star-empty'}`);
    });
    star.addEventListener('mouseleave', () => {
      const cur = state.postOrderRating;
      stars.forEach((s, i) => s.className = `star-btn text-2xl ${i < cur ? 'star-filled' : 'star-empty'}`);
    });
    star.addEventListener('click', () => {
      state.postOrderRating = val;
      stars.forEach((s, i) => s.className = `star-btn text-2xl ${i < val ? 'star-filled' : 'star-empty'}`);
    });
  });

  $('btn-post-order-review').onclick = () => {
    const rating = state.postOrderRating;
    const text   = $('post-order-review-text').value.trim();
    const name   = (state.currentOrder?.name || state.currentOrder?.email.split('@')[0] || 'Customer');

    if (!rating)       return showToast('!', 'No Rating', 'Click a star to rate.');
    if (text.length < 5) return showToast('!', 'Too Short', 'Write a short review first.');

    DB.reviews.unshift({
      id: DB.reviews.length + 1,
      name: name.charAt(0).toUpperCase() + name.slice(1),
      rating, text,
      date: new Date().toISOString().split('T')[0],
      avatar: name[0].toUpperCase(),
      product: state.currentOrder?.items[0]?.product?.name || 'Recent Purchase',
    });

    showToast('✓', 'Review Submitted!', 'Your review is now live for all customers.');
    $('btn-post-order-review').closest('.glass-dark').innerHTML = `
      <div class="flex flex-col items-center justify-center py-6 text-center gap-3">
        <div class="font-display text-4xl text-white tracking-widest">★★★★★</div>
        <h3 class="font-display text-xl text-white tracking-wide">THANK YOU!</h3>
        <p class="text-gray-500 text-sm" style="font-family:'Inter',sans-serif">Your review helps others make better choices.</p>
      </div>`;
  };
}

// ─── Toast ────────────────────────────────────────────────────────────────────
let toastTimeout;
function showToast(icon, title, msg) {
  $('toast-icon').textContent  = icon;
  $('toast-title').textContent = title;
  $('toast-msg').textContent   = msg;
  clearTimeout(toastTimeout);
  $('toast').classList.add('show');
  toastTimeout = setTimeout(() => $('toast').classList.remove('show'), 3500);
}

// ─── Scroll Reveal ────────────────────────────────────────────────────────────
function initScrollReveal() { observeReveal(); }

function observeReveal() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(el => {
      if (el.isIntersecting) {
        el.target.classList.add('visible');
        observer.unobserve(el.target);
      }
    });
  }, { threshold: 0.1 });
  $$('.reveal').forEach(el => observer.observe(el));
}
