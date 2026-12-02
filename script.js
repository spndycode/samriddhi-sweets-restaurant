const MENU_ITEMS = [
  { id: 'm1', name: 'Kaju Katli (500g)', category: 'mithai', price: 480, desc: 'Classic diamond cashew fudge topped with pure silver varq.', tag: 'Bestseller' },
  { id: 'm2', name: 'Motichoor Ladoo (500g)', category: 'mithai', price: 320, desc: 'Melt-in-mouth saffron boondi pearls fried in pure desi ghee.', tag: 'Pure Ghee' },
  { id: 'm3', name: 'Saffron Rasmalai (4 Pcs)', category: 'mithai', price: 180, desc: 'Soft cottage cheese patties soaked in chilled kesar-pista milk.', tag: 'Chilled' },
  { id: 'm4', name: 'Hot Gulab Jamun (4 Pcs)', category: 'mithai', price: 120, desc: 'Golden khoya dumplings steeped in cardamom-rose syrup.', tag: 'Fresh' },
  { id: 'm5', name: 'Ajmer Milk Cake (500g)', category: 'mithai', price: 360, desc: 'Caramelized slow-cooked grainy milk fudge.', tag: 'Classic' },
  { id: 'm6', name: 'Mysur Pak (500g)', category: 'mithai', price: 380, desc: 'Rich, porous gram flour and pure ghee delicacy.', tag: 'Pure Ghee' },
  { id: 'c1', name: 'Dry Fruit & Pista Cookies (300g)', category: 'cookies', price: 220, desc: 'Crunchy butter biscuits loaded with roasted almonds and pistachios.', tag: 'Bakery Fresh' },
  { id: 'c2', name: 'Jeera & Ajwain Cookies (300g)', category: 'cookies', price: 160, desc: 'Savory roasted cumin and carom seed tea-time biscuits.', tag: 'Tea-Time' },
  { id: 'c3', name: 'Nankhatai & Aata Biscuits (300g)', category: 'cookies', price: 180, desc: 'Traditional cardamom shortbread cookies baked with whole wheat.', tag: 'Homestyle' },
  { id: 's1', name: 'Raj Kachori Chaat', category: 'chaat', price: 130, desc: 'Crispy shell stuffed with spiced potatoes, sprouts, curd, and chutneys.', tag: 'Must Try' },
  { id: 's2', name: 'Punjabi Samosa (2 Pcs)', category: 'chaat', price: 50, desc: 'Flaky pastry filled with spiced potato & green peas, served with tamarind chutney.', tag: 'Hot' },
  { id: 's3', name: 'Chole Bhature', category: 'chaat', price: 150, desc: 'Fluffy bhature paired with rich Pindi chole, pickle, and spiced onions.', tag: 'Popular' },
  { id: 'r1', name: 'Samriddhi Maharaja Thali', category: 'mains', price: 320, desc: '2 Paneer gravies, Dal Makhani, Jeera Rice, 2 Butter Naan, Raita & Sweet.', tag: 'Full Meal' },
  { id: 'r2', name: 'Paneer Butter Masala', category: 'mains', price: 260, desc: 'Cottage cheese cubes simmered in velvety tomato-cashew gravy.', tag: 'Chef Special' },
  { id: 'r3', name: 'Dal Makhani & Garlic Naan Combo', category: 'mains', price: 240, desc: '24-hour slow-cooked black lentils served with 2 tandoori garlic naans.', tag: 'Signature' }
];

let activeCategory = 'all';
let cart = [];
let orderMode = 'Delivery';

function setCategoryFilter(cat) {
  activeCategory = cat;
  document.querySelectorAll('.cat-btn').forEach(btn => {
    btn.classList.toggle('active-cat', btn.dataset.cat === cat);
  });
  renderMenu();
}

function renderMenu() {
  const query = document.getElementById('menu-search').value.toLowerCase().trim();
  const grid = document.getElementById('menu-grid');
  const filtered = MENU_ITEMS.filter(item => {
    const matchesCat = activeCategory === 'all' || item.category === activeCategory;
    const matchesQuery = item.name.toLowerCase().includes(query) || item.desc.toLowerCase().includes(query);
    return matchesCat && matchesQuery;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<p class="col-span-full text-center text-[#6E4A36] py-8">No items matched your search. Try another dish or sweet!</p>`;
    return;
  }

  grid.innerHTML = filtered.map(item => `
    <div class="bg-white rounded-2xl p-5 border border-amber-200/90 shadow-sm hover:shadow-md transition flex flex-col justify-between">
      <div>
        <div class="flex items-center justify-between gap-2 mb-2">
          <span class="inline-flex items-center gap-1.5 text-xs font-bold text-green-700">
            <span class="w-3 h-3 border border-green-700 flex items-center justify-center"><span class="w-1.5 h-1.5 rounded-full bg-green-700"></span></span>
            Pure Veg
          </span>
          <span class="text-xs font-semibold bg-[#FFF5E4] text-[#6B141A] px-2.5 py-0.5 rounded-full">${item.tag}</span>
        </div>
        <h3 class="font-serif text-lg font-bold text-[#2C1810]">${item.name}</h3>
        <p class="text-xs text-[#6E4A36] mt-1.5 leading-relaxed">${item.desc}</p>
      </div>
      <div class="mt-5 pt-3 border-t border-amber-100 flex items-center justify-between">
        <span class="text-lg font-bold text-[#6B141A]">₹${item.price}</span>
        <button onclick="addToCart('${item.id}', '${item.name.replace(/'/g, "\'")}', ${item.price})"
          class="bg-[#FFF5E4] hover:bg-[#6B141A] text-[#6B141A] hover:text-white border border-amber-300 text-xs font-bold px-4 py-2 rounded-full transition">
          + Add to Order
        </button>
      </div>
    </div>
  `).join('');
}

function addToCart(id, name, price) {
  const existing = cart.find(i => i.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id, name, price, qty: 1 });
  }
  updateCartUI();
}

function addCustomBoxToCart() {
  const selected = Array.from(document.querySelectorAll('.custom-sweet-cb:checked')).map(cb => cb.value);
  const msgEl = document.getElementById('custom-box-msg');
  if (selected.length !== 4) {
    msgEl.textContent = `Please select exactly 4 varieties (currently selected: ${selected.length}).`;
    msgEl.classList.remove('hidden');
    return;
  }
  msgEl.classList.add('hidden');
  const note = document.getElementById('gift-note').value.trim();
  const label = `Custom 1kg Box (${selected.join(', ')})${note ? ' — Note: ' + note : ''}`;
  addToCart('custom-' + Date.now(), label, 950);
  toggleCart();
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter(i => i.id !== id);
  }
  updateCartUI();
}

function setOrderMode(mode) {
  orderMode = mode;
  document.querySelectorAll('.mode-btn').forEach(btn => {
    const active = btn.id === 'mode-' + mode;
    btn.className = active
      ? 'mode-btn flex-1 py-2 rounded-lg bg-[#6B141A] text-white'
      : 'mode-btn flex-1 py-2 rounded-lg bg-white text-[#6B141A] border border-amber-300';
  });
  document.getElementById('table-input-wrap').classList.toggle('hidden', mode !== 'Dine-In');
  updateCartUI();
}

function updateCartUI() {
  const totalCount = cart.reduce((sum, i) => sum + i.qty, 0);
  document.getElementById('cart-badge').textContent = totalCount;

  const container = document.getElementById('cart-items');
  if (cart.length === 0) {
    container.innerHTML = `<p class="text-center text-sm text-[#6E4A36] py-12">Your cart is empty. Add sweets or dishes from the menu!</p>`;
  } else {
    container.innerHTML = cart.map(item => `
      <div class="flex items-center justify-between gap-3 bg-white p-3 rounded-xl border border-amber-200">
        <div class="flex-1">
          <p class="text-sm font-bold text-[#2C1810]">${item.name}</p>
          <p class="text-xs text-[#6E4A36]">₹${item.price} × ${item.qty}</p>
        </div>
        <div class="flex items-center gap-2">
          <button onclick="changeQty('${item.id}', -1)" class="w-7 h-7 rounded-full bg-amber-100 font-bold text-[#6B141A]">-</button>
          <span class="text-sm font-bold w-5 text-center">${item.qty}</span>
          <button onclick="changeQty('${item.id}', 1)" class="w-7 h-7 rounded-full bg-amber-100 font-bold text-[#6B141A]">+</button>
        </div>
      </div>
    `).join('');
  }

  const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const gst = Math.round(subtotal * 0.05);
  const delivery = (orderMode === 'Delivery' && subtotal > 0 && subtotal < 699) ? 40 : 0;
  const total = subtotal + gst + delivery;

  document.getElementById('cart-subtotal').textContent = `₹${subtotal}`;
  document.getElementById('cart-gst').textContent = `₹${gst}`;
  document.getElementById('cart-delivery').textContent = delivery === 0 ? 'FREE' : `₹${delivery}`;
  document.getElementById('cart-total').textContent = `₹${total}`;
}

function toggleCart() {
  document.getElementById('cart-drawer').classList.toggle('hidden');
}

function toggleMobileMenu() {
  document.getElementById('mobile-nav').classList.toggle('hidden');
}

function sendOrderWhatsApp() {
  if (cart.length === 0) {
    alert('Please add at least one item to your cart first!');
    return;
  }
  const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const gst = Math.round(subtotal * 0.05);
  const delivery = (orderMode === 'Delivery' && subtotal < 699) ? 40 : 0;
  const total = subtotal + gst + delivery;
  const tableNo = document.getElementById('table-number').value.trim();

  let lines = [
    `*New Order — Samriddhi Sweets & Restaurant*`,
    `Order Type: *${orderMode}*${orderMode === 'Dine-In' && tableNo ? ' (Table: ' + tableNo + ')' : ''}`,
    `-------------------------`
  ];
  cart.forEach(i => lines.push(`• ${i.name} x${i.qty} = ₹${i.price * i.qty}`));
  lines.push(`-------------------------`);
  lines.push(`Subtotal: ₹${subtotal}`);
  lines.push(`GST (5%): ₹${gst}`);
  lines.push(`Delivery: ${delivery === 0 ? 'FREE' : '₹' + delivery}`);
  lines.push(`*Total Payable: ₹${total}*`);

  const url = `https://wa.me/919430797575?text=${encodeURIComponent(lines.join('\n'))}`;
  window.open(url, '_blank');
}

function submitInquiry(e) {
  e.preventDefault();
  const type = document.getElementById('inquiry-type').value;
  const name = document.getElementById('inq-name').value.trim();
  const phone = document.getElementById('inq-phone').value.trim();
  const details = document.getElementById('inq-details').value.trim();

  const text = `*${type} — Samriddhi Sweets & Restaurant*\nName: ${name}\nPhone: ${phone}\nDetails: ${details}`;
  window.open(`https://wa.me/919430797575?text=${encodeURIComponent(text)}`, '_blank');
}

// Initialize
renderMenu();
updateCartUI();
