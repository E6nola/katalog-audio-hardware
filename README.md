# katalog-audio-hardware

![katalog-audio-hardware preview](assets/preview.png)

﻿# Katalog Audio Hardware

## Overview
**Katalog Audio Hardware** is a studio audio hardware reference catalog, acoustic frequency response comparator, and setup rig builder covering reference IEMs, open/closed-back planar and dynamic headphones, desktop R2R/AKM DACs, and studio microphones.

## Features
- **Asymmetric Hardware Catalog & Faceted Filters**: Filter 9 calibrated studio hardware units using circular category discs (`All`, `IEM`, `Headphone`, `DAC / Amp`, `Mic`), price ceiling slider (`$100` to `$700`), impedance tier selector (`Low <= 32 Ω`, `Mid 33–150 Ω`, `High > 150 Ω`, `Active / USB`), and debounced live search across models, SKUs, drivers, and tuning signatures.
- **Bespoke Technical Hardware Diagrams & Quick Detail View**: Each SKU renders a dedicated vector technical illustration paired with impedance, sensitivity/SNR, driver architecture, connector specs, and an Escape-closable detail modal with an individual frequency response plot.
- **Daylight 20 Hz – 20 kHz Multi-Curve FR Comparator**: Overlay up to 3 hardware profiles on a logarithmic `20 Hz` to `20 kHz` reference grid with distinct line/marker patterns (`Solid Ink`, `Double Solar`, `Dashed Muted`), interactive frequency band probing, preset comparisons, and a full side-by-side specification matrix table.
- **Tri-Band Studio Rig Builder (`localStorage` Persisted)**: Assemble complete audio rigs with quantity steppers, automatic peak load impedance and amplifier drive-match verification, total rig investment calculation, and clipboard/printable rig manifest export.

## Tech Stack
- Semantic HTML5 (`index.html`)
- Modular Design Tokens & Layout CSS (`css/tokens.css`, `css/styles.css`, CSS Grid Phi proportions & Flexbox)
- Vanilla ES6+ JavaScript (`app.js`, debounced filtering, logarithmic inline SVG charting, `localStorage` state persistence)

## Live Demo
- [https://e6nola.github.io/katalog-audio-hardware/](https://e6nola.github.io/katalog-audio-hardware/)

## Local Run
```bash
git clone https://github.com/E6nola/katalog-audio-hardware.git
cd katalog-audio-hardware
python -m http.server 8000
```
Open `http://localhost:8000` in your browser.
