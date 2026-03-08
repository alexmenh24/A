// ─── Menu Data ────────────────────────────────────────────────────────────────
const MENU = [
  // Tortas
  {
    id: 1, category: 'tortas',
    name: 'Torta Red Velvet',
    emoji: '🎂',
    desc: 'Esponjosa torta de terciopelo rojo con frosting de queso crema y frutos rojos frescos.',
    price: 4500,
    badge: 'popular',
    tags: ['Sin TACC disponible', 'Para 8 porciones', 'Pedido anticipado'],
    allergens: 'Gluten, lácteos, huevo',
  },
  {
    id: 2, category: 'tortas',
    name: 'Torta de Chocolate Belga',
    emoji: '🍫',
    desc: 'Tres capas de bizcochuelo intenso de cacao con ganache de chocolate belga 70%.',
    price: 5200,
    badge: 'nuevo',
    tags: ['Para 10 porciones', 'Pedido anticipado', 'Sin gluten disponible'],
    allergens: 'Gluten, lácteos, huevo, soja',
  },
  {
    id: 3, category: 'tortas',
    name: 'Torta de Zanahoria',
    emoji: '🥕',
    desc: 'Húmeda torta de zanahoria con nueces, canela y frosting de queso crema con ralladura de naranja.',
    price: 3800,
    badge: null,
    tags: ['Para 8 porciones', 'Con nueces'],
    allergens: 'Gluten, lácteos, huevo, frutos secos',
  },
  {
    id: 4, category: 'tortas',
    name: 'Torta Selva Negra',
    emoji: '🍒',
    desc: 'Clásico alemán: bizcochuelo de chocolate, crema chantilly, cerezas amarena y virutas de chocolate.',
    price: 4900,
    badge: null,
    tags: ['Para 10 porciones', 'Pedido anticipado'],
    allergens: 'Gluten, lácteos, huevo',
  },

  // Cupcakes
  {
    id: 5, category: 'cupcakes',
    name: 'Cupcake Vainilla & Rosa',
    emoji: '🧁',
    desc: 'Suave masa de vainilla bourbon con buttercream de pétalos de rosa y decoración artesanal.',
    price: 650,
    badge: 'popular',
    tags: ['Unidad', 'Sin nueces'],
    allergens: 'Gluten, lácteos, huevo',
  },
  {
    id: 6, category: 'cupcakes',
    name: 'Cupcake Red Velvet',
    emoji: '❤️',
    desc: 'Mini versión del clásico red velvet con frosting de queso crema y sprinkles dorados.',
    price: 700,
    badge: null,
    tags: ['Unidad'],
    allergens: 'Gluten, lácteos, huevo',
  },
  {
    id: 7, category: 'cupcakes',
    name: 'Cupcake Limón & Frambuesa',
    emoji: '🍋',
    desc: 'Masa cítrica de limón con crema de frambuesa fresca y merengue tostado.',
    price: 720,
    badge: 'nuevo',
    tags: ['Unidad', 'De temporada'],
    allergens: 'Gluten, lácteos, huevo',
  },
  {
    id: 8, category: 'cupcakes',
    name: 'Cupcake Salted Caramel',
    emoji: '🍮',
    desc: 'Bizcochuelo de manteca con relleno de caramelo salado y buttercream suizo de caramelo.',
    price: 780,
    badge: null,
    tags: ['Unidad'],
    allergens: 'Gluten, lácteos, huevo',
  },

  // Galletas
  {
    id: 9, category: 'galletas',
    name: 'Galleta Choco Chip',
    emoji: '🍪',
    desc: 'La clásica cookie americana con chips de chocolate negro, crocante por fuera y tierna por dentro.',
    price: 350,
    badge: 'popular',
    tags: ['Unidad', 'Crujiente'],
    allergens: 'Gluten, lácteos, huevo',
  },
  {
    id: 10, category: 'galletas',
    name: 'Galleta de Mantequilla',
    emoji: '🌟',
    desc: 'Delicada sablé de mantequilla francesa con decorado artesanal en glaseado real.',
    price: 380,
    badge: null,
    tags: ['Unidad', 'Artesanal'],
    allergens: 'Gluten, lácteos, huevo',
  },
  {
    id: 11, category: 'galletas',
    name: 'Caja de Galletas Surtidas',
    emoji: '🎁',
    desc: '12 galletas artesanales variadas: mantequilla, choco chip, avena-pasas y jengibre.',
    price: 3200,
    badge: 'nuevo',
    tags: ['x12 unidades', 'Regalo ideal'],
    allergens: 'Gluten, lácteos, huevo, frutos secos',
  },
  {
    id: 12, category: 'galletas',
    name: 'Galleta de Avena & Pasas',
    emoji: '🌾',
    desc: 'Saludable y deliciosa, con avena integral, pasas de uva, canela y miel de flores.',
    price: 320,
    badge: null,
    tags: ['Unidad', 'Integral'],
    allergens: 'Gluten, lácteos, huevo',
  },

  // Macarons
  {
    id: 13, category: 'macarons',
    name: 'Macaron Frambuesa',
    emoji: '🫐',
    desc: 'Coqueta cáscara de almendras rosa con ganache de frambuesa fresca al centro.',
    price: 550,
    badge: 'popular',
    tags: ['Unidad', 'Sin gluten'],
    allergens: 'Lácteos, huevo, frutos secos',
  },
  {
    id: 14, category: 'macarons',
    name: 'Macaron Pistacho',
    emoji: '💚',
    desc: 'Elegante macaron verde pistacho con relleno de buttercream de pistacho siciliano.',
    price: 600,
    badge: null,
    tags: ['Unidad', 'Sin gluten'],
    allergens: 'Lácteos, huevo, frutos secos',
  },
  {
    id: 15, category: 'macarons',
    name: 'Caja de Macarons x6',
    emoji: '🎀',
    desc: 'Selección de 6 sabores: frambuesa, pistacho, vainilla, chocolate, lavanda y café.',
    price: 3000,
    badge: 'nuevo',
    tags: ['x6 unidades', 'Sin gluten', 'Regalo ideal'],
    allergens: 'Lácteos, huevo, frutos secos',
  },
  {
    id: 16, category: 'macarons',
    name: 'Macaron Lavanda & Miel',
    emoji: '💜',
    desc: 'Macaron floral con ganache de lavanda provenzal y miel de tilo, un bocado único.',
    price: 580,
    badge: null,
    tags: ['Unidad', 'Sin gluten', 'Floral'],
    allergens: 'Lácteos, huevo, frutos secos',
  },

  // Bebidas
  {
    id: 17, category: 'bebidas',
    name: 'Café con Leche Artesanal',
    emoji: '☕',
    desc: 'Espresso de origen único con leche entera vaporizada al punto exacto. Servido en cerámica.',
    price: 750,
    badge: null,
    tags: ['Caliente', 'Puede ser descafeinado'],
    allergens: 'Lácteos',
  },
  {
    id: 18, category: 'bebidas',
    name: 'Chocolate Caliente Belga',
    emoji: '🍫',
    desc: 'Chocolate puro fundido en leche caliente, cremoso y reconfortante. Con cacao en polvo.',
    price: 900,
    badge: 'popular',
    tags: ['Caliente', 'Cremoso'],
    allergens: 'Lácteos',
  },
  {
    id: 19, category: 'bebidas',
    name: 'Té de Flores',
    emoji: '🌸',
    desc: 'Infusión de hibisco, rosa mosqueta y menta. Servida en tetera individual con miel.',
    price: 680,
    badge: null,
    tags: ['Caliente', 'Sin cafeína', 'Herbal'],
    allergens: 'Ninguno',
  },
  {
    id: 20, category: 'bebidas',
    name: 'Smoothie de Frutos Rojos',
    emoji: '🍓',
    desc: 'Blend refrescante de frutillas, frambuesas, arándanos y yogur griego con miel orgánica.',
    price: 1100,
    badge: 'nuevo',
    tags: ['Frío', 'Sin azúcar añadida'],
    allergens: 'Lácteos',
  },
];

// ─── State ─────────────────────────────────────────────────────────────────────
let cart = [];
let activeCategory = 'todos';
let searchQuery = '';

// ─── DOM Refs ──────────────────────────────────────────────────────────────────
const menuGrid      = document.getElementById('menuGrid');
const cartBtn       = document.getElementById('cartBtn');
const cartCount     = document.getElementById('cartCount');
const cartSidebar   = document.getElementById('cartSidebar');
const closeCart     = document.getElementById('closeCart');
const overlay       = document.getElementById('overlay');
const cartItems     = document.getElementById('cartItems');
const cartFooter    = document.getElementById('cartFooter');
const cartTotal     = document.getElementById('cartTotal');
const checkoutBtn   = document.getElementById('checkoutBtn');
const successModal  = document.getElementById('successModal');
const modalCloseBtn = document.getElementById('modalCloseBtn');
const detailModal   = document.getElementById('detailModal');
const detailBody    = document.getElementById('detailBody');
const closeDetail   = document.getElementById('closeDetail');
const searchInput   = document.getElementById('searchInput');
const noResults     = document.getElementById('noResults');
const categoryNav   = document.getElementById('categoryNav');

// ─── Render Menu ───────────────────────────────────────────────────────────────
function formatPrice(n) {
  return '$' + n.toLocaleString('es-AR');
}

function badgeHTML(badge) {
  if (!badge) return '';
  const cls = badge === 'nuevo' ? 'badge-new' : badge === 'popular' ? 'badge-pop' : '';
  const label = badge === 'nuevo' ? '✨ Nuevo' : badge === 'popular' ? '🔥 Popular' : badge;
  return `<span class="card-badge ${cls}">${label}</span>`;
}

function renderMenu() {
  const filtered = MENU.filter(item => {
    const matchCat  = activeCategory === 'todos' || item.category === activeCategory;
    const matchSearch = item.name.toLowerCase().includes(searchQuery) ||
                        item.desc.toLowerCase().includes(searchQuery);
    return matchCat && matchSearch;
  });

  noResults.classList.toggle('hidden', filtered.length > 0);
  menuGrid.innerHTML = '';

  filtered.forEach(item => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <div class="card-img">${item.emoji}</div>
      <div class="card-body">
        ${badgeHTML(item.badge)}
        <h3>${item.name}</h3>
        <p class="card-desc">${item.desc}</p>
        <div class="card-footer">
          <div class="price">${formatPrice(item.price)}</div>
          <button class="add-btn" data-id="${item.id}">+ Agregar</button>
        </div>
      </div>
    `;

    // Open detail on card click (not on button)
    card.addEventListener('click', e => {
      if (!e.target.classList.contains('add-btn')) openDetail(item);
    });

    card.querySelector('.add-btn').addEventListener('click', e => {
      e.stopPropagation();
      addToCart(item.id);
      animateBtn(e.target);
    });

    menuGrid.appendChild(card);
  });
}

// ─── Cart Logic ────────────────────────────────────────────────────────────────
function addToCart(id) {
  const item = MENU.find(m => m.id === id);
  const existing = cart.find(c => c.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...item, qty: 1 });
  }
  renderCart();
  openCartSidebar();
}

function changeQty(id, delta) {
  const existing = cart.find(c => c.id === id);
  if (!existing) return;
  existing.qty += delta;
  if (existing.qty <= 0) cart = cart.filter(c => c.id !== id);
  renderCart();
}

function renderCart() {
  const total = cart.reduce((s, c) => s + c.price * c.qty, 0);
  const totalItems = cart.reduce((s, c) => s + c.qty, 0);
  cartCount.textContent = totalItems;

  if (cart.length === 0) {
    cartItems.innerHTML = '<p class="empty-cart-msg">Tu carrito está vacío</p>';
    cartFooter.style.display = 'none';
    return;
  }

  cartItems.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-emoji">${item.emoji}</div>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">${formatPrice(item.price)} c/u</div>
      </div>
      <div class="cart-item-controls">
        <button class="qty-btn" data-id="${item.id}" data-delta="-1">−</button>
        <span class="qty-display">${item.qty}</span>
        <button class="qty-btn" data-id="${item.id}" data-delta="1">+</button>
      </div>
    </div>
  `).join('');

  cartFooter.style.display = 'block';
  cartTotal.textContent = formatPrice(total);

  cartItems.querySelectorAll('.qty-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      changeQty(parseInt(btn.dataset.id), parseInt(btn.dataset.delta));
    });
  });
}

// ─── Cart Sidebar ──────────────────────────────────────────────────────────────
function openCartSidebar() {
  cartSidebar.classList.add('open');
  overlay.classList.add('visible');
}

function closeCartSidebar() {
  cartSidebar.classList.remove('open');
  if (!detailModal.classList.contains('visible')) overlay.classList.remove('visible');
}

cartBtn.addEventListener('click', openCartSidebar);
closeCart.addEventListener('click', closeCartSidebar);

// ─── Checkout ──────────────────────────────────────────────────────────────────
checkoutBtn.addEventListener('click', () => {
  closeCartSidebar();
  cart = [];
  renderCart();
  successModal.classList.add('visible');
});

modalCloseBtn.addEventListener('click', () => {
  successModal.classList.remove('visible');
  overlay.classList.remove('visible');
});

// ─── Detail Modal ──────────────────────────────────────────────────────────────
function openDetail(item) {
  detailBody.innerHTML = `
    <div class="detail-img">${item.emoji}</div>
    <div class="detail-info">
      ${badgeHTML(item.badge)}
      <h3>${item.name}</h3>
      <p class="detail-desc">${item.desc}</p>
      <div class="detail-tags">
        ${item.tags.map(t => `<span class="detail-tag">${t}</span>`).join('')}
        <span class="detail-tag">⚠️ ${item.allergens}</span>
      </div>
      <div class="detail-footer">
        <span class="detail-price">${formatPrice(item.price)}</span>
        <button class="detail-add-btn" data-id="${item.id}">🛒 Agregar al pedido</button>
      </div>
    </div>
  `;
  detailModal.classList.add('visible');
  overlay.classList.add('visible');

  detailBody.querySelector('.detail-add-btn').addEventListener('click', () => {
    addToCart(item.id);
    closeDetailModal();
  });
}

function closeDetailModal() {
  detailModal.classList.remove('visible');
  overlay.classList.remove('visible');
}

closeDetail.addEventListener('click', closeDetailModal);

// ─── Overlay ───────────────────────────────────────────────────────────────────
overlay.addEventListener('click', () => {
  closeCartSidebar();
  closeDetailModal();
  successModal.classList.remove('visible');
});

// ─── Category Filter ───────────────────────────────────────────────────────────
categoryNav.querySelectorAll('.cat-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    categoryNav.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeCategory = btn.dataset.category;
    renderMenu();
  });
});

// ─── Search ────────────────────────────────────────────────────────────────────
searchInput.addEventListener('input', () => {
  searchQuery = searchInput.value.trim().toLowerCase();
  renderMenu();
});

// ─── Button Ripple Animation ───────────────────────────────────────────────────
function animateBtn(btn) {
  const orig = btn.textContent;
  btn.textContent = '✓ Agregado';
  btn.style.background = '#a06040';
  setTimeout(() => {
    btn.textContent = orig;
    btn.style.background = '';
  }, 900);
}

// ─── Init ──────────────────────────────────────────────────────────────────────
renderMenu();
renderCart();
