# Katalog Audio Hardware

## Overview
**Katalog Audio Hardware** is a studio audio hardware catalog and technical specification comparator covering reference IEMs, open/closed-back studio headphones, desktop R2R/AKM DACs, and broadcast microphones.

## Features
- **Faceted Catalog Filters**: Filter hardware by category (`IEM`, `Headphone`, `DAC`, `Mic`), price ceiling slider, and impedance tier (`Low <= 32Ω`, `Mid 33–150Ω`, `High > 150Ω`, `Active/USB`).
- **Debounced Live Search**: Instant search across product models, driver architectures, and frequency signatures.
- **Side-by-Side Comparison Tray**: Select up to 3 hardware items in the comparison tray and inspect specifications and frequency signatures side-by-side.
- **Product Detail Modal & Inline SVG Frequency Response**: View transducer specs, sensitivity, and an interactive inline SVG frequency-response curve (`20 Hz – 16 kHz`).
- **Preserved Asset Paths**: Uses relative `asset/` paths (`iem.jpeg`, `headset.jpg`, `mic.jpg`, `monitor.jpg`) compatible with GitHub Pages subpaths.

## Tech Stack
- Semantic HTML5
- Custom Studio CSS3 (`css/styles.css`, responsive CSS Grid & Flexbox)
- Vanilla ES6+ JavaScript (`app.js`, debounced filtering, inline SVG chart rendering)

## Live Demo
- [https://e6nola.github.io/katalog-audio-hardware/](https://e6nola.github.io/katalog-audio-hardware/)

## Local Run
```bash
git clone https://github.com/E6nola/katalog-audio-hardware.git
cd katalog-audio-hardware
python -m http.server 8000
```
Open `http://localhost:8000` in your browser.
