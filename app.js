// Menu Data (Authentic Hyderabadi Selection in INR)
const menuItems = [
  {
    id: 1,
    name: "Nizami Kachchi Gosht Dum Biryani",
    category: "biryani",
    veg: false,
    spice: "Medium-Spicy",
    price: 549,
    desc: "Prime tender goat cuts marinated overnight in curd, raw papaya & 32 spices, dum-cooked with saffron basmati."
  },
  {
    id: 2,
    name: "Zafrani Murgh Dum Biryani",
    category: "biryani",
    veg: false,
    spice: "Medium",
    price: 469,
    desc: "Succulent farm-raised chicken layered with caramelized onions, mint, ghee, and aromatic long-grain rice."
  },
  {
    id: 3,
    name: "Subz Nizami Handi Biryani",
    category: "biryani",
    veg: true,
    spice: "Mild-Medium",
    price: 399,
    desc: "Baby potatoes, paneer tikka, french beans, and lotus stem slow-sealed in a clay handi with saffron milk."
  },
  {
    id: 4,
    name: "Royal Pathar Ka Gosht",
    category: "kebabs",
    veg: false,
    spice: "Spicy",
    price: 629,
    desc: "Heirloom Hyderabadi lamb medallions seared on a scorching black granite slab over tamarind charcoal."
  },
  {
    id: 5,
    name: "Shikampuri Kebab",
    category: "kebabs",
    veg: false,
    spice: "Medium",
    price: 489,
    desc: "Finely minced spiced lamb patties stuffed with hung curd, green chillies, and fresh coriander."
  },
  {
    id: 6,
    name: "Paneer Zafrani Tikka",
    category: "kebabs",
    veg: true,
    spice: "Mild",
    price: 419,
    desc: "Malai cottage cheese cubes marinated in Kashmiri saffron, cardamom, and cashew paste, char-grilled."
  },
  {
    id: 7,
    name: "Dum Ka Murgh",
    category: "curries",
    veg: false,
    spice: "Medium-Spicy",
    price: 499,
    desc: "Rich, velvety chicken curry slow-simmered in roasted almonds, poppy seeds, desiccated coconut, and whole garam masala."
  },
  {
    id: 8,
    name: "Baghara Baingan & Mirchi Ka Salan",
    category: "curries",
    veg: true,
    spice: "Medium-Spicy",
    price: 369,
    desc: "Baby aubergines simmered in a tangy sesame, peanut, tamarind, and curry leaf gravy — the soul of Hyderabad."
  },
  {
    id: 9,
    name: "Zafrani Double Ka Meetha",
    category: "desserts",
    veg: true,
    spice: "Sweet",
    price: 279,
    desc: "Ghee-fried brioche soaked in saffron-cardamom rabri, topped with roasted pistachios and silver leaf."
  },
  {
    id: 10,
    name: "Qubani Ka Meetha with Malai",
    category: "desserts",
    veg: true,
    spice: "Sweet",
    price: 299,
    desc: "Stewed Hunza apricots reduced to a jewel-toned compote, served warm with thick farm cream."
  },
  {
    id: 11,
    name: "Samovar Irani Chai & Osmania Biscuits",
    category: "desserts",
    veg: true,
    spice: "Classic",
    price: 179,
    desc: "Slow-brewed mawa decoction tea served in classic porcelain cups alongside warm sweet-salty Osmania biscuits."
  }
];

let currentCategory = 'all';
let vegOnly = false;
let cart = [];

// Render Menu Items
function renderMenu() {
  const grid = document.getElementById('menu-grid');
  const filtered = menuItems.filter(item => {
    const matchesCat = currentCategory === 'all' || item.category === currentCategory;
    const matchesVeg = !vegOnly || item.veg;
    return matchesCat && matchesVeg;
  });

  grid.innerHTML = filtered.map(item => `
    <div class="p-6 rounded-2xl bg-cardbg border border-gold/20 hover:border-gold/60 transition-all duration-300 flex flex-col justify-between group">
      <div>
        <div class="flex items-start justify-between gap-4">
          <div class="flex items-center gap-2.5">
            ${item.veg
              ? `<span class="w-4 h-4 rounded-sm border border-emerald-400 flex items-center justify-center shrink-0" title="Vegetarian"><span class="w-2 h-2 rounded-full bg-emerald-400"></span></span>`
              : `<span class="w-4 h-4 rounded-sm border border-saffron flex items-center justify-center shrink-0" title="Non-Vegetarian"><span class="w-2 h-2 rounded-full bg-saffron"></span></span>`
            }
            <h3 class="font-serif text-xl sm:text-2xl font-bold text-ivory group-hover:text-gold transition-colors">${item.name}</h3>
          </div>
          <span class="font-semibold text-gold text-lg shrink-0">₹${item.price}</span>
        </div>
        <p class="mt-2.5 text-sm text-muted leading-relaxed">${item.desc}</p>
      </div>

      <div class="mt-5 pt-4 border-t border-gold/10 flex items-center justify-between">
        <span class="text-[11px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-obsidian border border-gold/20 text-ivory/75">
          ${item.spice}
        </span>
        <button onclick="addToCart('${item.name.replace(/'/g, "\'")}', ${item.price})" class="text-xs font-semibold uppercase tracking-wider text-gold hover:text-goldlight flex items-center gap-1 transition-colors">
          <span>+ Add to Order</span>
        </button>
      </div>
    </div>
  `).join('');
}

function filterMenu(category) {
  currentCategory = category;
  document.querySelectorAll('.menu-tab').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.category === category);
  });
  renderMenu();
}

function toggleVegOnly() {
  vegOnly = !vegOnly;
  const btn = document.getElementById('veg-toggle');
  if (vegOnly) {
    btn.classList.add('bg-emerald-500/20', 'border-emerald-400');
  } else {
    btn.classList.remove('bg-emerald-500/20', 'border-emerald-400');
  }
  renderMenu();
}

// Cart Functions
function addToCart(name, price) {
  const existing = cart.find(i => i.name === name);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ name, price, qty: 1 });
  }
  updateCartUI();
  showToast(`Added "${name}" to your order`);
}

function updateQty(index, delta) {
  cart[index].qty += delta;
  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }
  updateCartUI();
}

function updateCartUI() {
  const countEl = document.getElementById('cart-count');
  const itemsEl = document.getElementById('cart-items');
  const subtotalEl = document.getElementById('cart-subtotal');
  const gstEl = document.getElementById('cart-gst');
  const totalEl = document.getElementById('cart-total');

  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  countEl.textContent = totalQty;

  if (cart.length === 0) {
    itemsEl.innerHTML = `<p class="text-sm text-muted text-center py-10">Your dastarkhwan is empty. Add dishes from the menu.</p>`;
    subtotalEl.textContent = '₹0';
    gstEl.textContent = '₹0';
    totalEl.textContent = '₹0';
    return;
  }

  let subtotal = 0;
  itemsEl.innerHTML = cart.map((item, idx) => {
    subtotal += item.price * item.qty;
    return `
      <div class="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-obsidian border border-gold/20">
        <div>
          <p class="font-medium text-sm text-ivory">${item.name}</p>
          <p class="text-xs text-gold mt-0.5">₹${item.price} × ${item.qty}</p>
        </div>
        <div class="flex items-center gap-2">
          <button onclick="updateQty(${idx}, -1)" class="w-7 h-7 rounded-lg border border-gold/30 text-ivory hover:border-gold">-</button>
          <span class="text-xs font-semibold w-4 text-center">${item.qty}</span>
          <button onclick="updateQty(${idx}, 1)" class="w-7 h-7 rounded-lg border border-gold/30 text-ivory hover:border-gold">+</button>
        </div>
      </div>
    `;
  }).join('');

  const gst = Math.round(subtotal * 0.05);
  const total = subtotal + gst;

  subtotalEl.textContent = `₹${subtotal}`;
  gstEl.textContent = `₹${gst}`;
  totalEl.textContent = `₹${total}`;
}

function toggleCart() {
  const drawer = document.getElementById('cart-drawer');
  drawer.classList.toggle('hidden');
}

function checkoutOrder() {
  if (cart.length === 0) {
    showToast('Please add at least one dish first.');
    return;
  }
  const total = document.getElementById('cart-total').textContent;
  cart = [];
  updateCartUI();
  toggleCart();
  showToast(`Order received (${total})! Ready for pickup in 30 mins.`);
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.remove('opacity-0');
  toast.classList.add('opacity-100');
  setTimeout(() => {
    toast.classList.remove('opacity-100');
    toast.classList.add('opacity-0');
  }, 2600);
}

// Reservation Handler
function handleReservation(e) {
  e.preventDefault();
  const name = document.getElementById('res-name').value;
  const phone = document.getElementById('res-phone').value;
  const date = document.getElementById('res-date').value;
  const time = document.getElementById('res-time').value;
  const guests = document.getElementById('res-guests').value;
  const seating = document.querySelector('input[name="seating"]:checked').value;

  const box = document.getElementById('reservation-confirmation');
  const details = document.getElementById('confirmation-details');
  details.innerHTML = `Thank you, <strong>${name}</strong>. We have reserved a table for <strong>${guests}</strong> in the <strong>${seating}</strong> on <strong>${date}</strong> at <strong>${time}</strong>. Confirmation sent to <strong>${phone}</strong>.`;
  box.classList.remove('hidden');
  e.target.reset();
}

// Mobile Menu
function toggleMobileMenu() {
  const menu = document.getElementById('mobile-menu');
  menu.classList.toggle('hidden');
  menu.classList.toggle('flex');
}

// Sticky Navbar Glassmorphism on Scroll
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  if (window.scrollY > 40) {
    nav.classList.add('bg-obsidian/85', 'backdrop-blur-xl', 'border-b', 'border-gold/15', 'py-3.5');
    nav.classList.remove('py-5');
  } else {
    nav.classList.remove('bg-obsidian/85', 'backdrop-blur-xl', 'border-b', 'border-gold/15', 'py-3.5');
    nav.classList.add('py-5');
  }
});

// Floating Saffron/Gold Particles
function createParticles() {
  const container = document.getElementById('particles-container');
  if (!container) return;
  for (let i = 0; i < 22; i++) {
    const p = document.createElement('span');
    p.className = 'spice-particle';
    const size = Math.random() * 4 + 2;
    p.style.width = `${size}px`;
    p.style.height = `${size}px`;
    p.style.left = `${Math.random() * 100}%`;
    p.style.animationDuration = `${Math.random() * 10 + 9}s`;
    p.style.animationDelay = `${Math.random() * 8}s`;
    container.appendChild(p);
  }
}

// IntersectionObserver for Scroll Reveals & Counters
function initObservers() {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  // Animated Counters
  const counterObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.target, 10);
        let current = 0;
        const step = Math.max(1, Math.ceil(target / 40));
        const timer = setInterval(() => {
          current += step;
          if (current >= target) {
            el.textContent = target;
            clearInterval(timer);
          } else {
            el.textContent = current;
          }
        }, 35);
        obs.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('.counter').forEach(c => counterObserver.observe(c));
}

// Set min date on reservation input to today
function setDefaultDate() {
  const dateInput = document.getElementById('res-date');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
    dateInput.value = today;
  }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  renderMenu();
  createParticles();
  initObservers();
  setDefaultDate();
});