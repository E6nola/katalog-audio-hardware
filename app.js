'use strict';

const FR_BANDS = ['20Hz', '60Hz', '150Hz', '400Hz', '1kHz', '2.5kHz', '5kHz', '8kHz', '16kHz'];

const CATALOG = [
  {
    id: 'iem-reference-mk2',
    name: 'Aether Reference IEM Mk II',
    category: 'IEM',
    price: 249,
    impedanceOhm: 18,
    impedanceTier: 'low',
    impedanceLabel: '18 Ω',
    sensitivity: '108 dB/mW',
    driver: '1DD + 4BA Hybrid',
    connector: '2-Pin 0.78mm / 4.4mm Balanced',
    signature: 'Harman Neutral',
    image: 'asset/iem.jpeg',
    description: 'Precision studio in-ear monitor tuned to a tight sub-bass shelf and smooth upper-mid pinna gain for live mixing and mastering.',
    frCurve: [3.2, 4.0, 1.5, 0.0, 0.2, 4.8, 5.2, 2.0, -1.5]
  },
  {
    id: 'iem-stage-pro',
    name: 'Monolith Stage 3BA',
    category: 'IEM',
    price: 169,
    impedanceOhm: 24,
    impedanceTier: 'low',
    impedanceLabel: '24 Ω',
    sensitivity: '112 dB/mW',
    driver: 'Triple Balanced Armature',
    connector: 'MMCX Detachable OFC',
    signature: 'Vocal Forward',
    image: 'asset/iem.jpeg',
    description: 'High-isolation stage IEM engineered for vocal clarity, acoustic monitoring, and zero-fatigue stage tracking.',
    frCurve: [-0.5, 0.2, 0.6, 1.2, 2.0, 5.5, 4.0, 1.2, -2.0]
  },
  {
    id: 'hp-planar-600',
    name: 'StudioPlanar HD-600X',
    category: 'Headphone',
    price: 429,
    impedanceOhm: 48,
    impedanceTier: 'mid',
    impedanceLabel: '48 Ω',
    sensitivity: '96 dB/mW',
    driver: '98mm Planar Magnetic',
    connector: 'Dual 3.5mm / XLR-4',
    signature: 'Reference Flat',
    image: 'asset/headset.jpg',
    description: 'Open-back planar magnetic mastering headphone delivering linear bass extension down to 15 Hz and ultra-low harmonic distortion.',
    frCurve: [0.0, 0.2, 0.0, 0.0, 0.1, 2.2, 3.0, 1.8, -0.5]
  },
  {
    id: 'hp-studio-300',
    name: 'DynamiCore DT-300 Studio',
    category: 'Headphone',
    price: 299,
    impedanceOhm: 250,
    impedanceTier: 'high',
    impedanceLabel: '250 Ω',
    sensitivity: '94 dB/mW',
    driver: '45mm Tesla Dynamic',
    connector: 'Single-Sided Mini-XLR',
    signature: 'Analytical Neutral',
    image: 'asset/headset.jpg',
    description: 'High-impedance broadcast and mixing headphone requiring dedicated desktop amplification for effortless transient control.',
    frCurve: [-1.2, 0.5, 0.2, -0.2, 0.4, 3.2, 5.8, 6.2, 1.5]
  },
  {
    id: 'hp-closed-track',
    name: 'IsoTrack Pro M50',
    category: 'Headphone',
    price: 159,
    impedanceOhm: 32,
    impedanceTier: 'low',
    impedanceLabel: '32 Ω',
    sensitivity: '101 dB/mW',
    driver: '50mm Beryllium Dynamic',
    connector: '3.5mm Locking TRS',
    signature: 'Warm Balanced',
    image: 'asset/headset.jpg',
    description: 'Closed-back tracking headphone with -24 dB passive isolation for vocal booth recording and portable audio editing.',
    frCurve: [4.2, 4.8, 2.6, 0.4, 0.0, 2.8, 3.4, 1.5, -1.0]
  },
  {
    id: 'dac-desktop-r2r',
    name: 'Meridian Desk DAC-R2R',
    category: 'DAC',
    price: 549,
    impedanceOhm: 0,
    impedanceTier: 'active',
    impedanceLabel: '0.1 Ω Out',
    sensitivity: '124 dB SNR',
    driver: '24-Bit Discrete R2R Ladder',
    connector: 'USB-C / Optical / XLR Out',
    signature: 'Linear Transparent',
    image: 'asset/monitor.jpg',
    description: 'Balanced desktop DAC and Class-A headphone amplifier outputting 2.8W @ 32 Ω with switchable NOS/OS digital filtering.',
    frCurve: [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, -0.1, -0.3]
  },
  {
    id: 'dac-interface-2i2',
    name: 'FocusDesk Interface 2X',
    category: 'DAC',
    price: 219,
    impedanceOhm: 0,
    impedanceTier: 'active',
    impedanceLabel: '< 1 Ω Out',
    sensitivity: '118 dB DNR',
    driver: 'Dual AKM 32-Bit Converter',
    connector: 'USB-C / Dual XLR Combo',
    signature: 'Reference Flat',
    image: 'asset/monitor.jpg',
    description: 'Bus-powered 2-in/2-out studio audio interface with +64 dB clean mic preamps and dedicated 6.35mm monitor output.',
    frCurve: [-0.2, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, -0.2, -0.6]
  },
  {
    id: 'mic-condenser-lct',
    name: 'Lumina LDC-440 Condenser',
    category: 'Mic',
    price: 279,
    impedanceOhm: 110,
    impedanceTier: 'mid',
    impedanceLabel: '110 Ω',
    sensitivity: '-34 dBV/Pa',
    driver: '1-Inch Gold-Sputtered Capsule',
    connector: '3-Pin Balanced XLR (48V)',
    signature: 'Airy Studio Presence',
    image: 'asset/mic.jpg',
    description: 'Large-diaphragm cardioid condenser microphone with ultra-low 7 dBA self-noise and gentle 6 kHz presence lift.',
    frCurve: [-2.5, -0.8, 0.0, 0.0, 0.4, 2.0, 3.8, 4.2, 1.0]
  },
  {
    id: 'mic-dynamic-broadcast',
    name: 'CasterPod SM-7X Dynamic',
    category: 'Mic',
    price: 349,
    impedanceOhm: 150,
    impedanceTier: 'mid',
    impedanceLabel: '150 Ω',
    sensitivity: '-56 dBV/Pa',
    driver: 'Cardioid Moving Coil',
    connector: 'XLR + Built-in +25dB Preamp',
    signature: 'Broadcast Warmth',
    image: 'asset/mic.jpg',
    description: 'End-address broadcast dynamic microphone engineered to reject room reflections while preserving rich vocal chest weight.',
    frCurve: [-3.5, 0.5, 1.8, 0.4, 0.2, 2.4, 3.2, 0.5, -3.5]
  }
];

const CATEGORIES = ['All', 'IEM', 'Headphone', 'DAC', 'Mic'];

let activeCategory = 'All';
let maxPrice = 700;
let impedanceFilter = 'all';
let searchQuery = '';
let compareIds = ['iem-reference-mk2', 'hp-planar-600'];
let debounceTimer = null;
let toastTimer = null;

function escapeHTML(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2500);
}

function renderCategoryPills() {
  const container = document.getElementById('category-filters');
  container.innerHTML = CATEGORIES.map((cat) => `
    <button type="button" class="cat-btn ${cat === activeCategory ? 'active' : ''}" data-cat="${cat}">${cat}</button>
  `).join('');
}

function getFilteredItems() {
  const q = searchQuery.trim().toLowerCase();
  return CATALOG.filter((item) => {
    const matchCat = activeCategory === 'All' || item.category === activeCategory;
    const matchPrice = item.price <= maxPrice;
    const matchImp = impedanceFilter === 'all' || item.impedanceTier === impedanceFilter;
    const matchText = !q ||
      item.name.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.driver.toLowerCase().includes(q) ||
      item.signature.toLowerCase().includes(q);
    return matchCat && matchPrice && matchImp && matchText;
  });
}

function renderCatalog() {
  const items = getFilteredItems();
  document.getElementById('catalog-count').textContent = `Showing ${items.length} of ${CATALOG.length} units`;
  const grid = document.getElementById('product-grid');

  if (!items.length) {
    grid.innerHTML = '<div class="empty-card">No studio hardware units match your current filters. Adjust the price ceiling or click Reset.</div>';
    return;
  }

  grid.innerHTML = items.map((item) => {
    const inCompare = compareIds.includes(item.id);
    return `
      <article class="product-card" data-id="${item.id}">
        <div class="card-media">
          <img src="${item.image}" alt="${escapeHTML(item.name)}" loading="lazy" />
          <span class="cat-badge">${escapeHTML(item.category)}</span>
        </div>
        <div class="card-body">
          <div class="card-top">
            <h3 class="card-title">${escapeHTML(item.name)}</h3>
            <span class="card-price mono-num">$${item.price}</span>
          </div>
          <div class="card-meta">${escapeHTML(item.driver)} · <span class="mono-num">${escapeHTML(item.impedanceLabel)}</span></div>
          <span class="sig-chip">${escapeHTML(item.signature)}</span>
          <div class="card-actions">
            <button type="button" class="btn btn-ghost btn-sm" data-detail="${item.id}">FR &amp; Specs</button>
            <button type="button" class="btn ${inCompare ? 'btn-primary' : 'btn-ghost'} btn-sm" data-compare="${item.id}">
              ${inCompare ? 'Selected' : '+ Compare'}
            </button>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

function renderCompareTray() {
  document.getElementById('compare-count').textContent = `${compareIds.length}/3`;
  const launchBtn = document.getElementById('btn-launch-compare');
  launchBtn.disabled = compareIds.length < 2;

  const slotsEl = document.getElementById('tray-slots');
  const slots = [0, 1, 2].map((idx) => {
    const id = compareIds[idx];
    const item = CATALOG.find((x) => x.id === id);
    if (!item) {
      return `<div class="tray-slot"><span>Empty Slot ${idx + 1}</span></div>`;
    }
    return `
      <div class="tray-slot filled">
        <span><strong>${escapeHTML(item.name)}</strong> <span class="mono-num">($${item.price})</span></span>
        <button type="button" class="btn btn-ghost btn-sm" data-remove-compare="${item.id}" aria-label="Remove ${escapeHTML(item.name)}">×</button>
      </div>
    `;
  });
  slotsEl.innerHTML = slots.join('');
}

function buildFRSvg(curve, title) {
  const W = 580;
  const H = 200;
  const padL = 48;
  const padR = 18;
  const padT = 16;
  const padB = 30;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const minDb = -8;
  const maxDb = 8;

  const points = curve.map((db, i) => {
    const x = padL + (i / (curve.length - 1)) * plotW;
    const clamped = Math.max(minDb, Math.min(maxDb, db));
    const y = padT + (1 - (clamped - minDb) / (maxDb - minDb)) * plotH;
    return { x, y, db, band: FR_BANDS[i] };
  });

  const gridLines = [-6, 0, 6].map((db) => {
    const y = padT + (1 - (db - minDb) / (maxDb - minDb)) * plotH;
    const stroke = db === 0 ? '#9A5B13' : '#D8D5CC';
    const dash = db === 0 ? '4 3' : '2 3';
    return `
      <line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" stroke="${stroke}" stroke-dasharray="${dash}" />
      <text x="${padL - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="10" fill="#55595E" font-family="Cascadia Mono, Consolas, monospace">${db > 0 ? '+' + db : db} dB</text>
    `;
  }).join('');

  const bandLabels = points.map((p) => `
    <text x="${p.x.toFixed(1)}" y="${H - 8}" text-anchor="middle" font-size="10" fill="#55595E">${p.band}</text>
  `).join('');

  const polyPts = points.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  const dots = points.map((p) => `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="3.4" fill="#1E3A5F" stroke="#FFFFFF" stroke-width="1.2" />`).join('');

  return `
    <svg class="fr-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Frequency response curve for ${escapeHTML(title)}">
      ${gridLines}
      <polyline points="${polyPts}" fill="none" stroke="#1E3A5F" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" />
      ${dots}
      ${bandLabels}
    </svg>
  `;
}

function openDetailModal(id) {
  const item = CATALOG.find((x) => x.id === id);
  if (!item) return;

  document.getElementById('modal-category').textContent = `${item.category} · ${item.signature}`;
  document.getElementById('modal-title').textContent = item.name;
  document.getElementById('detail-body').innerHTML = `
    <div class="detail-top">
      <img src="${item.image}" alt="${escapeHTML(item.name)}" />
      <div>
        <p style="margin:0 0 8px;font-size:0.9rem;color:#55595E;">${escapeHTML(item.description)}</p>
        <div class="spec-pills">
          <div class="spec-box"><span>Driver / Core</span><strong>${escapeHTML(item.driver)}</strong></div>
          <div class="spec-box"><span>Impedance</span><strong class="mono-num">${escapeHTML(item.impedanceLabel)}</strong></div>
          <div class="spec-box"><span>Sensitivity / SNR</span><strong class="mono-num">${escapeHTML(item.sensitivity)}</strong></div>
          <div class="spec-box"><span>Price</span><strong class="mono-num">$${item.price}</strong></div>
        </div>
      </div>
    </div>
    <div class="fr-box">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <strong style="font-size:0.86rem;">Frequency Response Profile (20 Hz – 16 kHz)</strong>
        <span class="sig-chip">${escapeHTML(item.signature)}</span>
      </div>
      ${buildFRSvg(item.frCurve, item.name)}
    </div>
  `;

  document.getElementById('modal-backdrop').hidden = false;
  document.getElementById('detail-modal').hidden = false;
}

function openCompareModal() {
  const items = compareIds.map((id) => CATALOG.find((x) => x.id === id)).filter(Boolean);
  if (items.length < 2) {
    showToast('Select at least 2 items to compare side-by-side.');
    return;
  }

  const rows = [
    ['Category', (i) => i.category],
    ['Price', (i) => `$${i.price}`],
    ['Driver / Architecture', (i) => i.driver],
    ['Impedance', (i) => i.impedanceLabel],
    ['Sensitivity / SNR', (i) => i.sensitivity],
    ['Connector', (i) => i.connector],
    ['Frequency Signature', (i) => i.signature]
  ];

  document.getElementById('compare-body').innerHTML = `
    <div class="table-wrap">
      <table class="compare-table">
        <thead>
          <tr>
            <th>Specification</th>
            ${items.map((i) => `<th>${escapeHTML(i.name)}</th>`).join('')}
          </tr>
        </thead>
        <tbody>
          ${rows.map(([label, getter]) => `
            <tr>
              <td><strong>${escapeHTML(label)}</strong></td>
              ${items.map((i) => `<td class="mono-num">${escapeHTML(getter(i))}</td>`).join('')}
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;

  document.getElementById('modal-backdrop').hidden = false;
  document.getElementById('compare-modal').hidden = false;
}

function closeModals() {
  document.getElementById('modal-backdrop').hidden = true;
  document.getElementById('detail-modal').hidden = true;
  document.getElementById('compare-modal').hidden = true;
}

function toggleCompare(id) {
  if (compareIds.includes(id)) {
    compareIds = compareIds.filter((x) => x !== id);
  } else {
    if (compareIds.length >= 3) {
      showToast('Maximum 3 items in comparison tray. Remove one first.');
      return;
    }
    compareIds.push(id);
  }
  renderCompareTray();
  renderCatalog();
}

function bindEvents() {
  document.getElementById('category-filters').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-cat]');
    if (!btn) return;
    activeCategory = btn.dataset.cat;
    renderCategoryPills();
    renderCatalog();
  });

  document.getElementById('price-slider').addEventListener('input', (e) => {
    maxPrice = Number(e.target.value);
    document.getElementById('price-ceiling-val').textContent = `$${maxPrice}`;
    renderCatalog();
  });

  document.getElementById('impedance-select').addEventListener('change', (e) => {
    impedanceFilter = e.target.value;
    renderCatalog();
  });

  document.getElementById('search-input').addEventListener('input', (e) => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      searchQuery = e.target.value;
      renderCatalog();
    }, 200);
  });

  document.getElementById('btn-reset-filters').addEventListener('click', () => {
    activeCategory = 'All';
    maxPrice = 700;
    impedanceFilter = 'all';
    searchQuery = '';
    document.getElementById('price-slider').value = 700;
    document.getElementById('price-ceiling-val').textContent = '$700';
    document.getElementById('impedance-select').value = 'all';
    document.getElementById('search-input').value = '';
    renderCategoryPills();
    renderCatalog();
  });

  document.getElementById('product-grid').addEventListener('click', (e) => {
    const detailBtn = e.target.closest('[data-detail]');
    if (detailBtn) {
      openDetailModal(detailBtn.dataset.detail);
      return;
    }
    const cmpBtn = e.target.closest('[data-compare]');
    if (cmpBtn) {
      toggleCompare(cmpBtn.dataset.compare);
    }
  });

  document.getElementById('tray-slots').addEventListener('click', (e) => {
    const rmBtn = e.target.closest('[data-remove-compare]');
    if (!rmBtn) return;
    toggleCompare(rmBtn.dataset.removeCompare);
  });

  document.getElementById('btn-clear-compare').addEventListener('click', () => {
    compareIds = [];
    renderCompareTray();
    renderCatalog();
  });

  document.getElementById('btn-launch-compare').addEventListener('click', openCompareModal);
  document.getElementById('btn-open-compare').addEventListener('click', openCompareModal);
  document.getElementById('btn-close-detail').addEventListener('click', closeModals);
  document.getElementById('btn-close-compare').addEventListener('click', closeModals);
  document.getElementById('modal-backdrop').addEventListener('click', closeModals);
}

document.addEventListener('DOMContentLoaded', () => {
  renderCategoryPills();
  renderCompareTray();
  renderCatalog();
  bindEvents();
});
