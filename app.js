// ===== PRODUCT DATA =====
// To replace images: update the "image" field with your own file path
const products = [
  {
    id: 1, name: "Bandhani Rug", price: 450, category: "Rugs",
    image: "project_imgs/WhatsApp Image 2026-05-02 at 15.58.22 (1).jpeg",
    description: "A stunning handcrafted rug featuring traditional Bandhani tie-dye patterns in soft blue and white. Perfect for adding a touch of heritage to any modern space.",
    craft: "Bandhani Tie-Dye", material: "Cotton blend", size: "3ft × 5ft"
  },
  {
    id: 2, name: "Pastel Rug", price: 550, category: "Rugs",
    image: "project_imgs/WhatsApp Image 2026-05-02 at 15.58.22 (2).jpeg",
    description: "Soft pastel hues in pink and yellow meet artisanal tufting in these dreamy bath rugs. Hand-crafted with floral bandhani motifs for a cozy, aesthetic vibe.",
    craft: "Handloom Tufting", material: "Wool & Cotton", size: "4ft × 6ft"
  },
  {
    id: 3, name: "Curtains (Day + Night Set)", price: 1450, category: "Curtains",
    image: "project_imgs/WhatsApp Image 2026-05-02 at 15.58.23.jpeg",
    description: "A dual-purpose curtain set — sheer bandhani-print for daytime softness and opaque ajrakh-print for nighttime privacy. Crafted with traditional block-printing techniques.",
    craft: "Block Printing", material: "Linen blend", size: "7ft × 4ft (each)"
  },
  {
    id: 4, name: "Ajrakh Lantern Lamp", price: 1000, category: "Lamps & Lighting",
    image: "project_imgs/WhatsApp Image 2026-05-02 at 15.58.22.jpeg",
    description: "A geometric lantern lamp wrapped in ajrakh-printed fabric. By day, a stunning decor piece; by night, it casts mesmerizing shadow patterns across your walls.",
    craft: "Ajrakh Block Printing", material: "Metal frame & Fabric shade", size: "14 inches tall"
  },
  {
    id: 5, name: "Bag Charms Collection", price: 120, category: "Accessories",
    image: "project_imgs/WhatsApp Image 2026-05-02 at 15.58.23 (1).jpeg",
    description: "A curated collection of handmade bag charms — from embroidered cushion keychains to miniature elephants and floral hearts. Each one tells a craft story.",
    craft: "Hand Embroidery", material: "Fabric & Metal clasp", size: "3 inches"
  },
  {
    id: 6, name: "Reversible Desk Mat", price: 800, category: "Accessories",
    image: "project_imgs/WhatsApp Image 2026-05-02 at 15.58.20.jpeg",
    description: "Two looks in one mat — Side A features an Ajrakh-inspired print, Side B a Bandhani-inspired pattern. Spill-resistant, smooth, and made to last.",
    craft: "Digital Craft Print", material: "Premium vegan leather", size: "31.5 × 15.7 inches"
  },
  {
    id: 7, name: "Ajrakh Desk Mat", price: 750, category: "Accessories",
    image: "project_imgs/WhatsApp Image 2026-05-02 at 15.58.21.jpeg",
    description: "A minimalist desk mat with an Ajrakh-inspired golden motif pattern on dark fabric. Protects your desk in style.",
    craft: "Ajrakh Print", material: "Premium vegan leather", size: "31.5 × 15.7 inches"
  },
  {
    id: 8, name: "Reversible Desk Mat – Dual Print", price: 800, category: "Accessories",
    image: "project_imgs/WhatsApp Image 2026-05-02 at 15.58.21 (1).jpeg",
    description: "Side A showcases Ajrakh-inspired motifs, Side B a Bandhani dot pattern in indigo. Flip for a completely new look.",
    craft: "Ajrakh & Bandhani Print", material: "Premium vegan leather", size: "31.5 × 15.7 inches"
  },
  {
    id: 9, name: "Flower Bag Charm", price: 120, category: "Accessories",
    image: "project_imgs/WhatsApp Image 2026-05-02 at 15.58.24.jpeg",
    description: "A delicate pink flower keychain charm, hand-stitched with love. Adds a soft, feminine touch to any bag or set of keys.",
    craft: "Hand Stitching", material: "Fabric & Brass ring", size: "2.5 inches"
  },
  {
    id: 10, name: "Botanical Tag Charm", price: 120, category: "Accessories",
    image: "project_imgs/WhatsApp Image 2026-05-02 at 15.58.24 (1).jpeg",
    description: "A hand-embroidered botanical tag charm in blue and cream. Features a pearl accent and golden bell for a playful jingle.",
    craft: "Hand Embroidery", material: "Linen, brass & pearl", size: "3 inches"
  },
  {
    id: 11, name: "Reversible MacBook Sleeve", price: 950, category: "Accessories",
    image: "project_imgs/WhatsApp Image 2026-05-02 at 16.00.49.jpeg",
    description: "Sophisticated protection meets craft heritage. Side A features a geometric honeycomb print, Side B an Ikkat-inspired pattern. Fits MacBook 13–14 inch.",
    craft: "Digital Craft Print", material: "Premium vegan leather", size: "Fits 13–14 inch MacBook"
  },
  {
    id: 12, name: "Honeycomb MacBook Sleeve", price: 900, category: "Accessories",
    image: "project_imgs/WhatsApp Image 2026-05-02 at 16.00.49 (1).jpeg",
    description: "A sleek MacBook sleeve featuring a geometric honeycomb pattern inspired by traditional Indian lattice work. Double the style, double the protection.",
    craft: "Geometric Craft Print", material: "Premium vegan leather", size: "Fits 13–14 inch MacBook"
  },
  {
    id: 13, name: "Ajrakh Table Lamp", price: 1200, category: "Lamps & Lighting",
    image: "project_imgs/WhatsApp Image 2026-05-02 at 16.00.49 (2).jpeg",
    description: "An elegant brass table lamp with a hand-printed Ajrakh fabric shade. The intricate geometric pattern creates a warm, ambient glow.",
    craft: "Ajrakh Block Printing", material: "Brass & Fabric shade", size: "10 inches tall"
  },
  {
    id: 14, name: "Ajrakh Night Lamp", price: 1100, category: "Lamps & Lighting",
    image: "project_imgs/WhatsApp Image 2026-05-02 at 16.00.49 (3).jpeg",
    description: "A cozy night lamp with a conical Ajrakh-printed shade. Perfect for bedside tables, casting a warm golden glow.",
    craft: "Ajrakh Block Printing", material: "Brass & Printed fabric", size: "12 inches tall"
  },
  {
    id: 15, name: "Ajrakh Pendant Light", price: 1400, category: "Lamps & Lighting",
    image: "project_imgs/WhatsApp Image 2026-05-02 at 16.00.49 (4).jpeg",
    description: "A stunning hanging pendant light with an Ajrakh-printed cone shade. Features an exposed Edison bulb for that perfect warm aesthetic.",
    craft: "Ajrakh Block Printing", material: "Brass & Printed fabric", size: "10 inch diameter"
  },
  {
    id: 16, name: "Ajrakh Desk Lamp", price: 1050, category: "Lamps & Lighting",
    image: "project_imgs/WhatsApp Image 2026-05-02 at 16.00.49 (5).jpeg",
    description: "A curved desk lamp with a tapered Ajrakh-printed shade. The gooseneck design lets you angle light exactly where you need it.",
    craft: "Ajrakh Block Printing", material: "Brass & Printed fabric", size: "15 inches tall"
  }
];

// ===== STATE =====
let cart = [];
let wishlist = [];
let currentPage = 'home';
let activeFilters = { categories: [], priceRanges: [] };

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  renderFeaturedProducts();
  renderShopProducts();
  setupNavigation();
  setupSearch();
  setupFilters();
  handleHashChange();
  window.addEventListener('hashchange', handleHashChange);
});

// ===== NAVIGATION =====
function setupNavigation() {
  // Nav links
  document.querySelectorAll('[data-page]').forEach(link => {
    link.addEventListener('click', (e) => {
      const page = link.dataset.page;
      if (page) {
        e.preventDefault();
        navigateTo(page);
      }
    });
  });

  // Hamburger
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileNav.classList.toggle('open');
  });

  // Mobile links
  document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      hamburger.classList.remove('active');
      mobileNav.classList.remove('open');
      navigateTo(link.dataset.page);
    });
  });
}

function navigateTo(page) {
  window.location.hash = page;
}

function handleHashChange() {
  let hash = window.location.hash.replace('#', '') || 'home';

  // Handle product pages
  if (hash.startsWith('product-')) {
    const id = parseInt(hash.replace('product-', ''));
    showProductDetail(id);
    currentPage = 'product';
    showPage('product');
    updateActiveNav('shop');
    return;
  }

  currentPage = hash;
  showPage(hash);
  updateActiveNav(hash);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showPage(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const target = document.getElementById(`page-${page}`);
  if (target) target.classList.add('active');
}

function updateActiveNav(page) {
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
  const active = document.querySelector(`.nav-link[data-page="${page}"]`);
  if (active) active.classList.add('active');
}

// ===== SEARCH =====
function setupSearch() {
  const toggle = document.getElementById('searchToggle');
  const wrapper = document.getElementById('searchWrapper');
  const input = document.getElementById('searchInput');

  toggle.addEventListener('click', () => {
    wrapper.classList.toggle('open');
    if (wrapper.classList.contains('open')) input.focus();
  });

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const query = input.value.trim().toLowerCase();
      if (query) {
        navigateTo('shop');
        setTimeout(() => filterBySearch(query), 100);
      }
    }
  });
}

function filterBySearch(query) {
  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(query) ||
    p.category.toLowerCase().includes(query) ||
    p.description.toLowerCase().includes(query)
  );
  renderProductsToGrid('shopGrid', filtered);
  document.getElementById('resultsCount').textContent = `${filtered.length} result${filtered.length !== 1 ? 's' : ''} for "${query}"`;
}

// ===== FILTERS =====
function setupFilters() {
  document.querySelectorAll('.cat-filter').forEach(cb => {
    cb.addEventListener('change', applyFilters);
  });
  document.querySelectorAll('.price-filter').forEach(cb => {
    cb.addEventListener('change', applyFilters);
  });
  document.getElementById('sortSelect').addEventListener('change', applyFilters);
  document.getElementById('clearFilters').addEventListener('click', clearFilters);

  // Mobile filter toggle
  const filterToggle = document.getElementById('filterToggle');
  const sidebar = document.getElementById('filtersSidebar');
  filterToggle.addEventListener('click', () => {
    sidebar.classList.toggle('open');
  });
}

function applyFilters() {
  let filtered = [...products];

  // Category filters
  const selectedCats = Array.from(document.querySelectorAll('.cat-filter:checked')).map(cb => cb.value);
  if (selectedCats.length > 0) {
    filtered = filtered.filter(p => selectedCats.includes(p.category));
  }

  // Price filters
  const selectedPrices = Array.from(document.querySelectorAll('.price-filter:checked')).map(cb => cb.value);
  if (selectedPrices.length > 0) {
    filtered = filtered.filter(p => {
      return selectedPrices.some(range => {
        const [min, max] = range.split('-').map(Number);
        return p.price >= min && p.price <= max;
      });
    });
  }

  // Sort
  const sort = document.getElementById('sortSelect').value;
  if (sort === 'price-low') filtered.sort((a, b) => a.price - b.price);
  else if (sort === 'price-high') filtered.sort((a, b) => b.price - a.price);
  else if (sort === 'name') filtered.sort((a, b) => a.name.localeCompare(b.name));

  renderProductsToGrid('shopGrid', filtered);
  document.getElementById('resultsCount').textContent = `${filtered.length} product${filtered.length !== 1 ? 's' : ''}`;
}

function clearFilters() {
  document.querySelectorAll('.cat-filter, .price-filter').forEach(cb => cb.checked = false);
  document.getElementById('sortSelect').value = 'default';
  renderShopProducts();
}

// ===== RENDER PRODUCTS =====
function createProductCard(product) {
  const inWishlist = wishlist.includes(product.id);
  const imageContent = product.image
    ? `<img src="${product.image}" alt="${product.name}" />`
    : `<div class="product-placeholder">
        <span class="placeholder-icon">📷</span>
        <span class="placeholder-label">Upload ${product.name} Image</span>
      </div>`;

  return `
    <div class="product-card" onclick="navigateTo('product-${product.id}')">
      <div class="product-img-wrapper">
        ${imageContent}
        <span class="product-category-tag">${product.category}</span>
        <button class="btn-icon product-wishlist-btn ${inWishlist ? 'active' : ''}"
          onclick="event.stopPropagation(); toggleWishlist(${product.id})"
          aria-label="Add to wishlist">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="${inWishlist ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </button>
      </div>
      <div class="product-info">
        <div class="product-name">${product.name}</div>
        <div class="product-price">₹${product.price}</div>
        <div class="product-actions">
          <button class="btn btn-primary btn-sm" onclick="event.stopPropagation(); addToCart(${product.id})">Add to Cart</button>
        </div>
      </div>
    </div>`;
}

function renderProductsToGrid(gridId, productList) {
  const grid = document.getElementById(gridId);
  if (!grid) return;
  grid.innerHTML = productList.map(p => createProductCard(p)).join('');
}

function renderFeaturedProducts() {
  renderProductsToGrid('featuredGrid', products.slice(0, 4));
}

function renderShopProducts() {
  renderProductsToGrid('shopGrid', products);
  document.getElementById('resultsCount').textContent = `${products.length} products`;
}

// ===== PRODUCT DETAIL =====
function showProductDetail(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;
  const inWishlist = wishlist.includes(product.id);
  const inCart = cart.includes(product.id);

  const imageContent = product.image
    ? `<img src="${product.image}" alt="${product.name}" />`
    : `<div class="product-placeholder">
        <span class="placeholder-icon">📷</span>
        <span class="placeholder-label">Upload ${product.name} Image</span>
      </div>`;

  document.getElementById('productDetail').innerHTML = `
    <div class="detail-layout">
      <div class="detail-img-wrapper">${imageContent}</div>
      <div class="detail-info">
        <div class="detail-breadcrumb">
          <a href="#shop" data-page="shop">Shop</a> / <a href="#shop">${product.category}</a> / ${product.name}
        </div>
        <h1 class="detail-name">${product.name}</h1>
        <div class="detail-price">₹${product.price}</div>
        <p class="detail-desc">${product.description}</p>
        <div class="detail-actions">
          <button class="btn btn-primary ${inCart ? 'btn-outline' : ''}" onclick="addToCart(${product.id})">
            ${inCart ? '✓ In Cart' : '🛒 Add to Cart'}
          </button>
          <button class="btn-icon ${inWishlist ? 'active' : ''}" onclick="toggleWishlist(${product.id}); showProductDetail(${product.id});" aria-label="Wishlist">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="${inWishlist ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
          </button>
        </div>
        <div class="detail-meta">
          <div class="detail-meta-item">🎨 <strong>Craft:</strong> ${product.craft}</div>
          <div class="detail-meta-item">🧵 <strong>Material:</strong> ${product.material}</div>
          <div class="detail-meta-item">📐 <strong>Size:</strong> ${product.size}</div>
          <div class="detail-meta-item">🚚 <strong>Delivery:</strong> 5-7 business days</div>
        </div>
      </div>
    </div>`;
}

// ===== CART =====
function addToCart(id) {
  if (!cart.includes(id)) {
    cart.push(id);
    showToast('Added to cart! 🛒');
  } else {
    showToast('Already in cart ✓');
  }
  updateBadges();
  renderCart();
}

function removeFromCart(id) {
  cart = cart.filter(i => i !== id);
  updateBadges();
  renderCart();
  showToast('Removed from cart');
}

function renderCart() {
  const container = document.getElementById('cartContent');
  if (cart.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <span class="empty-icon">🛒</span>
        <h3>Your cart is empty</h3>
        <p>Looks like you haven't added anything yet.</p>
        <a href="#shop" class="btn btn-primary" data-page="shop">Start Shopping</a>
      </div>`;
    return;
  }

  const items = cart.map(id => products.find(p => p.id === id)).filter(Boolean);
  const total = items.reduce((sum, p) => sum + p.price, 0);

  container.innerHTML = `
    <div class="cart-items">
      ${items.map(p => `
        <div class="cart-item">
          <div class="cart-item-img">
            ${p.image ? `<img src="${p.image}" alt="${p.name}" />` : `<span style="font-size:1.5rem;opacity:0.3">📷</span>`}
          </div>
          <div class="cart-item-info">
            <h4>${p.name}</h4>
            <span class="price">₹${p.price}</span>
          </div>
          <div class="cart-item-actions">
            <button class="btn btn-outline btn-sm" onclick="removeFromCart(${p.id})">Remove</button>
          </div>
        </div>
      `).join('')}
    </div>
    <div class="cart-summary">
      <div class="cart-total">Total: ₹${total.toLocaleString('en-IN')}</div>
      <button class="btn btn-primary" onclick="showToast('Checkout is for demo only ✿')">Proceed to Checkout</button>
    </div>`;
}

// ===== WISHLIST =====
function toggleWishlist(id) {
  if (wishlist.includes(id)) {
    wishlist = wishlist.filter(i => i !== id);
    showToast('Removed from wishlist');
  } else {
    wishlist.push(id);
    showToast('Added to wishlist! 💜');
  }
  updateBadges();
  renderWishlist();
  renderFeaturedProducts();
  renderShopProducts();
}

function renderWishlist() {
  const container = document.getElementById('wishlistContent');
  if (wishlist.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <span class="empty-icon">💜</span>
        <h3>Your wishlist is empty</h3>
        <p>Save items you love for later!</p>
        <a href="#shop" class="btn btn-primary" data-page="shop">Browse Products</a>
      </div>`;
    return;
  }

  const items = wishlist.map(id => products.find(p => p.id === id)).filter(Boolean);
  container.innerHTML = `
    <div class="wishlist-items">
      ${items.map(p => `
        <div class="wishlist-item">
          <div class="wishlist-item-img">
            ${p.image ? `<img src="${p.image}" alt="${p.name}" />` : `<span style="font-size:1.5rem;opacity:0.3">📷</span>`}
          </div>
          <div class="wishlist-item-info">
            <h4>${p.name}</h4>
            <span class="price">₹${p.price}</span>
          </div>
          <div style="display:flex;gap:8px">
            <button class="btn btn-primary btn-sm" onclick="addToCart(${p.id})">Add to Cart</button>
            <button class="btn btn-outline btn-sm" onclick="toggleWishlist(${p.id})">Remove</button>
          </div>
        </div>
      `).join('')}
    </div>`;
}

// ===== BADGES =====
function updateBadges() {
  const cartBadge = document.getElementById('cartCount');
  const wishBadge = document.getElementById('wishlistCount');
  cartBadge.textContent = cart.length;
  wishBadge.textContent = wishlist.length;
  cartBadge.classList.toggle('visible', cart.length > 0);
  wishBadge.classList.toggle('visible', wishlist.length > 0);
}

// ===== TOAST =====
function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2500);
}

// ===== CATEGORY NAVIGATION =====
function navigateToCategory(category) {
  navigateTo('shop');
  setTimeout(() => {
    // Uncheck all, then check the target
    document.querySelectorAll('.cat-filter').forEach(cb => {
      cb.checked = cb.value === category;
    });
    applyFilters();
  }, 150);
}

// ===== CUSTOMIZE FORM =====
function handleCustomizeSubmit(e) {
  e.preventDefault();
  showToast('Request sent! We\'ll get back to you soon ✿');
  e.target.reset();
}
