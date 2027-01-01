'use strict';

const FR_BANDS = [
  { label: '20Hz', hz: 20 },
  { label: '60Hz', hz: 60 },
  { label: '150Hz', hz: 150 },
  { label: '400Hz', hz: 400 },
  { label: '1kHz', hz: 1000 },
  { label: '2.5kHz', hz: 2500 },
  { label: '5kHz', hz: 5000 },
  { label: '8kHz', hz: 8000 },
  { label: '16kHz', hz: 16000 }
];

/* Evenly spaced logarithmic octave/decade grid ticks (20 Hz to 20 kHz, zero label collision) */
const FR_AXIS_TICKS = [
  { label: '20Hz', hz: 20 },
  { label: '50Hz', hz: 50 },
  { label: '100Hz', hz: 100 },
  { label: '250Hz', hz: 250 },
  { label: '500Hz', hz: 500 },
  { label: '1kHz', hz: 1000 },
  { label: '2kHz', hz: 2000 },
  { label: '5kHz', hz: 5000 },
  { label: '10kHz', hz: 10000 },
  { label: '20kHz', hz: 20000 }
];

/* Distinct PAPER INK curve styles: Ink Solid, Double-Contrast Solar, Muted Dashed */
const COMPARE_STYLES = [
  {
    key: 'ink-solid',
    label: 'Solid Ink',
    stroke: '#1D1D1F',
    halo: null,
    dash: '',
    marker: 'square',
    markerFill: '#1D1D1F',
    markerStroke: '#FFFFFF'
  },
  {
    key: 'solar-double',
    label: 'Double Solar',
    stroke: '#1D1D1F',
    halo: '#1D1D1F',
    dash: '',
    marker: 'circle',
    markerFill: '#6E6E73',
    markerStroke: '#1D1D1F'
  },
  {
    key: 'muted-dashed',
    label: 'Dashed Muted',
    stroke: '#6E6E73',
    halo: null,
    dash: '7 4',
    marker: 'diamond',
    markerFill: '#FFFFFF',
    markerStroke: '#1D1D1F'
  }
];

const STORAGE_KEYS = {
  compare: 'sn_audio_compare_v1',
  rig: 'sn_audio_rig_v1'
};

const ICON_PLUS = `
  <svg class="icon-hairline" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.25" aria-hidden="true">
    <line x1="8" y1="2.5" x2="8" y2="13.5"></line>
    <line x1="2.5" y1="8" x2="13.5" y2="8"></line>
  </svg>`;

const ICON_MINUS = `
  <svg class="icon-hairline" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.25" aria-hidden="true">
    <line x1="2.5" y1="8" x2="13.5" y2="8"></line>
  </svg>`;

const ICON_CLOSE = `
  <svg class="icon-hairline" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.25" aria-hidden="true">
    <line x1="3.5" y1="3.5" x2="12.5" y2="12.5"></line>
    <line x1="12.5" y1="3.5" x2="3.5" y2="12.5"></line>
  </svg>`;

const ICON_CHECK = `
  <svg class="icon-hairline" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">
    <polyline points="3 8.5 6.5 12 13 4.5"></polyline>
  </svg>`;

const HARDWARE_ART = {
  'iem-reference-mk2': `
    <svg viewBox="0 0 240 150" role="img" aria-label="Aether Reference IEM Mk II technical diagram">
      <path d="M54 96 C46 56, 78 30, 108 42" fill="none" stroke="#6E6E73" stroke-width="2.4" stroke-linecap="square"/>
      <path d="M186 96 C194 56, 162 30, 132 42" fill="none" stroke="#6E6E73" stroke-width="2.4" stroke-linecap="square"/>
      <rect x="60" y="62" width="44" height="52" rx="16" fill="#1D1D1F" stroke="#1D1D1F" stroke-width="1.5"/>
      <circle cx="82" cy="86" r="12" fill="none" stroke="#1D1D1F" stroke-width="2.2"/>
      <circle cx="82" cy="86" r="4.5" fill="#1D1D1F"/>
      <rect x="46" y="82" width="14" height="12" fill="#EFEFF2" stroke="#1D1D1F" stroke-width="1.2"/>
      <rect x="136" y="62" width="44" height="52" rx="16" fill="#1D1D1F" stroke="#1D1D1F" stroke-width="1.5"/>
      <circle cx="158" cy="86" r="12" fill="none" stroke="#1D1D1F" stroke-width="2.2"/>
      <circle cx="158" cy="86" r="4.5" fill="#1D1D1F"/>
      <rect x="180" y="82" width="14" height="12" fill="#EFEFF2" stroke="#1D1D1F" stroke-width="1.2"/>
      <line x1="32" y1="126" x2="208" y2="126" stroke="#E8E8EC" stroke-width="1"/>
      <text x="120" y="140" text-anchor="middle" font-family="Plus Jakarta Sans, system-ui, sans-serif" font-size="9" font-weight="600" letter-spacing="1.4" fill="#6E6E73">1DD + 4BA HYBRID SHELL</text>
    </svg>`,
  'iem-stage-pro': `
    <svg viewBox="0 0 240 150" role="img" aria-label="Monolith Stage 3BA technical diagram">
      <path d="M72 102 Q72 118 120 118 Q168 118 168 102" fill="none" stroke="#6E6E73" stroke-width="1.5" stroke-dasharray="4 3"/>
      <path d="M62 46 L98 38 L108 82 L74 96 L54 74 Z" fill="#FFFFFF" stroke="#1D1D1F" stroke-width="1.8"/>
      <rect x="70" y="56" width="18" height="6" fill="#1D1D1F"/>
      <rect x="70" y="66" width="18" height="6" fill="#6E6E73"/>
      <rect x="70" y="76" width="18" height="6" fill="#1D1D1F" stroke="#1D1D1F" stroke-width="0.9"/>
      <path d="M178 46 L142 38 L132 82 L166 96 L186 74 Z" fill="#FFFFFF" stroke="#1D1D1F" stroke-width="1.8"/>
      <rect x="152" y="56" width="18" height="6" fill="#1D1D1F"/>
      <rect x="152" y="66" width="18" height="6" fill="#6E6E73"/>
      <rect x="152" y="76" width="18" height="6" fill="#1D1D1F" stroke="#1D1D1F" stroke-width="0.9"/>
      <line x1="32" y1="126" x2="208" y2="126" stroke="#E8E8EC" stroke-width="1"/>
      <text x="120" y="140" text-anchor="middle" font-family="Plus Jakarta Sans, system-ui, sans-serif" font-size="9" font-weight="600" letter-spacing="1.4" fill="#6E6E73">TRIPLE BA STAGE MONITOR</text>
    </svg>`,
  'hp-planar-600': `
    <svg viewBox="0 0 240 150" role="img" aria-label="StudioPlanar HD-600X technical diagram">
      <path d="M68 78 C68 22, 172 22, 172 78" fill="none" stroke="#1D1D1F" stroke-width="7" stroke-linecap="square"/>
      <path d="M74 76 C74 34, 166 34, 166 76" fill="none" stroke="#6E6E73" stroke-width="1.8"/>
      <rect x="52" y="68" width="32" height="52" rx="12" fill="#1D1D1F" stroke="#1D1D1F" stroke-width="1.8"/>
      <path d="M60 80h16M60 88h16M60 96h16M60 104h16M60 112h16" stroke="#1D1D1F" stroke-width="1.8"/>
      <rect x="156" y="68" width="32" height="52" rx="12" fill="#1D1D1F" stroke="#1D1D1F" stroke-width="1.8"/>
      <path d="M164 80h16M164 88h16M164 96h16M164 104h16M164 112h16" stroke="#1D1D1F" stroke-width="1.8"/>
      <line x1="32" y1="128" x2="208" y2="128" stroke="#E8E8EC" stroke-width="1"/>
      <text x="120" y="142" text-anchor="middle" font-family="Plus Jakarta Sans, system-ui, sans-serif" font-size="9" font-weight="600" letter-spacing="1.4" fill="#6E6E73">98MM OPEN-BACK PLANAR</text>
    </svg>`,
  'hp-studio-300': `
    <svg viewBox="0 0 240 150" role="img" aria-label="DynamiCore DT-300 Studio technical diagram">
      <path d="M72 76 C72 22, 168 22, 168 76" fill="none" stroke="#1D1D1F" stroke-width="6"/>
      <circle cx="72" cy="92" r="24" fill="#FFFFFF" stroke="#1D1D1F" stroke-width="2"/>
      <circle cx="72" cy="92" r="14" fill="#1D1D1F"/>
      <circle cx="72" cy="92" r="6" fill="none" stroke="#1D1D1F" stroke-width="1.8" stroke-dasharray="3 2"/>
      <circle cx="168" cy="92" r="24" fill="#FFFFFF" stroke="#1D1D1F" stroke-width="2"/>
      <circle cx="168" cy="92" r="14" fill="#1D1D1F"/>
      <circle cx="168" cy="92" r="6" fill="none" stroke="#1D1D1F" stroke-width="1.8" stroke-dasharray="3 2"/>
      <line x1="32" y1="126" x2="208" y2="126" stroke="#E8E8EC" stroke-width="1"/>
      <text x="120" y="140" text-anchor="middle" font-family="Plus Jakarta Sans, system-ui, sans-serif" font-size="9" font-weight="600" letter-spacing="1.4" fill="#6E6E73">250 OHM TESLA REFERENCE</text>
    </svg>`,
  'hp-closed-track': `
    <svg viewBox="0 0 240 150" role="img" aria-label="IsoTrack Pro M50 technical diagram">
      <path d="M70 74 C70 24, 170 24, 170 74" fill="none" stroke="#1D1D1F" stroke-width="8" stroke-linecap="square"/>
      <rect x="54" y="68" width="30" height="50" rx="14" fill="#141414" stroke="#1D1D1F" stroke-width="1.8"/>
      <ellipse cx="69" cy="93" rx="7" ry="14" fill="#EFEFF2"/>
      <rect x="156" y="68" width="30" height="50" rx="14" fill="#141414" stroke="#1D1D1F" stroke-width="1.8"/>
      <ellipse cx="171" cy="93" rx="7" ry="14" fill="#EFEFF2"/>
      <path d="M68 118 Q68 128 88 128" fill="none" stroke="#6E6E73" stroke-width="2.6"/>
      <line x1="32" y1="128" x2="208" y2="128" stroke="#E8E8EC" stroke-width="1"/>
      <text x="120" y="142" text-anchor="middle" font-family="Plus Jakarta Sans, system-ui, sans-serif" font-size="9" font-weight="600" letter-spacing="1.4" fill="#6E6E73">CLOSED-BACK -24DB ISOLATION</text>
    </svg>`,
  'dac-desktop-r2r': `
    <svg viewBox="0 0 240 150" role="img" aria-label="Meridian Desk DAC-R2R technical diagram">
      <rect x="24" y="38" width="192" height="68" fill="#1D1D1F" stroke="#1D1D1F" stroke-width="1.8"/>
      <rect x="36" y="50" width="88" height="44" fill="#141414" stroke="#262626" stroke-width="1"/>
      <text x="44" y="66" font-family="Plus Jakarta Sans, system-ui, sans-serif" font-size="8.5" font-weight="600" letter-spacing="1" fill="#A1A1A6">NOS / R2R</text>
      <text x="44" y="84" font-family="Plus Jakarta Sans, system-ui, sans-serif" font-size="13" font-weight="600" fill="#FFFFFF">384.0 kHz</text>
      <circle cx="144" cy="72" r="5" fill="#141414" stroke="#1D1D1F" stroke-width="2"/>
      <circle cx="160" cy="72" r="4" fill="#141414" stroke="#9A9C96" stroke-width="1.6"/>
      <circle cx="188" cy="72" r="17" fill="#141414" stroke="#FFFFFF" stroke-width="1.5"/>
      <line x1="188" y1="72" x2="198" y2="62" stroke="#1D1D1F" stroke-width="2.4" stroke-linecap="square"/>
      <rect x="42" y="106" width="18" height="5" fill="#6E6E73"/>
      <rect x="180" y="106" width="18" height="5" fill="#6E6E73"/>
      <line x1="24" y1="124" x2="216" y2="124" stroke="#E8E8EC" stroke-width="1"/>
      <text x="120" y="139" text-anchor="middle" font-family="Plus Jakarta Sans, system-ui, sans-serif" font-size="9" font-weight="600" letter-spacing="1.4" fill="#6E6E73">24-BIT DISCRETE R2R LADDER</text>
    </svg>`,
  'dac-interface-2i2': `
    <svg viewBox="0 0 240 150" role="img" aria-label="FocusDesk Interface 2X technical diagram">
      <rect x="26" y="42" width="188" height="64" fill="#141414" stroke="#1D1D1F" stroke-width="2"/>
      <circle cx="56" cy="74" r="14" fill="#1D1D1F" stroke="#9A9C96" stroke-width="1.8"/>
      <circle cx="56" cy="74" r="5" fill="#262626"/>
      <circle cx="92" cy="74" r="14" fill="#1D1D1F" stroke="#9A9C96" stroke-width="1.8"/>
      <circle cx="92" cy="74" r="5" fill="#262626"/>
      <circle cx="128" cy="74" r="9" fill="#1D1D1F" stroke="#FFFFFF" stroke-width="2"/>
      <circle cx="154" cy="74" r="9" fill="#1D1D1F" stroke="#1D1D1F" stroke-width="2.2"/>
      <rect x="174" y="58" width="26" height="12" fill="#1D1D1F"/>
      <text x="187" y="67" text-anchor="middle" font-family="Plus Jakarta Sans, system-ui, sans-serif" font-size="7.5" font-weight="600" fill="#FFFFFF">48V</text>
      <circle cx="187" cy="88" r="8" fill="#1D1D1F" stroke="#FFFFFF" stroke-width="1.6"/>
      <line x1="26" y1="122" x2="214" y2="122" stroke="#E8E8EC" stroke-width="1"/>
      <text x="120" y="137" text-anchor="middle" font-family="Plus Jakarta Sans, system-ui, sans-serif" font-size="9" font-weight="600" letter-spacing="1.4" fill="#6E6E73">DUAL XLR STUDIO INTERFACE</text>
    </svg>`,
  'mic-condenser-lct': `
    <svg viewBox="0 0 240 150" role="img" aria-label="Lumina LDC-440 Condenser technical diagram">
      <rect x="98" y="20" width="44" height="44" rx="12" fill="#141414" stroke="#1D1D1F" stroke-width="1.8"/>
      <circle cx="120" cy="42" r="12" fill="#1D1D1F"/>
      <path d="M102 32h36M102 42h36M102 52h36" stroke="#1D1D1F" stroke-width="1.2"/>
      <rect x="102" y="64" width="36" height="44" fill="#1D1D1F" stroke="#1D1D1F" stroke-width="1.6"/>
      <circle cx="120" cy="82" r="3.5" fill="#1D1D1F"/>
      <path d="M82 90 H102 M138 90 H158" stroke="#6E6E73" stroke-width="2"/>
      <rect x="112" y="108" width="16" height="10" fill="#6E6E73"/>
      <line x1="32" y1="126" x2="208" y2="126" stroke="#E8E8EC" stroke-width="1"/>
      <text x="120" y="140" text-anchor="middle" font-family="Plus Jakarta Sans, system-ui, sans-serif" font-size="9" font-weight="600" letter-spacing="1.4" fill="#6E6E73">1-INCH GOLD DIAPHRAGM LDC</text>
    </svg>`,
  'mic-dynamic-broadcast': `
    <svg viewBox="0 0 240 150" role="img" aria-label="CasterPod SM-7X Dynamic technical diagram">
      <rect x="52" y="50" width="108" height="36" fill="#1D1D1F" stroke="#1D1D1F" stroke-width="1.8"/>
      <rect x="142" y="50" width="44" height="36" rx="14" fill="#141414" stroke="#1D1D1F" stroke-width="1.8"/>
      <path d="M68 58v20M76 58v20M84 58v20" stroke="#1D1D1F" stroke-width="2" stroke-linecap="square"/>
      <path d="M88 38 H122 V50 M88 38 V100 H122 V86" fill="none" stroke="#6E6E73" stroke-width="2.6" stroke-linejoin="miter"/>
      <rect x="102" y="100" width="14" height="14" fill="#1D1D1F"/>
      <line x1="32" y1="124" x2="208" y2="124" stroke="#E8E8EC" stroke-width="1"/>
      <text x="120" y="139" text-anchor="middle" font-family="Plus Jakarta Sans, system-ui, sans-serif" font-size="9" font-weight="600" letter-spacing="1.4" fill="#6E6E73">CARDIOID BROADCAST DYNAMIC</text>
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
    impedanceLabel: '18 \u03A9',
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
    impedanceLabel: '24 \u03A9',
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
    impedanceLabel: '48 \u03A9',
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
    impedanceLabel: '250 \u03A9',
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
    impedanceLabel: '32 \u03A9',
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
    impedanceLabel: '0.1 \u03A9 Out',
    sensitivity: '124 dB SNR',
    driver: '24-Bit Discrete R2R Ladder',
    connector: 'USB-C / Optical / XLR Out',
    signature: 'Linear Transparent',
    description: 'Balanced desktop DAC and Class-A headphone amplifier outputting 2.8W at 32 \u03A9 with switchable NOS/OS digital filtering.',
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
    impedanceLabel: '< 1 \u03A9 Out',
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
    impedanceLabel: '110 \u03A9',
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
    impedanceLabel: '150 \u03A9',
    sensitivity: '-56 dBV/Pa',
    driver: 'Cardioid Moving Coil',
    connector: 'XLR + Built-in +25dB Preamp',
    signature: 'Broadcast Warmth',
    description: 'End-address broadcast dynamic microphone engineered to reject room reflections while preserving rich vocal chest weight.',
    frCurve: [-3.5, 0.5, 1.8, 0.4, 0.2, 2.4, 3.2, 0.5, -3.5]
  }
];

const CATEGORY_ITEMS = [
  { id: 'All', label: 'All' },
  { id: 'IEM', label: 'IEM' },
  { id: 'Headphone', label: 'Headphone' },
  { id: 'DAC', label: 'DAC / Amp' },
  { id: 'Mic', label: 'Mic' }
];

const COMPARE_PRESETS = {
  'iem-planar': ['iem-reference-mk2', 'hp-planar-600'],
  headphones: ['hp-planar-600', 'hp-studio-300', 'hp-closed-track'],
  mics: ['mic-condenser-lct', 'mic-dynamic-broadcast']
};

const DEFAULT_COMPARE = ['iem-reference-mk2', 'hp-planar-600'];
const DEFAULT_RIG = [
  { id: 'hp-planar-600', qty: 1 },
  { id: 'dac-desktop-r2r', qty: 1 }
];

let activeCategory = 'All';
let maxPrice = 700;
let impedanceFilter = 'all';
let searchQuery = '';
let compareIds = loadStoredCompare();
let setupRig = loadStoredRig();
let activeDrawerTab = 'rig';
let activeProbeIdx = 4; /* 1kHz reference default */
let debounceTimer = null;
let toastTimer = null;
let lastModalTrigger = null;

function safeGetStorage(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeSetStorage(key, value) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    /* Storage unavailable in restricted browser mode */
  }
}

function loadStoredCompare() {
  const raw = safeGetStorage(STORAGE_KEYS.compare);
  if (!raw) return [...DEFAULT_COMPARE];
  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      const valid = parsed.filter((id) => CATALOG.some((item) => item.id === id)).slice(0, 3);
      return valid;
    }
  } catch {
    /* Ignore malformed storage */
  }
  return [...DEFAULT_COMPARE];
}

function loadStoredRig() {
  const raw = safeGetStorage(STORAGE_KEYS.rig);
  if (!raw) return DEFAULT_RIG.map((entry) => ({ ...entry }));
  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      const valid = parsed
        .filter((entry) => entry && CATALOG.some((item) => item.id === entry.id) && Number(entry.qty) > 0)
        .map((entry) => ({ id: entry.id, qty: Math.min(9, Math.max(1, Math.round(Number(entry.qty)))) }));
      return valid;
    }
  } catch {
    /* Ignore malformed storage */
  }
  return DEFAULT_RIG.map((entry) => ({ ...entry }));
}

function saveState() {
  safeSetStorage(STORAGE_KEYS.compare, JSON.stringify(compareIds));
  safeSetStorage(STORAGE_KEYS.rig, JSON.stringify(setupRig));
}

function escapeHTML(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatPrice(amount) {
  return `$${Number(amount).toLocaleString('en-US')}`;
}

function formatDb(val) {
  const num = Number(val);
  return `${num > 0 ? '+' : ''}${num.toFixed(1)} dB`;
}

function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}

function getItemById(id) {
  return CATALOG.find((item) => item.id === id);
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
      item.signature.toLowerCase().includes(q) ||
      item.sku.toLowerCase().includes(q) ||
      item.connector.toLowerCase().includes(q);
    return matchCat && matchPrice && matchImp && matchText;
  });
}

function renderCategoryDiscs() {
  const container = document.getElementById('category-filters');
  if (!container) return;

  container.innerHTML = CATEGORY_ITEMS.map((cat) => {
    const isActive = cat.id === activeCategory;
    const count = cat.id === 'All'
      ? CATALOG.length
      : CATALOG.filter((item) => item.category === cat.id).length;
    return `
      <button
        type="button"
        class="cat-disc ${isActive ? 'active' : ''}"
        data-cat="${cat.id}"
        aria-pressed="${isActive ? 'true' : 'false'}"
      >
        ${isActive ? '<span class="cat-disc-dot" aria-hidden="true"></span>' : ''}
        <span>${escapeHTML(cat.label)}</span>
        <span class="tabular">(${count})</span>
      </button>
    `;
  }).join('');
}

function renderCatalog() {
  const items = getFilteredItems();
  const countEl = document.getElementById('catalog-count');
  if (countEl) {
    countEl.textContent = `Showing ${items.length} of ${CATALOG.length} units`;
  }

  const grid = document.getElementById('product-grid');
  if (!grid) return;

  if (!items.length) {
    grid.innerHTML = `
      <div class="empty-state">
        <svg width="44" height="44" viewBox="0 0 44 44" fill="none" aria-hidden="true">
          <circle cx="22" cy="22" r="15" stroke="#6E6E73" stroke-width="6"></circle>
        </svg>
        <h3 class="empty-state-title">No Hardware Units Match Current Filters</h3>
        <p class="empty-state-copy">Raise the price ceiling, broaden the impedance tier, or clear the search query to inspect all nine calibrated studio units.</p>
        <button type="button" class="btn btn-ink" data-reset-inline="true">Reset All Filters</button>
      </div>
    `;
    return;
  }

  const isDefaultFeed = activeCategory === 'All' && !searchQuery.trim() && impedanceFilter === 'all' && maxPrice === 700;

  grid.innerHTML = items.map((item, idx) => {
    const inCompare = compareIds.includes(item.id);
    const rigEntry = setupRig.find((r) => r.id === item.id);
    const isFeatured = isDefaultFeed && idx === 0;

    return `
      <article class="product-card ${isFeatured ? 'is-featured' : ''}" data-id="${item.id}">
        <div class="card-media">
          ${HARDWARE_ART[item.id] || ''}
          <span class="card-stamp tabular">${escapeHTML(item.category)} &middot; ${escapeHTML(item.sku)}</span>
          <span class="sn-edge-tag tabular" aria-label="Price ${formatPrice(item.price)}">${formatPrice(item.price)}</span>
        </div>
        <div class="card-body">
          <h3 class="card-title">${escapeHTML(item.name)}</h3>
          <p class="card-spec-line">${escapeHTML(item.driver)} &middot; <span class="tabular">${escapeHTML(item.impedanceLabel)}</span> &middot; <span class="tabular">${escapeHTML(item.sensitivity)}</span></p>
          ${isFeatured ? `<p class="card-desc-lead">${escapeHTML(item.description)}</p>` : ''}
          <span class="card-tuning">
            <span class="tuning-dot" aria-hidden="true"></span>
            <span>${escapeHTML(item.signature)}</span>
          </span>
          <div class="card-actions">
            <button type="button" class="btn btn-hairline btn-card-action" data-detail="${item.id}">
              Specs &amp; FR
            </button>
            <button
              type="button"
              class="btn btn-hairline btn-card-action ${inCompare ? 'is-active' : ''}"
              data-compare="${item.id}"
              aria-pressed="${inCompare ? 'true' : 'false'}"
              aria-label="${inCompare ? 'Remove' : 'Add'} ${escapeHTML(item.name)} ${inCompare ? 'from' : 'to'} frequency response comparator"
            >
              ${inCompare ? ICON_CHECK : ICON_PLUS}
              <span>${inCompare ? 'In FR' : 'FR'}</span>
            </button>
            <button
              type="button"
              class="btn btn-hairline btn-card-action ${rigEntry ? 'is-solar-active' : ''}"
              data-add-rig="${item.id}"
              aria-label="Add ${escapeHTML(item.name)} to studio setup rig"
            >
              ${ICON_PLUS}
              <span>${rigEntry ? `Rig (${rigEntry.qty})` : 'Rig'}</span>
            </button>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

function computeRigTelemetry() {
  const enriched = setupRig
    .map((entry) => ({ item: getItemById(entry.id), qty: entry.qty }))
    .filter((entry) => Boolean(entry.item));

  const totalUnits = enriched.reduce((sum, entry) => sum + entry.qty, 0);
  const totalPrice = enriched.reduce((sum, entry) => sum + entry.item.price * entry.qty, 0);

  const passiveLoads = enriched.filter((e) => e.item.category === 'Headphone' || e.item.category === 'IEM');
  const peakOhm = passiveLoads.reduce((max, e) => Math.max(max, e.item.impedanceOhm), 0);
  const hasR2R = enriched.some((e) => e.item.id === 'dac-desktop-r2r');
  const hasInterface = enriched.some((e) => e.item.id === 'dac-interface-2i2');
  const hasMic = enriched.some((e) => e.item.category === 'Mic');

  let peakLabel = 'Line / Active';
  if (totalUnits === 0) {
    peakLabel = '0 \u03A9';
  } else if (peakOhm > 0) {
    peakLabel = `${peakOhm} \u03A9`;
  }

  let statusText = 'No Units Selected';
  let statusKind = 'attention';

  if (totalUnits === 0) {
    statusText = 'Add hardware to match';
    statusKind = 'attention';
  } else if (peakOhm >= 150 && !hasR2R) {
    statusText = 'Desktop Amp Required';
    statusKind = 'attention';
  } else if (hasMic && !hasInterface) {
    statusText = 'Needs 48V XLR Preamp';
    statusKind = 'attention';
  } else if (hasR2R && peakOhm > 0) {
    statusText = 'Matched · 2.8W Class-A';
    statusKind = 'nominal';
  } else if (hasInterface && (hasMic || peakOhm > 0)) {
    statusText = 'Matched · Dual AKM Out';
    statusKind = 'nominal';
  } else if (peakOhm > 0 && peakOhm <= 32) {
    statusText = 'Portable Drive Ready';
    statusKind = 'nominal';
  } else if (peakOhm > 32) {
    statusText = 'Interface Drive Ready';
    statusKind = 'nominal';
  } else {
    statusText = 'Active Line Stage';
    statusKind = 'nominal';
  }

  return { enriched, totalUnits, totalPrice, peakLabel, statusText, statusKind };
}

function renderRigDrawer() {
  const telemetry = computeRigTelemetry();

  const rigBadge = document.getElementById('rig-count-badge');
  if (rigBadge) rigBadge.textContent = String(telemetry.totalUnits);

  const unitsEl = document.getElementById('rig-total-units');
  if (unitsEl) unitsEl.textContent = `${telemetry.totalUnits} ${telemetry.totalUnits === 1 ? 'unit' : 'units'}`;

  const peakEl = document.getElementById('rig-peak-impedance');
  if (peakEl) peakEl.textContent = telemetry.peakLabel;

  const statusEl = document.getElementById('rig-drive-status');
  if (statusEl) {
    const dotClass = telemetry.statusKind === 'nominal' ? 'status-dot-nominal' : 'status-dot-attention';
    statusEl.innerHTML = `<span class="status-dot ${dotClass}" aria-hidden="true"></span><span>${escapeHTML(telemetry.statusText)}</span>`;
  }

  const totalEl = document.getElementById('rig-total-price');
  if (totalEl) totalEl.textContent = formatPrice(telemetry.totalPrice);

  const syncBtn = document.getElementById('btn-sync-rig-fr');
  if (syncBtn) syncBtn.disabled = telemetry.enriched.length < 2;

  const clearBtn = document.getElementById('btn-clear-rig');
  if (clearBtn) clearBtn.disabled = telemetry.enriched.length === 0;

  const listEl = document.getElementById('rig-items');
  if (!listEl) return;

  if (!telemetry.enriched.length) {
    listEl.innerHTML = `
      <div class="rig-empty">
        <p>Your studio setup rig is empty. Add headphones, IEMs, DACs, or microphones from the catalog to verify impedance matching and total investment.</p>
        <button type="button" class="btn btn-ink btn-sm" data-load-starter="true">Load Starter Rig</button>
      </div>
    `;
    return;
  }

  listEl.innerHTML = telemetry.enriched.map(({ item, qty }) => `
    <div class="rig-item">
      <div class="rig-thumb">
        ${HARDWARE_ART[item.id] || ''}
        <span class="rig-thumb-price tabular">${formatPrice(item.price)}</span>
      </div>
      <div class="rig-item-info">
        <h3 class="rig-item-name">${escapeHTML(item.name)}</h3>
        <span class="rig-item-meta tabular">${escapeHTML(item.category)} &middot; ${escapeHTML(item.impedanceLabel)} &middot; ${escapeHTML(item.sku)}</span>
      </div>
      <div class="rig-stepper" role="group" aria-label="Quantity for ${escapeHTML(item.name)}">
        <button type="button" class="stepper-btn" data-rig-inc="${item.id}" aria-label="Increase quantity of ${escapeHTML(item.name)}">
          ${ICON_PLUS}
        </button>
        <span class="stepper-qty tabular">${String(qty).padStart(2, '0')}</span>
        <button type="button" class="stepper-btn" data-rig-dec="${item.id}" aria-label="Decrease quantity of ${escapeHTML(item.name)}">
          ${ICON_MINUS}
        </button>
      </div>
    </div>
  `).join('');
}

function renderPatternSwatchSvg(style) {
  const halo = style.halo
    ? `<line x1="2" y1="7" x2="32" y2="7" stroke="${style.halo}" stroke-width="5" />`
    : '';
  const dashAttr = style.dash ? `stroke-dasharray="${style.dash}"` : '';
  let marker = '';
  if (style.marker === 'square') {
    marker = `<rect x="13" y="3" width="8" height="8" fill="${style.markerFill}" stroke="${style.markerStroke}" stroke-width="1.2" />`;
  } else if (style.marker === 'circle') {
    marker = `<circle cx="17" cy="7" r="4" fill="${style.markerFill}" stroke="${style.markerStroke}" stroke-width="1.5" />`;
  } else {
    marker = `<polygon points="17,2.5 21.5,7 17,11.5 12.5,7" fill="${style.markerFill}" stroke="${style.markerStroke}" stroke-width="1.4" />`;
  }
  return `
    <svg class="legend-pattern" viewBox="0 0 34 14" aria-hidden="true">
      ${halo}
      <line x1="2" y1="7" x2="32" y2="7" stroke="${style.stroke}" stroke-width="2.5" ${dashAttr} />
      ${marker}
    </svg>
  `;
}

function renderFRDrawerSlots() {
  const countText = `${compareIds.length}/3`;
  const headerBadge = document.getElementById('compare-count');
  if (headerBadge) headerBadge.textContent = countText;

  const slotBadge = document.getElementById('fr-slot-badge');
  if (slotBadge) slotBadge.textContent = countText;

  const slotsEl = document.getElementById('tray-slots');
  if (!slotsEl) return;

  slotsEl.innerHTML = [0, 1, 2].map((idx) => {
    const id = compareIds[idx];
    const item = id ? getItemById(id) : null;
    if (!item) {
      return `<div class="tray-slot"><span>Empty Acoustic Slot 0${idx + 1}</span></div>`;
    }
    const style = COMPARE_STYLES[idx % COMPARE_STYLES.length];
    return `
      <div class="tray-slot filled">
        <div class="slot-meta">
          ${renderPatternSwatchSvg(style)}
          <span><strong>${escapeHTML(item.name)}</strong> <span class="tabular">(${formatPrice(item.price)})</span></span>
        </div>
        <button type="button" class="slot-remove" data-remove-compare="${item.id}" aria-label="Remove ${escapeHTML(item.name)} from comparison">
          ${ICON_CLOSE}
        </button>
      </div>
    `;
  }).join('');
}

function freqToLogX(hz, padL, plotW) {
  const minLog = Math.log10(20);
  const maxLog = Math.log10(20000);
  const ratio = (Math.log10(hz) - minLog) / (maxLog - minLog);
  return padL + ratio * plotW;
}

function buildOverlayFRSvg(seriesList, probeIdx = null) {
  const W = 820;
  const H = 264;
  const padL = 56;
  const padR = 24;
  const padT = 30;
  const padB = 38;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const minDb = -8;
  const maxDb = 8;

  const regions = [
    { label: 'SUB-BASS', from: 20, to: 60 },
    { label: 'BASS', from: 60, to: 250 },
    { label: 'MIDRANGE', from: 250, to: 2000 },
    { label: 'PRESENCE', from: 2000, to: 6000 },
    { label: 'AIR', from: 6000, to: 20000 }
  ];

  const regionHeaderSvg = regions.map((reg) => {
    const x1 = freqToLogX(reg.from, padL, plotW);
    const x2 = freqToLogX(reg.to, padL, plotW);
    const cx = (x1 + x2) / 2;
    return `
      <text x="${cx.toFixed(1)}" y="18" text-anchor="middle" font-family="Plus Jakarta Sans, system-ui, sans-serif" font-size="9.5" font-weight="600" letter-spacing="1.2" fill="#6E6E73">${reg.label}</text>
    `;
  }).join('');

  const dbTicks = [-6, -3, 0, 3, 6];
  const horizontalGrid = dbTicks.map((db) => {
    const y = padT + (1 - (db - minDb) / (maxDb - minDb)) * plotH;
    const isRef = db === 0;
    const stroke = isRef ? '#1D1D1F' : '#E8E8EC';
    const dash = isRef ? '4 4' : '';
    const strokeWidth = isRef ? '1.3' : '1';
    const label = isRef ? '0 dB' : `${db > 0 ? '+' : ''}${db} dB`;
    return `
      <line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" stroke="${stroke}" stroke-width="${strokeWidth}" ${dash ? `stroke-dasharray="${dash}"` : ''} />
      <text x="${padL - 10}" y="${(y + 3.5).toFixed(1)}" text-anchor="end" font-family="Plus Jakarta Sans, system-ui, sans-serif" font-size="10.5" font-weight="${isRef ? '600' : '400'}" fill="${isRef ? '#1D1D1F' : '#6E6E73'}">${label}</text>
    `;
  }).join('');

  const verticalGrid = FR_AXIS_TICKS.map((tick, idx) => {
    const x = freqToLogX(tick.hz, padL, plotW);
    const anchor = idx === 0 ? 'start' : idx === FR_AXIS_TICKS.length - 1 ? 'end' : 'middle';
    return `
      <line x1="${x.toFixed(1)}" y1="${padT}" x2="${x.toFixed(1)}" y2="${H - padB}" stroke="#E8E8EC" stroke-width="1" />
      <text x="${x.toFixed(1)}" y="${H - 12}" text-anchor="${anchor}" font-family="Plus Jakarta Sans, system-ui, sans-serif" font-size="10.5" font-weight="500" fill="#6E6E73">${tick.label}</text>
    `;
  }).join('');

  let probeLineSvg = '';
  if (probeIdx !== null && FR_BANDS[probeIdx]) {
    const px = freqToLogX(FR_BANDS[probeIdx].hz, padL, plotW);
    probeLineSvg = `
      <line x1="${px.toFixed(1)}" y1="${padT}" x2="${px.toFixed(1)}" y2="${H - padB}" stroke="#1D1D1F" stroke-width="4" opacity="0.85" />
      <line x1="${px.toFixed(1)}" y1="${padT}" x2="${px.toFixed(1)}" y2="${H - padB}" stroke="#1D1D1F" stroke-width="1" stroke-dasharray="2 2" />
    `;
  }

  const curvesSvg = seriesList.map((series) => {
    const style = series.style;
    const pts = series.curve.map((db, i) => {
      const hz = FR_BANDS[i].hz;
      const x = freqToLogX(hz, padL, plotW);
      const clamped = Math.max(minDb, Math.min(maxDb, db));
      const y = padT + (1 - (clamped - minDb) / (maxDb - minDb)) * plotH;
      return { x, y };
    });

    const poly = pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
    const haloLine = style.halo
      ? `<polyline points="${poly}" fill="none" stroke="${style.halo}" stroke-width="4.8" stroke-linejoin="round" stroke-linecap="square" />`
      : '';
    const dashAttr = style.dash ? `stroke-dasharray="${style.dash}"` : '';

    const markers = pts.map((p, idx) => {
      const isProbed = probeIdx !== null && idx === probeIdx;
      const r = isProbed ? 5 : 3.6;
      if (style.marker === 'square') {
        const s = r * 1.8;
        return `<rect x="${(p.x - s / 2).toFixed(1)}" y="${(p.y - s / 2).toFixed(1)}" width="${s.toFixed(1)}" height="${s.toFixed(1)}" fill="${style.markerFill}" stroke="${style.markerStroke}" stroke-width="1.2" />`;
      }
      if (style.marker === 'circle') {
        return `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${r.toFixed(1)}" fill="${style.markerFill}" stroke="${style.markerStroke}" stroke-width="1.5" />`;
      }
      const d = r * 1.35;
      return `<polygon points="${p.x.toFixed(1)},${(p.y - d).toFixed(1)} ${(p.x + d).toFixed(1)},${p.y.toFixed(1)} ${p.x.toFixed(1)},${(p.y + d).toFixed(1)} ${(p.x - d).toFixed(1)},${p.y.toFixed(1)}" fill="${style.markerFill}" stroke="${style.markerStroke}" stroke-width="1.4" />`;
    }).join('');

    return `
      ${haloLine}
      <polyline points="${poly}" fill="none" stroke="${style.stroke}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="square" ${dashAttr} />
      ${markers}
    `;
  }).join('');

  return `
    <svg class="fr-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Logarithmic 20 Hz to 20 kHz frequency response comparison chart">
      <rect x="${padL}" y="${padT}" width="${plotW}" height="${plotH}" fill="#FFFFFF" stroke="#1D1D1F" stroke-width="1" />
      ${regionHeaderSvg}
      ${verticalGrid}
      ${horizontalGrid}
      ${probeLineSvg}
      ${curvesSvg}
    </svg>
  `;
}

function renderComparator() {
  const items = compareIds.map(getItemById).filter(Boolean);
  const legendEl = document.getElementById('fr-legend');
  const chartEl = document.getElementById('fr-chart-container');
  const probeCtrlEl = document.getElementById('fr-probe-controls');
  const probeReadoutEl = document.getElementById('fr-probe-readout');
  const matrixEl = document.getElementById('fr-spec-matrix');

  if (!legendEl || !chartEl || !probeCtrlEl || !probeReadoutEl || !matrixEl) return;

  if (!items.length) {
    legendEl.innerHTML = '';
    chartEl.innerHTML = `
      <div class="comparator-empty">
        <p>Select 1 to 3 hardware units from the catalog or use a studio preset below to plot calibrated frequency curves.</p>
        <div class="quick-pick-row">
          ${CATALOG.slice(0, 4).map((item) => `
            <button type="button" class="btn btn-hairline btn-sm" data-compare="${item.id}">
              ${ICON_PLUS}
              <span>${escapeHTML(item.name)}</span>
            </button>
          `).join('')}
        </div>
      </div>
    `;
    probeCtrlEl.innerHTML = '';
    probeReadoutEl.textContent = 'No curves plotted.';
    matrixEl.innerHTML = '';
    return;
  }

  const series = items.map((item, idx) => ({
    item,
    name: item.name,
    curve: item.frCurve,
    style: COMPARE_STYLES[idx % COMPARE_STYLES.length]
  }));

  legendEl.innerHTML = series.map((s) => `
    <div class="legend-item">
      ${renderPatternSwatchSvg(s.style)}
      <div>
        <div class="legend-name">${escapeHTML(s.item.name)}</div>
        <div class="legend-sig tabular">${escapeHTML(s.style.label)} &middot; ${escapeHTML(s.item.signature)} &middot; ${escapeHTML(s.item.sku)}</div>
      </div>
      <button type="button" class="legend-remove" data-remove-compare="${s.item.id}" aria-label="Remove ${escapeHTML(s.item.name)} from comparator">
        ${ICON_CLOSE}
      </button>
    </div>
  `).join('');

  chartEl.innerHTML = buildOverlayFRSvg(series, activeProbeIdx);

  probeCtrlEl.innerHTML = FR_BANDS.map((band, idx) => `
    <button
      type="button"
      class="probe-btn tabular ${idx === activeProbeIdx ? 'active' : ''}"
      data-probe-idx="${idx}"
      aria-pressed="${idx === activeProbeIdx ? 'true' : 'false'}"
    >${band.label}</button>
  `).join('');

  const bandLabel = FR_BANDS[activeProbeIdx].label;
  probeReadoutEl.innerHTML = `
    <strong>${bandLabel}</strong>
    ${series.map((s) => `
      <span class="probe-chip">
        ${renderPatternSwatchSvg(s.style)}
        <span>${escapeHTML(s.item.sku)}: <strong>${formatDb(s.curve[activeProbeIdx])}</strong></span>
      </span>
    `).join('')}
  `;

  const lowestPrice = Math.min(...items.map((i) => i.price));
  const lowestFlatDelta = Math.min(...items.map((i) => Math.max(...i.frCurve.map((v) => Math.abs(v)))));

  const specRows = [
    { label: 'Category', getter: (i) => i.category },
    { label: 'SKU Code', getter: (i) => i.sku },
    {
      label: 'Unit Price',
      getter: (i) => formatPrice(i.price),
      isWinner: (i) => items.length > 1 && i.price === lowestPrice
    },
    { label: 'Driver / Core', getter: (i) => i.driver },
    { label: 'Impedance', getter: (i) => i.impedanceLabel },
    { label: 'Sensitivity / SNR', getter: (i) => i.sensitivity },
    { label: 'Connector', getter: (i) => i.connector },
    { label: 'Frequency Signature', getter: (i) => i.signature },
    { label: 'Sub-Bass (20 Hz)', getter: (i) => formatDb(i.frCurve[0]) },
    { label: 'Presence (5 kHz)', getter: (i) => formatDb(i.frCurve[6]) },
    {
      label: 'Peak Deviation',
      getter: (i) => `\u00B1${Math.max(...i.frCurve.map((v) => Math.abs(v))).toFixed(1)} dB`,
      isWinner: (i) => items.length > 1 && Math.max(...i.frCurve.map((v) => Math.abs(v))) === lowestFlatDelta
    }
  ];

  matrixEl.innerHTML = `
    <div class="sn-table-scroll">
      <table class="spec-table">
        <thead>
          <tr>
            <th scope="col">Specification</th>
            ${series.map((s) => `
              <th scope="col">
                <div>${escapeHTML(s.item.name)}</div>
              </th>
            `).join('')}
          </tr>
        </thead>
        <tbody>
          ${specRows.map((row) => `
            <tr>
              <th scope="row">${escapeHTML(row.label)}</th>
              ${items.map((item) => {
                const val = escapeHTML(row.getter(item));
                const win = row.isWinner && row.isWinner(item);
                return `<td class="tabular">${win ? `<span class="spec-win"><span class="win-dot" aria-hidden="true"></span>${val}</span>` : val}</td>`;
              }).join('')}
            </tr>
          `).join('')}
          <tr>
            <th scope="row">Studio Rig Action</th>
            ${items.map((item) => `
              <td>
                <button type="button" class="btn btn-hairline btn-sm" data-add-rig="${item.id}">
                  ${ICON_PLUS}
                  <span>Add to Rig</span>
                </button>
              </td>
            `).join('')}
          </tr>
        </tbody>
      </table>
    </div>
  `;
}

function openDetailModal(id, triggerEl = null) {
  const item = getItemById(id);
  if (!item) return;

  lastModalTrigger = triggerEl || document.activeElement;

  const titleEl = document.getElementById('modal-title');
  const subtitleEl = document.getElementById('modal-subtitle');
  const bodyEl = document.getElementById('detail-body');
  if (!titleEl || !subtitleEl || !bodyEl) return;

  const inCompare = compareIds.includes(item.id);

  titleEl.textContent = item.name;
  subtitleEl.textContent = `${item.category} \u00B7 ${item.sku} \u00B7 ${item.signature}`;

  bodyEl.innerHTML = `
    <div class="detail-grid">
      <div class="detail-plate">
        ${HARDWARE_ART[item.id] || ''}
        <span class="sn-edge-tag tabular">${formatPrice(item.price)}</span>
      </div>
      <div>
        <p class="detail-prose">${escapeHTML(item.description)}</p>
        <dl class="detail-specs">
          <div class="detail-spec-row"><dt>Driver / Core</dt><dd>${escapeHTML(item.driver)}</dd></div>
          <div class="detail-spec-row"><dt>Impedance</dt><dd class="tabular">${escapeHTML(item.impedanceLabel)}</dd></div>
          <div class="detail-spec-row"><dt>Sensitivity / SNR</dt><dd class="tabular">${escapeHTML(item.sensitivity)}</dd></div>
          <div class="detail-spec-row"><dt>Connector</dt><dd>${escapeHTML(item.connector)}</dd></div>
        </dl>
      </div>
    </div>

    <div class="detail-fr-wrap">
      <div class="detail-fr-head">
        <span>Calibrated Frequency Profile (20 Hz – 20 kHz)</span>
        <span>${escapeHTML(item.signature)}</span>
      </div>
      <div class="fr-chart-container">
        ${buildOverlayFRSvg([{ item, name: item.name, curve: item.frCurve, style: COMPARE_STYLES[0] }])}
      </div>
    </div>

    <div class="detail-modal-actions">
      <button type="button" class="btn btn-hairline" data-modal-compare="${item.id}">
        ${inCompare ? ICON_CHECK : ICON_PLUS}
        <span>${inCompare ? 'In FR Comparator' : 'Add to FR Comparator'}</span>
      </button>
      <button type="button" class="btn btn-solar" data-modal-rig="${item.id}">
        ${ICON_PLUS}
        <span>Add to Setup Rig</span>
      </button>
    </div>
  `;

  document.getElementById('modal-backdrop').hidden = false;
  document.getElementById('detail-modal').hidden = false;
  document.getElementById('btn-close-detail').focus();
}

function closeModals() {
  const backdrop = document.getElementById('modal-backdrop');
  const detailModal = document.getElementById('detail-modal');
  if (backdrop) backdrop.hidden = true;
  if (detailModal) detailModal.hidden = true;

  if (lastModalTrigger && typeof lastModalTrigger.focus === 'function') {
    lastModalTrigger.focus();
    lastModalTrigger = null;
  }
}

function toggleCompare(id) {
  const item = getItemById(id);
  if (!item) return;

  if (compareIds.includes(id)) {
    compareIds = compareIds.filter((x) => x !== id);
    showToast(`Removed ${item.name} from FR comparator.`);
  } else {
    if (compareIds.length >= 3) {
      showToast('Maximum 3 curves in comparator. Remove one slot first.');
      return;
    }
    compareIds.push(id);
    showToast(`Plotted ${item.name} on FR comparator.`);
  }
  saveState();
  renderAllViews();
}

function addToRig(id) {
  const item = getItemById(id);
  if (!item) return;

  const existing = setupRig.find((entry) => entry.id === id);
  if (existing) {
    existing.qty = Math.min(9, existing.qty + 1);
  } else {
    setupRig.push({ id, qty: 1 });
  }
  saveState();
  renderAllViews();
  showToast(`Added ${item.name} to Studio Rig.`);
}

function stepRigItem(id, delta) {
  const idx = setupRig.findIndex((entry) => entry.id === id);
  if (idx === -1) return;

  const nextQty = setupRig[idx].qty + delta;
  if (nextQty <= 0) {
    const item = getItemById(id);
    setupRig.splice(idx, 1);
    if (item) showToast(`Removed ${item.name} from Studio Rig.`);
  } else {
    setupRig[idx].qty = Math.min(9, nextQty);
  }
  saveState();
  renderAllViews();
}

function setDrawerTab(tab) {
  activeDrawerTab = tab;
  const tabRig = document.getElementById('tab-rig');
  const tabFr = document.getElementById('tab-fr');
  const panelRig = document.getElementById('panel-rig');
  const panelFr = document.getElementById('panel-fr');

  const isRig = tab === 'rig';
  if (tabRig) {
    tabRig.classList.toggle('active', isRig);
    tabRig.setAttribute('aria-selected', isRig ? 'true' : 'false');
  }
  if (tabFr) {
    tabFr.classList.toggle('active', !isRig);
    tabFr.setAttribute('aria-selected', !isRig ? 'true' : 'false');
  }
  if (panelRig) panelRig.hidden = !isRig;
  if (panelFr) panelFr.hidden = isRig;
}

function exportRigSpecSheet() {
  const telemetry = computeRigTelemetry();
  if (!telemetry.enriched.length) {
    showToast('Add at least one hardware unit to export a rig manifest.');
    return;
  }

  const lines = [
    'STUDIO AUDIO HARDWARE RIG SPECIFICATION',
    '---------------------------------------',
    ...telemetry.enriched.map(({ item, qty }) =>
      `${String(qty).padStart(2, '0')}x  ${item.name} (${item.sku}) | ${item.impedanceLabel} | ${formatPrice(item.price * qty)}`
    ),
    '---------------------------------------',
    `PEAK LOAD IMPEDANCE : ${telemetry.peakLabel}`,
    `DRIVE MATCH VERDICT : ${telemetry.statusText}`,
    `TOTAL RIG PRICE     : ${formatPrice(telemetry.totalPrice)}`
  ];
  const manifest = lines.join('\n');

  const previewEl = document.getElementById('rig-export-preview');
  const textEl = document.getElementById('rig-export-text');
  if (textEl) textEl.textContent = manifest;
  if (previewEl) previewEl.hidden = false;

  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    navigator.clipboard.writeText(manifest).then(() => {
      showToast('Rig specification sheet copied to clipboard.');
    }).catch(() => {
      showToast('Rig specification sheet generated below.');
    });
  } else {
    showToast('Rig specification sheet generated below.');
  }
}

function resetAllFilters() {
  activeCategory = 'All';
  maxPrice = 700;
  impedanceFilter = 'all';
  searchQuery = '';
  const slider = document.getElementById('price-slider');
  const ceiling = document.getElementById('price-ceiling-val');
  const impSel = document.getElementById('impedance-select');
  const searchEl = document.getElementById('search-input');

  if (slider) slider.value = '700';
  if (ceiling) ceiling.textContent = '$700';
  if (impSel) impSel.value = 'all';
  if (searchEl) searchEl.value = '';

  renderCategoryDiscs();
  renderCatalog();
}

function renderAllViews() {
  renderCategoryDiscs();
  renderCatalog();
  renderRigDrawer();
  renderFRDrawerSlots();
  renderComparator();
}

function bindEvents() {
  const catContainer = document.getElementById('category-filters');
  if (catContainer) {
    catContainer.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-cat]');
      if (!btn) return;
      activeCategory = btn.dataset.cat;
      renderCategoryDiscs();
      renderCatalog();
    });
  }

  const slider = document.getElementById('price-slider');
  if (slider) {
    slider.addEventListener('input', (e) => {
      maxPrice = Number(e.target.value);
      const valEl = document.getElementById('price-ceiling-val');
      if (valEl) valEl.textContent = formatPrice(maxPrice);
      renderCatalog();
    });
  }

  const impSelect = document.getElementById('impedance-select');
  if (impSelect) {
    impSelect.addEventListener('change', (e) => {
      impedanceFilter = e.target.value;
      renderCatalog();
    });
  }

  const searchInput = document.getElementById('search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        searchQuery = e.target.value;
        renderCatalog();
      }, 180);
    });
  }

  const resetBtn = document.getElementById('btn-reset-filters');
  if (resetBtn) resetBtn.addEventListener('click', resetAllFilters);

  const openCompareBtn = document.getElementById('btn-open-compare');
  if (openCompareBtn) {
    openCompareBtn.addEventListener('click', () => {
      const section = document.getElementById('fr-comparator');
      if (section) section.scrollIntoView({ behavior: 'smooth' });
    });
  }

  document.addEventListener('click', (e) => {
    const resetInline = e.target.closest('[data-reset-inline]');
    if (resetInline) {
      resetAllFilters();
      return;
    }

    const detailBtn = e.target.closest('[data-detail]');
    if (detailBtn) {
      openDetailModal(detailBtn.dataset.detail, detailBtn);
      return;
    }

    const cmpBtn = e.target.closest('[data-compare]');
    if (cmpBtn) {
      toggleCompare(cmpBtn.dataset.compare);
      return;
    }

    const rmCmpBtn = e.target.closest('[data-remove-compare]');
    if (rmCmpBtn) {
      toggleCompare(rmCmpBtn.dataset.removeCompare);
      return;
    }

    const addRigBtn = e.target.closest('[data-add-rig]');
    if (addRigBtn) {
      addToRig(addRigBtn.dataset.addRig);
      return;
    }

    const rigIncBtn = e.target.closest('[data-rig-inc]');
    if (rigIncBtn) {
      stepRigItem(rigIncBtn.dataset.rigInc, 1);
      return;
    }

    const rigDecBtn = e.target.closest('[data-rig-dec]');
    if (rigDecBtn) {
      stepRigItem(rigDecBtn.dataset.rigDec, -1);
      return;
    }

    const starterBtn = e.target.closest('[data-load-starter]');
    if (starterBtn) {
      setupRig = DEFAULT_RIG.map((entry) => ({ ...entry }));
      saveState();
      renderAllViews();
      showToast('Loaded Studio Reference Starter Rig.');
      return;
    }

    const presetBtn = e.target.closest('[data-preset]');
    if (presetBtn) {
      const preset = COMPARE_PRESETS[presetBtn.dataset.preset];
      if (preset) {
        compareIds = [...preset];
        saveState();
        renderAllViews();
        showToast('Loaded acoustic curve preset.');
      }
      return;
    }

    const probeBtn = e.target.closest('[data-probe-idx]');
    if (probeBtn) {
      activeProbeIdx = Number(probeBtn.dataset.probeIdx);
      renderComparator();
      return;
    }

    const modalCompareBtn = e.target.closest('[data-modal-compare]');
    if (modalCompareBtn) {
      const id = modalCompareBtn.dataset.modalCompare;
      toggleCompare(id);
      openDetailModal(id, lastModalTrigger);
      return;
    }

    const modalRigBtn = e.target.closest('[data-modal-rig]');
    if (modalRigBtn) {
      addToRig(modalRigBtn.dataset.modalRig);
    }
  });

  const tabRig = document.getElementById('tab-rig');
  const tabFr = document.getElementById('tab-fr');
  if (tabRig) tabRig.addEventListener('click', () => setDrawerTab('rig'));
  if (tabFr) tabFr.addEventListener('click', () => setDrawerTab('fr'));

  const syncRigBtn = document.getElementById('btn-sync-rig-fr');
  if (syncRigBtn) {
    syncRigBtn.addEventListener('click', () => {
      const ids = setupRig.map((entry) => entry.id).slice(0, 3);
      if (ids.length < 2) {
        showToast('Add at least 2 units to your rig to compare curves.');
        return;
      }
      compareIds = ids;
      saveState();
      renderAllViews();
      const section = document.getElementById('fr-comparator');
      if (section) section.scrollIntoView({ behavior: 'smooth' });
      showToast('Loaded Studio Rig units into FR Comparator.');
    });
  }

  const clearRigBtn = document.getElementById('btn-clear-rig');
  if (clearRigBtn) {
    clearRigBtn.addEventListener('click', () => {
      setupRig = [];
      saveState();
      renderAllViews();
      const previewEl = document.getElementById('rig-export-preview');
      if (previewEl) previewEl.hidden = true;
      showToast('Cleared Studio Rig.');
    });
  }

  const clearCompare = () => {
    compareIds = [];
    saveState();
    renderAllViews();
    showToast('Cleared FR comparator curves.');
  };

  const clearCmpMain = document.getElementById('btn-clear-compare');
  const clearCmpDrawer = document.getElementById('btn-clear-compare-drawer');
  if (clearCmpMain) clearCmpMain.addEventListener('click', clearCompare);
  if (clearCmpDrawer) clearCmpDrawer.addEventListener('click', clearCompare);

  const exportBtn = document.getElementById('btn-export-rig');
  if (exportBtn) exportBtn.addEventListener('click', exportRigSpecSheet);

  const closeExportBtn = document.getElementById('btn-close-export');
  if (closeExportBtn) {
    closeExportBtn.addEventListener('click', () => {
      const previewEl = document.getElementById('rig-export-preview');
      if (previewEl) previewEl.hidden = true;
    });
  }

  const closeDetailBtn = document.getElementById('btn-close-detail');
  if (closeDetailBtn) closeDetailBtn.addEventListener('click', closeModals);

  const backdrop = document.getElementById('modal-backdrop');
  if (backdrop) backdrop.addEventListener('click', closeModals);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModals();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderAllViews();
  bindEvents();
});
