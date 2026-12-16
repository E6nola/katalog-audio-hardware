# Katalog Audio Hardware

## Overview
**Katalog Audio Hardware** is a studio audio hardware catalog and technical specification comparator covering reference IEMs, open/closed-back studio headphones, desktop R2R/AKM DACs, and broadcast microphones.

## Features
- **Faceted Catalog Filters**: Filter hardware by category (`IEM`, `Headphone`, `DAC`, `Mic`), price ceiling slider, and impedance tier (`Low <= 32Ω`, `Mid 33–150Ω`, `High > 150Ω`, `Active/USB`).
- **Debounced Live Search**: Instant search across product models, driver architectures, and frequency signatures.
- **Side-by-Side Comparison Tray & FR Overlay**: Select up to 3 hardware items to overlay their frequency response curves (`20 Hz – 16 kHz`) on a single reference grid and compare specs side-by-side.
- **Product Detail Modal & Custom Hardware Diagrams**: Each SKU renders a dedicated technical SVG hardware diagram paired with driver specs, impedance tier, and sensitivity ratings.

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
