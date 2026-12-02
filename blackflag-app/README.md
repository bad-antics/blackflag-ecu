# BlackFlag ECU — Suite (AR/EN)

نسخة مبنية من الصفر مستوحاة من [bad-antics/blackflag-ecu](https://github.com/bad-antics/blackflag-ecu)
مع واجهة ثنائية اللغة (العربية + English) وبدعم كامل للـ RTL/LTR.

A clean-room rebuild of the BlackFlag ECU suite concept — bilingual (Arabic/English),
all-hardware features **simulated** for demo/education purposes.

## Run in browser

```bash
cd blackflag-app
python -m http.server 8899
# open http://localhost:8899
```

Or simply open `index.html` directly — no build step, no dependencies.

## Run as desktop app (Electron)

```bash
cd blackflag-app
npm install
npm start
```

> **Note:** بعض البيئات (مثل IDEs) تضبط `ELECTRON_RUN_AS_NODE=1` مما يجعل
> Electron يعمل كـ Node عادي. إذا ظهر خطأ `app.whenReady is not a function`:
> ```bash
> env -u ELECTRON_RUN_AS_NODE npx electron .   # Linux/macOS/Git Bash
> set ELECTRON_RUN_AS_NODE= && npx electron .  # Windows CMD
> ```

## Build portable Windows exe

```bash
npm run dist
# output in dist/
```

## Features — 22 Pages

| Page | Description |
|------|-------------|
| Dashboard | Stats, 7-day activity chart, top pages, quick access |
| VIN Decoder | Real VIN decode (WMI, check digit, model year) + 220-vehicle DB search |
| ECU Scanner | Multi-module scan, DTCs, CSV export, full HTML report |
| Live Data | Simulated PID streaming — 6 gauges + RPM chart + freeze/record + drive profiles |
| I/M Readiness | OBD-II Mode $06 — 12 emissions monitors + drive cycle guide |
| ECU Unlock | Vendor/model/processor selection, real seed→key algorithm (7 vendor algos) |
| ECU Cloning | Backup/write/clone simulation with progress + file download |
| Tune Manager | Tunes, sliders, stage presets (S1/S2/S3), compare mode, sector flash sim, HTML report |
| Emissions Delete | DPF/EGR/CAT/AdBlue delete config generator |
| Engine Calculator | Displacement, compression ratio, HP/TQ, fuel flow + presets |
| Bench Testing | Bench PSU, ECU pinout SVG+PNG export, 8 test procedures |
| CAN Monitor | Raw frame stream, ID filter, TX/RX, rate chart |
| ECU Database | 26 processors (Bosch/Delphi/Continental/Denso...) with flash/EEPROM/protocols |
| J2534 | PassThru device selection, protocol reference, simulated ops |
| Performance | Fuel/timing/boost/limiters tabs + dyno chart + A/B baseline compare |
| Wiring Diagrams | 18 interactive diagrams with pin tables, zoom, copy |
| DTC Library | 195 OBD-II codes — search, filter, severity, causes, CSV export |
| Protocols | 9 protocols timeline + 10 diagnostic modes + 50+ Mode 01 PIDs |
| History | Full operations log — filters by type/date, CSV export, clear |
| Settings | Language/theme/units, export/import/clear, demo data, presentation mode |

## Extras

- **Keyboard shortcuts**: Ctrl+1..9 page navigation
- **Collapsible sidebar**: ☰ button → icon-only mode (persisted)
- **Presentation mode**: hides sidebar + larger fonts (Settings)
- **Print/PDF**: print button on Dashboard + inside generated reports
- **Demo data**: one-click sample data for presentations (Settings)
- **Exports**: CSV (DTCs/scans/history/live), HTML reports (tune/scan), JSON backup, PNG pinout
- **Page usage stats**: most-visited pages tracked on Dashboard

## Language & Themes

- Toggle EN/عربي in sidebar — full RTL layout for Arabic
- 4 themes: Dark, Retro Green, Ford Blue, Orange Tech
- All data persists in `localStorage`

## Structure

```
index.html          shell
css/style.css       theme system + components + print/presenter CSS
js/i18n.js          AR/EN translations + engine (~430 keys)
js/db.js            merged vehicle database (220 entries)
js/ui.js            helpers (charts, gauges, toast, CSV/PDF export, storage)
js/app.js           router + nav + themes + keyboard shortcuts + usage tracking
js/pages/*.js       22 page modules
electron/           desktop wrapper
```
