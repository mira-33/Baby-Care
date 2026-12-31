// ================= PRODUCT DATA =================
// [id, name, category, emoji, price, brand, age, rating, description]
const RAW = [
  [1, 'Disposable Diapers (64 pcs)', 'Diapers', '🧷', 699, 'SoftNest', '0-6', 4.6, 'Breathable, leak-guard diapers with a wetness indicator.'],
  [2, 'Cloth Diapers (Pack of 4)', 'Diapers', '🩲', 849, 'EcoBub', '6-12', 4.3, 'Washable and adjustable cotton diapers that are gentle on skin.'],
  [3, 'Baby Wipes (3 x 72)', 'Diapers', '🧻', 299, 'SoftNest', '0-6', 4.7, 'Fragrance-free water wipes with aloe.'],
  [4, 'Diaper Rash Cream', 'Diapers', '🧴', 249, 'PureTot', '0-6', 4.4, 'Zinc oxide cream that forms a protective barrier.'],
  [5, 'Portable Changing Pad', 'Diapers', '🟦', 599, 'EcoBub', '0-6', 4.2, 'Foldable waterproof pad for changes on the go.'],
  [6, 'Anti-Colic Baby Bottle', 'Feeding', '🍼', 449, 'PureTot', '0-6', 4.8, 'BPA-free 250 ml bottle with an anti-colic valve.'],
  [7, 'Electric Breast Pump', 'Feeding', '🤱', 2999, 'MomEase', '0-6', 4.5, 'Quiet, rechargeable pump with adjustable suction levels.'],
  [8, 'Organic Baby Cereal', 'Feeding', '🥣', 349, 'PureTot', '6-12', 4.1, 'Iron-fortified rice and ragi cereal for babies 6 months and up.'],
  [9, 'Bibs & Burp Cloths Set', 'Feeding', '🧣', 399, 'LittleLoom', '0-6', 4.5, 'Six absorbent cotton pieces with snap buttons.'],
  [10, 'Adjustable High Chair', 'Feeding', '🪑', 3499, 'CozyCot', '6-12', 4.4, 'Sturdy chair with a removable tray and safety harness.'],
  [11, 'Onesies & Bodysuits (Pack of 3)', 'Clothing', '👶', 599, 'LittleLoom', '0-6', 4.7, 'Soft organic cotton with easy snap closures.'],
  [12, 'Cozy Sleepwear Set', 'Clothing', '🌙', 549, 'LittleLoom', '12-24', 4.6, 'Two-piece night suit in breathable fabric.'],
  [13, 'Hooded Outerwear Jacket', 'Clothing', '🧥', 899, 'LittleLoom', '12-24', 4.3, 'Warm padded jacket with a soft fleece lining.'],
  [14, 'First Walker Baby Shoes', 'Clothing', '👟', 499, 'TinyStep', '6-12', 4.2, 'Flexible anti-slip soles for early steps.'],
  [15, 'Hat & Mittens Set', 'Clothing', '🧤', 279, 'TinyStep', '0-6', 4.4, 'Gentle knit set that keeps newborns warm.'],
  [16, 'Wooden Crib', 'Nursery', '🛏️', 7999, 'CozyCot', '0-6', 4.8, 'Solid wood crib with an adjustable mattress height.'],
  [17, 'Travel Bassinet', 'Nursery', '🧺', 2499, 'CozyCot', '0-6', 4.3, 'Lightweight bassinet with a mesh side for airflow.'],
  [18, 'Video Baby Monitor', 'Nursery', '📹', 4599, 'SafeSound', '0-6', 4.5, 'Night vision, two-way talk and temperature alerts.'],
  [19, 'Maternity Wear Dress', 'Maternity', '👗', 1199, 'MomEase', 'Mom', 4.4, 'Stretchy, nursing-friendly dress for all trimesters.'],
  [20, 'Nursing Pillow', 'Maternity', '🛋️', 999, 'MomEase', 'Mom', 4.6, 'Supportive C-shaped pillow with a washable cover.'],
  [21, 'Pregnancy Essentials Kit', 'Maternity', '🎁', 1499, 'MomEase', 'Mom', 4.5, 'Belly support band, body lotion and a comfort eye mask.'],
  [22, 'Soft Rattle Toy Set', 'Toys', '🪇', 379, 'PlayPal', '0-6', 4.5, 'Easy-grip rattles made from non-toxic material.'],
  [23, 'Stacking Rings', 'Toys', '🎯', 329, 'PlayPal', '6-12', 4.6, 'Colourful rings that build hand-eye coordination.'],
  [24, 'Board Books (Set of 5)', 'Toys', '📚', 459, 'PlayPal', '12-24', 4.9, 'Sturdy picture books for animals, colours and numbers.']
];

const PRODUCTS = RAW.map(([id, name, category, icon, price, brand, age, rating, desc]) =>
  ({ id, name, category, icon, price, brand, age, rating, desc }));

const CATEGORIES = { Diapers: '🧷', Feeding: '🍼', Clothing: '👕', Nursery: '🛏️', Toys: '🧸', Maternity: '🤰' };
const AGES = { '0-6': '0-6 months', '6-12': '6-12 months', '12-24': '12-24 months', Mom: 'For Mom' };

// ================= STATE & HELPERS =================
const load = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem('bc_' + key)) ?? fallback; }
  catch { return fallback; }
};
const save = (key, value) => {
  try { localStorage.setItem('bc_' + key, JSON.stringify(value)); } catch { /* storage blocked */ }
};

const state = {
  cart: load('cart', []),          // [{id, qty}]
  wishlist: load('wishlist', []),  // [id]
  registry: load('registry', []),  // [id]
  users: load('users', []),
  email: load('email', null),
  age: '0-6'
};

const $ = (sel) => document.querySelector(sel);
const app = $('#app');
const money = (n) => '₹' + n.toLocaleString('en-IN');
const product = (id) => PRODUCTS.find(p => p.id === Number(id));
const currentUser = () => state.users.find(u => u.email === state.email);
const esc = (s = '') => String(s).replace(/[&<>"']/g, c =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// Demo-only scramble so passwords are not stored as plain text. Not real security.
const hash = (text) => [...text].reduce((h, c) => (h * 31 + c.charCodeAt(0)) | 0, 7);

function persist() {
  ['cart', 'wishlist', 'registry', 'users', 'email'].forEach(k => save(k, state[k]));
  updateHeader();
}

function updateHeader() {
  $('#cartCount').textContent = state.cart.reduce((n, i) => n + i.qty, 0);
  $('#wishCount').textContent = state.wishlist.length;
  const user = currentUser();
  $('#userName').textContent = user ? user.name.split(' ')[0] : 'Login';
}

let toastTimer;
function toast(message) {
  const el = $('#toast');
  el.textContent = message;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2000);
}

function totals() {
  const subtotal = state.cart.reduce((sum, i) => sum + product(i.id).price * i.qty, 0);
  const shipping = subtotal === 0 || subtotal >= 999 ? 0 : 79;
  return { subtotal, shipping, total: subtotal + shipping };
}

function summaryRows() {
  const t = totals();
  return `
    <div class="row"><span>Subtotal</span><span>${money(t.subtotal)}</span></div>
    <div class="row"><span>Shipping</span><span>${t.shipping ? money(t.shipping) : 'Free'}</span></div>
    <div class="row total"><span>Total</span><span>${money(t.total)}</span></div>`;
}

const emptyState = (icon, text) => `
  <div class="empty"><span>${icon}</span><p>${text}</p><br><a class="btn" href="#/products">Shop now</a></div>`;

function card(p) {
  const liked = state.wishlist.includes(p.id);
  return `
    <article class="card">
      <button class="heart" data-action="wish" data-id="${p.id}" aria-label="Toggle wishlist">${liked ? '♥' : '♡'}</button>
      <a href="#/product/${p.id}" class="thumb ${p.id % 2 ? '' : 'blue'}">${p.icon}</a>
      <div class="card-body">
        <a href="#/product/${p.id}"><h3>${p.name}</h3></a>
        <small class="muted">${p.brand} · ${AGES[p.age]}</small>
        <span class="stars">★ ${p.rating}</span>
        <span class="price">${money(p.price)}</span>
        <button class="btn small" data-action="add" data-id="${p.id}">Add to Cart</button>
      </div>
    </article>`;
}
const grid = (list) => `<div class="grid">${list.map(card).join('')}</div>`;

// ================= PAGES =================
function homePage() {
  const featured = [6, 11, 16, 24].map(product);
  const best = [...PRODUCTS].sort((a, b) => b.rating - a.rating).slice(0, 4);
  app.innerHTML = `
    <section class="hero">
      <div>
        <h1>Gentle care for your little one 💗</h1>
        <p>Diapers, feeding, clothing, nursery, toys and maternity essentials, all in one place.</p>
        <a class="btn" href="#/products">Shop Now</a>
        <a class="btn outline" href="#/account/registry">Baby Registry</a>
      </div>
      <div class="hero-art">${['🍼', '🧸', '👶', '🧷', '👕', '🤰'].map(e => `<span>${e}</span>`).join('')}</div>
    </section>

    <h2>Shop by Category</h2>
    <div class="categories">
      ${Object.entries(CATEGORIES).map(([name, icon]) =>
        `<a class="category" href="#/products?category=${name}"><span>${icon}</span>${name}</a>`).join('')}
    </div>

    <h2>Featured Products</h2>${grid(featured)}

    <h2>Recommended by Age</h2>
    <div class="chips">
      ${Object.entries(AGES).map(([key, label]) =>
        `<button class="chip ${state.age === key ? 'active' : ''}" data-action="age" data-id="${key}">${label}</button>`).join('')}
    </div>
    <div id="ageList">${grid(PRODUCTS.filter(p => p.age === state.age).slice(0, 4))}</div>

    <h2>Bestsellers</h2>${grid(best)}`;
}

function productsPage(params) {
  const filters = {
    q: params.get('q') || '',
    category: params.get('category') || '',
    age: '', brand: '', max: 8000, sort: ''
  };
  const options = (list, label) => `<option value="">${label}</option>` +
    list.map(([v, t]) => `<option value="${v}" ${v === filters.category ? 'selected' : ''}>${t}</option>`).join('');
  const brands = [...new Set(PRODUCTS.map(p => p.brand))].sort();

  app.innerHTML = `
    <h1>${filters.category ? esc(filters.category) : 'All Products'}</h1>
    <div class="split">
      <aside class="panel form" id="filters">
        <label>Category <select name="category">${options(Object.keys(CATEGORIES).map(c => [c, c]), 'All')}</select></label>
        <label>Age <select name="age">${options(Object.entries(AGES), 'All ages')}</select></label>
        <label>Brand <select name="brand">${options(brands.map(b => [b, b]), 'All brands')}</select></label>
        <label>Max price: <span id="maxLabel">${money(filters.max)}</span>
          <input type="range" name="max" min="200" max="8000" step="100" value="8000"></label>
      </aside>
      <section>
        <div class="toolbar">
          <span id="count"></span>
          <select id="sort" aria-label="Sort by">
            <option value="">Sort: Featured</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>
        <div id="results"></div>
      </section>
    </div>`;

  const apply = () => {
    const q = filters.q.toLowerCase();
    let list = PRODUCTS.filter(p =>
      (!q || `${p.name} ${p.category} ${p.brand} ${p.desc}`.toLowerCase().includes(q)) &&
      (!filters.category || p.category === filters.category) &&
      (!filters.age || p.age === filters.age) &&
      (!filters.brand || p.brand === filters.brand) &&
      p.price <= filters.max);
    if (filters.sort === 'low') list.sort((a, b) => a.price - b.price);
    if (filters.sort === 'high') list.sort((a, b) => b.price - a.price);
    if (filters.sort === 'rating') list.sort((a, b) => b.rating - a.rating);
    $('#count').textContent = `${list.length} product(s)` + (filters.q ? ` for "${filters.q}"` : '');
    $('#results').innerHTML = list.length ? grid(list) : emptyState('🔍', 'No products match your filters.');
  };

  $('#filters').addEventListener('input', (e) => {
    filters[e.target.name] = e.target.name === 'max' ? Number(e.target.value) : e.target.value;
    $('#maxLabel').textContent = money(filters.max);
    apply();
  });
  $('#sort').addEventListener('change', (e) => { filters.sort = e.target.value; apply(); });
  apply();
}

function detailPage(id) {
  const p = product(id);
  if (!p) return (app.innerHTML = emptyState('😕', 'Product not found.'));
  const views = [p.icon, '📦', CATEGORIES[p.category]];
  const related = PRODUCTS.filter(x => x.category === p.category && x.id !== p.id).slice(0, 4);

  app.innerHTML = `
    <div class="detail">
      <div>
        <div class="thumb main-image" id="mainImage">${p.icon}</div>
        <div class="thumbs">
          ${views.map((v, i) => `<button class="${i ? '' : 'active'}" data-action="image" data-id="${v}" aria-label="View ${i + 1}">${v}</button>`).join('')}
        </div>
      </div>
      <div>
        <span class="tag">${p.category}</span>
        <h1>${p.name}</h1>
        <p class="stars">★ ${p.rating} / 5</p>
        <p class="price">${money(p.price)}</p>
        <p>${p.desc}</p>
        <p><b>Brand:</b> ${p.brand}<br><b>Age range:</b> ${AGES[p.age]}</p>
        <div class="actions">
          <span class="qty">
            <button data-action="detail-qty" data-id="-1" aria-label="Decrease">−</button>
            <b id="detailQty">1</b>
            <button data-action="detail-qty" data-id="1" aria-label="Increase">+</button>
          </span>
          <button class="btn" data-action="add-detail" data-id="${p.id}">Add to Cart</button>
          <button class="btn outline" data-action="wish" data-id="${p.id}">${state.wishlist.includes(p.id) ? '♥ Wishlisted' : '♡ Wishlist'}</button>
          <button class="btn outline" data-action="registry" data-id="${p.id}">${state.registry.includes(p.id) ? '✓ In Registry' : '🎁 Add to Registry'}</button>
        </div>
      </div>
    </div>
    <h2>Related Products</h2>${grid(related)}`;
}

function cartPage() {
  if (!state.cart.length) return (app.innerHTML = '<h1>Shopping Cart</h1>' + emptyState('🛒', 'Your cart is empty.'));
  app.innerHTML = `
    <h1>Shopping Cart</h1>
    <div class="split right">
      <div class="panel">
        ${state.cart.map(i => {
          const p = product(i.id);
          return `
            <div class="line">
              <div class="thumb">${p.icon}</div>
              <div>
                <a href="#/product/${p.id}"><b>${p.name}</b></a><br>
                <span class="muted">${money(p.price)} each</span><br>
                <button class="link" data-action="remove" data-id="${p.id}">Remove</button>
              </div>
              <span class="qty">
                <button data-action="dec" data-id="${p.id}" aria-label="Decrease">−</button>
                <b>${i.qty}</b>
                <button data-action="inc" data-id="${p.id}" aria-label="Increase">+</button>
              </span>
              <b>${money(p.price * i.qty)}</b>
            </div>`;
        }).join('')}
      </div>
      <aside class="panel">
        <h3>Order Summary</h3>
        ${summaryRows()}
        <a class="btn block" href="#/checkout">Proceed to Checkout</a>
      </aside>
    </div>`;
}

function checkoutPage() {
  if (!state.cart.length) return cartPage();
  const user = currentUser();
  if (!user) {
    toast('Please login to checkout');
    save('next', '#/checkout');
    return (location.hash = '#/login');
  }
  const a = user.addresses[0] || {};
  const field = (name, label, value, extra = '') =>
    `<label>${label}<input name="${name}" value="${esc(value)}" required ${extra}></label>`;

  app.innerHTML = `
    <h1>Checkout</h1>
    <form id="checkoutForm" class="split right">
      <div class="panel form">
        <h3>Shipping Address</h3>
        ${field('name', 'Full name', a.name || user.name)}
        ${field('phone', 'Phone (10 digits)', a.phone, 'pattern="[0-9]{10}" inputmode="numeric"')}
        ${field('street', 'Address', a.street)}
        ${field('city', 'City', a.city)}
        ${field('pin', 'PIN code (6 digits)', a.pin, 'pattern="[0-9]{6}" inputmode="numeric"')}
        <h3>Payment Method (simulated)</h3>
        ${['UPI', 'Credit / Debit Card', 'Cash on Delivery'].map((m, i) =>
          `<label class="option"><input type="radio" name="payment" value="${m}" ${i ? '' : 'checked'}> ${m}</label>`).join('')}
        <small class="muted">This is a demo. No payment details are collected.</small>
      </div>
      <aside class="panel">
        <h3>Order Summary</h3>
        ${state.cart.map(i => `<div class="row"><span>${product(i.id).name} × ${i.qty}</span><span>${money(product(i.id).price * i.qty)}</span></div>`).join('')}
        <hr>${summaryRows()}
        <button class="btn block" type="submit">Place Order</button>
      </aside>
    </form>`;

  $('#checkoutForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const { payment, ...address } = Object.fromEntries(new FormData(e.target));
    const order = {
      id: 'BC' + Date.now().toString().slice(-8),
      date: Date.now(),
      items: state.cart.map(i => ({ ...i })),
      total: totals().total,
      payment, address
    };
    user.orders.unshift(order);
    if (!user.addresses.some(x => x.street === address.street && x.pin === address.pin)) {
      user.addresses.unshift(address);
    }
    state.cart = [];
    persist();
    toast(`Order ${order.id} placed 🎉`);
    location.hash = '#/account/orders';
  });
}

// Simulated tracking: the order moves one step every 30 seconds
function tracking(order) {
  const steps = ['Placed', 'Packed', 'Shipped', 'Delivered'];
  const stage = Math.min(3, Math.floor((Date.now() - order.date) / 30000));
  return `<div class="track">${steps.map((s, i) => `<div class="${i <= stage ? 'done' : ''}">${s}</div>`).join('')}</div>`;
}

function accountPage(tab = 'profile') {
  const user = currentUser();
  const guestTabs = ['wishlist', 'registry'];
  if (!user && !guestTabs.includes(tab)) return loginPage();

  const listPage = (ids, icon, message) => ids.length ? grid(ids.map(product)) : emptyState(icon, message);
  const views = {
    profile: () => `
      <form class="panel form" id="profileForm">
        <h3>Profile</h3>
        <label>Name <input name="name" value="${esc(user.name)}" required></label>
        <label>Email <input value="${esc(user.email)}" disabled></label>
        <button class="btn" type="submit">Save</button>
        <button class="btn outline" type="button" data-action="logout">Logout</button>
      </form>`,
    orders: () => user.orders.length ? user.orders.map(o => `
      <div class="panel">
        <div class="row"><b>Order ${o.id}</b><b>${money(o.total)}</b></div>
        <div class="muted">${new Date(o.date).toLocaleString('en-IN')} · ${esc(o.payment)}</div>
        <p>${o.items.map(i => `${product(i.id).name} × ${i.qty}`).join(', ')}</p>
        ${tracking(o)}
      </div><br>`).join('') : emptyState('📦', 'No orders yet.'),
    addresses: () => user.addresses.length ? user.addresses.map((a, i) => `
      <div class="panel">
        <b>${esc(a.name)}</b><br>${esc(a.street)}, ${esc(a.city)} - ${esc(a.pin)}<br>📞 ${esc(a.phone)}<br>
        <button class="link" data-action="del-address" data-id="${i}">Delete</button>
      </div><br>`).join('') : emptyState('🏠', 'No saved addresses. They are saved when you place an order.'),
    wishlist: () => listPage(state.wishlist, '♡', 'Your wishlist is empty.'),
    registry: () => '<p class="muted">Items your family and friends could gift. Add them from any product page.</p><br>' +
      listPage(state.registry, '🎁', 'Your baby registry is empty.')
  };
  const labels = { profile: 'Profile', orders: 'Order History', addresses: 'Saved Addresses', wishlist: 'Wishlist', registry: 'Baby Registry' };
  if (!views[tab]) tab = 'profile';

  app.innerHTML = `
    <h1>My Account</h1>
    <div class="chips">
      ${Object.entries(labels).map(([k, v]) => `<a class="chip ${k === tab ? 'active' : ''}" href="#/account/${k}">${v}</a>`).join('')}
    </div>
    ${views[tab]()}`;

  $('#profileForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    user.name = new FormData(e.target).get('name').trim() || user.name;
    persist();
    toast('Profile saved');
  });
}

function loginPage(mode = 'login') {
  const isRegister = mode === 'register';
  app.innerHTML = `
    <div class="panel auth">
      <div class="chips">
        <button class="chip ${isRegister ? '' : 'active'}" data-action="auth" data-id="login">Login</button>
        <button class="chip ${isRegister ? 'active' : ''}" data-action="auth" data-id="register">Register</button>
      </div>
      <form class="form" id="authForm">
        ${isRegister ? '<label>Name <input name="name" required></label>' : ''}
        <label>Email <input type="email" name="email" required></label>
        <label>Password <input type="password" name="password" minlength="6" required></label>
        <button class="btn" type="submit">${isRegister ? 'Create Account' : 'Login'}</button>
        <small class="muted">Demo login stored only in this browser. Do not use a real password.</small>
      </form>
    </div>`;

  $('#authForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    const email = data.email.toLowerCase();
    const found = state.users.find(u => u.email === email);
    if (isRegister) {
      if (found) return toast('Email already registered');
      state.users.push({ name: data.name.trim() || 'Parent', email, pass: hash(data.password), orders: [], addresses: [] });
    } else if (!found || found.pass !== hash(data.password)) {
      return toast('Wrong email or password');
    }
    state.email = email;
    persist();
    toast('Welcome to BabyCare 💗');
    const next = load('next', '#/account');
    save('next', '#/account');
    if (location.hash === next) router(); else location.hash = next;
  });
}

function aboutPage() {
  app.innerHTML = `
    <section class="hero"><div><h1>Our Story</h1>
      <p>BabyCare began with a simple idea: parents should find safe, gentle and affordable essentials without the stress.</p></div>
      <div class="hero-art"><span>👨‍👩‍👧</span><span>💗</span><span>🧸</span></div></section>
    <h2>Our Mission</h2>
    <p>To support every family, from pregnancy to the toddler years, with trusted products and helpful guidance.</p>
    <h2>Parenting Tips</h2>
    <div class="cols">
      <div class="panel"><h3>😴 Safe sleep</h3><p>Place babies on their back on a firm, flat mattress with no pillows or loose blankets.</p></div>
      <div class="panel"><h3>🍼 Feeding</h3><p>Health bodies advise breast milk alone for about 6 months, then adding solid foods. Ask your paediatrician.</p></div>
      <div class="panel"><h3>🧷 Skin care</h3><p>Change diapers often and let the skin dry before putting on a fresh one.</p></div>
    </div>`;
}

function contactPage() {
  app.innerHTML = `
    <h1>Contact Us</h1>
    <div class="split right">
      <form class="panel form" id="contactForm">
        <label>Name <input name="name" required></label>
        <label>Email <input type="email" name="email" required></label>
        <label>Message <textarea name="message" rows="5" required></textarea></label>
        <button class="btn" type="submit">Send Message</button>
      </form>
      <aside class="panel">
        <h3>Reach us (sample details)</h3>
        <p>📍 12 Sample Street, Chennai, Tamil Nadu</p>
        <p>📞 +91 00000 00000</p>
        <p>✉️ care@babycare.example</p>
        <p>🕘 Mon-Sat, 9 AM to 6 PM</p>
      </aside>
    </div>`;
  $('#contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    e.target.reset();
    toast('Thank you! Message received (demo).');
  });
}

// ================= ROUTER =================
function router() {
  const [path, query] = (location.hash.slice(2) || 'home').split('?');
  const [page, arg] = path.split('/');
  const params = new URLSearchParams(query);

  const routes = {
    home: homePage,
    products: () => productsPage(params),
    product: () => detailPage(arg),
    cart: cartPage,
    checkout: checkoutPage,
    account: () => accountPage(arg),
    login: () => loginPage(),
    about: aboutPage,
    contact: contactPage
  };
  (routes[page] || homePage)();

  $('#nav').classList.remove('open');
  $('#hamburger').setAttribute('aria-expanded', 'false');
  document.querySelectorAll('.nav a').forEach(a =>
    a.classList.toggle('active', a.getAttribute('href') === (location.hash || '#/home')));
  window.scrollTo({ top: 0, behavior: 'instant' });
}

// Re-draw the current page without jumping to the top
function refresh() {
  const y = window.scrollY;
  router();
  window.scrollTo({ top: y, behavior: 'instant' });
}

// ================= EVENTS =================
function addToCart(id, qty = 1) {
  const item = state.cart.find(i => i.id === id);
  if (item) item.qty += qty;
  else state.cart.push({ id, qty });
  persist();
  toast(`${product(id).name} added to cart`);
}

function toggle(listName, id) {
  const list = state[listName];
  const index = list.indexOf(id);
  if (index > -1) list.splice(index, 1);
  else list.push(id);
  persist();
  toast(`${index > -1 ? 'Removed from' : 'Added to'} ${listName}`);
}

document.addEventListener('click', (e) => {
  const button = e.target.closest('[data-action]');
  if (!button) return;
  const { action, id } = button.dataset;
  const num = Number(id);
  const item = state.cart.find(i => i.id === num);

  const actions = {
    add: () => addToCart(num),
    'add-detail': () => addToCart(num, Number($('#detailQty').textContent)),
    'detail-qty': () => { $('#detailQty').textContent = Math.max(1, Number($('#detailQty').textContent) + num); },
    image: () => {
      $('#mainImage').textContent = id;
      document.querySelectorAll('.thumbs button').forEach(b => b.classList.toggle('active', b === button));
    },
    inc: () => { item.qty++; persist(); refresh(); },
    dec: () => { item.qty = Math.max(1, item.qty - 1); persist(); refresh(); },
    remove: () => { state.cart = state.cart.filter(i => i.id !== num); persist(); refresh(); },
    wish: () => {
      toggle('wishlist', num);
      const on = state.wishlist.includes(num);
      // update buttons in place so product filters are not reset
      if (location.hash.startsWith('#/account')) return refresh();
      document.querySelectorAll(`[data-action="wish"][data-id="${num}"]`).forEach(b => {
        b.textContent = b.classList.contains('heart') ? (on ? '♥' : '♡') : (on ? '♥ Wishlisted' : '♡ Wishlist');
      });
    },
    registry: () => {
      toggle('registry', num);
      button.textContent = state.registry.includes(num) ? '✓ In Registry' : '🎁 Add to Registry';
    },
    age: () => { state.age = id; refresh(); },
    auth: () => loginPage(id),
    logout: () => { state.email = null; persist(); toast('Logged out'); location.hash = '#/home'; },
    'del-address': () => { currentUser().addresses.splice(num, 1); persist(); refresh(); }
  };
  actions[action]?.();
});

$('#searchForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const q = $('#searchInput').value.trim();
  const target = '#/products' + (q ? '?q=' + encodeURIComponent(q) : '');
  if (location.hash === target) router(); else location.hash = target;
});

$('#hamburger').addEventListener('click', () => {
  const open = $('#nav').classList.toggle('open');
  $('#hamburger').setAttribute('aria-expanded', String(open));
});

window.addEventListener('hashchange', router);
updateHeader();
router();
