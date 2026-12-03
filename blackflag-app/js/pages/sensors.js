/* ============ Sensor Reference Library ============ */
const SENSOR_DB = [
  { cat:'engine', name:'Engine Coolant Temp (ECT)', sig:'ECT', unit:'°C', range:'-40..130', norm:'80-95 hot / 90 target', pin:'2-wire', test:'Resistance vs temp table' },
  { cat:'engine', name:'Intake Air Temp (IAT)', sig:'IAT', unit:'°C', range:'-40..120', norm:'ambient ±5', pin:'2-wire', test:'Resistance vs temp' },
  { cat:'engine', name:'Manifold Absolute Pressure (MAP)', sig:'MAP', unit:'kPa', range:'10..250', norm:'~30 idle / ~100+ boost', pin:'3-wire', test:'Voltage 0.5-4.5V vs vacuum' },
  { cat:'engine', name:'Mass Air Flow (MAF)', sig:'MAF', unit:'g/s', range:'0..300', norm:'~2-5 idle / 80-200 WOT', pin:'4-wire', test:'Frequency/voltage output' },
  { cat:'engine', name:'Throttle Position (TPS)', sig:'TPS', unit:'%', range:'0..100', norm:'0 closed / 100 open', pin:'3-wire', test:'Two potentiometers track' },
  { cat:'engine', name:'Crankshaft Position (CKP)', sig:'CKP', unit:'rpm', range:'0..7000', norm:'matches RPM', pin:'2-wire', test:'AC voltage ~0.5-2V' },
  { cat:'engine', name:'Camshaft Position (CMP)', sig:'CMP', unit:'', range:'', norm:'sync signal', pin:'3-wire', test:'Hall/optical square wave' },
  { cat:'engine', name:'Knock Sensor', sig:'KS', unit:'mV', range:'-100..100', norm:'<50 idle', pin:'2-wire', test:'AC mV while tapping' },
  { cat:'engine', name:'Oil Pressure', sig:'OPS', unit:'bar', range:'0..10', norm:'2-5 hot idle / 4-7 WOT', pin:'1-wire', test:'Sender resistance' },
  { cat:'engine', name:'Fuel Rail Pressure', sig:'FRP', unit:'bar', range:'0..2000', norm:'350-400 port inj / 100-200 direct', pin:'3-wire', test:'0.5-4.5V analog' },
  { cat:'exhaust', name:'O2 Sensor (Upstream)', sig:'O2S1', unit:'V', range:'0..1.3', norm:'0.1-0.9 oscillating', pin:'4-wire', test:'Heater + signal voltage' },
  { cat:'exhaust', name:'O2 Sensor (Downstream)', sig:'O2S2', unit:'V', range:'0..1.3', norm:'~0.6-0.8 steady', pin:'4-wire', test:'Compare to upstream' },
  { cat:'exhaust', name:'Wideband O2 (Lambda)', sig:'AFR', unit:'λ', range:'0.7..1.3', norm:'1.00 stoich / 0.80 WOT', pin:'5-6 wire', test:'Pump current + Nernst' },
  { cat:'exhaust', name:'Exhaust Gas Temp (EGT)', sig:'EGT', unit:'°C', range:'0..1000', norm:'500-800 gasoline / 200-500 diesel', pin:'2-wire', test:'Thermocouple mV' },
  { cat:'emissions', name:'EVAP Pressure Sensor', sig:'EVAP', unit:'kPa', range:'-25..25', norm:'~0 sealed', pin:'3-wire', test:'Voltage vs vacuum' },
  { cat:'emissions', name:'Purge Flow Sensor', sig:'PFS', unit:'%', range:'0..100', norm:'0 closed', pin:'2-wire', test:'Duty cycle' },
  { cat:'electrical', name:'Battery Voltage', sig:'VBAT', unit:'V', range:'9..16', norm:'12.4-12.7 parked / 13.8-14.4 running', pin:'B+', test:'Multimeter' },
  { cat:'electrical', name:'Alternator Output', sig:'GEN', unit:'V', range:'0..20', norm:'13.8-14.4 @20°C', pin:'B+', test:'Load test' },
  { cat:'electrical', name:'System Voltage (OBD)', sig:'VSS', unit:'V', range:'0..20', norm:'matches battery', pin:'Mode 01 PID 42', test:'Compare to meter' },
  { cat:'electrical', name:'Sensor Supply 5V', sig:'VREF', unit:'V', range:'4.8..5.2', norm:'5.0 ±0.1', pin:'varies', test:'Key on, engine off' },
  { cat:'electrical', name:'Sensor Ground', sig:'SIGRTN', unit:'mV', range:'0..0.1', norm:'<50mV drop', pin:'varies', test:'Voltage drop test' },
  { cat:'transmission', name:'Transmission Input Speed', sig:'IN_SPEED', unit:'rpm', range:'0..7000', norm:'matches engine in gear', pin:'2-wire', test:'Hall sensor' },
  { cat:'transmission', name:'Transmission Output Speed', sig:'OUT_SPEED', unit:'rpm', range:'0..7000', norm:'ratio × input', pin:'2-wire', test:'Magnetic pickup' },
  { cat:'transmission', name:'Transmission Temp', sig:'TFT', unit:'°C', range:'-40..150', norm:'80-110 normal', pin:'2-wire', test:'Resistance table' },
  { cat:'transmission', name:'Line Pressure', sig:'LP', unit:'bar', range:'0..20', norm:'varies by gear', pin:'3-wire', test:'Pressure sender' },
  { cat:'transmission', name:'Throttle Position (TCM)', sig:'TPS_TCM', unit:'%', range:'0..100', norm:'sync with ECM', pin:'2-wire', test:'Compare ECM vs TCM' },
  { cat:'chassis', name:'Wheel Speed FL', sig:'WSS_FL', unit:'km/h', range:'0..300', norm:'matches vehicle speed', pin:'2-wire', test:'AC freq vs speed' },
  { cat:'chassis', name:'Wheel Speed FR', sig:'WSS_FR', unit:'km/h', range:'0..300', norm:'matches FL ±5%', pin:'2-wire', test:'Compare L/R' },
  { cat:'chassis', name:'Wheel Speed RL', sig:'WSS_RL', unit:'km/h', range:'0..300', norm:'matches vehicle speed', pin:'2-wire', test:'AC freq' },
  { cat:'chassis', name:'Wheel Speed RR', sig:'WSS_RR', unit:'km/h', range:'0..300', norm:'matches RL ±5%', pin:'2-wire', test:'Compare L/R' },
  { cat:'chassis', name:'Steering Angle', sig:'SAS', unit:'°', range:'-900..900', norm:'0 centered', pin:'3-wire', test:'0.5-4.5V range' },
  { cat:'chassis', name:'Yaw Rate', sig:'YAW', unit:'°/s', range:'-100..100', norm:'0 straight', pin:'4-wire', test:'Rate gyro' },
  { cat:'chassis', name:'Lateral Accel', sig:'LAT_G', unit:'g', range:'-2..2', norm:'0 straight', pin:'4-wire', test:'MEMS sensor' },
  { cat:'hv', name:'HV Battery Voltage', sig:'HV_V', unit:'V', range:'200..450', norm:'~350-400 nominal', pin:'pack', test:'Isolation + voltage' },
  { cat:'hv', name:'HV Battery Current', sig:'HV_I', unit:'A', range:'-300..300', norm:'0 idle / ±200 drive', pin:'pack', test:'Hall sensor' },
  { cat:'hv', name:'Battery SOC', sig:'SOC', unit:'%', range:'0..100', norm:'20-80 normal use', pin:'BMS', test:'Coulomb counting' },
  { cat:'hv', name:'Cell Voltage Min', sig:'CELL_MIN', unit:'mV', range:'2500..4200', norm:'>3000 healthy', pin:'BMS', test:'96S scan' },
  { cat:'hv', name:'Cell Voltage Max', sig:'CELL_MAX', unit:'mV', range:'2500..4200', norm:'Δ<50mV balanced', pin:'BMS', test:'96S scan' },
  { cat:'hv', name:'Pack Temp Max', sig:'T_MAX', unit:'°C', range:'-20..60', norm:'<45 normal', pin:'BMS', test:'NTC array' },
  { cat:'hv', name:'Isolation Resistance', sig:'ISO', unit:'kΩ', norm:'>500 kΩ safe', pin:'BMS', test:'Megger' },
  { cat:'body', name:'Cabin Temp', sig:'CABIN', unit:'°C', range:'-20..60', norm:'ambient', pin:'2-wire', test:'NTC' },
  { cat:'body', name:'Ambient Temp', sig:'AMBIENT', unit:'°C', range:'-40..85', norm:'outside temp', pin:'2-wire', test:'Compare forecast' },
  { cat:'body', name:'Fuel Level', sig:'FL', unit:'%', range:'0..100', norm:'sender ±5%', pin:'2-wire', test:'Float sender' },
  { cat:'body', name:'Vehicle Speed (ECU)', sig:'VSS', unit:'km/h', range:'0..250', norm:'matches GPS ±3%', pin:'2-wire', test:'Compare ABS' },
];

function page_sensors(root) {
  const wrap = el('div');
  const head = card(t('sens.title'), '🌡️');
  head.appendChild(el('div','muted mb', t('sens.subtitle')));
  const f = el('div','form-row');
  const search = document.createElement('input');
  search.placeholder = t('sens.search'); search.id = 'sensSearch';
  const catSel = document.createElement('select'); catSel.id = 'sensCat';
  const cats = ['all','engine','exhaust','emissions','electrical','transmission','chassis','hv','body'];
  catSel.innerHTML = cats.map(c => `<option value="${c}">${t('sens.cat.' + c)}</option>`).join('');
  f.appendChild(search); f.appendChild(catSel);
  head.appendChild(f);
  wrap.appendChild(head);

  const c = card('', '📋'); c.id = 'sensList';
  wrap.appendChild(c);
  root.appendChild(wrap);

  function filtered() {
    const q = (search.value || '').toLowerCase();
    const cat = catSel.value;
    return SENSOR_DB.filter(s =>
      (cat === 'all' || s.cat === cat) &&
      (!q || s.name.toLowerCase().includes(q) || s.sig.toLowerCase().includes(q)));
  }
  // live values from the shared simulator (where a PID maps to a sim channel)
  function liveVal(s) {
    if (!BF.sim) return null;
    const v = BF.sim.snapshot();
    switch (s.sig) {
      case 'ECT': return BF.temp(v.coolantC) + ' ' + BF.tempUnit();
      case 'IAT': return BF.temp(v.intakeC) + ' ' + BF.tempUnit();
      case 'TPS': return v.throttlePct.toFixed(0) + ' %';
      case 'MAP': { const c = BF.convert(v.mapKpa, 'kPa'); return c.v + ' ' + c.u; }
      case 'FL':  return v.fuelLevelPct.toFixed(0) + ' %';
    }
    if (/Vehicle Speed/.test(s.name)) return BF.speed(v.speedKmh) + ' ' + BF.speedUnit();
    if (/Battery Voltage|System Voltage|Alternator/.test(s.name)) return v.volt.toFixed(2) + ' V';
    return null;
  }
  const lv = setInterval(() => {
    const box = document.getElementById('sensList');
    if (!box || !box.isConnected) { clearInterval(lv); return; }
    box.querySelectorAll('.live-val').forEach(sp => {
      const s = SENSOR_DB.find(x => x.name === sp.dataset.n);
      const val = s ? liveVal(s) : null;
      sp.textContent = val || '—';
      sp.style.color = val ? 'var(--green)' : 'var(--muted)';
    });
  }, 1000);
  if (window.BFApp && BFApp.timers) BFApp.timers.push(lv);

  function render() {
    const list = filtered();
    const el2 = document.getElementById('sensList');
    el2.innerHTML = `<h3><span class="ico">📋</span>${t('sens.title')} <span class="muted" style="font-size:12px">(${list.length})</span></h3>`;
    if (!list.length) { el2.appendChild(emptyState('🔍', t('dtc.noResults'), '')); return; }
    el2.appendChild(table(
      [t('sens.sensor'), t('sens.signal'), t('sens.unit'), t('sens.typical'), t('sens.live'), t('sens.test'), t('sens.cat.cat')],
      list.map(s => {
        const lv0 = liveVal(s);
        return [
        `<b>${esc(s.name)}</b>`,
        `<span class="badge blue mono">${s.sig}</span>`,
        `<span class="mono">${BF.convert(0, s.unit).u}</span>`,
        `<span class="mono" style="font-size:11px">${esc(s.norm)}</span>`,
        lv0 ? `<span class="mono live-val" data-n="${esc(s.name)}" style="color:var(--green)">${lv0}</span>` : '<span class="muted">—</span>',
        `<span style="font-size:11px">${esc(s.test)}</span>`,
        `<span class="badge">${t('sens.cat.' + s.cat)}</span>`
      ]; })
    ));
  }
  search.oninput = render;
  catSel.onchange = render;
  render();
}
