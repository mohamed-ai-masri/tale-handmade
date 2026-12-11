/* كل حاجة بتترسم من assets/products.js — مفيش أسعار مكتوبة في HTML */

const money = n => n.toLocaleString('en-US') + ' <small>جنيه</small>';

function waLink(p) {
  const txt = 'أهلاً، عايز أطلب: ' + p.name + ' — ' + p.price + ' جنيه';
  return 'https://wa.me/' + CONFIG.whatsapp + '?text=' + encodeURIComponent(txt);
}

function cardHTML(p) {
  const img = 'assets/img/' + p.img + '.jpg';
  return `
  <article class="card">
    <a class="card-img" href="${waLink(p)}" target="_blank" rel="noopener">
      <img src="${img}" alt="${p.name}" loading="lazy"${p.pos ? ` style="object-position:${p.pos}"` : ""}>
      ${p.badge ? `<span class="badge${p.badge === 'الأكثر طلباً' || p.badge === 'أعلى قطعة' ? ' gold' : ''}">${p.badge}</span>` : ''}
    </a>
    <div class="card-body">
      <h3>${p.name}</h3>
      <p>${p.line}</p>
      <div class="card-foot">
        <span class="price">${money(p.price)}</span>
        <a class="order" href="${waLink(p)}" target="_blank" rel="noopener">اطلب</a>
      </div>
    </div>
  </article>`;
}

function renderCards(el, list) {
  if (!el) return;
  el.innerHTML = list.map(cardHTML).join('');
}

/* ---------- landing page ---------- */
function initHome() {
  const featured = ['tray-wedding', 'domino-set', 'key-candy', 'plaque-eidiyah',
                    'candle-flowers', 'key-portrait', 'xoxo', 'plaque-birthday'];
  renderCards(document.getElementById('featured-grid'),
    featured.map(id => PRODUCTS.find(p => p.id === id)).filter(Boolean));

  const cats = document.getElementById('cats-grid');
  if (cats) {
    const cover = { personal: 'tray-wedding', keys: 'key-candy-hand',
                    plaques: 'plaque-eidiyah', serve: 'stand', candles: 'candle-flowers' };
    cats.innerHTML = CATEGORIES.map(c => `
      <a class="cat" href="shop.html#${c.id}">
        <img src="assets/img/${cover[c.id]}.jpg" alt="${c.name}" loading="lazy">
        <span>${c.name}</span>
      </a>`).join('');
  }

  document.querySelectorAll('[data-wa]').forEach(a => {
    a.href = 'https://wa.me/' + CONFIG.whatsapp;
    a.target = '_blank';
    a.rel = 'noopener';
  });
  document.querySelectorAll('[data-ship]').forEach(el => {
    el.textContent = CONFIG.freeShipFrom + ' جنيه';
  });
}

/* ---------- shop page ---------- */
function initShop() {
  const grid = document.getElementById('grid');
  const bar = document.getElementById('filters');
  const count = document.getElementById('count');
  if (!grid || !bar) return;

  const all = [{ id: 'all', name: 'كل حاجة' }].concat(CATEGORIES);
  bar.innerHTML = all.map((c, i) =>
    `<button class="chip${i === 0 ? ' on' : ''}" data-cat="${c.id}">${c.name}</button>`).join('');

  function paint(cat) {
    const list = cat === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.cat === cat);
    renderCards(grid, list);
    if (count) count.textContent = list.length + ' قطعة';
  }

  bar.addEventListener('click', e => {
    const b = e.target.closest('.chip');
    if (!b) return;
    bar.querySelectorAll('.chip').forEach(c => c.classList.remove('on'));
    b.classList.add('on');
    paint(b.dataset.cat);
    history.replaceState(null, '', '#' + b.dataset.cat);
  });

  const start = location.hash.replace('#', '');
  const match = CATEGORIES.find(c => c.id === start);
  if (match) {
    const btn = bar.querySelector('[data-cat="' + match.id + '"]');
    if (btn) { bar.querySelectorAll('.chip').forEach(c => c.classList.remove('on')); btn.classList.add('on'); }
    paint(match.id);
  } else {
    paint('all');
  }
  document.querySelectorAll('[data-wa]').forEach(a => {
    a.href = 'https://wa.me/' + CONFIG.whatsapp;
    a.target = '_blank';
    a.rel = 'noopener';
  });
}
