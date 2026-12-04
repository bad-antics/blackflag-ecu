# Bunyan ECU — Suite (AR/EN/ES/FR)

نسخة مبنية من الصفر مستوحاة من [bad-antics/blackflag-ecu](https://github.com/bad-antics/blackflag-ecu)
مع واجهة متعددة اللغات (العربية افتراضياً + English/Español/Français) ودعم كامل للـ RTL/LTR.

A clean-room rebuild of the BlackFlag ECU suite concept — multilingual (Arabic by default,
plus English/Spanish/French), all-hardware features **simulated** for demo/education purposes.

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

## Features — 43 Pages

| Page | Description |
|------|-------------|
| Dashboard | Stats, 7-day activity chart, top pages, quick access |
| Live Vehicle Map | 32 live vehicle parts in 5 groups (powertrain / fuel & ignition / sensors / vehicle systems / safety & comfort) — real-time values, warn states, engine-off dimming, click-to-navigate |
| Vehicle Scan | Full scan + custom scan (whole vehicle / one group / one part) — sweeping beam, fault badge drawn inside each faulty tile, findings list with DTC codes that navigates to the part page |
| VIN Decoder | Real VIN decode (WMI, check digit, model year) + 220-vehicle DB search |
| ECU Scanner | Multi-module scan, DTCs, CSV export, full HTML report |
| Live Data | Simulated PID streaming — 6 gauges + RPM chart + freeze/record + drive profiles |
| I/M Readiness | OBD-II Mode $06 — 12 emissions monitors + drive cycle guide |
| ECU Unlock | Vendor/model/processor selection, real seed→key algorithm (7 vendor algos) |
| ECU Cloning | Backup/write/clone simulation with progress + file download |
| Tune Manager | Tunes, sliders, stage presets (S1/S2/S3), compare mode, sector flash sim, HTML report |
| Emissions Delete | DPF/EGR/CAT/AdBlue delete config generator |
| Engine Calculator | Animated 720° four-stroke cutaway (inline/V, 1–12 cyl), all 32 parts named in an interactive inventory with live readings and matching numbered badges on the drawing, idle-part highlighting, NA/turbo paths, fault colouring from DTCs + live simulation, full engine health check with CSV and print/PDF report, displacement/CR/HP/TQ, warnings + presets |
| Injectors | Realistic fuel system bay — fuel rail, lift pump + filter, rail pressure sensor + damper; 4-port injector cutaway with animated spray synced to the 720° crank cycle, sequential vs simultaneous firing, isolate/restore, live PW/duty/flow/rail KPIs, balance / leak-down / pulse / ohmmeter tests, injector voltage oscilloscope |
| Transmission | Interactive gearbox bay — torque converter, planetary gearsets, clutches/bands, valve body, oil pump, solenoids & TCM with animated shift engagement, live TC clutch pressure / gear oil temp / flow / TCM state, shift test + solenoid check |
| Bench Testing | Bench PSU, ECU pinout SVG+PNG export, 8 test procedures |
| CAN Monitor | Raw frame stream, ID filter, TX/RX, rate chart |
| ECU Database | 26 processors (Bosch/Delphi/Continental/Denso...) with flash/EEPROM/protocols |
| J2534 | PassThru device selection, protocol reference, simulated ops |
| Performance | Fuel/timing/boost/limiters tabs + dyno chart + A/B baseline compare |
| Wiring Diagrams | 18 interactive diagrams with pin tables, zoom, copy |
| DTC Library | 195 OBD-II codes — search, filter, severity, causes, CSV export |
| Protocols | 9 protocols timeline + 10 diagnostic modes + 50+ Mode 01 PIDs |
| History | Full operations log — filters by type/date, CSV export, clear |
| Work Orders | Customer job cards, status, costs, invoices and printable job sheets |
| Report Studio | Build Quick/Standard/Full diagnostic reports — live preview, print/PDF, HTML download |
| Safety Recalls | Recall campaigns per vehicle with severity and campaign details |
| Settings | Language/theme/units, users & roles, export/import/clear, demo data, presentation mode |

## Extras

- **Keyboard shortcuts**: Ctrl+1..9 page navigation
- **Collapsible sidebar**: ☰ button → icon-only mode (persisted)
- **Presentation mode**: hides sidebar + larger fonts (Settings)
- **Print/PDF**: print button on Dashboard + inside generated reports
- **Report Studio**: shared A4 report engine (`js/report-kit.js`) for scans, tunes, jobs and diagnostics
- **Users & roles**: optional sign-in gate with admin / technician / viewer roles, per-page access, idle auto-logout and PIN management
- **Demo data**: one-click sample data for presentations (Settings)
- **Exports**: CSV (DTCs/scans/history/live), HTML reports (tune/scan/job/diagnostic), JSON backup, PNG pinout
- **Page usage stats**: most-visited pages tracked on Dashboard

## Language & Themes

- Toggle العربية/EN/ES/FR in the sidebar or on the sign-in screen — full RTL layout for Arabic
- Arabic is the default locale; the choice is persisted in `localStorage`
- 5 themes: **Dark — Graphite Teal** (default), Light, Amber, Navy, and Auto (time-based)
- Legacy theme names (`day`, `green`, `ford`, `orange`) are migrated automatically
- All data persists in `localStorage` (users store salted PIN hashes, not plain text)

## Structure

```
index.html          shell
css/style.css       design system v3 — themes, components, RTL, print/presenter
js/i18n.js          AR/EN/ES/FR translations + engine
js/db.js            merged vehicle database (220 entries)
js/ui.js            helpers (charts, gauges, toast, CSV/PDF export, storage)
js/report-kit.js    shared A4 report engine (sections, tables, signatures, print/download)
js/auth.js          users, roles, permissions, sign-in gate
js/app.js           router + nav + themes + keyboard shortcuts + usage tracking
js/pages/*.js       43 page modules
electron/           desktop wrapper
```
