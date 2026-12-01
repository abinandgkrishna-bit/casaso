/* ==========================================================================
   CASASO // 004 — Storefront State, Carousel, Wishlist, Filtering & Cart
   ========================================================================== */

const PRODUCTS = [
  {
    id: 'tns-01',
    sku: 'CSO-04-01',
    title: 'APEX 3L STORM SHELL',
    category: 'outerwear',
    categoryLabel: 'OUTERWEAR',
    price: 480,
    mrp: 600,
    ratingScore: 4.9,
    reviews: 142,
    badge: '20% OFF',
    image: 'assets/jacket-01.jpg',
    fabric: '3L MICRO-POROUS NYLON',
    weight: '490 G',
    rating: '28,000 MM HYDROSTATIC',
    seam: '14MM ULTRASONIC WELD',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'OBSIDIAN', hex: '#141416', filter: 'none' },
      { name: 'CONCRETE', hex: '#5d6066', filter: 'brightness(1.18) contrast(0.92)' },
      { name: 'OXIDE', hex: '#b8461c', filter: 'sepia(0.35) saturate(1.4) hue-rotate(-18deg)' },
    ],
    desc: 'Ultrasonically seam-welded 3-layer storm parka with articulated 18-degree pre-bent sleeves, storm-hood tension lock, and waterproof YKK AquaGuard® zips.',
  },
  {
    id: 'tns-02',
    sku: 'CSO-04-02',
    title: 'KINETIC PLEAT CARGO',
    category: 'trousers',
    categoryLabel: 'CARGO PANTS',
    price: 340,
    mrp: 410,
    ratingScore: 4.8,
    reviews: 98,
    badge: '17% OFF',
    image: 'assets/pants-01.jpg',
    fabric: '260GSM CORDURA® RIPSTOP',
    weight: '520 G',
    rating: '85,000+ ABRASION CYCLES',
    seam: 'TRIPLE-NEEDLE CHAINSTITCH',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'CHARCOAL', hex: '#232428', filter: 'none' },
      { name: 'OBSIDIAN', hex: '#0d0d0f', filter: 'brightness(0.86) contrast(1.12)' },
      { name: 'ASH', hex: '#7c7f85', filter: 'brightness(1.24) saturate(0.75)' },
    ],
    desc: 'Articulated knee-pleat trousers engineered from 2-way stretch Cordura® ripstop with integrated Fidlock® V-buckle belt and concealed thigh utility pockets.',
  },
  {
    id: 'tns-03',
    sku: 'CSO-04-03',
    title: 'MONOLITH 580GSM HOODIE',
    category: 'knit',
    categoryLabel: 'HOODIES',
    price: 260,
    mrp: 320,
    ratingScore: 4.9,
    reviews: 215,
    badge: '19% OFF',
    image: 'assets/hoodie-01.jpg',
    fabric: '580GSM RAW LOOPBACK',
    weight: '940 G',
    rating: 'CLASS IV THERMAL',
    seam: 'EXPOSED REVERSE FLATLOCK',
    sizes: ['S', 'M', 'L'],
    colors: [
      { name: 'WASHED SLATE', hex: '#34363b', filter: 'none' },
      { name: 'PITCH BLACK', hex: '#0f0f11', filter: 'brightness(0.82) contrast(1.12)' },
      { name: 'BONE', hex: '#bfbba8', filter: 'brightness(1.3) saturate(0.65)' },
    ],
    desc: 'Architectural boxy-fit heavyweight hoodie cut from custom-milled 580GSM organic cotton loopback, featuring a structured double-layer hood and raw-edge panelling.',
  },
  {
    id: 'tns-04',
    sku: 'CSO-04-04',
    title: 'MODULAR DYNEEMA® RIG VEST',
    category: 'carry',
    categoryLabel: 'VESTS & BAGS',
    price: 310,
    mrp: 375,
    ratingScore: 4.7,
    reviews: 76,
    badge: '17% OFF',
    image: 'assets/vest-01.jpg',
    fabric: 'CRINKLED NYLON + DYNEEMA®',
    weight: '380 G',
    rating: '15X STEEL TENSILE',
    seam: 'BAR-TACKED MOLLE GRID',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'OBSIDIAN', hex: '#141416', filter: 'none' },
      { name: 'VOLT TRIM', hex: '#b6d92c', filter: 'contrast(1.08) saturate(1.25)' },
    ],
    desc: 'Multi-axis chest rig vest combining crinkled ballistic nylon with anodized gunmetal buckles, detachable utility pouches, and high-visibility paracord pulls.',
  },
  {
    id: 'tns-05',
    sku: 'CSO-04-05',
    title: 'STRATA LONG TRENCH ANORAK',
    category: 'outerwear',
    categoryLabel: 'OUTERWEAR',
    price: 540,
    mrp: 650,
    ratingScore: 4.9,
    reviews: 64,
    badge: '17% OFF',
    image: 'assets/hero-shell.jpg',
    fabric: '3L LAMINATED TAFFETA',
    weight: '610 G',
    rating: '24,000 MM HYDROSTATIC',
    seam: 'LASER-CUT + HEAT-WELDED',
    sizes: ['M', 'L', 'XL'],
    colors: [
      { name: 'OBSIDIAN', hex: '#141416', filter: 'none' },
      { name: 'CONCRETE', hex: '#5d6066', filter: 'brightness(1.2) contrast(0.95)' },
    ],
    desc: 'Elongated brutalist storm coat with oversized magnetic storm flap, concealed underarm laser-perforated vents, and internal shoulder carry sling.',
  },
  {
    id: 'tns-06',
    sku: 'CSO-04-06',
    title: 'VECTOR CARBON SLING 04',
    category: 'carry',
    categoryLabel: 'VESTS & BAGS',
    price: 215,
    mrp: 260,
    ratingScore: 4.8,
    reviews: 119,
    badge: '17% OFF',
    image: 'assets/vest-01.jpg',
    fabric: 'DCF CARBON COMPOSITE',
    weight: '240 G',
    rating: '100% WATERPROOF',
    seam: 'BONDED COMPOSITE LAMINATE',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'CARBON', hex: '#1c1d21', filter: 'contrast(1.1) brightness(0.92)' },
      { name: 'OXIDE', hex: '#b8461c', filter: 'sepia(0.35) saturate(1.35) hue-rotate(-18deg)' },
    ],
    desc: 'Featherweight asymmetric crossbody messenger engineered from translucent carbon-grid Dyneema® composite with quick-release Fidlock® stabilizer strap.',
  },
];

const LOOKBOOK_NODES = {
  'tns-01': PRODUCTS[0],
  'tns-02': PRODUCTS[1],
  'tns-04': PRODUCTS[3],
};

function loadSafe(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveSafe(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage errors on restricted file:// origins
  }
}

const state = {
  category: 'all',
  size: 'all',
  search: '',
  sort: 'featured',
  wishlistOnly: false,
  wishlist: loadSafe('casaso_wishlist_v1', []),
  specMode: false,
  selectedCardSize: {},
  selectedCardColor: {},
  cart: loadSafe('casaso_cart_v1', []),
  promoApplied: false,
  modalProductId: null,
  modalSize: 'M',
  modalColorIdx: 0,
  slideIdx: 0,
};

PRODUCTS.forEach((p) => {
  state.selectedCardSize[p.id] = p.sizes[0];
  state.selectedCardColor[p.id] = 0;
});

/* ---------------- DOM References ---------------- */
const productGrid = document.getElementById('product-grid');
const resultsCount = document.getElementById('results-count');
const resetFiltersBtn = document.getElementById('reset-filters-btn');
const catalogSearch = document.getElementById('catalog-search');
const catalogSort = document.getElementById('catalog-sort');
const headerSearchForm = document.getElementById('header-search-form');
const headerSearchInput = document.getElementById('header-search-input');
const specToggleBtn = document.getElementById('spec-toggle-btn');
const carouselSpecBtn = document.getElementById('carousel-spec-btn');
const specStateLabel = document.getElementById('spec-state-label');
const wishlistFilterBtn = document.getElementById('wishlist-filter-btn');
const wishlistCountBadge = document.getElementById('wishlist-count-badge');

// Cart Drawer Refs
const cartOpenBtn = document.getElementById('cart-open-btn');
const cartCloseBtn = document.getElementById('cart-close-btn');
const cartDrawer = document.getElementById('cart-drawer');
const cartBackdrop = document.getElementById('cart-backdrop');
const cartCountBadge = document.getElementById('cart-count-badge');
const drawerCount = document.getElementById('drawer-count');
const cartItemsEl = document.getElementById('cart-items');
const shippingStatus = document.getElementById('shipping-status');
const shippingPct = document.getElementById('shipping-pct');
const shippingBar = document.getElementById('shipping-bar');
const promoForm = document.getElementById('promo-form');
const promoInput = document.getElementById('promo-input');
const promoMsg = document.getElementById('promo-msg');
const cartSubtotalEl = document.getElementById('cart-subtotal');
const discountRowEl = document.getElementById('discount-row');
const cartDiscountEl = document.getElementById('cart-discount');
const cartShippingEl = document.getElementById('cart-shipping');
const cartTotalEl = document.getElementById('cart-total');
const checkoutBtn = document.getElementById('checkout-btn');
const checkoutToast = document.getElementById('checkout-toast');

// Modal Refs
const specModal = document.getElementById('spec-modal');
const modalCloseBtn = document.getElementById('modal-close-btn');
const modalImg = document.getElementById('modal-img');
const modalSkuBadge = document.getElementById('modal-sku-badge');
const modalCategory = document.getElementById('modal-category');
const modalPrice = document.getElementById('modal-price');
const modalTitle = document.getElementById('modal-title');
const modalDesc = document.getElementById('modal-desc');
const modalFabric = document.getElementById('modal-fabric');
const modalWeight = document.getElementById('modal-weight');
const modalRating = document.getElementById('modal-rating');
const modalSeam = document.getElementById('modal-seam');
const modalColorName = document.getElementById('modal-color-name');
const modalColors = document.getElementById('modal-colors');
const modalSizes = document.getElementById('modal-sizes');
const modalAddBtn = document.getElementById('modal-add-btn');

/* ---------------- Live UTC Telemetry Clock ---------------- */
function updateClock() {
  const clockEl = document.getElementById('live-clock');
  if (!clockEl) return;
  const now = new Date();
  const hh = String(now.getUTCHours()).padStart(2, '0');
  const mm = String(now.getUTCMinutes()).padStart(2, '0');
  const ss = String(now.getUTCSeconds()).padStart(2, '0');
  clockEl.textContent = `UTC ${hh}:${mm}:${ss}`;
}
setInterval(updateClock, 1000);
updateClock();

/* ---------------- Opening Picture Carousel ---------------- */
const slides = Array.from(document.querySelectorAll('.carousel-slide'));
const dots = Array.from(document.querySelectorAll('.carousel-dots .dot'));
const carouselPrev = document.getElementById('carousel-prev');
const carouselNext = document.getElementById('carousel-next');

function showSlide(index) {
  if (!slides.length) return;
  state.slideIdx = (index + slides.length) % slides.length;
  slides.forEach((s, i) => s.classList.toggle('active', i === state.slideIdx));
  dots.forEach((d, i) => d.classList.toggle('active', i === state.slideIdx));
}

if (carouselPrev) carouselPrev.addEventListener('click', () => showSlide(state.slideIdx - 1));
if (carouselNext) carouselNext.addEventListener('click', () => showSlide(state.slideIdx + 1));
dots.forEach((dot) => {
  dot.addEventListener('click', () => showSlide(Number(dot.dataset.slide)));
});
setInterval(() => showSlide(state.slideIdx + 1), 6000);

/* ---------------- Spec Mode Toggle ---------------- */
function toggleSpecMode() {
  state.specMode = !state.specMode;
  document.body.classList.toggle('spec-on', state.specMode);
  document.body.classList.toggle('spec-off', !state.specMode);
  specToggleBtn.setAttribute('aria-pressed', String(state.specMode));
  specStateLabel.textContent = state.specMode ? 'ON' : 'OFF';
}

specToggleBtn.addEventListener('click', toggleSpecMode);
if (carouselSpecBtn) carouselSpecBtn.addEventListener('click', toggleSpecMode);

/* ---------------- Category Sync Helper ---------------- */
function setCategory(cat, shouldScroll = false) {
  state.category = cat;
  document.querySelectorAll('.filter-chip').forEach((b) => {
    b.classList.toggle('active', b.dataset.category === cat);
  });
  document.querySelectorAll('[data-quick-cat]').forEach((tile) => {
    tile.classList.toggle('active', tile.dataset.quickCat === cat);
  });
  renderCatalog();
  if (shouldScroll) {
    document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
  }
}

document.querySelectorAll('[data-quick-cat]').forEach((tile) => {
  tile.addEventListener('click', () => setCategory(tile.dataset.quickCat, true));
});

document.querySelectorAll('[data-jump-cat]').forEach((btn) => {
  btn.addEventListener('click', () => setCategory(btn.dataset.jumpCat, true));
});

/* ---------------- Wishlist ---------------- */
function updateWishlistBadge() {
  wishlistCountBadge.textContent = String(state.wishlist.length);
  wishlistFilterBtn.classList.toggle('active', state.wishlistOnly);
  wishlistFilterBtn.setAttribute('aria-pressed', String(state.wishlistOnly));
}

function toggleWishlist(productId) {
  if (state.wishlist.includes(productId)) {
    state.wishlist = state.wishlist.filter((id) => id !== productId);
  } else {
    state.wishlist.push(productId);
  }
  saveSafe('casaso_wishlist_v1', state.wishlist);
  updateWishlistBadge();
  renderCatalog();
}

wishlistFilterBtn.addEventListener('click', () => {
  state.wishlistOnly = !state.wishlistOnly;
  updateWishlistBadge();
  renderCatalog();
  if (state.wishlistOnly) {
    document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
  }
});

/* ---------------- Catalog Rendering & Filtering ---------------- */
function getFilteredProducts() {
  let list = PRODUCTS.filter((item) => {
    const matchCategory = state.category === 'all' || item.category === state.category;
    const matchSize = state.size === 'all' || item.sizes.includes(state.size);
    const matchWishlist = !state.wishlistOnly || state.wishlist.includes(item.id);
    const q = state.search.trim().toLowerCase();
    const matchSearch =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.sku.toLowerCase().includes(q) ||
      item.fabric.toLowerCase().includes(q) ||
      item.categoryLabel.toLowerCase().includes(q);
    return matchCategory && matchSize && matchWishlist && matchSearch;
  });

  if (state.sort === 'price-asc') {
    list = [...list].sort((a, b) => a.price - b.price);
  } else if (state.sort === 'price-desc') {
    list = [...list].sort((a, b) => b.price - a.price);
  } else if (state.sort === 'rating-desc') {
    list = [...list].sort((a, b) => b.ratingScore - a.ratingScore);
  }
  return list;
}

function renderCatalog() {
  const filtered = getFilteredProducts();
  resultsCount.textContent = `DISPLAYING ${String(filtered.length).padStart(2, '0')} / ${String(
    PRODUCTS.length
  ).padStart(2, '0')} ITEMS${state.wishlistOnly ? ' (SAVED WISHLIST)' : ''}`;

  const hasActiveFilters =
    state.category !== 'all' ||
    state.size !== 'all' ||
    state.wishlistOnly ||
    state.search.trim() !== '' ||
    state.sort !== 'featured';
  resetFiltersBtn.classList.toggle('hidden', !hasActiveFilters);

  if (filtered.length === 0) {
    productGrid.innerHTML = `
      <div class="empty-state">
        <p>NO MATCHING ITEMS FOUND. CLEAR FILTERS OR SEARCH AGAIN.</p>
      </div>
    `;
    return;
  }

  productGrid.innerHTML = filtered
    .map((product) => {
      const selectedSize = state.selectedCardSize[product.id] || product.sizes[0];
      const colorIdx = state.selectedCardColor[product.id] || 0;
      const activeColor = product.colors[colorIdx] || product.colors[0];
      const isWished = state.wishlist.includes(product.id);

      const swatchesHtml = product.colors
        .map(
          (c, idx) => `
          <button
            type="button"
            class="swatch-btn ${idx === colorIdx ? 'active' : ''}"
            data-action="select-color"
            data-id="${product.id}"
            data-color-idx="${idx}"
            title="${c.name}"
            aria-label="Select ${c.name} colorway for ${product.title}"
          >
            <span class="swatch-fill" style="background:${c.hex};"></span>
          </button>`
        )
        .join('');

      const sizesHtml = product.sizes
        .map(
          (sz) => `
          <button
            type="button"
            class="quick-size-btn ${sz === selectedSize ? 'selected' : ''}"
            data-action="select-size"
            data-id="${product.id}"
            data-size="${sz}"
          >${sz}</button>`
        )
        .join('');

      return `
        <article class="product-card" data-id="${product.id}">
          <div class="card-media">
            <img
              src="${product.image}"
              alt="${product.title}"
              loading="lazy"
              style="filter: ${activeColor.filter};"
            />
            <div class="card-top-badges">
              <span class="badge-drop">${product.badge}</span>
              <button
                type="button"
                class="card-wishlist-btn ${isWished ? 'wished' : ''}"
                data-action="toggle-wishlist"
                data-id="${product.id}"
                aria-label="Save ${product.title} to wishlist"
              >${isWished ? '&#9829;' : '&#9825;'}</button>
            </div>

            <div class="card-spec-hud" aria-hidden="true">
              <div class="hud-spec-list">
                <div class="hud-spec-row"><span>FABRIC</span><span>${product.fabric}</span></div>
                <div class="hud-spec-row"><span>MASS</span><span>${product.weight}</span></div>
                <div class="hud-spec-row"><span>RATING</span><span>${product.rating}</span></div>
                <div class="hud-spec-row"><span>SEAM</span><span>${product.seam}</span></div>
              </div>
              <span class="mono-xs">X-RAY TELEMETRY ACTIVE // ${product.sku}</span>
            </div>

            <button
              type="button"
              class="card-inspect-overlay-btn"
              data-action="open-modal"
              data-id="${product.id}"
            >
              QUICK VIEW +
            </button>
          </div>

          <div class="card-body">
            <div class="card-rating-row">
              <span class="rating-pill">${product.ratingScore} &#9733; (${product.reviews})</span>
              <span class="mono-muted">${product.sku}</span>
            </div>

            <div class="card-title-row">
              <h3 class="card-title">${product.title}</h3>
              <div class="flash-price-row">
                <span class="card-price">$${product.price}</span>
                <span class="mrp">$${product.mrp}</span>
              </div>
            </div>

            <div class="card-fabric-line">${product.fabric} // ${product.weight}</div>

            <div class="card-variants-row">
              <div>
                <span class="mono-label">COLOR: ${activeColor.name}</span>
                <div class="swatch-row">${swatchesHtml}</div>
              </div>
            </div>

            <div class="quick-size-row" aria-label="Quick Size Selector">
              ${sizesHtml}
            </div>

            <div class="card-actions-grid">
              <button
                type="button"
                class="card-add-btn"
                data-action="add-to-cart"
                data-id="${product.id}"
              >
                ADD TO CART
              </button>
              <button
                type="button"
                class="card-buy-btn"
                data-action="buy-now"
                data-id="${product.id}"
              >
                BUY NOW (${selectedSize})
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

/* ---------------- Filter & Search Listeners ---------------- */
document.querySelectorAll('.filter-chip').forEach((btn) => {
  btn.addEventListener('click', () => setCategory(btn.dataset.category, false));
});

document.querySelectorAll('.size-chip').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.size-chip').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    state.size = btn.dataset.size;
    renderCatalog();
  });
});

function syncSearch(val) {
  state.search = val;
  catalogSearch.value = val;
  headerSearchInput.value = val;
  renderCatalog();
}

catalogSearch.addEventListener('input', (e) => syncSearch(e.target.value));
headerSearchInput.addEventListener('input', (e) => syncSearch(e.target.value));
headerSearchForm.addEventListener('submit', (e) => {
  e.preventDefault();
  syncSearch(headerSearchInput.value);
  document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
});

catalogSort.addEventListener('change', (e) => {
  state.sort = e.target.value;
  renderCatalog();
});

resetFiltersBtn.addEventListener('click', () => {
  state.size = 'all';
  state.wishlistOnly = false;
  state.sort = 'featured';
  catalogSort.value = 'featured';
  syncSearch('');
  updateWishlistBadge();
  document.querySelectorAll('.size-chip').forEach((b) => b.classList.toggle('active', b.dataset.size === 'all'));
  setCategory('all', false);
});

/* ---------------- Delegated Clicks (Grid + Opening Cards) ---------------- */
document.addEventListener('click', (e) => {
  const flashBuy = e.target.closest('[data-flash-buy]');
  if (flashBuy) {
    const id = flashBuy.dataset.flashBuy;
    const p = PRODUCTS.find((item) => item.id === id);
    if (p) addToCart(id, p.sizes[0], 0);
    return;
  }

  const target = e.target.closest('[data-action]');
  if (!target) return;

  const { action, id } = target.dataset;
  if (action === 'select-size') {
    state.selectedCardSize[id] = target.dataset.size;
    renderCatalog();
  } else if (action === 'select-color') {
    state.selectedCardColor[id] = Number(target.dataset.colorIdx);
    renderCatalog();
  } else if (action === 'toggle-wishlist') {
    toggleWishlist(id);
  } else if (action === 'add-to-cart' || action === 'buy-now') {
    const size = state.selectedCardSize[id];
    const colorIdx = state.selectedCardColor[id] || 0;
    addToCart(id, size, colorIdx);
  } else if (action === 'open-modal') {
    openSpecModal(id);
  }
});

/* ---------------- Interactive Lookbook Nodes ---------------- */
let activeLookId = 'tns-01';
const lookSku = document.getElementById('look-sku');
const lookTitle = document.getElementById('look-title');
const lookDesc = document.getElementById('look-desc');
const lookFabric = document.getElementById('look-fabric');
const lookRating = document.getElementById('look-rating');
const lookWeight = document.getElementById('look-weight');
const lookPrice = document.getElementById('look-price');
const lookInspectBtn = document.getElementById('look-inspect-btn');

document.querySelectorAll('.hotspot-pin').forEach((pin) => {
  pin.addEventListener('click', () => {
    document.querySelectorAll('.hotspot-pin').forEach((p) => p.classList.remove('active'));
    pin.classList.add('active');
    const id = pin.dataset.lookId;
    const item = LOOKBOOK_NODES[id];
    if (!item) return;
    activeLookId = id;
    lookSku.textContent = item.sku;
    lookTitle.textContent = item.title;
    lookDesc.textContent = item.desc;
    lookFabric.textContent = item.fabric;
    lookRating.textContent = item.rating;
    lookWeight.textContent = item.weight;
    lookPrice.textContent = `$${item.price}`;
  });
});

lookInspectBtn.addEventListener('click', () => openSpecModal(activeLookId));

/* ---------------- Quick-Inspect Spec Modal ---------------- */
function openSpecModal(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  state.modalProductId = productId;
  state.modalSize = state.selectedCardSize[productId] || product.sizes[0];
  state.modalColorIdx = state.selectedCardColor[productId] || 0;

  renderModalContent(product);
  specModal.hidden = false;
  specModal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function renderModalContent(product) {
  const colorObj = product.colors[state.modalColorIdx] || product.colors[0];
  modalImg.src = product.image;
  modalImg.alt = product.title;
  modalImg.style.filter = colorObj.filter;
  modalSkuBadge.textContent = product.sku;
  modalCategory.textContent = product.categoryLabel;
  modalPrice.textContent = `$${product.price}`;
  modalTitle.textContent = product.title;
  modalDesc.textContent = product.desc;
  modalFabric.textContent = product.fabric;
  modalWeight.textContent = product.weight;
  modalRating.textContent = product.rating;
  modalSeam.textContent = product.seam;
  modalColorName.textContent = colorObj.name;

  modalColors.innerHTML = product.colors
    .map(
      (c, idx) => `
      <button
        type="button"
        class="swatch-btn ${idx === state.modalColorIdx ? 'active' : ''}"
        data-modal-color="${idx}"
        title="${c.name}"
      >
        <span class="swatch-fill" style="background:${c.hex};"></span>
      </button>`
    )
    .join('');

  modalSizes.innerHTML = product.sizes
    .map(
      (sz) => `
      <button
        type="button"
        class="quick-size-btn ${sz === state.modalSize ? 'selected' : ''}"
        data-modal-size="${sz}"
      >${sz}</button>`
    )
    .join('');
}

modalColors.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-modal-color]');
  if (!btn) return;
  state.modalColorIdx = Number(btn.dataset.modalColor);
  const product = PRODUCTS.find((p) => p.id === state.modalProductId);
  if (product) renderModalContent(product);
});

modalSizes.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-modal-size]');
  if (!btn) return;
  state.modalSize = btn.dataset.modalSize;
  const product = PRODUCTS.find((p) => p.id === state.modalProductId);
  if (product) renderModalContent(product);
});

modalAddBtn.addEventListener('click', () => {
  if (!state.modalProductId) return;
  addToCart(state.modalProductId, state.modalSize, state.modalColorIdx);
  closeSpecModal();
});

function closeSpecModal() {
  specModal.hidden = true;
  specModal.classList.add('hidden');
  document.body.style.overflow = '';
}

modalCloseBtn.addEventListener('click', closeSpecModal);
specModal.addEventListener('click', (e) => {
  if (e.target === specModal) closeSpecModal();
});

/* ---------------- Shopping Cart Drawer ---------------- */
function addToCart(productId, size, colorIdx) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;
  const color = (product.colors[colorIdx] || product.colors[0]).name;
  const key = `${productId}__${size}__${color}`;

  const existing = state.cart.find((c) => c.key === key);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({
      key,
      id: product.id,
      sku: product.sku,
      title: product.title,
      price: product.price,
      image: product.image,
      size,
      color,
      qty: 1,
    });
  }

  checkoutToast.textContent = '';
  saveSafe('casaso_cart_v1', state.cart);
  renderCart();
  openCartDrawer();
}

function updateCartQty(key, delta) {
  const item = state.cart.find((c) => c.key === key);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    state.cart = state.cart.filter((c) => c.key !== key);
  }
  saveSafe('casaso_cart_v1', state.cart);
  renderCart();
}

function removeCartItem(key) {
  state.cart = state.cart.filter((c) => c.key !== key);
  saveSafe('casaso_cart_v1', state.cart);
  renderCart();
}

function renderCart() {
  const totalCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
  const countStr = String(totalCount).padStart(2, '0');
  cartCountBadge.textContent = countStr;
  drawerCount.textContent = countStr;

  const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discount = state.promoApplied ? subtotal * 0.1 : 0;
  const afterDiscount = subtotal - discount;
  const shippingThreshold = 350;
  const pct = Math.min(100, Math.round((afterDiscount / shippingThreshold) * 100));
  const qualifiesFree = afterDiscount >= shippingThreshold || afterDiscount === 0;
  const shippingCost = afterDiscount === 0 ? 0 : qualifiesFree ? 0 : 25;
  const grandTotal = afterDiscount + shippingCost;

  shippingBar.style.width = `${pct}%`;
  shippingPct.textContent = `${pct}%`;
  if (afterDiscount === 0) {
    shippingStatus.textContent = 'ADD $350 FOR FREE EXPRESS COURIER';
  } else if (qualifiesFree) {
    shippingStatus.textContent = 'UNLOCKED: FREE GLOBAL EXPRESS COURIER';
  } else {
    shippingStatus.textContent = `ADD $${(shippingThreshold - afterDiscount).toFixed(0)} FOR FREE COURIER`;
  }

  cartSubtotalEl.textContent = `$${subtotal.toFixed(2)}`;
  discountRowEl.classList.toggle('hidden', !state.promoApplied || subtotal === 0);
  cartDiscountEl.textContent = `-$${discount.toFixed(2)}`;
  cartShippingEl.textContent = shippingCost === 0 ? (afterDiscount === 0 ? '$0.00' : 'FREE') : `$${shippingCost.toFixed(2)}`;
  cartTotalEl.textContent = `$${grandTotal.toFixed(2)}`;

  if (state.cart.length === 0) {
    cartItemsEl.innerHTML = `
      <div class="cart-empty">
        <p>YOUR CART IS CURRENTLY EMPTY.</p>
        <button type="button" class="btn-ghost btn-sm" id="empty-browse-btn">
          SHOP ARCHIVE 004
        </button>
      </div>
    `;
    const emptyBtn = document.getElementById('empty-browse-btn');
    if (emptyBtn) {
      emptyBtn.addEventListener('click', () => {
        closeCartDrawer();
        document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
      });
    }
    return;
  }

  cartItemsEl.innerHTML = state.cart
    .map(
      (item) => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.title}" />
        <div class="cart-item-info">
          <div>
            <div class="cart-item-top">
              <span class="cart-item-title">${item.title}</span>
              <span class="mono-label">$${item.price * item.qty}</span>
            </div>
            <div class="cart-item-meta">${item.sku} // ${item.color} // SIZE ${item.size}</div>
          </div>
          <div class="cart-item-controls">
            <div class="qty-box">
              <button type="button" data-cart-action="dec" data-key="${item.key}" aria-label="Decrease quantity">-</button>
              <span>${item.qty}</span>
              <button type="button" data-cart-action="inc" data-key="${item.key}" aria-label="Increase quantity">+</button>
            </div>
            <button type="button" class="remove-btn" data-cart-action="remove" data-key="${item.key}">REMOVE</button>
          </div>
        </div>
      </div>
    `
    )
    .join('');
}

cartItemsEl.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-cart-action]');
  if (!btn) return;
  const { cartAction, key } = btn.dataset;
  if (cartAction === 'inc') updateCartQty(key, 1);
  if (cartAction === 'dec') updateCartQty(key, -1);
  if (cartAction === 'remove') removeCartItem(key);
});

promoForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const code = promoInput.value.trim().toUpperCase();
  if (code === 'CASASO10' || code === 'TENSIL10') {
    state.promoApplied = true;
    promoMsg.textContent = `CODE ${code} VERIFIED — 10% PRIVILEGE APPLIED.`;
  } else {
    state.promoApplied = false;
    promoMsg.textContent = 'INVALID CODE. TRY CASASO10.';
  }
  renderCart();
});

checkoutBtn.addEventListener('click', () => {
  if (state.cart.length === 0) {
    checkoutToast.textContent = 'ADD AT LEAST ONE GARMENT TO PLACE ORDER.';
    return;
  }
  const ref = `CSO-${Math.floor(100000 + Math.random() * 900000)}`;
  checkoutToast.textContent = `ORDER ${ref} CONFIRMED // CONTACT abinandgkrishna (859037257) FOR DISPATCH.`;
  state.cart = [];
  state.promoApplied = false;
  promoInput.value = '';
  promoMsg.textContent = '';
  saveSafe('casaso_cart_v1', state.cart);
  renderCart();
});

function openCartDrawer() {
  cartBackdrop.hidden = false;
  cartDrawer.hidden = false;
  cartBackdrop.classList.remove('hidden');
  cartDrawer.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeCartDrawer() {
  cartBackdrop.hidden = true;
  cartDrawer.hidden = true;
  cartBackdrop.classList.add('hidden');
  cartDrawer.classList.add('hidden');
  document.body.style.overflow = '';
}

cartOpenBtn.addEventListener('click', openCartDrawer);
cartCloseBtn.addEventListener('click', closeCartDrawer);
cartBackdrop.addEventListener('click', closeCartDrawer);

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (!specModal.hidden) closeSpecModal();
    if (!cartDrawer.hidden) closeCartDrawer();
  }
});

/* ---------------- Drop Countdown Timer ---------------- */
const targetDate = Date.now() + (4 * 86400 + 11 * 3600 + 38 * 60 + 52) * 1000;

function updateCountdown() {
  const diff = Math.max(0, targetDate - Date.now());
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff % 86400000) / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const s = Math.floor((diff % 60000) / 1000);

  document.getElementById('cd-days').textContent = String(d).padStart(2, '0');
  document.getElementById('cd-hours').textContent = String(h).padStart(2, '0');
  document.getElementById('cd-mins').textContent = String(m).padStart(2, '0');
  document.getElementById('cd-secs').textContent = String(s).padStart(2, '0');
}
setInterval(updateCountdown, 1000);
updateCountdown();

/* ---------------- Dispatch Waitlist Form ---------------- */
const dispatchForm = document.getElementById('dispatch-form');
const dispatchEmail = document.getElementById('dispatch-email');
const dispatchFeedback = document.getElementById('dispatch-feedback');

dispatchForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const email = dispatchEmail.value.trim();
  if (!email) return;
  dispatchFeedback.textContent = `TERMINAL REGISTERED: ${email.toUpperCase()} // ACCESS KEY QUEUED.`;
  dispatchEmail.value = '';
});

/* ---------------- Boot ---------------- */
updateWishlistBadge();
renderCatalog();
renderCart();
