'use strict';

/* ==========================================================
   ShopEase - script.js
   Features: 1 Product search   2 Category filter   3 Add to cart
   4 Cart management   5 Dark mode   6 Form validation
   7 Product details popup   8 Wishlist   9 Back to top
   10 Image slider
   ========================================================== */

/* ---------- Storage helpers (safe if localStorage is blocked) ---------- */
const THEME_KEY = 'shopease-theme';
const CART_KEY = 'shopease-cart';
const WISH_KEY = 'shopease-wishlist';
const MAX_QTY = 10;

function readStorage(key) {
  try { return localStorage.getItem(key); } catch (e) { return null; }
}
function writeStorage(key, value) {
  try { localStorage.setItem(key, value); } catch (e) { /* ignore */ }
}

/* Apply the saved theme straight away so the page does not flash */
if (readStorage(THEME_KEY) === 'dark') {
  document.documentElement.setAttribute('data-theme', 'dark');
}

/* ---------- Product data ----------
   Each product uses a picture from the images folder (image: 'images/...').
   To change a picture, replace the file in the images folder and keep the same file name.
   The emoji is only a backup if a product has no image. */
const products = [
  { id: 1,  name: 'Wireless Headphones', image: 'images/headphones.jpg', category: 'Electronics', price: 1999, emoji: '🎧', tone: 't1', featured: true,
    short: 'Clear sound with up to 20 hours of battery life.',
    details: 'Over-ear wireless headphones with deep bass, a built-in microphone for calls, soft ear cushions and up to 20 hours of playback on a single charge.' },
  { id: 2,  name: 'Smart Watch', image: 'images/smart-watch.jpg', category: 'Electronics', price: 2999, emoji: '⌚', tone: 't2', featured: true,
    short: 'Track your steps, heart rate and notifications.',
    details: 'A lightweight smart watch with a bright display, step and heart-rate tracking, sleep monitoring and call and message alerts. Water resistant for daily use.' },
  { id: 3,  name: 'Bluetooth Speaker', image: 'images/bluetooth-speaker.jpg', category: 'Electronics', price: 1499, emoji: '🔊', tone: 't3',
    short: 'Portable speaker with powerful sound.',
    details: 'A compact Bluetooth speaker that delivers loud, balanced sound. Splash resistant with around 10 hours of playtime, ideal for trips and small parties.' },
  { id: 4,  name: 'Power Bank 10000mAh', image: 'images/power-bank.jpg', category: 'Electronics', price: 899, emoji: '🔋', tone: 't4',
    short: 'Slim power bank for fast on-the-go charging.',
    details: 'A slim 10000mAh power bank with two USB ports and fast charging support. Charges most phones about two times and fits easily in a pocket.' },
  { id: 5,  name: 'Cotton T-Shirt', image: 'images/cotton-tshirt.jpg', category: 'Clothing', price: 499, emoji: '👕', tone: 't3', featured: true,
    short: 'Soft, breathable and perfect for everyday wear.',
    details: 'A classic round-neck T-shirt made from 100% combed cotton. Soft on the skin, breathable and available in sizes S to XXL.' },
  { id: 6,  name: 'Denim Jacket', image: 'images/denim-jacket.jpg', category: 'Clothing', price: 1799, emoji: '🧥', tone: 't2',
    short: 'A timeless jacket that goes with everything.',
    details: 'A durable denim jacket with a comfortable fit, button front and two chest pockets. Easy to style over a T-shirt or a hoodie.' },
  { id: 7,  name: 'Sports Shoes', image: 'images/sports-shoes.jpg', category: 'Clothing', price: 2299, emoji: '👟', tone: 't1',
    short: 'Lightweight shoes with a cushioned sole.',
    details: 'Lightweight, breathable running shoes with a cushioned sole and a strong grip. Comfortable for workouts, walks and everyday use.' },
  { id: 8,  name: 'Summer Dress', image: 'images/summer-dress.jpg', category: 'Clothing', price: 1199, emoji: '👗', tone: 't4',
    short: 'Light and comfortable for warm days.',
    details: 'A flowy summer dress made from light, breathable fabric. Knee length with a flattering fit that works for both casual days and outings.' },
  { id: 9,  name: 'Travel Backpack', image: 'images/travel-backpack.jpg', category: 'Accessories', price: 1299, emoji: '🎒', tone: 't4', featured: true,
    short: 'Water-resistant with room for a 15-inch laptop.',
    details: 'A spacious water-resistant backpack with a padded laptop compartment (up to 15 inches), multiple pockets and comfortable shoulder straps.' },
  { id: 10, name: 'Sunglasses', image: 'images/sunglasses.jpg', category: 'Accessories', price: 699, emoji: '🕶️', tone: 't1',
    short: 'UV-protected lenses with a stylish frame.',
    details: 'Stylish sunglasses with UV400 protected lenses and a lightweight frame. Comfortable to wear all day and a great match for any outfit.' },
  { id: 11, name: 'Leather Handbag', image: 'images/leather-handbag.jpg', category: 'Accessories', price: 1599, emoji: '👜', tone: 't3',
    short: 'Elegant handbag with plenty of space.',
    details: 'A classy faux-leather handbag with a zip closure, inner pockets and a detachable strap. Roomy enough for your phone, wallet and daily essentials.' },
  { id: 12, name: 'Casual Cap', image: 'images/casual-cap.jpg', category: 'Accessories', price: 349, emoji: '🧢', tone: 't2',
    short: 'Adjustable cap for a relaxed everyday look.',
    details: 'A soft cotton cap with an adjustable strap and a curved brim. A simple way to finish a casual outfit and shade your eyes.' }
];

/* ---------- App state ---------- */
let cart = loadCart();
let wishlist = loadWishlist();
let activeCategory = 'All';
let searchText = '';
let currentProductId = null;
let lastFocused = null;
let toastTimer = null;

/* ---------- Small helpers ---------- */
function findProduct(id) {
  return products.find(function (p) { return p.id === id; });
}
function formatPrice(amount) {
  return '₹' + amount.toLocaleString('en-IN');
}
function thumbHTML(p) {
  if (p.image) { return '<img src="' + p.image + '" alt="' + p.name + '">'; }
  return '<span aria-hidden="true">' + p.emoji + '</span>';
}
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) { return; }
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { toast.classList.remove('show'); }, 2200);
}

/* ==========================================================
   5. DARK MODE
   ========================================================== */
function isDark() {
  return document.documentElement.getAttribute('data-theme') === 'dark';
}
function updateThemeButton() {
  const btn = document.getElementById('themeToggle');
  if (!btn) { return; }
  btn.textContent = isDark() ? '☀️' : '🌙';
  btn.setAttribute('aria-label', isDark() ? 'Switch to light mode' : 'Switch to dark mode');
}
function toggleTheme() {
  if (isDark()) {
    document.documentElement.removeAttribute('data-theme');
    writeStorage(THEME_KEY, 'light');
  } else {
    document.documentElement.setAttribute('data-theme', 'dark');
    writeStorage(THEME_KEY, 'dark');
  }
  updateThemeButton();
}

/* ==========================================================
   WISHLIST (8)
   ========================================================== */
function loadWishlist() {
  try {
    const saved = JSON.parse(readStorage(WISH_KEY) || '[]');
    return Array.isArray(saved) ? saved.filter(function (id) { return findProduct(id); }) : [];
  } catch (e) { return []; }
}
function saveWishlist() {
  writeStorage(WISH_KEY, JSON.stringify(wishlist));
}
function updateWishCount() {
  const el = document.getElementById('wishCount');
  if (el) { el.textContent = wishlist.length; }
}
function toggleWishlist(id) {
  const p = findProduct(id);
  const index = wishlist.indexOf(id);
  if (index === -1) {
    wishlist.push(id);
    showToast(p.name + ' added to your wishlist');
  } else {
    wishlist.splice(index, 1);
    showToast(p.name + ' removed from your wishlist');
  }
  saveWishlist();
  updateWishCount();
  renderAllGrids();
  const heart = document.querySelector('.wish[data-id="' + id + '"]');
  if (heart) { heart.focus(); }
}

/* ==========================================================
   PRODUCT CARDS, SEARCH (1) AND CATEGORY FILTER (2)
   ========================================================== */
function productCard(p) {
  const wished = wishlist.includes(p.id);
  return '' +
    '<article class="product">' +
      '<div class="thumb ' + p.tone + '">' + thumbHTML(p) +
        '<button class="wish' + (wished ? ' active' : '') + '" data-action="wish" data-id="' + p.id + '" ' +
          'aria-pressed="' + wished + '" aria-label="' + (wished ? 'Remove ' : 'Add ') + p.name + (wished ? ' from' : ' to') + ' wishlist">' +
          (wished ? '♥' : '♡') + '</button>' +
      '</div>' +
      '<div class="info">' +
        '<span class="tag">' + p.category.toUpperCase() + '</span>' +
        '<h3>' + p.name + '</h3>' +
        '<p class="desc">' + p.short + '</p>' +
        '<div class="price">' + formatPrice(p.price) + '</div>' +
        '<div class="card-actions">' +
          '<button class="btn-outline" data-action="details" data-id="' + p.id + '">View Details</button>' +
          '<button class="btn-sm" data-action="add" data-id="' + p.id + '">Add to Cart</button>' +
        '</div>' +
      '</div>' +
    '</article>';
}

function getVisibleProducts() {
  return products.filter(function (p) {
    let inCategory;
    if (activeCategory === 'All') { inCategory = true; }
    else if (activeCategory === 'Wishlist') { inCategory = wishlist.includes(p.id); }
    else { inCategory = p.category === activeCategory; }
    const matchesSearch = p.name.toLowerCase().includes(searchText);
    return inCategory && matchesSearch;
  });
}

function renderProducts() {
  const grid = document.getElementById('productGrid');
  if (!grid) { return; }
  const list = getVisibleProducts();
  grid.innerHTML = list.map(productCard).join('');

  const count = document.getElementById('resultCount');
  if (count) { count.textContent = list.length + (list.length === 1 ? ' product found' : ' products found'); }

  const empty = document.getElementById('emptyMsg');
  if (empty) {
    empty.hidden = list.length > 0;
    if (list.length === 0) {
      empty.textContent = (activeCategory === 'Wishlist' && searchText === '')
        ? 'Your wishlist is empty. Tap the heart on any product to save it here.'
        : 'No products match your search. Try a different name or category.';
    }
  }
}

function renderFeatured() {
  const grid = document.getElementById('featuredGrid');
  if (!grid) { return; }
  grid.innerHTML = products.filter(function (p) { return p.featured; }).map(productCard).join('');
}

function renderAllGrids() {
  renderFeatured();
  renderProducts();
}

function setCategory(name) {
  activeCategory = name;
  document.querySelectorAll('.chip').forEach(function (chip) {
    const active = chip.dataset.category === name;
    chip.classList.toggle('active', active);
    chip.setAttribute('aria-pressed', active);
  });
  renderProducts();
}

function initProductsPage() {
  const grid = document.getElementById('productGrid');
  if (!grid) { return; }

  const valid = ['All', 'Electronics', 'Clothing', 'Accessories', 'Wishlist'];
  const fromUrl = new URLSearchParams(window.location.search).get('category');
  if (fromUrl && valid.includes(fromUrl)) { activeCategory = fromUrl; }

  document.getElementById('searchInput').addEventListener('input', function (e) {
    searchText = e.target.value.trim().toLowerCase();
    renderProducts();
  });
  document.querySelectorAll('.chip').forEach(function (chip) {
    chip.addEventListener('click', function () { setCategory(chip.dataset.category); });
  });
  setCategory(activeCategory);
}

/* ==========================================================
   ADD TO CART (3) AND CART MANAGEMENT (4)
   ========================================================== */
function loadCart() {
  try {
    const saved = JSON.parse(readStorage(CART_KEY) || '[]');
    if (!Array.isArray(saved)) { return []; }
    return saved
      .filter(function (item) { return findProduct(item.id) && item.qty > 0; })
      .map(function (item) { return { id: item.id, qty: Math.min(Number(item.qty), MAX_QTY) }; });
  } catch (e) { return []; }
}
function saveCart() {
  writeStorage(CART_KEY, JSON.stringify(cart));
}
function cartItemCount() {
  return cart.reduce(function (sum, item) { return sum + item.qty; }, 0);
}
function cartTotal() {
  return cart.reduce(function (sum, item) { return sum + findProduct(item.id).price * item.qty; }, 0);
}
function updateCartCount() {
  const badge = document.getElementById('cartCount');
  const btn = document.getElementById('cartBtn');
  const n = cartItemCount();
  if (badge) { badge.textContent = n; }
  if (btn) { btn.setAttribute('aria-label', 'Open cart, ' + n + (n === 1 ? ' item' : ' items')); }
}

function addToCart(id) {
  const p = findProduct(id);
  const item = cart.find(function (i) { return i.id === id; });
  if (item) {
    if (item.qty >= MAX_QTY) { showToast('You can add up to ' + MAX_QTY + ' of one item'); return; }
    item.qty += 1;
  } else {
    cart.push({ id: id, qty: 1 });
  }
  saveCart();
  updateCartCount();
  renderCart();
  showToast(p.name + ' added to cart');
}

function changeQty(id, change) {
  const item = cart.find(function (i) { return i.id === id; });
  if (!item) { return; }
  const next = item.qty + change;
  if (next > MAX_QTY) { showToast('You can add up to ' + MAX_QTY + ' of one item'); return; }
  if (next <= 0) { removeFromCart(id); return; }
  item.qty = next;
  saveCart();
  updateCartCount();
  renderCart();
}

function removeFromCart(id) {
  cart = cart.filter(function (i) { return i.id !== id; });
  saveCart();
  updateCartCount();
  renderCart();
}

function clearCart() {
  cart = [];
  saveCart();
  updateCartCount();
  renderCart();
}

function renderCart() {
  const box = document.getElementById('cartItems');
  const totalEl = document.getElementById('cartTotal');
  if (!box) { return; }

  if (cart.length === 0) {
    box.innerHTML = '<p class="empty-cart">Your cart is empty.<br>Add something you like!</p>';
  } else {
    box.innerHTML = cart.map(function (item) {
      const p = findProduct(item.id);
      return '' +
        '<div class="cart-item">' +
          '<div class="mini ' + p.tone + '">' + thumbHTML(p) + '</div>' +
          '<div class="cart-info">' +
            '<strong>' + p.name + '</strong>' +
            '<span>' + formatPrice(p.price) + ' each</span>' +
            '<div class="qty">' +
              '<button data-action="dec" data-id="' + p.id + '" aria-label="Decrease quantity of ' + p.name + '">−</button>' +
              '<span class="num" aria-label="Quantity">' + item.qty + '</span>' +
              '<button data-action="inc" data-id="' + p.id + '" aria-label="Increase quantity of ' + p.name + '">+</button>' +
            '</div>' +
          '</div>' +
          '<div class="line-total">' +
            '<span>' + formatPrice(p.price * item.qty) + '</span>' +
            '<button class="remove" data-action="remove" data-id="' + p.id + '" aria-label="Remove ' + p.name + ' from cart">Remove</button>' +
          '</div>' +
        '</div>';
    }).join('');
  }
  if (totalEl) { totalEl.textContent = formatPrice(cartTotal()); }
}

function openCart() {
  const drawer = document.getElementById('cartDrawer');
  const overlay = document.getElementById('overlay');
  if (!drawer) { return; }
  lastFocused = document.activeElement;
  drawer.classList.add('open');
  drawer.setAttribute('aria-hidden', 'false');
  overlay.hidden = false;
  document.body.classList.add('no-scroll');
  document.getElementById('closeCart').focus();
}
function closeCart() {
  const drawer = document.getElementById('cartDrawer');
  if (!drawer || !drawer.classList.contains('open')) { return; }
  drawer.classList.remove('open');
  drawer.setAttribute('aria-hidden', 'true');
  document.getElementById('overlay').hidden = true;
  document.body.classList.remove('no-scroll');
  if (lastFocused) { lastFocused.focus(); }
}

/* ==========================================================
   7. PRODUCT DETAILS POPUP
   ========================================================== */
function openModal(id) {
  const p = findProduct(id);
  const modal = document.getElementById('productModal');
  if (!p || !modal) { return; }
  currentProductId = id;
  lastFocused = document.activeElement;

  const img = document.getElementById('modalImage');
  img.className = 'modal-img ' + p.tone;
  img.innerHTML = thumbHTML(p);
  document.getElementById('modalCategory').textContent = p.category.toUpperCase();
  document.getElementById('modalTitle').textContent = p.name;
  document.getElementById('modalPrice').textContent = formatPrice(p.price);
  document.getElementById('modalDesc').textContent = p.details;

  modal.hidden = false;
  document.body.classList.add('no-scroll');
  document.getElementById('modalClose').focus();
}
function closeModal() {
  const modal = document.getElementById('productModal');
  if (!modal || modal.hidden) { return; }
  modal.hidden = true;
  document.body.classList.remove('no-scroll');
  if (lastFocused) { lastFocused.focus(); }
}

/* ==========================================================
   10. IMAGE SLIDER (home page banners)
   ========================================================== */
function initSlider() {
  const slider = document.getElementById('slider');
  if (!slider) { return; }
  const slides = slider.querySelectorAll('.slide');
  const dotsBox = document.getElementById('sliderDots');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let index = 0;
  let timer = null;

  const dots = Array.prototype.map.call(slides, function (slide, n) {
    const dot = document.createElement('button');
    dot.className = 'dot';
    dot.setAttribute('aria-label', 'Go to banner ' + (n + 1));
    dot.addEventListener('click', function () { show(n); restart(); });
    dotsBox.appendChild(dot);
    return dot;
  });

  function show(n) {
    index = (n + slides.length) % slides.length;
    slides.forEach(function (slide, i) { slide.classList.toggle('active', i === index); });
    dots.forEach(function (dot, i) {
      dot.classList.toggle('active', i === index);
      dot.setAttribute('aria-current', i === index ? 'true' : 'false');
    });
  }
  function start() {
    if (reduceMotion) { return; }
    stop();
    timer = setInterval(function () { show(index + 1); }, 5000);
  }
  function stop() { clearInterval(timer); }
  function restart() { stop(); start(); }

  document.getElementById('prevSlide').addEventListener('click', function () { show(index - 1); restart(); });
  document.getElementById('nextSlide').addEventListener('click', function () { show(index + 1); restart(); });
  slider.addEventListener('mouseenter', stop);
  slider.addEventListener('mouseleave', start);
  slider.addEventListener('focusin', stop);
  slider.addEventListener('focusout', start);

  show(0);
  start();
}

/* ==========================================================
   6. CONTACT FORM VALIDATION
   ========================================================== */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) { return; }
  const status = document.getElementById('formStatus');
  const names = ['fullname', 'email', 'phone', 'subject', 'message'];

  const validators = {
    fullname: function (v) { return v.trim().length >= 3 ? '' : 'Please enter your full name (at least 3 letters).'; },
    email: function (v) {
      if (v.trim() === '') { return 'Please enter your email address.'; }
      return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Enter a valid email, like name@example.com.';
    },
    phone: function (v) { return /^\d{10}$/.test(v.trim()) ? '' : 'Enter a 10-digit phone number (digits only).'; },
    subject: function (v) { return v.trim().length >= 3 ? '' : 'Please add a subject (at least 3 characters).'; },
    message: function (v) { return v.trim().length >= 10 ? '' : 'Please write a message of at least 10 characters.'; }
  };

  function validateField(name) {
    const input = form.elements[name];
    const msg = validators[name](input.value);
    document.getElementById('err-' + name).textContent = msg;
    input.classList.toggle('invalid', msg !== '');
    input.setAttribute('aria-invalid', msg !== '');
    return msg === '';
  }
  function showStatus(text, type) {
    status.textContent = text;
    status.className = 'form-status ' + type;
    status.hidden = false;
  }

  names.forEach(function (name) {
    form.elements[name].addEventListener('blur', function () { validateField(name); });
    form.elements[name].addEventListener('input', function () {
      if (form.elements[name].classList.contains('invalid')) { validateField(name); }
    });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    let firstInvalid = null;
    names.forEach(function (name) {
      if (!validateField(name) && !firstInvalid) { firstInvalid = form.elements[name]; }
    });
    if (firstInvalid) {
      showStatus('Please fix the highlighted fields and try again.', 'fail');
      firstInvalid.focus();
      return;
    }
    const firstName = form.elements.fullname.value.trim().split(' ')[0];
    form.reset();
    showStatus('Thank you, ' + firstName + '! Your message has been sent. We will get back to you soon.', 'success');
  });

  form.addEventListener('reset', function () {
    names.forEach(function (name) {
      document.getElementById('err-' + name).textContent = '';
      form.elements[name].classList.remove('invalid');
      form.elements[name].setAttribute('aria-invalid', 'false');
    });
    status.hidden = true;
  });
}

/* ==========================================================
   9. BACK TO TOP, MOBILE MENU, GLOBAL EVENTS
   ========================================================== */
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) { return; }
  window.addEventListener('scroll', function () { btn.hidden = window.scrollY < 400; });
  btn.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
}

function initMenu() {
  const btn = document.getElementById('menuBtn');
  const nav = document.getElementById('mainNav');
  if (!btn || !nav) { return; }
  btn.addEventListener('click', function () {
    const open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
  });
}

/* One click listener handles every button that has data-action */
document.addEventListener('click', function (e) {
  const btn = e.target.closest('[data-action]');
  if (!btn) { return; }
  const id = Number(btn.dataset.id);
  const action = btn.dataset.action;

  if (action === 'add') { addToCart(id); }
  else if (action === 'wish') { toggleWishlist(id); }
  else if (action === 'details') { openModal(id); }
  else if (action === 'inc' || action === 'dec') {
    changeQty(id, action === 'inc' ? 1 : -1);
    const again = document.querySelector('[data-action="' + action + '"][data-id="' + id + '"]');
    if (again) { again.focus(); }
  }
  else if (action === 'remove') { removeFromCart(id); showToast('Item removed from cart'); }
});

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') { closeModal(); closeCart(); }
});

function bindStaticButtons() {
  const on = function (id, event, fn) {
    const el = document.getElementById(id);
    if (el) { el.addEventListener(event, fn); }
  };
  on('themeToggle', 'click', toggleTheme);
  on('cartBtn', 'click', openCart);
  on('closeCart', 'click', closeCart);
  on('overlay', 'click', closeCart);
  on('clearCart', 'click', function () {
    if (cart.length === 0) { showToast('Your cart is already empty'); return; }
    clearCart();
    showToast('Cart cleared');
  });
  on('checkoutBtn', 'click', function () {
    if (cart.length === 0) { showToast('Your cart is empty'); return; }
    showToast('This is a demo store, so no real checkout is needed. Thank you!');
  });
  on('modalClose', 'click', closeModal);
  on('productModal', 'click', function (e) { if (e.target.id === 'productModal') { closeModal(); } });
  on('modalAdd', 'click', function () { addToCart(currentProductId); });
}

/* ---------- Start everything ---------- */
updateThemeButton();
updateCartCount();
updateWishCount();
renderCart();
renderFeatured();
bindStaticButtons();
initMenu();
initBackToTop();
initSlider();
initProductsPage();
initContactForm();
