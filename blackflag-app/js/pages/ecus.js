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
      if (query && !((e.name + ' ' + e.mfr + ' ' + e.cars + ' ' + e.arch).toLowerCase().includes(query))) return false;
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
            <span class="badge orange">${esc(e.flash)}</span>
            <button class="btn sm" data-ecp="${esc(e.name)}" title="${t('common.copy') || 'Copy'}">📋</button>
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
    });
  }

  q.oninput = render; mfr.onchange = render; arch.onchange = render; fuel.onchange = render;
  render();
}
