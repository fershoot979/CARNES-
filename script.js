const STORE_CONFIG = {
  name: 'Carnes M&M',
  deliveryCost: 45,
  freeDeliveryFrom: 900,
  currency: 'MXN',
  imageFallback: 'assets/products/res-premium.svg'
};

const AREAS = [
  { name: 'Carnicería', image: 'assets/tienda/tienda-24.webp', description: 'Cortes frescos, paquetes familiares y especiales para asador.' },
  { name: 'Salchichonería', image: 'assets/tienda/tienda-23.webp', description: 'Jamón, queso, chorizo y productos listos para tu mesa.' },
  { name: 'Lácteos', image: 'assets/tienda/tienda-20.webp', description: 'Leche, crema, queso, yogurt y básicos diarios.' },
  { name: 'Abarrotes', image: 'assets/tienda/tienda-14.webp', description: 'Despensa completa con productos de consumo diario.' },
  { name: 'Frutas y Verduras', image: 'assets/tienda/tienda-22.webp', description: 'Color, frescura y selección para cocinar mejor.' },
  { name: 'Congelados', image: 'assets/tienda/tienda-07.webp', description: 'Alimentos congelados, prácticos y listos para preparar.' },
  { name: 'Bebidas', image: 'assets/tienda/tienda-11.webp', description: 'Bebidas frías, jugos, refrescos y agua para llevar.' },
  { name: 'Limpieza', image: 'assets/tienda/tienda-12.webp', description: 'Todo para mantener casa, cocina y negocio impecables.' },
  { name: 'Panadería', image: 'assets/tienda/tienda-21.webp', description: 'Pan y complementos para desayunos, comidas y reuniones.' }
];

const BASE_PRODUCTS = [
  { id: 'res-diezmillo', name: 'Diezmillo de res', area: 'Carnicería', category: 'Carnes', price: 189.9, unit: 'kg', stock: 18, promo: true, badge: 'Promo', rating: 4.9, image: 'assets/products/res-premium.svg', description: 'Corte fresco ideal para asar, guisar o preparar comidas familiares.' },
  { id: 'res-milanesa', name: 'Milanesa de res', area: 'Carnicería', category: 'Carnes', price: 174.5, unit: 'kg', stock: 14, promo: false, badge: 'Fresco', rating: 4.8, image: 'assets/products/res-premium.svg', description: 'Milanesa suave, seleccionada para comidas rápidas y rendidoras.' },
  { id: 'ribeye', name: 'Rib eye premium', area: 'Carnicería', category: 'Carnes', price: 389.0, unit: 'kg', stock: 8, promo: false, badge: 'Premium', rating: 4.9, image: 'assets/products/costilla.svg', description: 'Corte premium para parrilladas con gran sabor y presentación.' },
  { id: 'costilla-res', name: 'Costilla de res', area: 'Carnicería', category: 'Carnes', price: 159.0, unit: 'kg', stock: 12, promo: true, badge: 'Asador', rating: 4.7, image: 'assets/products/costilla.svg', description: 'Perfecta para carbón, caldos o recetas con sabor intenso.' },
  { id: 'pollo-entero', name: 'Pollo entero fresco', area: 'Carnicería', category: 'Pollo', price: 69.9, unit: 'kg', stock: 22, promo: true, badge: 'Oferta', rating: 4.6, image: 'assets/products/pollo-fresco.svg', description: 'Pollo fresco para rostizar, guisar o preparar por piezas.' },
  { id: 'pechuga-pollo', name: 'Pechuga de pollo', area: 'Carnicería', category: 'Pollo', price: 119.0, unit: 'kg', stock: 20, promo: false, badge: 'Ligero', rating: 4.8, image: 'assets/products/pollo-fresco.svg', description: 'Pechuga limpia y práctica para comidas saludables.' },
  { id: 'chorizo-casero', name: 'Chorizo casero M&M', area: 'Salchichonería', category: 'Salchichonería', price: 132.0, unit: 'kg', stock: 15, promo: true, badge: 'M&M', rating: 4.9, image: 'assets/products/chorizo.svg', description: 'Chorizo artesanal con sazón de la casa.' },
  { id: 'jamon-pavo', name: 'Jamón de pavo', area: 'Salchichonería', category: 'Salchichonería', price: 98.0, unit: 'kg', stock: 17, promo: false, badge: 'Selecto', rating: 4.5, image: 'assets/products/jamon.svg', description: 'Rebanado al momento para tortas, lonches y desayunos.' },
  { id: 'queso-panela', name: 'Queso panela', area: 'Lácteos', category: 'Lácteos', price: 116.0, unit: 'kg', stock: 10, promo: false, badge: 'Fresco', rating: 4.6, image: 'assets/products/queso.svg', description: 'Queso fresco para comidas ligeras y acompañamientos.' },
  { id: 'queso-oaxaca', name: 'Queso Oaxaca', area: 'Lácteos', category: 'Lácteos', price: 144.0, unit: 'kg', stock: 13, promo: true, badge: 'Promo', rating: 4.8, image: 'assets/products/queso.svg', description: 'Suave, rendidor y perfecto para quesadillas.' },
  { id: 'leche-entera', name: 'Leche entera 1 L', area: 'Lácteos', category: 'Lácteos', price: 28.5, unit: 'pza', stock: 40, promo: false, badge: 'Diario', rating: 4.4, image: 'assets/products/leche.svg', description: 'Básico diario para casa, café y cocina.' },
  { id: 'crema-batir', name: 'Crema para batir', area: 'Lácteos', category: 'Lácteos', price: 49.9, unit: 'pza', stock: 16, promo: false, badge: 'Cocina', rating: 4.3, image: 'assets/products/leche.svg', description: 'Ideal para postres, salsas y recetas especiales.' },
  { id: 'huevo-blanco', name: 'Huevo blanco 30 pzas', area: 'Abarrotes', category: 'Básicos', price: 89.0, unit: 'charola', stock: 25, promo: true, badge: 'Ahorro', rating: 4.7, image: 'assets/products/huevo.svg', description: 'Charola familiar para desayuno, repostería y cocina diaria.' },
  { id: 'arroz-1kg', name: 'Arroz extra 1 kg', area: 'Abarrotes', category: 'Despensa', price: 32.0, unit: 'pza', stock: 36, promo: false, badge: 'Básico', rating: 4.5, image: 'assets/products/arroz.svg', description: 'Abarrote indispensable para acompañar cualquier platillo.' },
  { id: 'frijol-1kg', name: 'Frijol pinto 1 kg', area: 'Abarrotes', category: 'Despensa', price: 42.0, unit: 'pza', stock: 34, promo: false, badge: 'Básico', rating: 4.4, image: 'assets/products/arroz.svg', description: 'Frijol de gran calidad para comidas mexicanas.' },
  { id: 'aceite-900', name: 'Aceite vegetal 900 ml', area: 'Abarrotes', category: 'Despensa', price: 46.5, unit: 'pza', stock: 24, promo: true, badge: 'Oferta', rating: 4.6, image: 'assets/products/aceite.svg', description: 'Aceite de uso diario para cocinar con confianza.' },
  { id: 'tomate', name: 'Tomate saladette', area: 'Frutas y Verduras', category: 'Frutas y Verduras', price: 24.9, unit: 'kg', stock: 30, promo: true, badge: 'Fresco', rating: 4.5, image: 'assets/products/verduras.svg', description: 'Tomate fresco para salsas, ensaladas y guisos.' },
  { id: 'aguacate', name: 'Aguacate Hass', area: 'Frutas y Verduras', category: 'Frutas y Verduras', price: 69.0, unit: 'kg', stock: 16, promo: false, badge: 'Selección', rating: 4.7, image: 'assets/products/fruta.svg', description: 'Aguacate listo para acompañar tus comidas.' },
  { id: 'cebolla', name: 'Cebolla blanca', area: 'Frutas y Verduras', category: 'Frutas y Verduras', price: 26.0, unit: 'kg', stock: 22, promo: false, badge: 'Fresco', rating: 4.3, image: 'assets/products/verduras.svg', description: 'Básico de cocina para salsas, caldos y guisos.' },
  { id: 'pan-bolillo', name: 'Bolillo del día', area: 'Panadería', category: 'Panadería', price: 5.0, unit: 'pza', stock: 60, promo: false, badge: 'Del día', rating: 4.5, image: 'assets/products/pan.svg', description: 'Pan crujiente y fresco para comidas y lonches.' },
  { id: 'tortillas-harina', name: 'Tortillas de harina', area: 'Panadería', category: 'Panadería', price: 36.0, unit: 'paquete', stock: 25, promo: true, badge: 'Combo', rating: 4.6, image: 'assets/products/pan.svg', description: 'Paquete ideal para tacos, sincronizadas y desayunos.' },
  { id: 'refresco-cola', name: 'Refresco cola 2 L', area: 'Bebidas', category: 'Bebidas', price: 38.0, unit: 'pza', stock: 32, promo: false, badge: 'Frío', rating: 4.4, image: 'assets/products/bebida.svg', description: 'Bebida familiar para comidas y reuniones.' },
  { id: 'agua-600', name: 'Agua natural 600 ml', area: 'Bebidas', category: 'Bebidas', price: 12.0, unit: 'pza', stock: 48, promo: false, badge: 'Ligero', rating: 4.3, image: 'assets/products/bebida.svg', description: 'Agua natural para llevar.' },
  { id: 'jugo-naranja', name: 'Jugo de naranja 1 L', area: 'Bebidas', category: 'Bebidas', price: 34.0, unit: 'pza', stock: 22, promo: true, badge: 'Promo', rating: 4.4, image: 'assets/products/bebida.svg', description: 'Jugo para desayunos y comidas rápidas.' },
  { id: 'detergente', name: 'Detergente líquido', area: 'Limpieza', category: 'Limpieza', price: 74.0, unit: 'pza', stock: 18, promo: false, badge: 'Hogar', rating: 4.5, image: 'assets/products/limpieza.svg', description: 'Limpieza confiable para ropa y hogar.' },
  { id: 'cloro', name: 'Cloro 1 L', area: 'Limpieza', category: 'Limpieza', price: 24.5, unit: 'pza', stock: 30, promo: false, badge: 'Hogar', rating: 4.2, image: 'assets/products/limpieza.svg', description: 'Producto básico para desinfección y limpieza.' },
  { id: 'papel-higienico', name: 'Papel higiénico 4 rollos', area: 'Limpieza', category: 'Limpieza', price: 52.0, unit: 'paquete', stock: 26, promo: true, badge: 'Ahorro', rating: 4.6, image: 'assets/products/limpieza.svg', description: 'Paquete práctico para el hogar.' },
  { id: 'verduras-congeladas', name: 'Verduras congeladas', area: 'Congelados', category: 'Congelados', price: 48.0, unit: 'bolsa', stock: 16, promo: false, badge: 'Práctico', rating: 4.4, image: 'assets/products/congelado.svg', description: 'Mezcla lista para cocinar rápido.' },
  { id: 'papas-congeladas', name: 'Papas congeladas', area: 'Congelados', category: 'Congelados', price: 58.0, unit: 'bolsa', stock: 12, promo: true, badge: 'Snack', rating: 4.7, image: 'assets/products/congelado.svg', description: 'Papas listas para freír u hornear.' },
  { id: 'helado-vainilla', name: 'Helado de vainilla', area: 'Congelados', category: 'Congelados', price: 86.0, unit: 'litro', stock: 10, promo: false, badge: 'Postre', rating: 4.5, image: 'assets/products/congelado.svg', description: 'Postre frío para compartir.' }
];


const galleryImages = Array.from({ length: 24 }, (_, index) => `assets/tienda/tienda-${String(index + 1).padStart(2, '0')}.webp`);
const ADMIN_KEY = 'MMADMIN2026';
const ADMIN_SESSION_KEY = 'mm_admin_session';

const state = {
  products: [],
  activeCategory: 'all',
  cart: loadJSON('mm_cart', []),
  customProducts: loadJSON('mm_custom_products', []),
  deliveryMode: 'pickup',
  paymentMode: 'cash'
};

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));
const page = document.body.dataset.page || 'home';

function loadJSON(key, fallback) {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : fallback;
  } catch (error) {
    console.warn(`No se pudo leer ${key}`, error);
    return fallback;
  }
}

function saveJSON(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function money(value) {
  return new Intl.NumberFormat('es-MX', { style: 'currency', currency: STORE_CONFIG.currency }).format(value || 0);
}

function slugify(value) {
  return value
    .toString()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');
}

function imageForArea(area) {
  const map = {
    'Carnicería': 'assets/products/res-premium.svg',
    'Salchichonería': 'assets/products/jamon.svg',
    'Lácteos': 'assets/products/queso.svg',
    'Abarrotes': 'assets/products/arroz.svg',
    'Frutas y Verduras': 'assets/products/verduras.svg',
    'Congelados': 'assets/products/congelado.svg',
    'Bebidas': 'assets/products/bebida.svg',
    'Limpieza': 'assets/products/limpieza.svg',
    'Panadería': 'assets/products/pan.svg'
  };
  return map[area] || STORE_CONFIG.imageFallback;
}

function refreshProducts() {
  state.customProducts = loadJSON('mm_custom_products', []);
  state.products = [...BASE_PRODUCTS, ...state.customProducts];
}

function init() {
  refreshProducts();
  renderAreas();
  fillSelects();
  renderCategoryTabs();
  renderGallery();
  renderProducts();
  renderCart();
  setupRevealAnimations();
  setLiveClock();
  setupAdminGate();
  bindEvents();
  updatePaymentPanels();
  if (page === 'products' && location.hash === '#checkout-section' && state.cart.length) openCheckout();
  setupServiceWorker();
}

function renderAreas() {
  const container = $('#areaCards');
  if (!container) return;
  container.innerHTML = AREAS.map((area) => `
    <article class="area-card" style="--bg:url('${area.image}')">
      <div>
        <h3>${area.name}</h3>
        <p>${area.description}</p>
      </div>
    </article>
  `).join('');
}

function fillSelects() {
  const options = AREAS.map((area) => `<option value="${area.name}">${area.name}</option>`).join('');
  const areaFilter = $('#areaFilter');
  const adminArea = $('#adminArea');
  if (areaFilter && areaFilter.options.length <= 1) areaFilter.insertAdjacentHTML('beforeend', options);
  if (adminArea) adminArea.innerHTML = options;
}

function getCategories() {
  return ['all', ...new Set(state.products.map((product) => product.category))];
}

function renderCategoryTabs() {
  const container = $('#categoryTabs');
  if (!container) return;
  container.innerHTML = getCategories().map((category) => {
    const label = category === 'all' ? 'Todo el catálogo' : category;
    const count = category === 'all'
      ? state.products.length
      : state.products.filter((product) => product.category === category).length;
    return `<button class="category-tab ${state.activeCategory === category ? 'active' : ''}" data-category="${category}">${label} · ${count}</button>`;
  }).join('');
}

function getFilteredProducts() {
  const search = ($('#searchInput')?.value || '').trim().toLowerCase();
  const area = $('#areaFilter')?.value || 'all';
  const min = Number($('#minPrice')?.value) || 0;
  const max = Number($('#maxPrice')?.value) || Infinity;
  const onlyPromo = Boolean($('#promoFilter')?.checked);
  const onlyStock = $('#stockFilter') ? $('#stockFilter').checked : true;
  const sort = $('#sortFilter')?.value || 'recommended';

  let products = state.products.filter((product) => {
    const matchesSearch = [product.name, product.area, product.category, product.description, product.badge]
      .join(' ')
      .toLowerCase()
      .includes(search);
    const matchesArea = area === 'all' || product.area === area;
    const matchesCategory = state.activeCategory === 'all' || product.category === state.activeCategory;
    const matchesPrice = product.price >= min && product.price <= max;
    const matchesPromo = !onlyPromo || product.promo;
    const matchesStock = !onlyStock || product.stock > 0;
    return matchesSearch && matchesArea && matchesCategory && matchesPrice && matchesPromo && matchesStock;
  });

  products.sort((a, b) => {
    if (sort === 'price-asc') return a.price - b.price;
    if (sort === 'price-desc') return b.price - a.price;
    if (sort === 'name-asc') return a.name.localeCompare(b.name, 'es');
    if (sort === 'promo') return Number(b.promo) - Number(a.promo) || b.rating - a.rating;
    return b.rating - a.rating || Number(b.promo) - Number(a.promo);
  });

  return products;
}

function renderProducts() {
  const grid = $('#productGrid');
  if (!grid) return;
  const products = getFilteredProducts();
  const resultCount = $('#resultCount');
  const emptyState = $('#emptyState');
  if (resultCount) resultCount.textContent = products.length;
  if (emptyState) emptyState.hidden = products.length > 0;

  grid.innerHTML = products.map((product) => {
    const stockLabel = product.stock > 0 ? `${product.stock} disponibles` : 'Agotado';
    return `
      <article class="product-card ${product.promo ? 'is-promo' : ''} ${product.stock <= 0 ? 'out-stock' : ''}">
        <div class="product-media">
          <span class="product-badge">${product.badge || 'M&M'}</span>
          ${product.promo ? '<span class="promo-pill">Oferta</span>' : ''}
          <button class="quick-view" data-view="${product.id}" aria-label="Ver detalles de ${product.name}">Vista rápida</button>
          <img class="product-image" src="${product.image || STORE_CONFIG.imageFallback}" alt="${product.name}" loading="lazy" />
        </div>
        <div class="product-info">
          <h3>${product.name}</h3>
          <p>${product.description}</p>
          <div class="product-line">
            <span><strong class="price">${money(product.price)}</strong><span class="unit"> / ${product.unit}</span></span>
          </div>
          <span class="stock ${product.stock <= 0 ? 'no-stock' : ''}">${stockLabel}</span>
          <div class="rating-row"><span class="stars">★★★★★</span><span>${product.rating.toFixed(1)} · ${product.area}</span></div>
          <div class="product-actions">
            <button class="btn primary" data-add="${product.id}" ${product.stock <= 0 ? 'disabled' : ''}>Agregar</button>
            <button class="btn ghost-dark" data-view="${product.id}">Detalles</button>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

function renderGallery() {
  const container = $('#galleryGrid');
  if (!container) return;
  container.innerHTML = galleryImages.slice(0, 12).map((src, index) => `
    <img src="${src}" alt="Foto interior Carnes M&M ${index + 1}" loading="lazy" />
  `).join('');
}

function getCartDetails() {
  const items = state.cart
    .map((cartItem) => {
      const product = state.products.find((item) => item.id === cartItem.id);
      if (!product) return null;
      return { ...product, qty: cartItem.qty, lineTotal: product.price * cartItem.qty };
    })
    .filter(Boolean);
  const subtotal = items.reduce((sum, item) => sum + item.lineTotal, 0);
  const delivery = state.deliveryMode === 'delivery' && subtotal < STORE_CONFIG.freeDeliveryFrom && subtotal > 0 ? STORE_CONFIG.deliveryCost : 0;
  const total = subtotal + delivery;
  const count = items.reduce((sum, item) => sum + item.qty, 0);
  return { items, subtotal, delivery, total, count };
}

function renderCart() {
  refreshProducts();
  const details = getCartDetails();
  const count = $('#cartCount');
  const items = $('#cartItems');
  const subtotal = $('#cartSubtotal');
  const delivery = $('#cartDelivery');
  const total = $('#cartTotal');
  const checkoutItems = $('#checkoutItemsCount');
  const checkoutTotal = $('#checkoutTotal');

  if (count) count.textContent = details.count;
  if (subtotal) subtotal.textContent = money(details.subtotal);
  if (delivery) delivery.textContent = details.delivery ? money(details.delivery) : 'Gratis';
  if (total) total.textContent = money(details.total);
  if (checkoutItems) checkoutItems.textContent = `${details.count} ${details.count === 1 ? 'producto' : 'productos'}`;
  if (checkoutTotal) checkoutTotal.textContent = money(details.total);

  if (!items) return;
  if (!details.items.length) {
    items.innerHTML = `<div class="cart-empty"><strong>Tu carrito está vacío.</strong><p>Agrega productos desde el catálogo.</p></div>`;
    return;
  }
  items.innerHTML = details.items.map((item) => `
    <article class="cart-item">
      <img src="${item.image || STORE_CONFIG.imageFallback}" alt="${item.name}" />
      <div>
        <h4>${item.name}</h4>
        <small>${money(item.price)} / ${item.unit} · ${money(item.lineTotal)}</small>
        <div class="qty-row">
          <button data-decrease="${item.id}" aria-label="Restar ${item.name}">−</button>
          <strong>${item.qty}</strong>
          <button data-increase="${item.id}" aria-label="Sumar ${item.name}">+</button>
          <button class="remove" data-remove="${item.id}">Quitar</button>
        </div>
      </div>
    </article>
  `).join('');
}

function addToCart(productId) {
  const product = state.products.find((item) => item.id === productId);
  if (!product || product.stock <= 0) return;
  const current = state.cart.find((item) => item.id === productId);
  if (current) {
    if (current.qty >= product.stock) {
      showToast('No hay más stock disponible de ese producto.');
      return;
    }
    current.qty += 1;
  } else {
    state.cart.push({ id: productId, qty: 1 });
  }
  saveJSON('mm_cart', state.cart);
  renderCart();
  showToast(`${product.name} agregado al carrito.`);
}

function changeQty(productId, delta) {
  const product = state.products.find((item) => item.id === productId);
  const cartItem = state.cart.find((item) => item.id === productId);
  if (!cartItem) return;
  const nextQty = cartItem.qty + delta;
  if (nextQty <= 0) return removeFromCart(productId);
  if (product && nextQty > product.stock) {
    showToast('No hay más stock disponible de ese producto.');
    return;
  }
  cartItem.qty = nextQty;
  saveJSON('mm_cart', state.cart);
  renderCart();
}

function removeFromCart(productId) {
  state.cart = state.cart.filter((item) => item.id !== productId);
  saveJSON('mm_cart', state.cart);
  renderCart();
}

function openCartDrawer() {
  const drawer = $('#cartDrawer');
  const backdrop = $('#drawerBackdrop');
  if (!drawer) return;
  drawer.classList.add('open');
  drawer.setAttribute('aria-hidden', 'false');
  backdrop?.classList.add('visible');
  document.body.classList.add('drawer-open');
}

function closeCartDrawer() {
  const drawer = $('#cartDrawer');
  const backdrop = $('#drawerBackdrop');
  if (!drawer) return;
  drawer.classList.remove('open');
  drawer.setAttribute('aria-hidden', 'true');
  backdrop?.classList.remove('visible');
  document.body.classList.remove('drawer-open');
}

function openProductDialog(productId) {
  const dialog = $('#productDialog');
  const content = $('#productDialogContent');
  if (!dialog || !content) return;
  const product = state.products.find((item) => item.id === productId);
  if (!product) return;
  content.innerHTML = `
    <article class="dialog-product">
      <div class="dialog-product-media">
        <span class="product-badge">${product.badge || 'M&M'}</span>
        <img src="${product.image || STORE_CONFIG.imageFallback}" alt="${product.name}" />
      </div>
      <div class="dialog-product-info">
        <span class="eyebrow">${product.area}</span>
        <h2>${product.name}</h2>
        <p>${product.description}</p>
        <div class="product-meta">
          <span><strong>${money(product.price)}</strong>Precio por ${product.unit}</span>
          <span><strong>${product.stock}</strong>Disponibles</span>
          <span><strong>${product.rating.toFixed(1)}</strong>Calificación</span>
          <span><strong>${product.promo ? 'Sí' : 'No'}</strong>Promoción</span>
        </div>
        <button class="btn primary full" data-add="${product.id}" ${product.stock <= 0 ? 'disabled' : ''}>Agregar al carrito</button>
      </div>
    </article>
  `;
  dialog.showModal();
  document.body.classList.add('modal-open');
}

function closeProductDialog() {
  const dialog = $('#productDialog');
  if (!dialog) return;
  dialog.close();
  document.body.classList.remove('modal-open');
}

function openCheckout() {
  const dialog = $('#checkoutDialog');
  if (!dialog) {
    location.href = 'productos.html#checkout-section';
    return;
  }
  const details = getCartDetails();
  if (!details.items.length) {
    showToast('Agrega productos antes de continuar al pago.');
    openCartDrawer();
    return;
  }
  closeCartDrawer();
  updateCheckoutTotals();
  dialog.showModal();
  document.body.classList.add('modal-open');
}

function closeCheckout() {
  const dialog = $('#checkoutDialog');
  if (!dialog) return;
  dialog.close();
  document.body.classList.remove('modal-open');
}

function updateCheckoutTotals() {
  const details = getCartDetails();
  const checkoutItems = $('#checkoutItemsCount');
  const checkoutTotal = $('#checkoutTotal');
  const paymentLabel = $('#checkoutPaymentLabel');
  if (checkoutItems) checkoutItems.textContent = `${details.count} ${details.count === 1 ? 'producto' : 'productos'}`;
  if (checkoutTotal) checkoutTotal.textContent = money(details.total);
  if (paymentLabel) paymentLabel.textContent = paymentLabelText(state.paymentMode);
}

function paymentLabelText(mode) {
  const labels = {
    cash: 'Efectivo',
    card: 'Tarjeta',
    transfer: 'Transferencia',
    paypal: 'PayPal'
  };
  return labels[mode] || 'Efectivo';
}

function updatePaymentPanels() {
  $$('[data-payment-panel]').forEach((panel) => {
    const active = panel.dataset.paymentPanel === state.paymentMode;
    panel.hidden = !active;
    panel.classList.toggle('active', active);
  });
  updateCheckoutTotals();
}

function validatePayment(details) {
  if (state.deliveryMode === 'delivery' && !$('#addressInput')?.value.trim()) {
    showToast('Agrega la dirección de entrega.');
    return false;
  }
  if (state.paymentMode === 'cash') {
    const amount = Number($('#cashAmount')?.value || 0);
    if (amount && amount < details.total) {
      showToast('El monto en efectivo debe cubrir el total del pedido.');
      return false;
    }
  }
  if (state.paymentMode === 'card') {
    const complete = ['#cardName', '#cardNumber', '#cardExp', '#cardCvv'].every((selector) => $(selector)?.value.trim());
    if (!complete) {
      showToast('Completa los datos de la tarjeta.');
      return false;
    }
  }
  if (state.paymentMode === 'transfer') {
    const complete = $('#transferName')?.value.trim() && $('#transferRef')?.value.trim();
    if (!complete) {
      showToast('Agrega el nombre del titular y la referencia de transferencia.');
      return false;
    }
  }
  if (state.paymentMode === 'paypal') {
    const email = $('#paypalEmail')?.value.trim();
    if (!email || !email.includes('@')) {
      showToast('Agrega un correo válido de PayPal.');
      return false;
    }
  }
  return true;
}

function handleCheckoutSubmit(event) {
  event.preventDefault();
  const details = getCartDetails();
  if (!details.items.length) {
    showToast('Tu carrito está vacío.');
    return;
  }
  if (!validatePayment(details)) return;

  const order = {
    id: `MM-${Date.now().toString().slice(-6)}`,
    date: new Date().toISOString(),
    customer: $('#customerName')?.value.trim(),
    phone: $('#customerPhone')?.value.trim(),
    deliveryMode: state.deliveryMode,
    paymentMode: state.paymentMode,
    address: $('#addressInput')?.value.trim(),
    paymentDetails: getPaymentDetails(),
    items: details.items.map(({ id, name, qty, price, unit }) => ({ id, name, qty, price, unit })),
    subtotal: details.subtotal,
    delivery: details.delivery,
    total: details.total
  };

  const history = loadJSON('mm_orders', []);
  history.unshift(order);
  saveJSON('mm_orders', history.slice(0, 30));
  state.cart = [];
  saveJSON('mm_cart', state.cart);
  renderCart();
  closeCheckout();
  $('#checkoutForm')?.reset();
  state.deliveryMode = 'pickup';
  state.paymentMode = 'cash';
  $('#deliveryAddress') && ($('#deliveryAddress').hidden = true);
  updatePaymentPanels();
  showToast(`Pedido ${order.id} confirmado con ${paymentLabelText(order.paymentMode)}. Total: ${money(order.total)}.`);
}

function getPaymentDetails() {
  if (state.paymentMode === 'cash') {
    return { cashAmount: Number($('#cashAmount')?.value || 0), cashPlace: $('#cashPlace')?.value || 'store' };
  }
  if (state.paymentMode === 'card') {
    return { cardName: $('#cardName')?.value.trim(), last4: ($('#cardNumber')?.value || '').replace(/\D/g, '').slice(-4) };
  }
  if (state.paymentMode === 'transfer') {
    return { transferName: $('#transferName')?.value.trim(), transferRef: $('#transferRef')?.value.trim(), hasFile: Boolean($('#transferFile')?.files?.length) };
  }
  if (state.paymentMode === 'paypal') {
    return { paypalEmail: $('#paypalEmail')?.value.trim() };
  }
  return {};
}

function resetFilters() {
  if ($('#searchInput')) $('#searchInput').value = '';
  if ($('#areaFilter')) $('#areaFilter').value = 'all';
  if ($('#minPrice')) $('#minPrice').value = '';
  if ($('#maxPrice')) $('#maxPrice').value = '';
  if ($('#sortFilter')) $('#sortFilter').value = 'recommended';
  if ($('#promoFilter')) $('#promoFilter').checked = false;
  if ($('#stockFilter')) $('#stockFilter').checked = true;
  state.activeCategory = 'all';
  renderCategoryTabs();
  renderProducts();
}

function openFilters() {
  const panel = $('#filtersPanel');
  const backdrop = $('#filterBackdrop');
  const tab = $('#filterTab');
  if (!panel) return;
  panel.classList.add('open');
  panel.removeAttribute('inert');
  panel.setAttribute('aria-hidden', 'false');
  backdrop?.classList.add('visible');
  if (backdrop) backdrop.hidden = false;
  tab?.setAttribute('aria-expanded', 'true');
  document.body.classList.add('filters-open');
}

function closeFilters() {
  const panel = $('#filtersPanel');
  const backdrop = $('#filterBackdrop');
  const tab = $('#filterTab');
  if (!panel) return;
  panel.classList.remove('open');
  panel.setAttribute('inert', '');
  panel.setAttribute('aria-hidden', 'true');
  backdrop?.classList.remove('visible');
  setTimeout(() => { if (backdrop && !panel.classList.contains('open')) backdrop.hidden = true; }, 220);
  tab?.setAttribute('aria-expanded', 'false');
  document.body.classList.remove('filters-open');
}

function toggleFilters() {
  $('#filtersPanel')?.classList.contains('open') ? closeFilters() : openFilters();
}

function setupRevealAnimations() {
  const reveals = $$('.reveal');
  if (!('IntersectionObserver' in window)) {
    reveals.forEach((item) => item.classList.add('visible'));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });
  reveals.forEach((item) => observer.observe(item));
}

function setLiveClock() {
  const liveClock = $('#liveClock');
  if (!liveClock) return;
  liveClock.textContent = new Date().toLocaleDateString('es-MX', { weekday: 'long', day: '2-digit', month: 'short' });
}

function showToast(message) {
  const toast = $('#toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove('show'), 3200);
}

function setupAdminGate() {
  if (page !== 'admin') return;
  const logged = localStorage.getItem(ADMIN_SESSION_KEY) === 'true';
  setAdminLoggedIn(logged);
}

function setAdminLoggedIn(isLogged) {
  const loginPanel = $('#adminLoginPanel');
  const dashboard = $('#adminDashboard');
  const status = $('#adminStatusText');
  if (!loginPanel || !dashboard) return;
  loginPanel.hidden = isLogged;
  dashboard.hidden = !isLogged;
  if (status) status.textContent = isLogged ? 'Sesión admin activa' : 'Acceso bloqueado';
  renderCustomProductsList();
}

function handleAdminLogin(event) {
  event.preventDefault();
  const code = $('#adminCode')?.value.trim();
  if (code !== ADMIN_KEY) {
    showToast('Clave incorrecta. Solo administradores pueden entrar.');
    return;
  }
  localStorage.setItem(ADMIN_SESSION_KEY, 'true');
  setAdminLoggedIn(true);
  showToast('Bienvenido al dashboard administrador.');
}

function handleAdminSubmit(event) {
  event.preventDefault();
  if (localStorage.getItem(ADMIN_SESSION_KEY) !== 'true') {
    showToast('Inicia sesión como administrador para agregar productos.');
    return;
  }
  const name = $('#adminName')?.value.trim();
  const area = $('#adminArea')?.value;
  const price = Number($('#adminPrice')?.value);
  const unit = $('#adminUnit')?.value.trim();
  const stock = Number($('#adminStock')?.value);
  const badge = $('#adminBadge')?.value.trim() || 'Nuevo';
  const description = $('#adminDescription')?.value.trim() || 'Producto agregado desde el administrador local.';
  if (!name || !area || !price || !unit) {
    showToast('Completa los campos obligatorios del producto.');
    return;
  }
  const product = {
    id: `custom-${slugify(name)}-${Date.now().toString().slice(-4)}`,
    name,
    area,
    category: area,
    price,
    unit,
    stock,
    promo: badge.toLowerCase().includes('promo') || badge.toLowerCase().includes('oferta'),
    badge,
    rating: 4.5,
    image: imageForArea(area),
    description
  };
  state.customProducts.unshift(product);
  saveJSON('mm_custom_products', state.customProducts);
  refreshProducts();
  renderCustomProductsList();
  $('#adminForm')?.reset();
  if ($('#adminStock')) $('#adminStock').value = 10;
  showToast(`${product.name} agregado al catálogo.`);
}

function renderCustomProductsList() {
  const list = $('#customProductsList');
  const count = $('#customProductsCount');
  if (!list) return;
  refreshProducts();
  if (count) count.textContent = `${state.customProducts.length} ${state.customProducts.length === 1 ? 'producto agregado' : 'productos agregados'}`;
  if (!state.customProducts.length) {
    list.innerHTML = `<div class="admin-empty">Aún no agregas mercancía nueva.</div>`;
    return;
  }
  list.innerHTML = state.customProducts.map((product) => `
    <article class="custom-product-row">
      <img src="${product.image || STORE_CONFIG.imageFallback}" alt="${product.name}" />
      <div>
        <strong>${product.name}</strong>
        <span>${product.area} · ${money(product.price)} / ${product.unit} · Stock ${product.stock}</span>
      </div>
      <button data-delete-custom="${product.id}">Borrar</button>
    </article>
  `).join('');
}

function deleteCustomProduct(productId) {
  state.customProducts = state.customProducts.filter((product) => product.id !== productId);
  saveJSON('mm_custom_products', state.customProducts);
  refreshProducts();
  renderCustomProductsList();
  renderCart();
  showToast('Producto agregado borrado.');
}

function exportCustomProducts() {
  const data = JSON.stringify(state.customProducts, null, 2);
  const blob = new Blob([data], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'productos-carnes-mm.json';
  link.click();
  URL.revokeObjectURL(url);
}

function bindEvents() {
  $('#menuToggle')?.addEventListener('click', () => {
    const links = $('#navLinks');
    const isOpen = links?.classList.toggle('open');
    $('#menuToggle')?.setAttribute('aria-expanded', String(Boolean(isOpen)));
  });

  $('#navLinks')?.addEventListener('click', (event) => {
    if (event.target.matches('a')) {
      $('#navLinks')?.classList.remove('open');
      $('#menuToggle')?.setAttribute('aria-expanded', 'false');
    }
  });

  ['#searchInput', '#areaFilter', '#minPrice', '#maxPrice', '#sortFilter', '#promoFilter', '#stockFilter'].forEach((selector) => {
    const input = $(selector);
    if (input) input.addEventListener('input', renderProducts);
  });

  $('#clearFilters')?.addEventListener('click', resetFilters);
  $('#filterTab')?.addEventListener('click', toggleFilters);
  $('#closeFilters')?.addEventListener('click', closeFilters);
  $('#filterBackdrop')?.addEventListener('click', closeFilters);

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if ($('#filtersPanel')?.classList.contains('open')) closeFilters();
      if ($('#cartDrawer')?.classList.contains('open')) closeCartDrawer();
    }
  });

  $('#categoryTabs')?.addEventListener('click', (event) => {
    const button = event.target.closest('[data-category]');
    if (!button) return;
    state.activeCategory = button.dataset.category;
    renderCategoryTabs();
    renderProducts();
  });

  $('#productGrid')?.addEventListener('click', (event) => {
    const addButton = event.target.closest('[data-add]');
    const viewButton = event.target.closest('[data-view]');
    if (addButton) addToCart(addButton.dataset.add);
    if (viewButton) openProductDialog(viewButton.dataset.view);
  });

  $('#productDialogContent')?.addEventListener('click', (event) => {
    const addButton = event.target.closest('[data-add]');
    if (addButton) addToCart(addButton.dataset.add);
  });

  ['#openCart', '#heroOpenCart', '#openCartFromCatalog'].forEach((selector) => $(selector)?.addEventListener('click', openCartDrawer));
  $('#closeCart')?.addEventListener('click', closeCartDrawer);
  $('#drawerBackdrop')?.addEventListener('click', closeCartDrawer);
  $('#checkoutButton')?.addEventListener('click', openCheckout);
  $('#checkoutPreviewButton')?.addEventListener('click', openCheckout);

  $('#cartItems')?.addEventListener('click', (event) => {
    const increase = event.target.closest('[data-increase]');
    const decrease = event.target.closest('[data-decrease]');
    const remove = event.target.closest('[data-remove]');
    if (increase) changeQty(increase.dataset.increase, 1);
    if (decrease) changeQty(decrease.dataset.decrease, -1);
    if (remove) removeFromCart(remove.dataset.remove);
  });

  $('#clearCart')?.addEventListener('click', () => {
    state.cart = [];
    saveJSON('mm_cart', state.cart);
    renderCart();
    showToast('Carrito vacío.');
  });

  $('#closeProductDialog')?.addEventListener('click', closeProductDialog);
  $('#productDialog')?.addEventListener('click', (event) => {
    if (event.target === $('#productDialog')) closeProductDialog();
  });

  $('#closeCheckoutDialog')?.addEventListener('click', closeCheckout);
  $('#checkoutDialog')?.addEventListener('click', (event) => {
    if (event.target === $('#checkoutDialog')) closeCheckout();
  });

  $('#checkoutForm')?.addEventListener('change', (event) => {
    if (event.target.name === 'deliveryMode') {
      state.deliveryMode = event.target.value;
      const address = $('#deliveryAddress');
      if (address) address.hidden = state.deliveryMode !== 'delivery';
      renderCart();
      updateCheckoutTotals();
    }
    if (event.target.name === 'paymentMode') {
      state.paymentMode = event.target.value;
      updatePaymentPanels();
    }
  });

  $('#cardNumber')?.addEventListener('input', (event) => {
    event.target.value = event.target.value.replace(/\D/g, '').replace(/(.{4})/g, '$1 ').trim().slice(0, 19);
  });
  $('#cardExp')?.addEventListener('input', (event) => {
    event.target.value = event.target.value.replace(/\D/g, '').replace(/^(\d{2})(\d)/, '$1/$2').slice(0, 5);
  });
  $('#cardCvv')?.addEventListener('input', (event) => {
    event.target.value = event.target.value.replace(/\D/g, '').slice(0, 4);
  });

  $('#checkoutForm')?.addEventListener('submit', handleCheckoutSubmit);
  $('#adminLoginForm')?.addEventListener('submit', handleAdminLogin);
  $('#adminLogout')?.addEventListener('click', () => {
    localStorage.removeItem(ADMIN_SESSION_KEY);
    setAdminLoggedIn(false);
    showToast('Sesión admin cerrada.');
  });
  $('#adminForm')?.addEventListener('submit', handleAdminSubmit);
  $('#exportProducts')?.addEventListener('click', exportCustomProducts);
  $('#resetCustomProducts')?.addEventListener('click', () => {
    if (!state.customProducts.length) {
      showToast('No hay productos agregados para borrar.');
      return;
    }
    state.customProducts = [];
    saveJSON('mm_custom_products', []);
    refreshProducts();
    renderCustomProductsList();
    renderCart();
    showToast('Productos agregados borrados.');
  });
  $('#customProductsList')?.addEventListener('click', (event) => {
    const deleteButton = event.target.closest('[data-delete-custom]');
    if (deleteButton) deleteCustomProduct(deleteButton.dataset.deleteCustom);
  });

  $('#fakeMessageButton')?.addEventListener('click', () => {
    showToast('Mensaje preparado. En producción se conecta a WhatsApp o formulario real.');
  });
}

function setupServiceWorker() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
}

document.addEventListener('DOMContentLoaded', init);
