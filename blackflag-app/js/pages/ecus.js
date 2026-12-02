/* ============ ECU Processor Database ============ */
const ECU_DB = [
  // Bosch MED17 family
  { mfr: 'Bosch', name: 'MED17.1', arch: 'TriCore TC1766', flash: '2 MB', eeprom: '4 KB', proto: ['CAN','KWP2000'],
    cars: 'VW Golf Mk7, Audi A3, Seat Leon', read: 'Bench/OBD', write: 'Boot mode' },
  { mfr: 'Bosch', name: 'MED17.2', arch: 'TriCore TC1767', flash: '2 MB', eeprom: '4 KB', proto: ['CAN','UDS'],
    cars: 'Ford F-150, Focus RS, Ford EcoBoost', read: 'OBD/Bench', write: 'Boot + OBD' },
  { mfr: 'Bosch', name: 'MED17.5.5', arch: 'TriCore TC1796', flash: '4 MB', eeprom: '8 KB', proto: ['CAN','UDS'],
    cars: 'VW Tiguan, Audi Q5', read: 'OBD/Bench', write: 'Boot mode' },
  { mfr: 'Bosch', name: 'MED17.8.3', arch: 'TriCore TC1797', flash: '4 MB', eeprom: '8 KB', proto: ['CAN-FD','UDS'],
    cars: 'Mustang Mach-E, EV platforms', read: 'DoIP/CAN-FD', write: 'Secure boot' },
  // Bosch EDC17 (diesel)
  { mfr: 'Bosch', name: 'EDC17CP14', arch: 'TriCore TC1766', flash: '2 MB', eeprom: '4 KB', proto: ['CAN','UDS'],
    cars: 'VW TDI, Audi diesel', read: 'OBD/Bench', write: 'Bench required' },
  { mfr: 'Bosch', name: 'EDC17CP24', arch: 'TriCore TC1796', flash: '4 MB', eeprom: '8 KB', proto: ['CAN','UDS'],
    cars: 'BMW diesel, Mercedes diesel', read: 'OBD/Bench', write: 'Bench required' },
  { mfr: 'Bosch', name: 'EDC17CP54', arch: 'TriCore TC1796', flash: '4 MB', eeprom: '8 KB', proto: ['CAN-FD','UDS'],
    cars: 'BMW B47/B57 diesel', read: 'DoIP', write: 'Bench required' },
  { mfr: 'Bosch', name: 'EDC17CP65', arch: 'TriCore TC1797', flash: '8 MB', eeprom: '16 KB', proto: ['CAN-FD','UDS'],
    cars: 'Ford Ranger diesel, VW TDI latest', read: 'DoIP', write: 'Bench required' },
  { mfr: 'Bosch', name: 'EDC17C55', arch: 'TriCore TC1796', flash: '4 MB', eeprom: '8 KB', proto: ['CAN','UDS'],
    cars: 'Toyota diesel (Puma)', read: 'OBD/Bench', write: 'Bench required' },
  // Delphi / Aptiv
  { mfr: 'Delphi', name: 'MT22', arch: 'PowerPC MPC5566', flash: '2 MB', eeprom: '2 KB', proto: ['GMLAN','CAN'],
    cars: 'GM Global A, older Cobalt', read: 'OBD/GMLAN', write: 'Bench' },
  { mfr: 'Delphi', name: 'MT35', arch: 'PowerPC MPC5674F', flash: '2 MB', eeprom: '4 KB', proto: ['GMLAN','CAN'],
    cars: 'Camaro, Corvette C7', read: 'GMLAN', write: 'Bench' },
  { mfr: 'Delphi', name: 'MT54', arch: 'PowerPC MPC5777C', flash: '4 MB', eeprom: '8 KB', proto: ['GMLAN','CAN-FD'],
    cars: 'Silverado 2019+, Tahoe', read: 'GMLAN', write: 'Bench' },
  { mfr: 'Delphi', name: 'MT56.1', arch: 'PowerPC MPC5777C', flash: '4 MB', eeprom: '8 KB', proto: ['GMLAN','CAN'],
    cars: 'Colorado, Sierra 2020+', read: 'GMLAN', write: 'Bench' },
  { mfr: 'Delphi', name: 'MT58', arch: 'RH850', flash: '8 MB', eeprom: '8 KB', proto: ['GMLAN','CAN-FD'],
    cars: 'Cadillac CT5, new GM', read: 'DoIP', write: 'Bench required' },
  { mfr: 'Delphi', name: 'E39A', arch: 'PowerPC MPC5566', flash: '2 MB', eeprom: '2 KB', proto: ['GMLAN'],
    cars: 'Silverado 2014-2018', read: 'GMLAN', write: 'Bench' },
  { mfr: 'Delphi', name: 'E92', arch: 'PowerPC MPC5674F', flash: '2 MB', eeprom: '4 KB', proto: ['GMLAN','CAN'],
    cars: 'Camaro 2016+', read: 'GMLAN', write: 'Bench' },
  { mfr: 'Delphi', name: 'E98', arch: 'PowerPC MPC5777C', flash: '4 MB', eeprom: '8 KB', proto: ['GMLAN'],
    cars: 'Corvette C8, Camaro ZL1', read: 'GMLAN', write: 'Bench' },
  // Continental / Siemens
  { mfr: 'Continental', name: 'SIM2', arch: 'TriCore TC1796', flash: '4 MB', eeprom: '8 KB', proto: ['CAN','UDS'],
    cars: 'VW Amarok, older platforms', read: 'OBD/Bench', write: 'Bench' },
  { mfr: 'Continental', name: 'MPC5748G', arch: 'PowerPC e200z7', flash: '6 MB', eeprom: '64 KB', proto: ['CAN-FD','UDS'],
    cars: 'Mustang Mach-E, F-150 Lightning', read: 'DoIP', write: 'Bench required' },
  // Denso
  { mfr: 'Denso', name: 'Gen3', arch: 'SH72544R', flash: '2 MB', eeprom: '2 KB', proto: ['CAN','UDS'],
    cars: 'Toyota/Lexus petrol', read: 'OBD/Techstream', write: 'Bench' },
  { mfr: 'Denso', name: 'Gen4', arch: 'RH850/F1L', flash: '4 MB', eeprom: '4 KB', proto: ['CAN-FD','UDS'],
    cars: 'Toyota 2020+', read: 'DoIP', write: 'Bench required' },
  { mfr: 'Denso', name: 'SH725xx', arch: 'SuperH SH72544', flash: '1 MB', eeprom: '2 KB', proto: ['CAN','UDS'],
    cars: 'Nissan/Infiniti', read: 'Consult/CAN', write: 'Bench' },
  // Marelli / Magneti
  { mfr: 'Marelli', name: '8GR', arch: 'TriCore TC1797', flash: '4 MB', eeprom: '8 KB', proto: ['CAN','UDS'],
    cars: 'Fiat, Alfa Romeo, Jeep', read: 'OBD/Bench', write: 'Bench' },
  { mfr: 'Marelli', name: 'MJD6', arch: 'PowerPC MPC5777', flash: '4 MB', eeprom: '8 KB', proto: ['CAN-FD','UDS'],
    cars: 'Stellantis latest', read: 'DoIP', write: 'Bench required' },
  // Honda/Acura
  { mfr: 'Honda', name: 'Keihin', arch: 'SH7058/SH725', flash: '1-2 MB', eeprom: '2 KB', proto: ['CAN','KWP'],
    cars: 'Civic, Accord, CR-V', read: 'HDS/OBD', write: 'Bench' },
  // Hyundai/Kia
  { mfr: 'Hyundai/Kia', name: 'ME17.9.21', arch: 'TriCore TC1796', flash: '4 MB', eeprom: '8 KB', proto: ['CAN','UDS'],
    cars: 'Elantra, Tucson, Sportage', read: 'GDS/OBD', write: 'Boot mode' },
];

const ECU_MFRS = ['All', ...new Set(ECU_DB.map(e => e.mfr))];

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
  const f = el('div', 'form-row cols-3');
  const q = document.createElement('input');
  q.id = 'ecuSearch'; q.placeholder = t('ecu.search');
  const mfr = document.createElement('select');
  mfr.innerHTML = ECU_MFRS.map(m => `<option value="${m === 'All' ? '' : m}">${m === 'All' ? t('common.all') : m}</option>`).join('');
  const arch = document.createElement('select');
  arch.innerHTML = `<option value="">${t('common.all')} ${t('ecu.architecture')}</option>` +
    [...new Set(ECU_DB.map(e => e.arch))].map(a => `<option value="${esc(a)}">${esc(a)}</option>`).join('');
  const qr = el('div'); qr.appendChild(q);
  const mr = el('div'); mr.appendChild(mfr);
  const ar = el('div'); ar.appendChild(arch);
  f.appendChild(qr); f.appendChild(mr); f.appendChild(ar);
  head.appendChild(f);
  const cnt = el('div', 'muted mb'); cnt.id = 'ecuCount';
  head.appendChild(cnt);
  wrap.appendChild(head);

  const listCard = card('', '📋'); listCard.id = 'ecuList';
  wrap.appendChild(listCard);

  // VAG module address map (AutoScan-style)
  const vagCard = card(t('ecu.vagMap') + ` (${VAG_MODULES.length})`, '🗺️');
  vagCard.innerHTML = `<div class="muted mb" style="font-size:12px">${t('ecu.vagMapDesc')}</div>`;
  vagCard.appendChild(table(
    [t('ecu.addr'), t('ecu.module'), t('ecu.system')],
    VAG_MODULES.map(m => [`<span class="mono badge orange">${m.addr}</span>`, `<b>${esc(m.name)}</b>`, `<span class="muted">${esc(m.sys)}</span>`])
  ));
  wrap.appendChild(vagCard);
  root.appendChild(wrap);

  function render() {
    const query = q.value.trim().toLowerCase();
    const fm = mfr.value, fa = arch.value;
    const res = ECU_DB.filter(e => {
      if (fm && e.mfr !== fm) return false;
      if (fa && e.arch !== fa) return false;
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
            <span class="badge blue">${esc(e.arch)}</span></div>
          <span class="badge orange">${esc(e.flash)}</span>
        </div>
        <div class="muted" style="font-size:12px;margin-top:6px">🚗 ${esc(e.cars)}</div>
        <div class="flex gap8 wrap mt" style="font-size:11px">
          <span class="badge green">📥 ${esc(e.read)}</span>
          <span class="badge red">📤 ${esc(e.write)}</span>
          ${(e.proto || []).map(p => `<span class="badge purple">${esc(p)}</span>`).join('')}
        </div>
        <div class="muted mono" style="font-size:11px;margin-top:6px">EEPROM: ${esc(e.eeprom)}</div>`;
      c.appendChild(d);
    });
  }

  q.oninput = render; mfr.onchange = render; arch.onchange = render;
  render();
}
