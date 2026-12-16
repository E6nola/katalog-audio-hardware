'use strict';

const FR_BANDS = ['20Hz', '60Hz', '150Hz', '400Hz', '1kHz', '2.5kHz', '5kHz', '8kHz', '16kHz'];
const COMPARE_COLORS = ['#b45309', '#1d4ed8', '#0f766e'];

const HARDWARE_ART = {
  'iem-reference-mk2': `
    <svg viewBox="0 0 240 150" role="img" aria-label="Aether Reference IEM Mk II technical illustration">
      <path d="M54 96 C46 56, 78 30, 108 42" fill="none" stroke="#9a6b39" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M186 96 C194 56, 162 30, 132 42" fill="none" stroke="#9a6b39" stroke-width="3.2" stroke-linecap="round"/>
      <rect x="60" y="64" width="44" height="52" rx="18" fill="#1e2024" stroke="#3f424a" stroke-width="2"/>
      <circle cx="82" cy="86" r="11" fill="none" stroke="#d97706" stroke-width="2.2"/>
      <circle cx="82" cy="86" r="4" fill="#d97706"/>
      <rect x="46" y="84" width="16" height="12" rx="5" fill="#52525b"/>
      <rect x="136" y="64" width="44" height="52" rx="18" fill="#1e2024" stroke="#3f424a" stroke-width="2"/>
      <circle cx="158" cy="86" r="11" fill="none" stroke="#d97706" stroke-width="2.2"/>
      <circle cx="158" cy="86" r="4" fill="#d97706"/>
      <rect x="178" y="84" width="16" height="12" rx="5" fill="#52525b"/>
      <text x="120" y="138" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#78756e">1DD + 4BA HYBRID SHELL</text>
    </svg>`,
  'iem-stage-pro': `
    <svg viewBox="0 0 240 150" role="img" aria-label="Monolith Stage 3BA technical illustration">
      <path d="M72 104 Q72 120 120 120 Q168 120 168 104" fill="none" stroke="#71717a" stroke-width="2" stroke-dasharray="4 2"/>
      <path d="M62 46 L98 38 L108 82 L74 96 L54 74 Z" fill="#d4d4d8" stroke="#27272a" stroke-width="2"/>
      <rect x="70" y="58" width="18" height="6" rx="2" fill="#18181b"/>
      <rect x="70" y="68" width="18" height="6" rx="2" fill="#18181b"/>
      <rect x="70" y="78" width="18" height="6" rx="2" fill="#b45309"/>
      <path d="M178 46 L142 38 L132 82 L166 96 L186 74 Z" fill="#d4d4d8" stroke="#27272a" stroke-width="2"/>
      <rect x="152" y="58" width="18" height="6" rx="2" fill="#18181b"/>
      <rect x="152" y="68" width="18" height="6" rx="2" fill="#18181b"/>
      <rect x="152" y="78" width="18" height="6" rx="2" fill="#b45309"/>
      <text x="120" y="140" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#78756e">TRIPLE BA STAGE MONITOR</text>
    </svg>`,
  'hp-planar-600': `
    <svg viewBox="0 0 240 150" role="img" aria-label="StudioPlanar HD-600X technical illustration">
      <path d="M68 80 C68 24, 172 24, 172 80" fill="none" stroke="#27272a" stroke-width="8" stroke-linecap="round"/>
      <path d="M74 78 C74 34, 166 34, 166 78" fill="none" stroke="#71717a" stroke-width="2.5"/>
      <rect x="52" y="70" width="32" height="54" rx="14" fill="#18181b" stroke="#b45309" stroke-width="2.2"/>
      <path d="M60 82h16M60 90h16M60 98h16M60 106h16M60 114h16" stroke="#d97706" stroke-width="1.6"/>
      <rect x="156" y="70" width="32" height="54" rx="14" fill="#18181b" stroke="#b45309" stroke-width="2.2"/>
      <path d="M164 82h16M164 90h16M164 98h16M164 106h16M164 114h16" stroke="#d97706" stroke-width="1.6"/>
      <text x="120" y="140" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#78756e">98MM OPEN-BACK PLANAR</text>
    </svg>`,
  'hp-studio-300': `
    <svg viewBox="0 0 240 150" role="img" aria-label="DynamiCore DT-300 Studio technical illustration">
      <path d="M72 78 C72 22, 168 22, 168 78" fill="none" stroke="#3f3f46" stroke-width="7"/>
      <circle cx="72" cy="94" r="24" fill="#e4e4e7" stroke="#27272a" stroke-width="2.5"/>
      <circle cx="72" cy="94" r="14" fill="#27272a"/>
      <circle cx="72" cy="94" r="6" fill="none" stroke="#a1a1aa" stroke-width="1.6" stroke-dasharray="3 2"/>
      <circle cx="168" cy="94" r="24" fill="#e4e4e7" stroke="#27272a" stroke-width="2.5"/>
      <circle cx="168" cy="94" r="14" fill="#27272a"/>
      <circle cx="168" cy="94" r="6" fill="none" stroke="#a1a1aa" stroke-width="1.6" stroke-dasharray="3 2"/>
      <text x="120" y="140" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#78756e">250 OHM TESLA REFERENCE</text>
    </svg>`,
  'hp-closed-track': `
    <svg viewBox="0 0 240 150" role="img" aria-label="IsoTrack Pro M50 technical illustration">
      <path d="M70 76 C70 26, 170 26, 170 76" fill="none" stroke="#18181b" stroke-width="9" stroke-linecap="round"/>
      <rect x="54" y="72" width="30" height="50" rx="15" fill="#27272a" stroke="#18181b" stroke-width="2"/>
      <ellipse cx="69" cy="97" rx="8" ry="15" fill="#3f3f46"/>
      <rect x="156" y="72" width="30" height="50" rx="15" fill="#27272a" stroke="#18181b" stroke-width="2"/>
      <ellipse cx="171" cy="97" rx="8" ry="15" fill="#3f3f46"/>
      <path d="M68 122 Q68 134 86 134" fill="none" stroke="#b45309" stroke-width="2.4" stroke-linecap="round"/>
      <text x="120" y="142" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#78756e">CLOSED-BACK -24DB ISOLATION</text>
    </svg>`,
  'dac-desktop-r2r': `
    <svg viewBox="0 0 240 150" role="img" aria-label="Meridian Desk DAC-R2R technical illustration">
      <rect x="24" y="42" width="192" height="68" rx="10" fill="#18181b" stroke="#3f3f46" stroke-width="2"/>
      <rect x="38" y="56" width="84" height="40" rx="6" fill="#09090b" stroke="#27272a"/>
      <text x="46" y="72" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#f59e0b">NOS · R2R</text>
      <text x="46" y="88" font-family="JetBrains Mono, monospace" font-size="12" font-weight="600" fill="#fafafa">384.0 kHz</text>
      <circle cx="144" cy="76" r="5" fill="#09090b" stroke="#d97706" stroke-width="2"/>
      <circle cx="160" cy="76" r="4" fill="#09090b" stroke="#a1a1aa" stroke-width="1.8"/>
      <circle cx="188" cy="76" r="17" fill="#27272a" stroke="#71717a" stroke-width="2"/>
      <line x1="188" y1="76" x2="198" y2="66" stroke="#f59e0b" stroke-width="2.4" stroke-linecap="round"/>
      <rect x="44" y="110" width="18" height="5" rx="2" fill="#52525b"/>
      <rect x="178" y="110" width="18" height="5" rx="2" fill="#52525b"/>
      <text x="120" y="136" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#78756e">24-BIT DISCRETE R2R LADDER</text>
    </svg>`,
  'dac-interface-2i2': `
    <svg viewBox="0 0 240 150" role="img" aria-label="FocusDesk Interface 2X technical illustration">
      <rect x="26" y="46" width="188" height="62" rx="10" fill="#27272a" stroke="#b45309" stroke-width="2"/>
      <circle cx="56" cy="77" r="14" fill="#18181b" stroke="#71717a" stroke-width="2"/>
      <circle cx="56" cy="77" r="5" fill="#09090b"/>
      <circle cx="92" cy="77" r="14" fill="#18181b" stroke="#71717a" stroke-width="2"/>
      <circle cx="92" cy="77" r="5" fill="#09090b"/>
      <circle cx="128" cy="77" r="9" fill="#18181b" stroke="#22c55e" stroke-width="2.2"/>
      <circle cx="154" cy="77" r="9" fill="#18181b" stroke="#f59e0b" stroke-width="2.2"/>
      <rect x="174" y="62" width="24" height="10" rx="3" fill="#b45309"/>
      <text x="186" y="70" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7" fill="#fff">48V</text>
      <circle cx="186" cy="90" r="8" fill="#18181b" stroke="#d4d4d8" stroke-width="1.8"/>
      <text x="120" y="134" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#78756e">DUAL XLR STUDIO INTERFACE</text>
    </svg>`,
  'mic-condenser-lct': `
    <svg viewBox="0 0 240 150" role="img" aria-label="Lumina LDC-440 Condenser technical illustration">
      <rect x="98" y="24" width="44" height="44" rx="14" fill="#27272a" stroke="#71717a" stroke-width="2"/>
      <circle cx="120" cy="46" r="12" fill="#d97706" opacity="0.88"/>
      <path d="M102 36h36M102 46h36M102 56h36" stroke="#18181b" stroke-width="1.4"/>
      <rect x="102" y="68" width="36" height="44" rx="5" fill="#18181b" stroke="#3f3f46" stroke-width="2"/>
      <circle cx="120" cy="86" r="3" fill="#f59e0b"/>
      <path d="M84 94 H102 M138 94 H156" stroke="#71717a" stroke-width="2.2"/>
      <rect x="112" y="112" width="16" height="10" rx="2" fill="#52525b"/>
      <text x="120" y="140" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#78756e">1-INCH GOLD DIAPHRAGM LDC</text>
    </svg>`,
  'mic-dynamic-broadcast': `
    <svg viewBox="0 0 240 150" role="img" aria-label="CasterPod SM-7X Dynamic technical illustration">
      <rect x="52" y="54" width="108" height="36" rx="12" fill="#18181b" stroke="#3f3f46" stroke-width="2"/>
      <rect x="140" y="54" width="46" height="36" rx="16" fill="#27272a" stroke="#52525b" stroke-width="2"/>
      <path d="M68 62v20M76 62v20M84 62v20" stroke="#b45309" stroke-width="2" stroke-linecap="round"/>
      <path d="M88 42 H122 V54 M88 42 V104 H122 V90" fill="none" stroke="#71717a" stroke-width="3" stroke-linejoin="round"/>
      <rect x="102" y="104" width="14" height="14" rx="3" fill="#3f3f46"/>
      <text x="120" y="138" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#78756e">CARDIOID BROADCAST DYNAMIC</text>
    </svg>`
};

const CATALOG = [
  {
    id: 'iem-reference-mk2',
    sku: 'AET-01',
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
    description: 'Precision studio in-ear monitor tuned to a tight sub-bass shelf and smooth upper-mid pinna gain for live mixing and mastering.',
    frCurve: [3.2, 4.0, 1.5, 0.0, 0.2, 4.8, 5.2, 2.0, -1.5]
  },
  {
    id: 'iem-stage-pro',
    sku: 'MNL-03',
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
    description: 'High-isolation stage IEM engineered for vocal clarity, acoustic monitoring, and zero-fatigue stage tracking.',
    frCurve: [-0.5, 0.2, 0.6, 1.2, 2.0, 5.5, 4.0, 1.2, -2.0]
  },
  {
    id: 'hp-planar-600',
    sku: 'SPL-600',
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
    description: 'Open-back planar magnetic mastering headphone delivering linear bass extension down to 15 Hz and ultra-low harmonic distortion.',
    frCurve: [0.0, 0.2, 0.0, 0.0, 0.1, 2.2, 3.0, 1.8, -0.5]
  },
  {
    id: 'hp-studio-300',
    sku: 'DYN-300',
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
    description: 'High-impedance broadcast and mixing headphone requiring dedicated desktop amplification for effortless transient control.',
    frCurve: [-1.2, 0.5, 0.2, -0.2, 0.4, 3.2, 5.8, 6.2, 1.5]
  },
  {
    id: 'hp-closed-track',
    sku: 'ISO-M50',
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
    description: 'Closed-back tracking headphone with -24 dB passive isolation for vocal booth recording and portable audio editing.',
    frCurve: [4.2, 4.8, 2.6, 0.4, 0.0, 2.8, 3.4, 1.5, -1.0]
  },
  {
    id: 'dac-desktop-r2r',
    sku: 'MRD-R2R',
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
    description: 'Balanced desktop DAC and Class-A headphone amplifier outputting 2.8W @ 32 Ω with switchable NOS/OS digital filtering.',
    frCurve: [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, -0.1, -0.3]
  },
  {
    id: 'dac-interface-2i2',
    sku: 'FCD-2X',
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
    description: 'Bus-powered 2-in/2-out studio audio interface with +64 dB clean mic preamps and dedicated 6.35mm monitor output.',
    frCurve: [-0.2, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, -0.2, -0.6]
  },
  {
    id: 'mic-condenser-lct',
    sku: 'LMN-440',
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
    description: 'Large-diaphragm cardioid condenser microphone with ultra-low 7 dBA self-noise and gentle 6 kHz presence lift.',
    frCurve: [-2.5, -0.8, 0.0, 0.0, 0.4, 2.0, 3.8, 4.2, 1.0]
  },
  {
    id: 'mic-dynamic-broadcast',
    sku: 'CSP-7X',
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
          ${HARDWARE_ART[item.id] || ''}
          <span class="cat-badge">${escapeHTML(item.category)}</span>
          <span class="sku-code">${escapeHTML(item.sku)}</span>
        </div>
        <div class="card-body">
          <div class="card-top">
            <h3 class="card-title">${escapeHTML(item.name)}</h3>
            <span class="card-price mono-num">$${item.price}</span>
          </div>
          <div class="card-meta">${escapeHTML(item.driver)} · <span class="mono-num">${escapeHTML(item.impedanceLabel)}</span></div>
          <span class="sig-chip">${escapeHTML(item.signature)}</span>
          <div class="card-actions">
            <button type="button" class="btn btn-soft btn-sm" data-detail="${item.id}">FR &amp; Specs</button>
            <button type="button" class="btn ${inCompare ? 'btn-primary' : 'btn-soft'} btn-sm" data-compare="${item.id}">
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
        <button type="button" class="slot-remove" data-remove-compare="${item.id}" aria-label="Remove ${escapeHTML(item.name)}">&times;</button>
      </div>
    `;
  });
  slotsEl.innerHTML = slots.join('');
}

function buildOverlayFRSvg(seriesList) {
  const W = 600;
  const H = 205;
  const padL = 48;
  const padR = 18;
  const padT = 16;
  const padB = 30;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const minDb = -8;
  const maxDb = 8;

  const gridLines = [-6, 0, 6].map((db) => {
    const y = padT + (1 - (db - minDb) / (maxDb - minDb)) * plotH;
    const stroke = db === 0 ? '#b45309' : '#d6d4cc';
    const dash = db === 0 ? '4 3' : '2 3';
    return `
      <line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" stroke="${stroke}" stroke-dasharray="${dash}" />
      <text x="${padL - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="10" fill="#5c5b55" font-family="JetBrains Mono, monospace">${db > 0 ? '+' + db : db} dB</text>
    `;
  }).join('');

  const bandLabels = FR_BANDS.map((band, i) => {
    const x = padL + (i / (FR_BANDS.length - 1)) * plotW;
    return `<text x="${x.toFixed(1)}" y="${H - 8}" text-anchor="middle" font-size="10" fill="#5c5b55">${band}</text>`;
  }).join('');

  const curvesSvg = seriesList.map((series) => {
    const pts = series.curve.map((db, i) => {
      const x = padL + (i / (series.curve.length - 1)) * plotW;
      const clamped = Math.max(minDb, Math.min(maxDb, db));
      const y = padT + (1 - (clamped - minDb) / (maxDb - minDb)) * plotH;
      return { x, y };
    });
    const poly = pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
    const dots = pts.map((p) => `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="3.2" fill="${series.color}" stroke="#ffffff" stroke-width="1.2" />`).join('');
    return `
      <polyline points="${poly}" fill="none" stroke="${series.color}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" />
      ${dots}
    `;
  }).join('');

  return `
    <svg class="fr-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Frequency response curve comparison">
      ${gridLines}
      ${curvesSvg}
      ${bandLabels}
    </svg>
  `;
}

function openDetailModal(id) {
  const item = CATALOG.find((x) => x.id === id);
  if (!item) return;

  document.getElementById('modal-category').textContent = `${item.category} · ${item.sku} · ${item.signature}`;
  document.getElementById('modal-title').textContent = item.name;
  document.getElementById('detail-body').innerHTML = `
    <div class="detail-top">
      <div class="detail-plate">${HARDWARE_ART[item.id] || ''}</div>
      <div>
        <p style="margin:0 0 12px;font-size:13.5px;color:#5c5b55;">${escapeHTML(item.description)}</p>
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
        <strong style="font-size:13.5px;">Frequency Response Profile (20 Hz – 16 kHz)</strong>
        <span class="sig-chip">${escapeHTML(item.signature)}</span>
      </div>
      ${buildOverlayFRSvg([{ name: item.name, curve: item.frCurve, color: '#b45309' }])}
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

  const series = items.map((item, idx) => ({
    name: item.name,
    curve: item.frCurve,
    color: COMPARE_COLORS[idx % COMPARE_COLORS.length]
  }));

  const legendHtml = series.map((s) => `
    <span class="compare-legend-item">
      <span class="compare-swatch" style="background:${s.color}"></span>
      ${escapeHTML(s.name)}
    </span>
  `).join('');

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
    <div class="fr-box">
      <div class="compare-legend">${legendHtml}</div>
      ${buildOverlayFRSvg(series)}
    </div>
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
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModals();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderCategoryPills();
  renderCompareTray();
  renderCatalog();
  bindEvents();
});
