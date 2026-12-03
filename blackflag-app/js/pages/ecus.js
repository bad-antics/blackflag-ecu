/* ============ ECU Processor Database ============ */
const ECU_DB = [
  // ===== Bosch MED17 / ME17 / MG1 (petrol) =====
  { mfr: 'Bosch', name: 'MED17.1', arch: 'TriCore TC1766', flash: '2 MB', eeprom: '4 KB', proto: ['CAN','KWP2000'], fuel: 'Petrol', yrs: '2012-2019', sec: 'Immo+SK',
    cars: 'VW Golf Mk7, Audi A3, Seat Leon', read: 'Bench/OBD', write: 'Boot mode' },
  { mfr: 'Bosch', name: 'MED17.1.1', arch: 'TriCore TC1766', flash: '2 MB', eeprom: '4 KB', proto: ['CAN','UDS'], fuel: 'Petrol', yrs: '2013-2020', sec: 'Immo+SK',
    cars: 'VW Polo, Skoda Octavia', read: 'Bench/OBD', write: 'Boot mode' },
  { mfr: 'Bosch', name: 'MED17.2', arch: 'TriCore TC1767', flash: '2 MB', eeprom: '4 KB', proto: ['CAN','UDS'], fuel: 'Petrol', yrs: '2015-2022', sec: 'Immo+SK',
    cars: 'Ford F-150, Focus RS, EcoBoost', read: 'OBD/Bench', write: 'Boot + OBD' },
  { mfr: 'Bosch', name: 'MED17.5.5', arch: 'TriCore TC1796', flash: '4 MB', eeprom: '8 KB', proto: ['CAN','UDS'], fuel: 'Petrol', yrs: '2017-2024', sec: 'Immo+SK',
    cars: 'VW Tiguan, Audi Q5', read: 'OBD/Bench', write: 'Boot mode' },
  { mfr: 'Bosch', name: 'MED17.5.20/21', arch: 'TriCore TC1797', flash: '4 MB', eeprom: '8 KB', proto: ['CAN','UDS'], fuel: 'Petrol', yrs: '2019-2025', sec: 'Immo+SK',
    cars: 'VW MQB (Golf 8, Octavia A3)', read: 'OBD/Bench', write: 'Boot mode' },
  { mfr: 'Bosch', name: 'MED17.7', arch: 'TriCore TC1797', flash: '4 MB', eeprom: '8 KB', proto: ['CAN','UDS'], fuel: 'Petrol', yrs: '2015-2023', sec: 'Immo+SK',
    cars: 'Mercedes C/E/GLC AMG', read: 'OBD/Bench', write: 'Bench required' },
  { mfr: 'Bosch', name: 'MED17.7.3', arch: 'TriCore TC1797', flash: '4 MB', eeprom: '8 KB', proto: ['CAN','UDS'], fuel: 'Petrol', yrs: '2019-2026', sec: 'Immo+SK',
    cars: 'AMG GT, G63, high-output MBU', read: 'OBD/Bench', write: 'Bench required' },
  { mfr: 'Bosch', name: 'MED17.8.3', arch: 'TriCore TC1797', flash: '4 MB', eeprom: '8 KB', proto: ['CAN-FD','UDS'], fuel: 'EV', yrs: '2021-2026', sec: 'Secure boot',
    cars: 'Mustang Mach-E, EV platforms', read: 'DoIP/CAN-FD', write: 'Secure boot' },
  { mfr: 'Bosch', name: 'MED17.8.8', arch: 'TriCore TC1797', flash: '4 MB', eeprom: '8 KB', proto: ['CAN','UDS'], fuel: 'Petrol', yrs: '2017-2023', sec: 'Immo+SK',
    cars: 'VW EA888 Gen4 (Golf GTI, Tiguan)', read: 'OBD/Bench', write: 'Boot mode' },
  { mfr: 'Bosch', name: 'MED17.9', arch: 'TriCore TC1797', flash: '4 MB', eeprom: '8 KB', proto: ['CAN-FD','UDS'], fuel: 'Petrol', yrs: '2019-2026', sec: 'Immo+SK',
    cars: 'AMG A45 S, AMG CLA 45', read: 'DoIP', write: 'Bench required' },
  { mfr: 'Bosch', name: 'MED17.10.8', arch: 'TriCore TC1797', flash: '8 MB', eeprom: '16 KB', proto: ['CAN-FD','UDS'], fuel: 'Petrol', yrs: '2020-2026', sec: 'Secure boot',
    cars: 'VW ID.4/ID.5 (MEB), Audi Q4 e-tron', read: 'DoIP', write: 'Secure boot' },
  // Bosch MG1 (performance / EV)
  { mfr: 'Bosch', name: 'MG1CS001', arch: 'TriCore TC1797', flash: '8 MB', eeprom: '16 KB', proto: ['CAN-FD','UDS'], fuel: 'Petrol', yrs: '2016-2023', sec: 'Immo+SK',
    cars: 'BMW M3/M4 F80/F82', read: 'DoIP', write: 'Bench required' },
  { mfr: 'Bosch', name: 'MG1CS003', arch: 'TriCore TC1797', flash: '4 MB', eeprom: '8 KB', proto: ['CAN-FD','UDS'], fuel: 'Petrol', yrs: '2019-2026', sec: 'Immo+SK',
    cars: 'BMW 340i/440i G20/G22', read: 'DoIP', write: 'Bench required' },
  { mfr: 'Bosch', name: 'MG1CS100', arch: 'TriCore TC1797', flash: '8 MB', eeprom: '16 KB', proto: ['CAN-FD','UDS'], fuel: 'Petrol', yrs: '2018-2026', sec: 'Immo+SK',
    cars: 'BMW B58 (M340i, M2 Comp)', read: 'DoIP', write: 'Bench required' },
  { mfr: 'Bosch', name: 'MG1CS200', arch: 'TriCore TC1797', flash: '8 MB', eeprom: '16 KB', proto: ['CAN-FD','UDS'], fuel: 'Petrol', yrs: '2021-2026', sec: 'Secure boot',
    cars: 'BMW M3 G80, M4 G82', read: 'DoIP', write: 'Secure boot' },
  { mfr: 'Bosch', name: 'MG1CS201', arch: 'TriCore TC1797', flash: '8 MB', eeprom: '16 KB', proto: ['CAN-FD','UDS'], fuel: 'Petrol', yrs: '2021-2026', sec: 'Secure boot',
    cars: 'BMW M5 F90, X5 M, GR Supra', read: 'DoIP', write: 'Secure boot' },
  { mfr: 'Bosch', name: 'MG1CP004/005', arch: 'TriCore TC1797', flash: '8 MB', eeprom: '16 KB', proto: ['CAN-FD','UDS'], fuel: 'EV', yrs: '2020-2026', sec: 'Secure boot',
    cars: 'Hyundai/Kia E-GMP (EV6, Ioniq5)', read: 'DoIP', write: 'Secure boot' },
  { mfr: 'Bosch', name: 'MD1CP002', arch: 'TriCore TC377', flash: '8 MB', eeprom: '16 KB', proto: ['CAN-FD','UDS'], fuel: 'EV', yrs: '2021-2026', sec: 'Secure boot',
    cars: 'Kia EV6/EV9, Ioniq 5/6', read: 'DoIP', write: 'Secure boot' },
  { mfr: 'Bosch', name: 'ME17.8.8', arch: 'TriCore TC1797', flash: '4 MB', eeprom: '8 KB', proto: ['CAN','UDS'], fuel: 'Petrol', yrs: '2012-2018', sec: 'Immo+SK',
    cars: 'VW EA888 Gen3 (Passat, Tiguan)', read: 'OBD/Bench', write: 'Boot mode' },
  // ===== Bosch EDC17 (diesel) =====
  { mfr: 'Bosch', name: 'EDC17CP14', arch: 'TriCore TC1766', flash: '2 MB', eeprom: '4 KB', proto: ['CAN','UDS'], fuel: 'Diesel', yrs: '2010-2017', sec: 'Immo+SK',
    cars: 'VW TDI, Audi diesel', read: 'OBD/Bench', write: 'Bench required' },
  { mfr: 'Bosch', name: 'EDC17CP24', arch: 'TriCore TC1796', flash: '4 MB', eeprom: '8 KB', proto: ['CAN','UDS'], fuel: 'Diesel', yrs: '2013-2020', sec: 'Immo+SK',
    cars: 'BMW/Mercedes diesel', read: 'OBD/Bench', write: 'Bench required' },
  { mfr: 'Bosch', name: 'EDC17CP54', arch: 'TriCore TC1796', flash: '4 MB', eeprom: '8 KB', proto: ['CAN-FD','UDS'], fuel: 'Diesel', yrs: '2017-2024', sec: 'Immo+SK',
    cars: 'BMW B47/B57 diesel', read: 'DoIP', write: 'Bench required' },
  { mfr: 'Bosch', name: 'EDC17CP65', arch: 'TriCore TC1797', flash: '8 MB', eeprom: '16 KB', proto: ['CAN-FD','UDS'], fuel: 'Diesel', yrs: '2020-2026', sec: 'Secure boot',
    cars: 'Ford Ranger diesel, VW TDI latest', read: 'DoIP', write: 'Bench required' },
  { mfr: 'Bosch', name: 'EDC17C55', arch: 'TriCore TC1796', flash: '4 MB', eeprom: '8 KB', proto: ['CAN','UDS'], fuel: 'Diesel', yrs: '2015-2022', sec: 'Immo+SK',
    cars: 'Toyota diesel (Hilux/Prado)', read: 'OBD/Bench', write: 'Bench required' },
  { mfr: 'Bosch', name: 'EDC17C64', arch: 'TriCore TC1796', flash: '4 MB', eeprom: '8 KB', proto: ['CAN','UDS'], fuel: 'Diesel', yrs: '2012-2019', sec: 'Immo+SK',
    cars: 'VW/Audi TDI (Cayenne, Touareg)', read: 'OBD/Bench', write: 'Bench required' },
  { mfr: 'Bosch', name: 'EDC17C79', arch: 'TriCore TC1797', flash: '8 MB', eeprom: '16 KB', proto: ['CAN-FD','UDS'], fuel: 'Diesel', yrs: '2019-2026', sec: 'Secure boot',
    cars: 'Mercedes OM654/656 diesel', read: 'DoIP', write: 'Bench required' },
  { mfr: 'Bosch', name: 'EDC16CP39', arch: 'TriCore TC1766', flash: '2 MB', eeprom: '4 KB', proto: ['CAN','UDS'], fuel: 'Diesel', yrs: '2006-2014', sec: 'Immo+SK',
    cars: 'Fiat Multijet, GM/Opel diesel', read: 'OBD/Bench', write: 'Bench' },
  // ===== Delphi / Aptiv (GM) =====
  { mfr: 'Delphi', name: 'MT22', arch: 'PowerPC MPC5566', flash: '2 MB', eeprom: '2 KB', proto: ['GMLAN','CAN'], fuel: 'Petrol', yrs: '2007-2014', sec: 'Immo',
    cars: 'GM Global A, older Cobalt', read: 'OBD/GMLAN', write: 'Bench' },
  { mfr: 'Delphi', name: 'MT35', arch: 'PowerPC MPC5674F', flash: '2 MB', eeprom: '4 KB', proto: ['GMLAN','CAN'], fuel: 'Petrol', yrs: '2014-2019', sec: 'Immo',
    cars: 'Camaro, Corvette C7', read: 'GMLAN', write: 'Bench' },
  { mfr: 'Delphi', name: 'MT54', arch: 'PowerPC MPC5777C', flash: '4 MB', eeprom: '8 KB', proto: ['GMLAN','CAN-FD'], fuel: 'Petrol', yrs: '2019-2025', sec: 'Immo',
    cars: 'Silverado 2019+, Tahoe', read: 'GMLAN', write: 'Bench' },
  { mfr: 'Delphi', name: 'MT56.1', arch: 'PowerPC MPC5777C', flash: '4 MB', eeprom: '8 KB', proto: ['GMLAN','CAN'], fuel: 'Petrol', yrs: '2020-2026', sec: 'Immo',
    cars: 'Colorado, Sierra 2020+', read: 'GMLAN', write: 'Bench' },
  { mfr: 'Delphi', name: 'MT58', arch: 'RH850', flash: '8 MB', eeprom: '8 KB', proto: ['GMLAN','CAN-FD'], fuel: 'Petrol', yrs: '2020-2026', sec: 'Secure boot',
    cars: 'Cadillac CT5, new GM', read: 'DoIP', write: 'Bench required' },
  { mfr: 'Delphi', name: 'MT80', arch: 'PowerPC MPC5674', flash: '2 MB', eeprom: '4 KB', proto: ['CAN','UDS'], fuel: 'Petrol', yrs: '2011-2016', sec: 'Immo',
    cars: 'Ford trucks/SUVs (Delphi-era)', read: 'OBD', write: 'Bench' },
  { mfr: 'Delphi', name: 'E39A', arch: 'PowerPC MPC5566', flash: '2 MB', eeprom: '2 KB', proto: ['GMLAN'], fuel: 'Petrol', yrs: '2014-2018', sec: 'Immo',
    cars: 'Silverado 2014-2018', read: 'GMLAN', write: 'Bench' },
  { mfr: 'Delphi', name: 'E67', arch: 'PowerPC MPC5566', flash: '1 MB', eeprom: '2 KB', proto: ['GMLAN','CAN'], fuel: 'Petrol', yrs: '2007-2012', sec: 'Immo',
    cars: 'GM Epsilon (Malibu, CTS)', read: 'GMLAN', write: 'Bench' },
  { mfr: 'Delphi', name: 'E92', arch: 'PowerPC MPC5674F', flash: '2 MB', eeprom: '4 KB', proto: ['GMLAN','CAN'], fuel: 'Petrol', yrs: '2016-2022', sec: 'Immo',
    cars: 'Camaro 2016+', read: 'GMLAN', write: 'Bench' },
  { mfr: 'Delphi', name: 'E98', arch: 'PowerPC MPC5777C', flash: '4 MB', eeprom: '8 KB', proto: ['GMLAN'], fuel: 'Petrol', yrs: '2020-2026', sec: 'Immo',
    cars: 'Corvette C8, Camaro ZL1', read: 'GMLAN', write: 'Bench' },
  // ===== Continental / VDO / Siemens =====
  { mfr: 'Continental', name: 'SIM2', arch: 'TriCore TC1796', flash: '4 MB', eeprom: '8 KB', proto: ['CAN','UDS'], fuel: 'Petrol', yrs: '2008-2015', sec: 'Immo+SK',
    cars: 'VW Amarok, older platforms', read: 'OBD/Bench', write: 'Bench' },
  { mfr: 'Continental', name: 'SIM2K-14', arch: 'TriCore TC1796', flash: '4 MB', eeprom: '8 KB', proto: ['CAN','UDS'], fuel: 'Petrol', yrs: '2012-2018', sec: 'Immo+SK',
    cars: 'VW Golf Mk7, Audi A3', read: 'OBD/Bench', write: 'Bench' },
  { mfr: 'Continental', name: 'SIM2K-26', arch: 'TriCore TC1797', flash: '4 MB', eeprom: '8 KB', proto: ['CAN-FD','UDS'], fuel: 'Petrol', yrs: '2016-2024', sec: 'Immo+SK',
    cars: 'VW Golf R, Audi S3', read: 'DoIP', write: 'Bench required' },
  { mfr: 'Continental', name: 'SIMos 12.1/18.1', arch: 'TriCore TC1796', flash: '4 MB', eeprom: '8 KB', proto: ['CAN','UDS'], fuel: 'Petrol', yrs: '2013-2019', sec: 'Immo+SK',
    cars: 'VW MQB (Golf 7.5, Passat B8)', read: 'OBD/Bench', write: 'Bench required' },
  { mfr: 'Continental', name: 'SIMos 18.5/24.5', arch: 'TriCore TC1797', flash: '8 MB', eeprom: '16 KB', proto: ['CAN-FD','UDS'], fuel: 'Petrol', yrs: '2019-2026', sec: 'Secure boot',
    cars: 'VW MQB EVO, Tiguan 2, Passat B8.5', read: 'DoIP', write: 'Secure boot' },
  { mfr: 'Continental', name: 'MPC5748G', arch: 'PowerPC e200z7', flash: '6 MB', eeprom: '64 KB', proto: ['CAN-FD','UDS'], fuel: 'EV', yrs: '2022-2026', sec: 'Secure boot',
    cars: 'Mustang Mach-E, F-150 Lightning', read: 'DoIP', write: 'Bench required' },
  { mfr: 'Continental', name: 'EDC16C39+3', arch: 'TriCore TC1766', flash: '2 MB', eeprom: '4 KB', proto: ['CAN','UDS'], fuel: 'Diesel', yrs: '2006-2014', sec: 'Immo+SK',
    cars: 'VW/Audi 1.6/2.0 TDI older', read: 'OBD/Bench', write: 'Bench required' },
  { mfr: 'Continental', name: 'PP2000/EDC16', arch: 'TriCore TC1766', flash: '2 MB', eeprom: '4 KB', proto: ['KWP2000','CAN'], fuel: 'Diesel', yrs: '1998-2008', sec: 'Immo',
    cars: 'VAG TDI (Golf 4/5, A4 B6)', read: 'OBD/KWP', write: 'Bench' },
  // ===== Denso (Toyota/Nissan/Mitsubishi) =====
  { mfr: 'Denso', name: 'Gen3 (SH72544R)', arch: 'SuperH SH72544', flash: '2 MB', eeprom: '2 KB', proto: ['CAN','UDS'], fuel: 'Petrol', yrs: '2005-2019', sec: 'Immo',
    cars: 'Toyota/Lexus petrol (Camry, Corolla)', read: 'OBD/Techstream', write: 'Bench' },
  { mfr: 'Denso', name: 'Gen4 (RH850)', arch: 'RH850/F1L', flash: '4 MB', eeprom: '4 KB', proto: ['CAN-FD','UDS'], fuel: 'Petrol', yrs: '2020-2026', sec: 'Immo',
    cars: 'Toyota 2020+ (RAV4, Highlander)', read: 'DoIP', write: 'Bench required' },
  { mfr: 'Denso', name: 'Gen3 Diesel', arch: 'SuperH SH72544', flash: '2 MB', eeprom: '4 KB', proto: ['CAN','UDS'], fuel: 'Diesel', yrs: '2010-2020', sec: 'Immo',
    cars: 'Toyota/Lexus diesel (Land Cruiser)', read: 'OBD/Techstream', write: 'Bench' },
  { mfr: 'Denso', name: 'SH725xx', arch: 'SuperH SH72544', flash: '1-2 MB', eeprom: '2 KB', proto: ['CAN','UDS'], fuel: 'Petrol', yrs: '2008-2018', sec: 'Immo',
    cars: 'Nissan/Infiniti (GTR, 370Z)', read: 'Consult/CAN', write: 'Bench' },
  { mfr: 'Denso', name: 'M32R (Mitsubishi)', arch: 'M32R', flash: '2 MB', eeprom: '2 KB', proto: ['CAN','UDS'], fuel: 'Petrol', yrs: '2006-2016', sec: 'Immo',
    cars: 'Mitsubishi Lancer/Evo', read: 'MUT-III/CAN', write: 'Bench' },
  // ===== Marelli / Magneti (Fiat/Stellantis) =====
  { mfr: 'Marelli', name: '8GR', arch: 'TriCore TC1797', flash: '4 MB', eeprom: '8 KB', proto: ['CAN','UDS'], fuel: 'Petrol', yrs: '2016-2024', sec: 'Immo+SK',
    cars: 'Fiat 500, Alfa Romeo Giulia', read: 'OBD/Bench', write: 'Bench required' },
  { mfr: 'Marelli', name: 'MJD6', arch: 'PowerPC MPC5777', flash: '4 MB', eeprom: '8 KB', proto: ['CAN-FD','UDS'], fuel: 'Petrol', yrs: '2021-2026', sec: 'Secure boot',
    cars: 'Stellantis latest (Jeep, Peugeot)', read: 'DoIP', write: 'Bench required' },
  { mfr: 'Marelli', name: 'IAW 7xx', arch: 'PowerPC MPC555', flash: '1 MB', eeprom: '2 KB', proto: ['KWP2000','CAN'], fuel: 'Petrol', yrs: '2005-2015', sec: 'Immo',
    cars: 'Fiat Punto/Bravo, Lancia', read: 'OBD/SDI', write: 'Bench' },
  { mfr: 'Marelli', name: 'EDC16C39 (FCA)', arch: 'TriCore TC1766', flash: '2 MB', eeprom: '4 KB', proto: ['CAN','UDS'], fuel: 'Diesel', yrs: '2006-2016', sec: 'Immo+SK',
    cars: 'Fiat/Jeep diesel (Multijet)', read: 'OBD/Bench', write: 'Bench required' },
  // ===== Valeo (Renault/Nissan) =====
  { mfr: 'Valeo', name: '75F5903', arch: 'TriCore TC1796', flash: '4 MB', eeprom: '8 KB', proto: ['CAN','UDS'], fuel: 'Petrol', yrs: '2013-2020', sec: 'Immo+SK',
    cars: 'Renault Clio/Megane, Nissan Qashqai', read: 'OBD/CLIP', write: 'Bench required' },
  { mfr: 'Valeo', name: '80F5925', arch: 'TriCore TC1797', flash: '4 MB', eeprom: '8 KB', proto: ['CAN-FD','UDS'], fuel: 'Petrol', yrs: '2019-2026', sec: 'Immo+SK',
    cars: 'Renault Arkana, Nissan Ariya', read: 'DoIP', write: 'Bench required' },
  { mfr: 'Valeo', name: 'EDC16C3+5', arch: 'TriCore TC1766', flash: '2 MB', eeprom: '4 KB', proto: ['CAN','UDS'], fuel: 'Diesel', yrs: '2010-2018', sec: 'Immo+SK',
    cars: 'Renault/Nissan diesel (Kangoo, Navara)', read: 'OBD', write: 'Bench required' },
  // ===== Honda / Hyundai-Kia / Tesla =====
  { mfr: 'Honda', name: 'Keihin', arch: 'SuperH SH7058/SH725', flash: '1-2 MB', eeprom: '2 KB', proto: ['CAN','KWP'], fuel: 'Petrol', yrs: '2006-2017', sec: 'Immo',
    cars: 'Civic, Accord, CR-V', read: 'HDS/OBD', write: 'Bench' },
  { mfr: 'Honda', name: 'Denso 37820', arch: 'SuperH SH725', flash: '2 MB', eeprom: '2 KB', proto: ['CAN','UDS'], fuel: 'Diesel', yrs: '2012-2020', sec: 'Immo',
    cars: 'Honda diesel (CR-V, Civic EU)', read: 'HDS/OBD', write: 'Bench' },
  { mfr: 'Hyundai/Kia', name: 'ME17.9.21', arch: 'TriCore TC1796', flash: '4 MB', eeprom: '8 KB', proto: ['CAN','UDS'], fuel: 'Petrol', yrs: '2013-2022', sec: 'Immo+SK',
    cars: 'Elantra, Tucson, Sportage', read: 'GDS/OBD', write: 'Boot mode' },
  { mfr: 'Hyundai/Kia', name: 'Smart Actuator Gen3', arch: 'Custom', flash: '2 MB', eeprom: '4 KB', proto: ['CAN','UDS'], fuel: 'Diesel', yrs: '2014-2024', sec: 'Immo',
    cars: 'Hyundai/Kia diesel (Actyon, Sorento)', read: 'GDS/OBD', write: 'Bench' },
  { mfr: 'Tesla', name: 'VCU (Model 3/Y)', arch: 'Custom', flash: '16 MB', eeprom: '—', proto: ['CAN-FD','DoIP'], fuel: 'EV', yrs: '2017-2026', sec: 'Secure boot',
    cars: 'Model 3, Model Y', read: 'Service mode', write: 'OTA only' },
];

const ECU_MFRS = ['All', ...new Set(ECU_DB.map(e => e.mfr))];

// Fuzzy-match a vehicle.ecu string (e.g. "Bosch MED17.2", "Denso Gen3") to ECU_DB
function matchEcu(vehEcu) {
  if (!vehEcu) return null;
  const norm = s => String(s).toLowerCase().replace(/[^a-z0-9]/g, '');
  const q = norm(vehEcu);
  let best = null, bestScore = 0;
  for (const e of ECU_DB) {
    const full = norm(e.mfr + ' ' + e.name), nm = norm(e.name);
    let score = 0;
    if (q === full || q === nm) score = 100;
    else if (full.includes(q) || q.includes(full)) score = 80;
    else if (nm.length >= 4 && (q.includes(nm) || nm.includes(q))) score = 70;
    if (!score) {
      const toks = e.name.toLowerCase().split(/[^a-z0-9]+/).filter(x => x.length >= 3);
      if (toks.length && toks.every(tk => q.includes(tk))) score = 50;
    }
    if (score > bestScore) { bestScore = score; best = e; }
  }
  return bestScore >= 50 ? best : null;
}

// VAG control module addresses (from AutoScan/VCDS)
const VAG_MODULES = [
  { addr:'01', name:'Engine', sys:'Powertrain' }, { addr:'02', name:'Transmission', sys:'Powertrain' },
  { addr:'03', name:'ABS / Brakes', sys:'Chassis' }, { addr:'15', name:'Airbag', sys:'Restraints' },
  { addr:'17', name:'Instrument Cluster', sys:'Body' }, { addr:'19', name:'CAN Gateway', sys:'Network' },
  { addr:'22', name:'AWD / 4Motion', sys:'Chassis' }, { addr:'25', name:'Immobilizer', sys:'Security' },
  { addr:'36', name:'Seat Memory', sys:'Comfort' }, { addr:'42', name:'Door Electrics', sys:'Body' },
  { addr:'44', name:'Steering Wheel', sys:'Body' }, { addr:'46', name:'Comfort Systems', sys:'Body' },
  { addr:'52', name:'Door Elect. Passenger', sys:'Body' }, { addr:'53', name:'Parking Brake', sys:'Chassis' },
  { addr:'55', name:'Headlight Range', sys:'Body' }, { addr:'56', name:'Radio', sys:'Info' },
  { addr:'57', name:'Navigation', sys:'Info' }, { addr:'62', name:'Door Rear Left', sys:'Body' },
  { addr:'65', name:'Tyre Pressure', sys:'Chassis' }, { addr:'72', name:'Door Rear Right', sys:'Body' },
  { addr:'76', name:'Park Distance Control', sys:'Chassis' }, { addr:'85', name:'OnStar/Telematics', sys:'Info' },
  { addr:'89', name:'Engine Sound Generator', sys:'Info' }, { addr:'8A', name:'Climate Control', sys:'Comfort' },
  { addr:'8B', name:'Climate Control 2', sys:'Comfort' }, { addr:'8E', name:'Air Quality', sys:'Comfort' },
  { addr:'90', name:'Immobilizer 2', sys:'Security' }, { addr:'93', name:'Multi-function Steering', sys:'Body' },
  { addr:'97', name:'Theft Alarm', sys:'Security' }, { addr:'9B', name:'Gateway 2', sys:'Network' },
  { addr:'D6', name:'Info / Electrics', sys:'Body' },
];

/* ============ ECU deep-dive data ============
   Per-processor hardware/software part numbers, security detail,
   common faults, solutions, stock files, PCB/IC info.
   Keyed by ECU name; missing entries get generated defaults. */
const ECU_EXTRA = {
  'MED17.2': {
    pn: ['0261S11010', '0261S11011', '0261S14910', '0261S15310'], hw: '0149', sw: '0011/0156',
    tprot: 'TPROT 11 (VAG Tuning Protection)', immo: { ver: 'Immo 4', ops: ['Immo Off', 'Virgin', 'Clone'] },
    ics: ['Infineon TC1797 (TriCore)', '8× injector driver (BTS7043)', 'Ignition IGBT driver', 'CAN transceiver TJA1043', 'EEPROM 24LC1024'],
    boot: ['CNF1 — boot pin (TP8)', 'K-line 5-baud init', 'Bench: pin 7 + 12V'],
    faults: [
      { code: 'P0087', issue: 'Rail pressure too low', cause: 'HP pump / driver / rail sensor' },
      { code: 'P0201-08', issue: 'Injector circuit', cause: 'Driver short/open — check wiring first' },
      { code: 'P0606', issue: 'ECU processor fault', cause: 'Internal — usually needs reflash, not hardware' },
      { code: 'Checksum', issue: 'Checksum error after flash', cause: 'Bad write — restore stock file' },
      { code: 'No comm', issue: 'No K-line/CAN response', cause: 'Check 12V on pin 30, grounds, CAN-H/L' },
    ],
    sol: { dpf: true, egr: true, adblue: false, lambda: true, st1: true, st2: true, safe: 'Stage 1 bolt-on safe · Stage 2 needs file + downpipe' },
    files: [
      { n: 'MED17.2_0261S11010_ORIG.bin', s: '4 MB' }, { n: 'MED17.2_0261S11010_EEPROM.eep', s: '8 KB' },
      { n: 'MED17.2_0261S11010_FRF.zip', s: '1.2 MB' },
    ],
  },
  'MED17.1': {
    pn: ['0261S09730', '0261S09731', '03L906018'], hw: '0973', sw: '0001/0080',
    tprot: 'TPROT 3/4 (VAG)', immo: { ver: 'Immo 4', ops: ['Immo Off', 'Virgin', 'Clone'] },
    ics: ['Infineon TC1793', '8× injector driver', 'CAN transceiver', 'EEPROM 24LC512'],
    boot: ['CNF1 boot pin', 'K-line init'],
    faults: [
      { code: 'P0087', issue: 'Rail pressure low', cause: 'Pump/driver/rail sensor' },
      { code: 'P0300', issue: 'Random misfire', cause: 'Coils/injectors/wiring — not always ECU' },
      { code: 'Checksum', issue: 'Checksum error', cause: 'Restore stock flash' },
    ],
    sol: { dpf: true, egr: true, adblue: false, lambda: true, st1: true, st2: true, safe: 'Stage 1/2 supported via file' },
    files: [{ n: 'MED17.1_0261S09730_ORIG.bin', s: '4 MB' }, { n: 'MED17.1_0261S09730_EEPROM.eep', s: '8 KB' }],
  },
  'MG1CS001': {
    pn: ['0261S07600', '0261S07601'], hw: '0760', sw: '0010+',
    tprot: 'TPROT 4-5 (VAG)', immo: { ver: 'Immo 4/5', ops: ['Immo Off', 'Virgin', 'Clone'] },
    ics: ['Infineon TC1797', 'Integrated drivers', 'CAN-FD transceiver'],
    boot: ['CNF1 boot pad', 'CAN-FD recovery'],
    faults: [
      { code: 'P0606', issue: 'Processor fault', cause: 'Internal — reflash attempt' },
      { code: 'No boot', issue: 'MG1 no response', cause: 'Check 12V/grounds; try boot mode' },
    ],
    sol: { dpf: true, egr: true, adblue: true, lambda: true, st1: true, st2: true, safe: 'Stage 1/2 — check DTC adaptations after' },
    files: [{ n: 'MG1CS001_0261S07600_ORIG.bin', s: '8 MB' }, { n: 'MG1CS001_EEPROM.eep', s: '16 KB' }],
  },
  'MG1CS201': {
    pn: ['0261S09300', '0261S09310'], hw: '0931', sw: '0005+',
    tprot: 'TPROT 5+', immo: { ver: 'Immo 5', ops: ['Immo Off', 'Virgin', 'Clone'] },
    ics: ['Infineon TC1797', 'CAN-FD', 'Secure element'],
    boot: ['CNF1', 'Secure-boot unlock required'],
    faults: [
      { code: 'Secure boot', issue: 'Unsigned flash rejected', cause: 'Need signed file or boot exploit' },
      { code: 'P0606', issue: 'Processor fault', cause: 'Internal — reflash' },
    ],
    sol: { dpf: true, egr: true, adblue: true, lambda: true, st1: true, st2: true, safe: 'Stage 1/2 — secure boot limits options' },
    files: [{ n: 'MG1CS201_0261S09300_ORIG.bin', s: '8 MB' }],
  },
  'MD1CP002': {
    pn: ['01J906055', '01J906056'], hw: '0550', sw: '0010+',
    tprot: 'TPROT 5+ / Secure boot', immo: { ver: 'Immo 5', ops: ['Immo Off', 'Virgin', 'Clone'] },
    ics: ['Infineon TC1797', 'CAN-FD', 'HSM security module'],
    boot: ['CNF1', 'HSM-signed flash only'],
    faults: [
      { code: 'P0606', issue: 'Processor fault', cause: 'Internal — reflash' },
      { code: 'Immobilizer', issue: 'Immo data corrupt', cause: 'Read immo data before flash' },
    ],
    sol: { dpf: true, egr: true, adblue: true, lambda: true, st1: true, st2: true, safe: 'Stage 1/2 — secure boot' },
    files: [{ n: 'MD1CP002_01J906055_ORIG.bin', s: '8 MB' }],
  },
  'EDC17CP14': {
    pn: ['1037368062', '1037368063'], hw: '0261S0', sw: '0014',
    tprot: 'Bosch checksum only', immo: { ver: 'Immo 3/4', ops: ['Immo Off', 'Clone'] },
    ics: ['Infineon TC1766', '8× injector driver', 'CAN transceiver'],
    boot: ['K-line 5-baud', 'Boot pin CNF'],
    faults: [
      { code: 'P0087', issue: 'Rail pressure low', cause: 'HP pump/driver' },
      { code: 'P0201', issue: 'Injector 1', cause: 'Driver/wiring' },
      { code: 'Checksum', issue: 'Checksum error', cause: 'Restore stock' },
    ],
    sol: { dpf: true, egr: true, adblue: false, lambda: true, st1: true, st2: false, safe: 'Stage 1 safe · no DTC-off' },
    files: [{ n: 'EDC17CP14_ORIG.bin', s: '2 MB' }, { n: 'EDC17CP14_EEPROM.eep', s: '4 KB' }],
  },
  'EDC17C64': {
    pn: ['1037599548', '1037599549'], hw: 'EDC17C64', sw: '0064',
    tprot: 'Checksum + Bosch', immo: { ver: 'Immo 4', ops: ['Immo Off', 'Virgin', 'Clone'] },
    ics: ['Infineon TC1796', '8× injector driver', 'CAN'],
    boot: ['K-line', 'Boot mode'],
    faults: [
      { code: 'P0087', issue: 'Rail pressure low', cause: 'Pump/driver/sensor' },
      { code: 'P0191', issue: 'Rail pressure sensor', cause: 'Sensor/wiring' },
      { code: 'P0606', issue: 'Processor fault', cause: 'Reflash' },
    ],
    sol: { dpf: true, egr: true, adblue: true, lambda: true, st1: true, st2: true, safe: 'Stage 1/2 — DPF/EGR/AdBlue off' },
    files: [{ n: 'EDC17C64_ORIG.bin', s: '4 MB' }, { n: 'EDC17C64_EEPROM.eep', s: '8 KB' }],
  },
  'SIMos 18.5/24.5': {
    pn: ['06J906055', '06J906056', '06J907309'], hw: '18.0', sw: '0050+',
    tprot: 'Continental SPS + checksum', immo: { ver: 'Immo 4/5', ops: ['Immo Off', 'Clone'] },
    ics: ['TriCore TC1797', 'Integrated drivers', 'CAN'],
    boot: ['K-line', 'Bench power 12V'],
    faults: [
      { code: 'P0087', issue: 'Rail pressure low', cause: 'Pump/driver' },
      { code: 'P20EE', issue: 'SCR/AdBlue fault', cause: 'NOx sensor/AdBlue pump' },
      { code: 'Checksum', issue: 'Checksum error', cause: 'Restore stock' },
    ],
    sol: { dpf: true, egr: true, adblue: true, lambda: true, st1: true, st2: true, safe: 'Stage 1/2 — AdBlue/DPF delete common' },
    files: [{ n: 'SIMos18_06J906055_ORIG.bin', s: '8 MB' }],
  },
  'MT80': {
    pn: ['0281011724', '0281035203'], hw: 'MT86', sw: '86.0',
    tprot: 'Delphi checksum', immo: { ver: 'Immo 3/4', ops: ['Immo Off', 'Clone'] },
    ics: ['MPC5554/5566', 'Injector drivers', 'K-line/CAN'],
    boot: ['K-line', 'Bench'],
    faults: [
      { code: 'P0601', issue: 'Internal memory checksum', cause: 'Reflash/restore' },
      { code: 'P0087', issue: 'Rail pressure low', cause: 'Pump/driver' },
    ],
    sol: { dpf: true, egr: true, adblue: false, lambda: true, st1: true, st2: false, safe: 'Stage 1 — limited' },
    files: [{ n: 'MT86_ORIG.bin', s: '2 MB' }],
  },
  '75F5903': {
    pn: ['23710-60A00', '23710-5M300'], hw: '75F5903', sw: '0030+',
    tprot: 'Valeo checksum', immo: { ver: 'Immo 4', ops: ['Immo Off', 'Clone'] },
    ics: ['MPC5566', 'Injector drivers', 'K-line/CAN'],
    boot: ['K-line'],
    faults: [
      { code: 'P0087', issue: 'Rail pressure low', cause: 'Pump/driver' },
      { code: 'P0606', issue: 'Processor fault', cause: 'Reflash' },
    ],
    sol: { dpf: true, egr: true, adblue: true, lambda: true, st1: true, st2: false, safe: 'Stage 1 — diesel focus' },
    files: [{ n: 'Valeo75F5903_ORIG.bin', s: '4 MB' }],
  },
  'Gen3 Diesel': {
    pn: ['275800-xxxx', '275801-xxxx'], hw: 'Gen3D', sw: '3.0',
    tprot: 'Denso checksum', immo: { ver: 'Immo 4', ops: ['Immo Off', 'Clone'] },
    ics: ['SuperH SH72544', '8× injector driver', 'K-line/CAN'],
    boot: ['K-line', 'Boot pin'],
    faults: [
      { code: 'P0087', issue: 'Rail pressure low', cause: 'HP pump' },
      { code: 'P20EE', issue: 'SCR fault', cause: 'NOx/AdBlue system' },
    ],
    sol: { dpf: true, egr: true, adblue: true, lambda: true, st1: true, st2: false, safe: 'Stage 1 — DPF/EGR/AdBlue off' },
    files: [{ n: 'DensoGen3D_ORIG.bin', s: '2 MB' }],
  },
  'MED17.5.5': {
    pn: ['06H906018', '06H907309', '06H907310'], hw: '0180', sw: '0055',
    tprot: 'TPROT 5+ / Secure boot', immo: { ver: 'Immo 5', ops: ['Immo Off', 'Virgin', 'Clone'] },
    ics: ['Infineon TC1796', 'Integrated drivers', 'CAN-FD transceiver'],
    boot: ['CNF1 boot pad', 'CAN-FD recovery'],
    faults: [
      { code: 'P0606', issue: 'Processor fault', cause: 'Internal — reflash attempt' },
      { code: 'No boot', issue: 'No response on bench', cause: 'Check 12V/grounds first' },
      { code: 'Checksum', issue: 'Checksum error', cause: 'Restore stock file' },
    ],
    sol: { dpf: true, egr: true, adblue: false, lambda: true, st1: true, st2: true, safe: 'Stage 1/2 via file — VAG TPROT check' },
    files: [{ n: 'MED17.5.5_06H906018_ORIG.bin', s: '4 MB' }, { n: 'MED17.5.5_EEPROM.eep', s: '8 KB' }],
  },
  'MED17.8.8': {
    pn: ['06L906018', '06L907309'], hw: '0181', sw: '0088',
    tprot: 'TPROT 6+ / Secure boot', immo: { ver: 'Immo 5', ops: ['Immo Off', 'Virgin', 'Clone'] },
    ics: ['Infineon TC1797', 'HSM security core', 'CAN'],
    boot: ['CNF1', 'Secure-boot signed flash'],
    faults: [
      { code: 'Secure boot', issue: 'Unsigned flash rejected', cause: 'Need signed file or exploit' },
      { code: 'P0606', issue: 'Processor fault', cause: 'Reflash' },
    ],
    sol: { dpf: true, egr: true, adblue: false, lambda: true, st1: true, st2: true, safe: 'Stage 1/2 — secure boot limits' },
    files: [{ n: 'MED17.8.8_06L906018_ORIG.bin', s: '4 MB' }],
  },
  'ME17.8.8': {
    pn: ['03L906018', '03L907309'], hw: '0182', sw: '0088',
    tprot: 'TPROT 4/5', immo: { ver: 'Immo 4/5', ops: ['Immo Off', 'Virgin', 'Clone'] },
    ics: ['Infineon TC1797', '8× injector driver', 'CAN'],
    boot: ['K-line', 'CNF1'],
    faults: [
      { code: 'P0087', issue: 'Rail pressure low', cause: 'Pump/driver/sensor' },
      { code: 'Checksum', issue: 'Checksum error', cause: 'Restore stock' },
    ],
    sol: { dpf: true, egr: true, adblue: false, lambda: true, st1: true, st2: true, safe: 'Stage 1/2 — petrol ME17' },
    files: [{ n: 'ME17.8.8_03L906018_ORIG.bin', s: '4 MB' }, { n: 'ME17.8.8_EEPROM.eep', s: '8 KB' }],
  },
  'MG1CS100': {
    pn: ['04L906018', '04L907309'], hw: '1000', sw: '0010+',
    tprot: 'TPROT 5+', immo: { ver: 'Immo 5', ops: ['Immo Off', 'Virgin', 'Clone'] },
    ics: ['Infineon TC1797', 'CAN-FD', 'Secure element'],
    boot: ['CNF1', 'CAN-FD recovery'],
    faults: [
      { code: 'P0606', issue: 'Processor fault', cause: 'Reflash' },
      { code: 'No comm', issue: 'CAN-FD no response', cause: 'Check termination 120Ω' },
    ],
    sol: { dpf: true, egr: true, adblue: true, lambda: true, st1: true, st2: true, safe: 'Stage 1/2 — check adaptations' },
    files: [{ n: 'MG1CS100_04L906018_ORIG.bin', s: '8 MB' }],
  },
  'MG1CS003': {
    pn: ['03L906018B', '03L907309B'], hw: '0003', sw: '0003+',
    tprot: 'TPROT 5+', immo: { ver: 'Immo 5', ops: ['Immo Off', 'Virgin', 'Clone'] },
    ics: ['Infineon TC1797', 'CAN-FD', 'HSM'],
    boot: ['CNF1', 'Secure boot'],
    faults: [
      { code: 'Secure boot', issue: 'Unsigned flash rejected', cause: 'Signed file required' },
      { code: 'P0606', issue: 'Processor fault', cause: 'Reflash' },
    ],
    sol: { dpf: true, egr: true, adblue: true, lambda: true, st1: true, st2: true, safe: 'Stage 1/2 — secure boot' },
    files: [{ n: 'MG1CS003_03L906018B_ORIG.bin', s: '4 MB' }],
  },
  'EDC17CP24': {
    pn: ['0281012744', '0281012745'], hw: 'CP24', sw: '0024',
    tprot: 'Checksum + Bosch', immo: { ver: 'Immo 4', ops: ['Immo Off', 'Virgin', 'Clone'] },
    ics: ['Infineon TC1796', '8× injector driver', 'CAN'],
    boot: ['K-line', 'Boot mode'],
    faults: [
      { code: 'P0087', issue: 'Rail pressure low', cause: 'HP pump/driver' },
      { code: 'P20EE', issue: 'SCR/AdBlue fault', cause: 'NOx sensor/pump' },
      { code: 'P0606', issue: 'Processor fault', cause: 'Reflash' },
    ],
    sol: { dpf: true, egr: true, adblue: true, lambda: true, st1: true, st2: true, safe: 'Stage 1/2 — DPF/EGR/AdBlue off' },
    files: [{ n: 'EDC17CP24_ORIG.bin', s: '4 MB' }, { n: 'EDC17CP24_EEPROM.eep', s: '8 KB' }],
  },
  'EDC17CP54': {
    pn: ['103777xxxx', '103778xxxx'], hw: 'CP54', sw: '0054',
    tprot: 'Checksum + Bosch', immo: { ver: 'Immo 4', ops: ['Immo Off', 'Virgin', 'Clone'] },
    ics: ['Infineon TC1796', '8× injector driver', 'CAN-FD'],
    boot: ['K-line', 'CAN-FD recovery'],
    faults: [
      { code: 'P0087', issue: 'Rail pressure low', cause: 'Pump/driver' },
      { code: 'P20EE', issue: 'SCR fault', cause: 'NOx/AdBlue' },
      { code: 'Checksum', issue: 'Checksum error', cause: 'Restore stock' },
    ],
    sol: { dpf: true, egr: true, adblue: true, lambda: true, st1: true, st2: true, safe: 'Stage 1/2 — DPF/EGR/AdBlue off' },
    files: [{ n: 'EDC17CP54_ORIG.bin', s: '4 MB' }],
  },
  'EDC17CP65': {
    pn: ['1037A0xxxx', '1037A1xxxx'], hw: 'CP65', sw: '0065',
    tprot: 'Secure boot + checksum', immo: { ver: 'Immo 5', ops: ['Immo Off', 'Virgin', 'Clone'] },
    ics: ['Infineon TC1797', '8× driver', 'HSM', 'CAN-FD'],
    boot: ['K-line', 'Secure-boot exploit'],
    faults: [
      { code: 'Secure boot', issue: 'Unsigned flash rejected', cause: 'Signed file required' },
      { code: 'P0087', issue: 'Rail pressure low', cause: 'Pump/driver' },
    ],
    sol: { dpf: true, egr: true, adblue: true, lambda: true, st1: true, st2: true, safe: 'Stage 1/2 — secure boot' },
    files: [{ n: 'EDC17CP65_ORIG.bin', s: '8 MB' }],
  },
  'EDC17C79': {
    pn: ['1037B0xxxx', '1037B1xxxx'], hw: 'C79', sw: '0079',
    tprot: 'Secure boot', immo: { ver: 'Immo 5', ops: ['Immo Off', 'Virgin', 'Clone'] },
    ics: ['Infineon TC1797', '8× driver', 'HSM', 'CAN-FD'],
    boot: ['K-line', 'Secure boot'],
    faults: [
      { code: 'Secure boot', issue: 'Unsigned flash rejected', cause: 'Signed file required' },
      { code: 'P20EE', issue: 'SCR fault', cause: 'NOx/AdBlue' },
    ],
    sol: { dpf: true, egr: true, adblue: true, lambda: true, st1: true, st2: true, safe: 'Stage 1/2 — secure boot' },
    files: [{ n: 'EDC17C79_ORIG.bin', s: '8 MB' }],
  },
  'EDC17C55': {
    pn: ['028100xxxx', '028101xxxx'], hw: 'C55', sw: '0055',
    tprot: 'Checksum + Bosch', immo: { ver: 'Immo 4', ops: ['Immo Off', 'Virgin', 'Clone'] },
    ics: ['Infineon TC1796', '8× driver', 'CAN'],
    boot: ['K-line', 'Bench'],
    faults: [
      { code: 'P0087', issue: 'Rail pressure low', cause: 'Pump/driver' },
      { code: 'P20EE', issue: 'SCR fault', cause: 'NOx/AdBlue' },
    ],
    sol: { dpf: true, egr: true, adblue: true, lambda: true, st1: true, st2: true, safe: 'Stage 1/2 — DPF/EGR/AdBlue off' },
    files: [{ n: 'EDC17C55_ORIG.bin', s: '4 MB' }, { n: 'EDC17C55_EEPROM.eep', s: '8 KB' }],
  },
  'EDC16CP39': {
    pn: ['028101xxxx', '1037xxxxxx'], hw: 'CP39', sw: '0039',
    tprot: 'Checksum only', immo: { ver: 'Immo 3/4', ops: ['Immo Off', 'Clone'] },
    ics: ['Infineon TC1766', '8× driver', 'K-line/CAN'],
    boot: ['K-line 5-baud', 'Bench'],
    faults: [
      { code: 'P0087', issue: 'Rail pressure low', cause: 'Pump/driver' },
      { code: 'P0601', issue: 'Internal checksum', cause: 'Reflash' },
    ],
    sol: { dpf: true, egr: true, adblue: false, lambda: true, st1: true, st2: false, safe: 'Stage 1 — older diesel' },
    files: [{ n: 'EDC16CP39_ORIG.bin', s: '2 MB' }],
  },
  'SIMos 12.1/18.1': {
    pn: ['06J906018', '06J907309'], hw: '12/18', sw: '0010+',
    tprot: 'Continental SPS', immo: { ver: 'Immo 4', ops: ['Immo Off', 'Clone'] },
    ics: ['TriCore TC1796', 'Drivers', 'CAN'],
    boot: ['K-line'],
    faults: [
      { code: 'P0087', issue: 'Rail pressure low', cause: 'Pump/driver' },
      { code: 'P20EE', issue: 'SCR fault', cause: 'NOx/AdBlue' },
    ],
    sol: { dpf: true, egr: true, adblue: true, lambda: true, st1: true, st2: false, safe: 'Stage 1 — DPF/EGR off' },
    files: [{ n: 'SIMos12_18_06J906018_ORIG.bin', s: '4 MB' }],
  },
  'SIM2K-14': { pn: ['06J906018K', '06J907309K'], hw: '14.0', sw: '0014+', tprot: 'Continental SPS', immo: { ver: 'Immo 4', ops: ['Immo Off', 'Clone'] }, faults: [{ code: 'P0087', issue: 'Rail pressure low', cause: 'Pump/driver' }, { code: 'P20EE', issue: 'SCR fault', cause: 'NOx/AdBlue' }] },
  'SIM2K-26': {
    pn: ['06J906055N', '06J907309N'], hw: '26.0', sw: '0026+',
    tprot: 'Continental SPS', immo: { ver: 'Immo 5', ops: ['Immo Off', 'Virgin', 'Clone'] },
    ics: ['TriCore TC1797', 'Drivers', 'CAN-FD'],
    boot: ['K-line', 'CAN-FD'],
    faults: [
      { code: 'P0606', issue: 'Processor fault', cause: 'Reflash' },
      { code: 'P20EE', issue: 'SCR fault', cause: 'NOx/AdBlue' },
    ],
    sol: { dpf: true, egr: true, adblue: true, lambda: true, st1: true, st2: true, safe: 'Stage 1/2' },
    files: [{ n: 'SIM2K26_06J906055N_ORIG.bin', s: '4 MB' }],
  },
  'MT54': {
    pn: ['12605952', '12605953'], hw: 'MT54', sw: '54.0',
    tprot: 'Delphi checksum', immo: { ver: 'Immo 4', ops: ['Immo Off', 'Clone'] },
    ics: ['PowerPC MPC5777C', 'Drivers', 'GMLAN/CAN-FD'],
    boot: ['GMLAN', 'Bench'],
    faults: [
      { code: 'P0601', issue: 'Internal checksum', cause: 'Reflash' },
      { code: 'P0087', issue: 'Rail pressure low', cause: 'Pump/driver' },
    ],
    sol: { dpf: true, egr: true, adblue: false, lambda: true, st1: true, st2: false, safe: 'Stage 1 — GM Delphi' },
    files: [{ n: 'MT54_ORIG.bin', s: '4 MB' }],
  },
  'MT56.1': {
    pn: ['12605891', '12605892'], hw: 'MT56', sw: '56.1',
    tprot: 'Delphi checksum', immo: { ver: 'Immo 4', ops: ['Immo Off', 'Clone'] },
    ics: ['PowerPC MPC5777C', 'Drivers', 'GMLAN/CAN'],
    boot: ['GMLAN'],
    faults: [
      { code: 'P0601', issue: 'Internal checksum', cause: 'Reflash' },
      { code: 'P0087', issue: 'Rail pressure low', cause: 'Pump/driver' },
    ],
    sol: { dpf: true, egr: true, adblue: false, lambda: true, st1: true, st2: false, safe: 'Stage 1 — GM Delphi' },
    files: [{ n: 'MT56_ORIG.bin', s: '4 MB' }],
  },
  '80F5925': {
    pn: ['23710-XXXXX', '23710-XXXXX'], hw: '80F5925', sw: '0050+',
    tprot: 'Valeo checksum', immo: { ver: 'Immo 5', ops: ['Immo Off', 'Clone'] },
    ics: ['TriCore TC1797', 'Drivers', 'CAN-FD'],
    boot: ['K-line', 'CAN-FD'],
    faults: [
      { code: 'P0606', issue: 'Processor fault', cause: 'Reflash' },
      { code: 'P0087', issue: 'Rail pressure low', cause: 'Pump/driver' },
    ],
    sol: { dpf: true, egr: true, adblue: true, lambda: true, st1: true, st2: false, safe: 'Stage 1 — Renault/Nissan' },
    files: [{ n: 'Valeo80F5925_ORIG.bin', s: '4 MB' }],
  },
  'EDC16C3+5': {
    pn: ['028101xxxx', '1037xxxxxx'], hw: 'C3+5', sw: '0035',
    tprot: 'Checksum only', immo: { ver: 'Immo 3/4', ops: ['Immo Off', 'Clone'] },
    ics: ['TriCore TC1766', '8× driver', 'K-line/CAN'],
    boot: ['K-line'],
    faults: [
      { code: 'P0087', issue: 'Rail pressure low', cause: 'Pump/driver' },
      { code: 'P0601', issue: 'Internal checksum', cause: 'Reflash' },
    ],
    sol: { dpf: true, egr: true, adblue: true, lambda: true, st1: true, st2: false, safe: 'Stage 1 — Renault/Nissan diesel' },
    files: [{ n: 'ValeoEDC16C35_ORIG.bin', s: '2 MB' }],
  },
  'Gen4 (RH850)': {
    pn: ['275800-4xxx', '275801-4xxx'], hw: 'Gen4', sw: '4.0',
    tprot: 'Denso checksum', immo: { ver: 'Immo 4', ops: ['Immo Off', 'Clone'] },
    ics: ['Renesas RH850/F1L', 'Drivers', 'CAN-FD'],
    boot: ['K-line', 'CAN-FD', 'Boot pin'],
    faults: [
      { code: 'P0606', issue: 'Processor fault', cause: 'Reflash' },
      { code: 'P0087', issue: 'Rail pressure low', cause: 'Pump/driver' },
    ],
    sol: { dpf: true, egr: true, adblue: false, lambda: true, st1: true, st2: true, safe: 'Stage 1/2 — Toyota/Lexus' },
    files: [{ n: 'DensoGen4_RH850_ORIG.bin', s: '4 MB' }],
  },
  'MJD6': {
    pn: ['MJD6SPxxx', 'MJD6SPxxx'], hw: 'MJD6', sw: '6.0',
    tprot: 'Marelli checksum + secure boot', immo: { ver: 'Immo 5', ops: ['Immo Off', 'Clone'] },
    ics: ['PowerPC MPC5777', 'Drivers', 'CAN-FD'],
    boot: ['CAN-FD', 'Secure boot'],
    faults: [
      { code: 'Secure boot', issue: 'Unsigned flash rejected', cause: 'Signed file required' },
      { code: 'P0606', issue: 'Processor fault', cause: 'Reflash' },
    ],
    sol: { dpf: true, egr: true, adblue: true, lambda: true, st1: true, st2: true, safe: 'Stage 1/2 — FCA/Maserati' },
    files: [{ n: 'MJD6_ORIG.bin', s: '4 MB' }],
  },
  '8GR': {
    pn: ['MJD8GRxxx', '8GRxxxxx'], hw: '8GR', sw: '8.0',
    tprot: 'Marelli checksum', immo: { ver: 'Immo 4', ops: ['Immo Off', 'Clone'] },
    ics: ['TriCore TC1797', 'Drivers', 'CAN'],
    boot: ['K-line', 'CAN'],
    faults: [
      { code: 'P0087', issue: 'Rail pressure low', cause: 'Pump/driver' },
      { code: 'Checksum', issue: 'Checksum error', cause: 'Restore stock' },
    ],
    sol: { dpf: true, egr: true, adblue: false, lambda: true, st1: true, st2: true, safe: 'Stage 1/2 — Alfa/Jeep/Ferrari' },
    files: [{ n: 'Marelli8GR_ORIG.bin', s: '4 MB' }],
  },
  'EDC16C39 (FCA)': {
    pn: ['028101xxxx', '1037xxxxxx'], hw: 'C39', sw: '0039',
    tprot: 'Checksum only', immo: { ver: 'Immo 3/4', ops: ['Immo Off', 'Clone'] },
    ics: ['TriCore TC1766', '8× driver', 'K-line/CAN'],
    boot: ['K-line'],
    faults: [
      { code: 'P0087', issue: 'Rail pressure low', cause: 'Pump/driver' },
      { code: 'P0601', issue: 'Internal checksum', cause: 'Reflash' },
    ],
    sol: { dpf: true, egr: true, adblue: false, lambda: true, st1: true, st2: false, safe: 'Stage 1 — FCA diesel' },
    files: [{ n: 'EDC16C39FCA_ORIG.bin', s: '2 MB' }],
  },
  'ME17.9.21': {
    pn: ['39150-XXXXX', '39151-XXXXX'], hw: '9.21', sw: '0021',
    tprot: 'Bosch checksum', immo: { ver: 'Immo 4', ops: ['Immo Off', 'Clone'] },
    ics: ['TriCore TC1796', 'Drivers', 'CAN'],
    boot: ['K-line', 'CAN'],
    faults: [
      { code: 'P0087', issue: 'Rail pressure low', cause: 'Pump/driver' },
      { code: 'P0300', issue: 'Misfire', cause: 'Coils/injectors' },
    ],
    sol: { dpf: true, egr: true, adblue: false, lambda: true, st1: true, st2: true, safe: 'Stage 1/2 — Hyundai/Kia' },
    files: [{ n: 'ME17.9.21_ORIG.bin', s: '4 MB' }],
  },
  // ---- compact entries: distinctive fields only, ecuX fills the rest ----
  'MED17.1.1': { pn: ['0261S09740', '0261S09741'], hw: '0974', sw: '0011', tprot: 'TPROT 3/4', immo: { ver: 'Immo 4', ops: ['Immo Off', 'Virgin', 'Clone'] }, faults: [{ code: 'P0087', issue: 'Rail pressure low', cause: 'Pump/driver' }, { code: 'Checksum', issue: 'Checksum error', cause: 'Restore stock' }] },
  'MED17.5.20/21': { pn: ['06H906018F', '06H907309F'], hw: '0182', sw: '0020/21', tprot: 'TPROT 5+ / Secure boot', immo: { ver: 'Immo 5', ops: ['Immo Off', 'Virgin', 'Clone'] }, faults: [{ code: 'Secure boot', issue: 'Unsigned flash rejected', cause: 'Signed file required' }, { code: 'P0606', issue: 'Processor fault', cause: 'Reflash' }] },
  'MED17.7': { pn: ['06J906018', '06J907309'], hw: '0070', sw: '0007', tprot: 'TPROT 5+', immo: { ver: 'Immo 5', ops: ['Immo Off', 'Virgin', 'Clone'] }, faults: [{ code: 'P0087', issue: 'Rail pressure low', cause: 'Pump/driver' }, { code: 'P20EE', issue: 'SCR fault', cause: 'NOx/AdBlue' }] },
  'MED17.7.3': { pn: ['06J906018G', '06J907309G'], hw: '0073', sw: '0073', tprot: 'TPROT 6+ / Secure boot', immo: { ver: 'Immo 5', ops: ['Immo Off', 'Virgin', 'Clone'] }, faults: [{ code: 'Secure boot', issue: 'Unsigned flash rejected', cause: 'Signed file required' }] },
  'MED17.8.3': { pn: ['0AM907309', '0AM906018'], hw: '0183', sw: '0083', tprot: 'TPROT 6+ / Secure boot', immo: { ver: 'Immo 5', ops: ['Immo Off', 'Virgin', 'Clone'] }, faults: [{ code: 'Secure boot', issue: 'Unsigned flash rejected', cause: 'Signed file required' }, { code: 'P0A80', issue: 'EV drive motor', cause: 'Inverter/contactor — EV specific' }] },
  'MED17.9': { pn: ['0AM907309N', '0AM906018N'], hw: '0090', sw: '0009', tprot: 'TPROT 6+ / Secure boot', immo: { ver: 'Immo 5', ops: ['Immo Off', 'Virgin', 'Clone'] }, faults: [{ code: 'Secure boot', issue: 'Unsigned flash rejected', cause: 'Signed file required' }] },
  'MED17.10.8': { pn: ['0AM907310', '0AM906018X'], hw: '1080', sw: '0108', tprot: 'TPROT 6+ / Secure boot', immo: { ver: 'Immo 5', ops: ['Immo Off', 'Virgin', 'Clone'] }, faults: [{ code: 'Secure boot', issue: 'Unsigned flash rejected', cause: 'Signed file required' }, { code: 'P0606', issue: 'Processor fault', cause: 'Reflash' }] },
  'MG1CS200': { pn: ['04L906018S', '04L907309S'], hw: '0200', sw: '0005+', tprot: 'TPROT 6+ / Secure boot', immo: { ver: 'Immo 5', ops: ['Immo Off', 'Virgin', 'Clone'] }, faults: [{ code: 'Secure boot', issue: 'Unsigned flash rejected', cause: 'Signed file required' }, { code: 'P0606', issue: 'Processor fault', cause: 'Reflash' }] },
  'MG1CP004/005': { pn: ['0AM907309E', '0AM906018E'], hw: '004/005', sw: '0010+', tprot: 'TPROT 6+ / Secure boot', immo: { ver: 'Immo 5', ops: ['Immo Off', 'Virgin', 'Clone'] }, faults: [{ code: 'Secure boot', issue: 'Unsigned flash rejected', cause: 'Signed file required' }, { code: 'P0A80', issue: 'EV powertrain', cause: 'Inverter/HV contactor — EV specific' }] },
  'MT22': { pn: ['12605930', '12605931'], hw: 'MT22', sw: '22.0', tprot: 'Delphi checksum', immo: { ver: 'Immo 3', ops: ['Immo Off', 'Clone'] }, faults: [{ code: 'P0601', issue: 'Internal checksum', cause: 'Reflash' }, { code: 'P0087', issue: 'Rail pressure low', cause: 'Pump/driver' }] },
  'MT35': { pn: ['12605940', '12605941'], hw: 'MT35', sw: '35.0', tprot: 'Delphi checksum', immo: { ver: 'Immo 4', ops: ['Immo Off', 'Clone'] }, faults: [{ code: 'P0601', issue: 'Internal checksum', cause: 'Reflash' }, { code: 'P0087', issue: 'Rail pressure low', cause: 'Pump/driver' }] },
  'MT58': { pn: ['12606010', '12606011'], hw: 'MT58', sw: '58.0', tprot: 'Delphi checksum + secure', immo: { ver: 'Immo 4', ops: ['Immo Off', 'Clone'] }, faults: [{ code: 'P0601', issue: 'Internal checksum', cause: 'Reflash' }, { code: 'P0087', issue: 'Rail pressure low', cause: 'Pump/driver' }] },
  'E92': { pn: ['12606020', '12606021'], hw: 'E92', sw: '92.0', tprot: 'Delphi checksum', immo: { ver: 'Immo 4', ops: ['Immo Off', 'Clone'] }, faults: [{ code: 'P0601', issue: 'Internal checksum', cause: 'Reflash' }, { code: 'P0087', issue: 'Rail pressure low', cause: 'Pump/driver' }] },
  'E98': { pn: ['12606030', '12606031'], hw: 'E98', sw: '98.0', tprot: 'Delphi checksum', immo: { ver: 'Immo 4', ops: ['Immo Off', 'Clone'] }, faults: [{ code: 'P0601', issue: 'Internal checksum', cause: 'Reflash' }, { code: 'P0087', issue: 'Rail pressure low', cause: 'Pump/driver' }] },
  'E39A': { pn: ['12605900', '12605901'], hw: 'E39A', sw: '39A', tprot: 'Delphi checksum', immo: { ver: 'Immo 3', ops: ['Immo Off', 'Clone'] }, faults: [{ code: 'P0601', issue: 'Internal checksum', cause: 'Reflash' }] },
  'E67': { pn: ['028101xxxx', '1037xxxxxx'], hw: 'E67', sw: '67.0', tprot: 'Checksum only', immo: { ver: 'Immo 3', ops: ['Immo Off', 'Clone'] }, faults: [{ code: 'P0601', issue: 'Internal checksum', cause: 'Reflash' }] },
  'SIM2': { pn: ['06J906018S', '06J907309S'], hw: '2.0', sw: '0002', tprot: 'Continental SPS', immo: { ver: 'Immo 3/4', ops: ['Immo Off', 'Clone'] }, faults: [{ code: 'P0087', issue: 'Rail pressure low', cause: 'Pump/driver' }, { code: 'P20EE', issue: 'SCR fault', cause: 'NOx/AdBlue' }] },
  'MPC5748G': { pn: ['Continental EV'], hw: 'MPC5748', sw: '1.0', tprot: 'Secure boot + HSM', immo: { ver: 'EV', ops: ['Clone only'] }, faults: [{ code: 'Secure boot', issue: 'Unsigned flash rejected', cause: 'Signed file required' }, { code: 'P0A80', issue: 'EV powertrain', cause: 'Inverter/HV — EV specific' }] },
  'EDC16C39+3': { pn: ['028100xxxx', '1037xxxxxx'], hw: 'C39+3', sw: '0039+3', tprot: 'Checksum only', immo: { ver: 'Immo 3/4', ops: ['Immo Off', 'Clone'] }, faults: [{ code: 'P0087', issue: 'Rail pressure low', cause: 'Pump/driver' }, { code: 'P0601', issue: 'Internal checksum', cause: 'Reflash' }] },
  'PP2000/EDC16': { pn: ['0281xxxxxx', '1037xxxxxx'], hw: 'PP2000', sw: '16.0', tprot: 'Checksum only', immo: { ver: 'Immo 2/3', ops: ['Immo Off', 'Clone'] }, faults: [{ code: 'P0087', issue: 'Rail pressure low', cause: 'Pump/driver' }, { code: 'K-line init', issue: 'No sync', cause: 'Check K-line wiring & baud' }] },
  'Gen3 (SH72544R)': { pn: ['275800-xxxx'], hw: 'Gen3', sw: '3.0', tprot: 'Denso checksum', immo: { ver: 'Immo 3/4', ops: ['Immo Off', 'Clone'] }, faults: [{ code: 'P0087', issue: 'Rail pressure low', cause: 'Pump/driver' }, { code: 'P0300', issue: 'Misfire', cause: 'Coils/injectors' }] },
  'SH725xx': { pn: ['2758xxxxx'], hw: 'SH725', sw: '7.x', tprot: 'Denso checksum', immo: { ver: 'Immo 3/4', ops: ['Immo Off', 'Clone'] }, faults: [{ code: 'P0087', issue: 'Rail pressure low', cause: 'Pump/driver' }] },
  'M32R (Mitsubishi)': { pn: ['M32Rxxxxxx'], hw: 'M32R', sw: '32R', tprot: 'Denso checksum', immo: { ver: 'Immo 3', ops: ['Immo Off', 'Clone'] }, faults: [{ code: 'P0087', issue: 'Rail pressure low', cause: 'Pump/driver' }] },
  'IAW 7xx': { pn: ['IAW7xxxxx'], hw: 'IAW7xx', sw: '7.0', tprot: 'Marelli checksum', immo: { ver: 'Immo 3', ops: ['Immo Off', 'Clone'] }, faults: [{ code: 'P0087', issue: 'Rail pressure low', cause: 'Pump/driver' }, { code: 'P0601', issue: 'Internal checksum', cause: 'Reflash' }] },
  'Keihin': { pn: ['37820-xxxxx'], hw: 'Keihin', sw: '1.0', tprot: 'Honda checksum', immo: { ver: 'Immo 3', ops: ['Immo Off', 'Clone'] }, faults: [{ code: 'P0087', issue: 'Rail pressure low', cause: 'Pump/driver' }, { code: 'P0300', issue: 'Misfire', cause: 'Coils/injectors' }] },
  'Denso 37820': { pn: ['37820-xxxxx'], hw: '37820', sw: '2.0', tprot: 'Denso checksum', immo: { ver: 'Immo 4', ops: ['Immo Off', 'Clone'] }, faults: [{ code: 'P0087', issue: 'Rail pressure low', cause: 'HP pump' }, { code: 'P20EE', issue: 'SCR fault', cause: 'NOx/AdBlue' }] },
  'Smart Actuator Gen3': { pn: ['39150-xxxxx'], hw: 'Gen3', sw: '3.0', tprot: 'Hyundai checksum', immo: { ver: 'Immo 4', ops: ['Immo Off', 'Clone'] }, faults: [{ code: 'P0087', issue: 'Rail pressure low', cause: 'Pump/driver' }, { code: 'P20EE', issue: 'SCR fault', cause: 'NOx/AdBlue' }] },
  'VCU (Model 3/Y)': { pn: ['Tesla VCU'], hw: 'VCU3', sw: '2021+', tprot: 'Secure boot + signing', immo: { ver: 'Tesla', ops: ['Signed firmware only'] }, faults: [{ code: 'Secure boot', issue: 'Unsigned flash rejected', cause: 'Tesla-signed package required' }, { code: 'CAN-FD', issue: 'No comm', cause: 'DoIP/CAN-FD diagnostic session' }] },
};

// merge ECU_EXTRA with sensible generated defaults for every processor
function ecuX(e) {
  const x = ECU_EXTRA[e.name] || {};
  const diesel = e.fuel === 'Diesel';
  const secure = (e.sec || '').includes('Secure');
  const hash = ecuHash ? ecuHash(e.name) : '00000000';
  return {
    pn: x.pn || [e.mfr.slice(0,3).toUpperCase() + hash.slice(0, 6), hash.slice(0, 8)],
    hw: x.hw || hash.slice(0, 4), sw: x.sw || hash.slice(4, 8),
    tprot: x.tprot || (secure ? 'Secure boot / TPROT' : 'Checksum only'),
    immo: x.immo || { ver: 'Immo 3/4', ops: secure ? ['Clone'] : ['Immo Off', 'Virgin', 'Clone'] },
    ics: x.ics || [e.arch, 'Power drivers', 'Comm transceiver'],
    boot: x.boot || ['K-line / CAN init', 'Bench 12V'],
    faults: x.faults || [
      { code: 'Checksum', issue: 'Checksum error', cause: 'Restore stock flash file' },
      { code: 'P0606', issue: 'Processor fault', cause: 'Internal — reflash attempt' },
      { code: 'No comm', issue: 'No diagnostic response', cause: 'Check power, grounds, bus wiring' },
    ],
    sol: x.sol || {
      dpf: diesel, egr: true, adblue: diesel, lambda: !diesel,
      st1: true, st2: diesel ? false : true,
      safe: diesel ? 'Stage 1 — DPF/EGR/AdBlue delete' : 'Stage 1/2 — file-based',
    },
    files: x.files || [
      { n: `${e.name.replace(/\W/g,'_')}_ORIG.bin`, s: e.flash || '4 MB' },
      { n: `${e.name.replace(/\W/g,'_')}_EEPROM.eep`, s: e.eeprom || '8 KB' },
    ],
  };
}

// interactive pinout SVG — connector with labeled pin groups
function ecuPinoutSVG(e) {
  const x = ecuX(e);
  const groups = [
    { label: '+12V', pins: [30], color: '#e5484d' },
    { label: 'GND', pins: [31, 45], color: '#8b949e' },
    { label: 'CAN-H/L', pins: [6, 14], color: '#f0883e' },
    { label: 'K-Line', pins: [7], color: '#58a6ff' },
    { label: 'Sensors 5V', pins: [46, 47], color: '#d29922' },
    { label: 'GPT/Boot', pins: [1, 2], color: '#bc8cff' },
  ];
  const pinSet = new Set(groups.flatMap(g => g.pins));
  let rects = '';
  for (let i = 1; i <= 52; i++) {
    const col = i <= 26 ? 0 : 1, row = (i - 1) % 26;
    const px = 60 + col * 130, py = 20 + row * 10.5;
    const isKey = pinSet.has(i);
    const g = isKey ? groups.find(g => g.pins.includes(i)) : null;
    rects += `<rect x="${px}" y="${py}" width="12" height="8" rx="1" fill="${g ? g.color : '#30363d'}"/>`;
    if (isKey && [1, 7, 30, 31].includes(i))
      rects += `<text x="${px + 90}" y="${py + 7}" fill="${g.color}" font-size="8" font-family="monospace">${g.label}</text>`;
  }
  return `<svg viewBox="0 0 340 290" style="width:100%;background:var(--bg2);border-radius:8px">
    <rect x="45" y="8" width="250" height="275" rx="8" fill="#161b22" stroke="${accentColor()}" stroke-width="1.5"/>
    <text x="170" y="24" text-anchor="middle" fill="${accentColor()}" font-size="11" font-weight="bold">${esc(e.name)} — 52-pin</text>
    ${rects}
    <text x="170" y="282" text-anchor="middle" fill="#9aa7b4" font-size="8">${groups.map(g => g.label).join(' · ')}</text>
  </svg>`;
}

function page_ecus(root) {
  const wrap = el('div');
  const head = card(t('ecu.title'), '🔧');
  head.appendChild(el('div', 'muted mb', t('ecu.subtitle')));
  const f = el('div', 'form-row cols-4');
  const q = document.createElement('input');
  q.id = 'ecuSearch'; q.placeholder = t('ecu.search');
  const mfr = document.createElement('select');
  mfr.innerHTML = ECU_MFRS.map(m => `<option value="${m === 'All' ? '' : m}">${m === 'All' ? t('common.all') : m}</option>`).join('');
  const arch = document.createElement('select');
  arch.innerHTML = `<option value="">${t('common.all')} ${t('ecu.architecture')}</option>` +
    [...new Set(ECU_DB.map(e => e.arch))].map(a => `<option value="${esc(a)}">${esc(a)}</option>`).join('');
  const fuel = document.createElement('select');
  fuel.innerHTML = `<option value="">${t('common.all')} ${t('ecu.fuel')}</option>` +
    [...new Set(ECU_DB.map(e => e.fuel).filter(Boolean))].map(f => `<option value="${esc(f)}">${esc(f)}</option>`).join('');
  // preset search from command palette
  const presetQ = BF.store.get('ecuSearchPreset', '');
  if (presetQ) { q.value = presetQ; BF.store.set('ecuSearchPreset', ''); }
  const qr = el('div'); qr.appendChild(q);
  const mr = el('div'); mr.appendChild(mfr);
  const ar = el('div'); ar.appendChild(arch);
  const fr = el('div'); fr.appendChild(fuel);
  f.appendChild(qr); f.appendChild(mr); f.appendChild(ar); f.appendChild(fr);
  head.appendChild(f);
  const cnt = el('div', 'muted mb'); cnt.id = 'ecuCount';
  head.appendChild(cnt);
  const stats = el('div', 'flex gap8 wrap mb');
  const fuelCounts = {};
  ECU_DB.forEach(e => { if (e.fuel) fuelCounts[e.fuel] = (fuelCounts[e.fuel] || 0) + 1; });
  const secCounts = {};
  ECU_DB.forEach(e => { const s = (e.sec || '').split('+')[0]; secCounts[s] = (secCounts[s] || 0) + 1; });
  stats.innerHTML =
    `<span class="badge blue">${ECU_DB.length} ${t('ecu.found')}</span>` +
    Object.entries(fuelCounts).map(([f, n]) =>
      `<span class="badge ${f === 'EV' ? 'purple' : f === 'Diesel' ? 'orange' : 'green'}">${n} ${esc(f)}</span>`).join('') +
    `<span class="badge yellow">${secCounts['Secure boot'] || 0} Secure boot</span>` +
    `<span class="badge gray">${ECU_MFRS.length - 1} ${t('ecu.makers') || 'makers'}</span>`;
  head.appendChild(stats);
  const expBtn = el('button', 'btn sm', `📥 ${t('common.export')}`);
  expBtn.onclick = () => {
    const rows = ECU_DB.map(e => [e.mfr, e.name, e.arch, e.flash, e.eeprom, e.fuel || '', e.yrs || '', e.sec || '', e.cars, e.read, e.write, (e.proto || []).join('+')]);
    downloadCSV('ecu_database.csv', ['Manufacturer','Name','Architecture','Flash','EEPROM','Fuel','Years','Security','Vehicles','Read','Write','Protocols'], rows);
    toast(t('toast.exported'));
  };
  head.appendChild(expBtn);

  // OBD auto-detect: pull VIN/HW/SW from the selected vehicle & filter to its ECU
  const obdBtn = el('button', 'btn sm', `🔌 ${t('ecu.autoDetect') || 'Auto-detect'}`);
  obdBtn.onclick = () => {
    const v = BF.vehicle();
    if (!v) { toast(t('veh.none') || 'Select a vehicle first', 2500); return; }
    const ecu = resolveEcu(v);
    if (!ecu) { q.value = v.ecu || ''; mfr.value = ''; arch.value = ''; fuel.value = ''; render(); toast(t('ecu.noMatch') || 'No ECU match for this vehicle', 3000); return; }
    q.value = ecu.name; mfr.value = ecu.mfr; arch.value = ecu.arch; fuel.value = ecu.fuel || '';
    render();
    toast(`${ecu.mfr} ${ecu.name}`);
  };
  head.appendChild(obdBtn);

  // compare mode toggle
  let compareMode = false;
  const cmpSet = new Set();
  const cmpBtn = el('button', 'btn sm', `⚖ ${t('ecu.compare') || 'Compare'}`);
  cmpBtn.onclick = () => {
    compareMode = !compareMode;
    cmpBtn.className = 'btn sm' + (compareMode ? ' primary' : '');
    if (!compareMode) { cmpSet.clear(); }
    render();
    if (compareMode && cmpSet.size >= 2) openCompare();
  };
  head.appendChild(cmpBtn);
  wrap.appendChild(head);

  const listCard = card('', '📋'); listCard.id = 'ecuList';
  wrap.appendChild(listCard);

  // VAG module address map (AutoScan-style)
  const vagCard = card(t('ecu.vagMap') + ` (${VAG_MODULES.length})`, '🗺️');
  vagCard.innerHTML = `<div class="muted mb" style="font-size:12px">${t('ecu.vagMapDesc')}</div>`;
  const vagQ = document.createElement('input');
  vagQ.placeholder = `${t('ecu.search')} ${t('ecu.module').toLowerCase()}...`;
  vagQ.style.marginBottom = '8px';
  vagCard.appendChild(vagQ);
  const vagBody = el('div'); vagCard.appendChild(vagBody);
  const vagRows = VAG_MODULES.map(m =>
    [`<span class="mono badge orange">${m.addr}</span>`, `<b>${esc(m.name)}</b>`, `<span class="muted">${esc(m.sys)}</span>`]);
  function renderVag() {
    const s = vagQ.value.trim().toLowerCase();
    const rows = s ? vagRows.filter(r => (r[0] + ' ' + r[1] + ' ' + r[2]).toLowerCase().includes(s)) : vagRows;
    vagBody.innerHTML = '';
    if (!rows.length) { vagBody.innerHTML = `<div class="muted">${t('dtc.noResults')}</div>`; return; }
    vagBody.appendChild(table([t('ecu.addr'), t('ecu.module'), t('ecu.system')], rows));
  }
  vagQ.oninput = renderVag;
  renderVag();
  wrap.appendChild(vagCard);
  root.appendChild(wrap);

  function render() {
    const query = q.value.trim().toLowerCase();
    const fm = mfr.value, fa = arch.value, ff = fuel.value;
    const res = ECU_DB.filter(e => {
      if (fm && e.mfr !== fm) return false;
      if (fa && e.arch !== fa) return false;
      if (ff && e.fuel !== ff) return false;
      if (query) {
        const x = ecuX(e);
        const hay = (e.name + ' ' + e.mfr + ' ' + e.cars + ' ' + e.arch + ' ' +
          x.pn.join(' ') + ' ' + x.hw + ' ' + x.sw + ' ' +
          x.faults.map(f => f.code + ' ' + f.issue).join(' ') + ' ' + x.immo.ver).toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });
    document.getElementById('ecuCount').textContent = `${res.length} / ${ECU_DB.length} ${t('ecu.found')}`;
    const c = document.getElementById('ecuList');
    c.innerHTML = `<h3><span class="ico">🔧</span>${t('ecu.title')}</h3>`;
    if (!res.length) { c.innerHTML += `<div class="muted">${t('dtc.noResults')}</div>`; return; }
    res.forEach(e => {
      const d = el('div', 'card mb');
      d.style.padding = '12px 14px';
      d.innerHTML = `
        <div class="flex between center">
          <div><b style="font-size:15px">${esc(e.mfr)} ${esc(e.name)}</b>
            <span class="badge blue">${esc(e.arch)}</span>
            ${e.fuel ? `<span class="badge ${e.fuel === 'EV' ? 'purple' : e.fuel === 'Diesel' ? 'orange' : 'green'}">${esc(e.fuel)}</span>` : ''}
            ${e.yrs ? `<span class="badge gray">${esc(e.yrs)}</span>` : ''}</div>
          <span class="flex gap4" style="align-items:center">
            ${compareMode ? `<input type="checkbox" class="cmp-cb" data-cmp="${esc(e.name)}" ${cmpSet.has(e.name) ? 'checked' : ''} style="width:auto">` : ''}
            <span class="badge orange">${esc(e.flash)}</span>
            <button class="btn sm" data-ecp="${esc(e.name)}" title="${t('common.copy') || 'Copy'}">📋</button>
            <button class="btn sm" data-ecd="${esc(e.name)}" title="${t('ecu.details') || 'Details'}">🔍</button>
          </span>
        </div>
        <div class="muted" style="font-size:12px;margin-top:6px">🚗 ${esc(e.cars)}</div>
        ${(() => {
          const users = VEHICLE_DB.vehicles.filter(v => { const m = matchEcu(v.ecu); return m && m.name === e.name && m.mfr === e.mfr; });
          return users.length ? `<div class="muted" style="font-size:11px;margin-top:3px">${users.length} ${t('ecu.usedBy') || 'vehicles in DB'}: ${users.slice(0,4).map(v=>esc(v.make+' '+v.model)).join(', ')}${users.length>4?'…':''}</div>` : '';
        })()}
        <div class="flex gap8 wrap mt" style="font-size:11px">
          <span class="badge green">📥 ${esc(e.read)}</span>
          <span class="badge red">📤 ${esc(e.write)}</span>
          ${(e.proto || []).map(p => `<span class="badge purple">${esc(p)}</span>`).join('')}
          ${e.sec ? `<span class="badge yellow">🔐 ${esc(e.sec)}</span>` : ''}
        </div>
        <div class="muted mono" style="font-size:11px;margin-top:6px">EEPROM: ${esc(e.eeprom)}</div>`;
      c.appendChild(d);
      const cpBtn = d.querySelector('[data-ecp]');
      if (cpBtn) cpBtn.onclick = () => {
        const txt = cpBtn.dataset.ecp;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(txt).then(() => toast(t('common.copied'))).catch(() => {});
        }
      };
      const dtBtn = d.querySelector('[data-ecd]');
      if (dtBtn) dtBtn.onclick = () => {
        const ec = ECU_DB.find(x => x.name === dtBtn.dataset.ecd && x.mfr === e.mfr);
        if (ec) openEcuDetail(ec);
      };
      const cmpCb = d.querySelector('.cmp-cb');
      if (cmpCb) cmpCb.onchange = () => {
        if (cmpCb.checked) { cmpSet.add(cmpCb.dataset.cmp); if (cmpSet.size >= 2) openCompare(); }
        else cmpSet.delete(cmpCb.dataset.cmp);
      };
    });
  }

  function openEcuDetail(e) {
    BFApp.closeModal();
    const x = ecuX(e);
    const ov = el('div', 'modal-overlay');
    const sec = (title, ico, inner) =>
      `<div style="margin-bottom:14px"><h4 style="margin:0 0 6px"><span class="ico">${ico}</span>${esc(title)}</h4>${inner}</div>`;
    const kv = rows => `<table class="table" style="font-size:12px"><tbody>${rows.map(([k, v]) =>
      `<tr><td class="muted" style="width:130px">${esc(k)}</td><td>${v}</td></tr>`).join('')}</tbody></table>`;
    const noteKey = 'ecuNote_' + e.mfr + '_' + e.name;
    const savedNote = BF.store.get(noteKey, '');

    ov.innerHTML = `<div class="modal" style="max-width:760px;max-height:85vh;overflow-y:auto">
      <div class="flex between center mb">
        <div><b style="font-size:17px">${esc(e.mfr)} ${esc(e.name)}</b>
          <span class="badge blue">${esc(e.arch)}</span>
          ${e.fuel ? `<span class="badge ${e.fuel === 'EV' ? 'purple' : e.fuel === 'Diesel' ? 'orange' : 'green'}">${esc(e.fuel)}</span>` : ''}
          <span class="badge orange">${esc(e.flash)}</span></div>
        <button class="btn sm" id="ecdX">✕</button></div>
      <div id="ecdBody"></div></div>`;
    document.body.appendChild(ov);
    ov.querySelector('#ecdX').onclick = () => ov.remove();
    ov.onclick = ev => { if (ev.target === ov) ov.remove(); };
    const body = ov.querySelector('#ecdBody');

    /* 1 — part numbers & IDs */
    body.innerHTML += sec(t('ecu.sec.ids') || 'Part Numbers & IDs', '🔢', kv([
      ['HW Number', `<span class="mono">${esc(x.hw)}</span>`],
      ['SW Number', `<span class="mono">${esc(x.sw)}</span>`],
      ['Part Numbers', x.pn.map(p => `<span class="badge blue mono" style="margin:1px">${esc(p)}</span>`).join(' ')],
      ['Years', esc(e.yrs || '—')], ['Vehicles', esc(e.cars)],
    ]));

    /* 2 — security detail */
    body.innerHTML += sec(t('ecu.sec.security') || 'Security & Protection', '🔐', kv([
      ['TPROT', esc(x.tprot)],
      ['Immobilizer', `<b>${esc(x.immo.ver)}</b> — ${x.immo.ops.map(o => `<span class="badge ${o === 'Virgin' ? 'green' : 'yellow'}" style="margin:1px">${esc(o)}</span>`).join(' ')}`],
      ['Flash', `<span class="badge green">${esc(e.read)}</span>`],
      ['Write', `<span class="badge red">${esc(e.write)}</span>`],
    ]));

    /* 3 — common faults (DTC lookup) */
    body.innerHTML += sec(t('ecu.sec.faults') || 'Common Faults & Diagnostics', '⚠️',
      `<table class="table" style="font-size:12px"><thead><tr><th>Code</th><th>${t('ecu.faultIssue') || 'Issue'}</th><th>${t('ecu.faultCause') || 'Likely cause'}</th></tr></thead><tbody>` +
      x.faults.map(f => `<tr><td class="mono"><b>${esc(f.code)}</b></td><td>${esc(f.issue)}</td><td class="muted">${esc(f.cause)}</td></tr>`).join('') +
      `</tbody></table>`);

    /* 4 — solutions & safe limits */
    const sol = x.sol;
    body.innerHTML += sec(t('ecu.sec.solutions') || 'Files, Patches & Safe Limits', '🛠️',
      `<div class="flex gap8 wrap mb">` +
      [['DPF', sol.dpf], ['EGR', sol.egr], ['AdBlue/SCR', sol.adblue], ['Lambda Off', sol.lambda],
       ['Stage 1', sol.st1], ['Stage 2', sol.st2]].map(([n, ok]) =>
        `<span class="badge ${ok ? 'green' : 'gray'}">${ok ? '✓' : '✗'} ${n}</span>`).join('') +
      `</div><div class="muted" style="font-size:12px">${esc(sol.safe)}</div>` +
      `<div class="mt"><b style="font-size:12px">${t('ecu.sec.stock') || 'Stock files'}:</b> ` +
      x.files.map(f => `<button class="btn sm" data-file="${esc(f.n)}|${esc(f.s)}">⬇ ${esc(f.n)} <span class="muted">${esc(f.s)}</span></button>`).join(' ') + `</div>`);
    body.querySelectorAll('[data-file]').forEach(b => b.onclick = () => {
      const [n, s] = b.dataset.file.split('|');
      // deterministic pseudo-dump sized from label
      const mb = parseFloat(s) || 4;
      const size = Math.min(2 * 1024 * 1024, Math.max(4096, Math.round(mb * 512 * 1024 / (s.includes('MB') ? 1 : 64))));
      const buf = new Uint8Array(size);
      for (let i = 0; i < 64; i++) buf[i] = (ecuHash(n + i) || '0').charCodeAt(0) & 0xFF;
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([buf])); a.download = n; a.click();
      toast(t('toast.exported'));
    });

    /* 5 — hardware documentation */
    body.innerHTML += sec(t('ecu.sec.hw') || 'Hardware & PCB', '🔌',
      `<div class="grid" style="grid-template-columns:1fr 1fr;gap:10px">` +
      `<div>${ecuPinoutSVG(e)}<div class="muted" style="font-size:10px;margin-top:4px">${t('ecu.pinoutNote') || 'Pinout — typical layout, verify against schematic'}</div></div>` +
      `<div><b style="font-size:12px">${t('ecu.boot') || 'Boot points'}</b><ul style="font-size:11px;margin:4px 0 10px;padding-left:16px">` +
      x.boot.map(b => `<li>${esc(b)}</li>`).join('') + `</ul>` +
      `<b style="font-size:12px">${t('ecu.ics') || 'Key ICs'}</b><ul style="font-size:11px;margin:4px 0;padding-left:16px">` +
      x.ics.map(ic => `<li>${esc(ic)}</li>`).join('') + `</ul></div></div>`);

    /* 6 — service notes */
    body.innerHTML += sec(t('ecu.sec.notes') || 'Service Notes', '📝',
      `<textarea id="ecdNote" rows="3" style="width:100%;background:var(--bg2);border:1px solid var(--border);border-radius:8px;color:var(--fg);padding:8px;font-size:12px" placeholder="${esc(t('ecu.notePh') || 'e.g. Read OK on bench with XYZ cable — keep voltage >13.5V')}">${esc(savedNote)}</textarea>` +
      `<div class="flex gap8 mt"><button class="btn sm" id="ecdSave">💾 ${t('common.save') || 'Save'}</button>` +
      `<button class="btn sm" id="ecdPrint">🖨 ${t('ecu.printCard') || 'Print card'}</button></div>`);
    body.querySelector('#ecdSave').onclick = () => {
      BF.store.set(noteKey, body.querySelector('#ecdNote').value);
      toast(t('toast.saved'));
    };
    body.querySelector('#ecdPrint').onclick = () => printEcuCard(e, x);
  }

  function printEcuCard(e, x) {
    BFApp.closeModal();
    const old = document.getElementById('ecuPrintDoc');
    if (old) old.remove();
    const d = el('div'); d.id = 'ecuPrintDoc';
    d.style.cssText = 'display:none';
    d.innerHTML = `<div style="font-family:sans-serif;padding:20px">
      <h2>${esc(e.mfr)} ${esc(e.name)}</h2>
      <p>${esc(e.arch)} · ${esc(e.flash)} / ${esc(e.eeprom)} · ${esc(e.fuel || '')} · ${esc(e.yrs || '')}</p>
      <h3>Part Numbers</h3><p>${x.pn.map(p => `<code>${esc(p)}</code>`).join(' ')}</p>
      <p>HW: <code>${esc(x.hw)}</code> · SW: <code>${esc(x.sw)}</code> · ${esc(x.tprot)}</p>
      <h3>Security</h3><p>${esc(x.immo.ver)} — ${x.immo.ops.join(', ')}</p>
      <h3>Solutions</h3><p>${esc(x.sol.safe)} — ${Object.entries(x.sol).filter(([k]) => k !== 'safe').map(([k, v]) => `${k}:${v ? 'Y' : 'N'}`).join(' · ')}</p>
      <h3>Files</h3><p>${x.files.map(f => `${f.n} (${f.s})`).join('<br>')}</p>
      <h3>Hardware</h3><p>Boot: ${x.boot.join(' · ')}<br>ICs: ${x.ics.join(' · ')}</p>
      <h3>Common Faults</h3><table border="1" cellpadding="4" style="border-collapse:collapse"><tr><th>Code</th><th>Issue</th><th>Cause</th></tr>${x.faults.map(f => `<tr><td>${esc(f.code)}</td><td>${esc(f.issue)}</td><td>${esc(f.cause)}</td></tr>`).join('')}</table>
      <p style="margin-top:14px;color:#666">Bunyan ECU Suite — ${new Date().toLocaleString()}</p></div>`;
    document.body.appendChild(d);
    document.body.classList.add('printing-ecu');
    window.print();
    setTimeout(() => { d.remove(); document.body.classList.remove('printing-ecu'); }, 500);
  }

  function openCompare() {
    if (cmpSet.size < 2) return;
    BFApp.closeModal();
    const items = [...cmpSet].map(n => ECU_DB.find(e => e.name === n)).filter(Boolean);
    const ov = el('div', 'modal-overlay');
    const rows = [
      ['Manufacturer', e => esc(e.mfr)], ['Architecture', e => esc(e.arch)],
      ['Fuel', e => esc(e.fuel || '—')], ['Years', e => esc(e.yrs || '—')],
      ['Flash', e => esc(e.flash)], ['EEPROM', e => esc(e.eeprom)],
      ['Protocols', e => (e.proto || []).map(p => `<span class="badge purple">${esc(p)}</span>`).join(' ')],
      ['Security', e => esc(e.sec || '—')], ['TPROT', e => esc(ecuX(e).tprot)],
      ['Immo', e => esc(ecuX(e).immo.ver)], ['Read', e => `<span class="badge green">${esc(e.read)}</span>`],
      ['Write', e => `<span class="badge red">${esc(e.write)}</span>`],
      ['Vehicles', e => esc(e.cars)],
    ];
    ov.innerHTML = `<div class="modal" style="max-width:820px;max-height:85vh;overflow:auto">
      <div class="flex between center mb"><b style="font-size:15px">⚖ ${t('ecu.compare') || 'Compare ECUs'}</b>
      <button class="btn sm" id="cmpX">✕</button></div>
      <table class="table" style="font-size:12px"><thead><tr><th></th>${items.map(e => `<th><b>${esc(e.name)}</b></th>`).join('')}</tr></thead>
      <tbody>${rows.map(([lbl, fn]) => `<tr><td class="muted">${esc(lbl)}</td>${items.map(e => `<td>${fn(e)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    document.body.appendChild(ov);
    ov.querySelector('#cmpX').onclick = () => ov.remove();
    ov.onclick = ev => { if (ev.target === ov) ov.remove(); };
  }

  q.oninput = render; mfr.onchange = render; arch.onchange = render; fuel.onchange = render;
  render();
}
