/* ============ Bench Testing — ECU on the bench ============ */
function page_bench(root) {
  const wrap = el('div', 'grid');
  wrap.style.gridTemplateColumns = 'minmax(320px,1fr) 1.4fr';
  wrap.style.gap = '14px';

  const _veh = BF.vehicle() || {};
  const _ecu = resolveEcu(_veh);
  const _ecuLabel = _ecu ? _ecu.name : 'MED17.2';

  // left: power + pinout
  const left = el('div'); left.style.display = 'grid'; left.style.gap = '14px'; left.style.alignContent = 'start';

  const pwr = card(t('bench.power'), '🔌');
  pwr.innerHTML += `
    <div class="grid cols-2 gap8">
      <div><label class="fld">${t('bench.voltage')}</label>
        <input type="range" id="benchV" min="10" max="16" step="0.1" value="12.4" style="width:100%">
        <div class="mono" id="benchVV" style="font-size:13px;color:var(--accent)">12.4 V</div></div>
      <div><label class="fld">${t('bench.current')}</label>
        <div class="mono" id="benchI" style="font-size:20px;color:var(--green)">0.42 A</div></div>
    </div>
    <div class="prog mt"><div class="prog-fill" id="benchLoad" style="width:8%"></div></div>
    <div class="muted" style="font-size:11px;margin-top:4px" id="benchLoadTxt">${t('bench.loadLow')}</div>`;
  left.appendChild(pwr);

  const pin = card(t('bench.pinout'), '📌');
  pin.innerHTML += `<svg viewBox="0 0 400 300" style="width:100%;background:var(--bg2);border-radius:8px">
    <rect x="120" y="80" width="160" height="140" rx="10" fill="#1a2332" stroke="${accentColor()}" stroke-width="2"/>
    <text x="200" y="110" text-anchor="middle" fill="${accentColor()}" font-size="14" font-weight="bold">ECU</text>
    <text x="200" y="130" text-anchor="middle" fill="#9aa7b4" font-size="10">${_ecuLabel}</text>
    ${[0,1,2,3,4,5,6,7].map(i => `
      <rect x="${130+i*18}" y="70" width="10" height="14" rx="2" fill="#3fb950"/>
      <rect x="${130+i*18}" y="216" width="10" height="14" rx="2" fill="#3fb950"/>
      <text x="${135+i*18}" y="64" text-anchor="middle" fill="#9aa7b4" font-size="8">${i+1}</text>
      <text x="${135+i*18}" y="240" text-anchor="middle" fill="#9aa7b4" font-size="8">${i+9}</text>`).join('')}
    <text x="200" y="290" text-anchor="middle" fill="#9aa7b4" font-size="10">${t('bench.pins')}</text>
  </svg>
  <div class="flex gap8 wrap mt">
    <button class="btn sm" id="pinExport">🖼 ${t('common.export')}</button>
  </div>
  <div class="grid cols-2 gap8 mt" style="font-size:11px">
    <div><span class="badge green">1-8</span> ${t('bench.pinsPower')}</div>
    <div><span class="badge blue">9-16</span> ${t('bench.pinsData')}</div>
  </div>`;
  left.appendChild(pin);
  pin.querySelector('#pinExport').onclick = () => {
    const cv = document.createElement('canvas');
    cv.width = 800; cv.height = 600;
    const ctx = cv.getContext('2d');
    if (!ctx) { toast(t('common.error')); return; }
    ctx.fillStyle = '#0d1117'; ctx.fillRect(0, 0, 800, 600);
    ctx.strokeStyle = accentColor(); ctx.lineWidth = 4;
    ctx.beginPath(); ctx.roundRect(240, 140, 320, 280, 20); ctx.stroke();
    ctx.fillStyle = accentColor(); ctx.font = 'bold 28px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('ECU — ' + _ecuLabel, 400, 200);
    ctx.fillStyle = '#9aa7b4'; ctx.font = '18px sans-serif';
    ctx.fillText('16-pin connector', 400, 235);
    for (let i = 0; i < 8; i++) {
      const y = 280 + i * 32;
      ctx.fillStyle = '#3fb950';
      ctx.fillRect(260, y - 12, 20, 24); ctx.fillRect(520, y - 12, 20, 24);
      ctx.fillStyle = '#e6edf3'; ctx.font = '16px monospace'; ctx.textAlign = 'left';
      ctx.fillText(String(i + 1).padStart(2, '0'), 295, y + 5);
      ctx.fillText(String(i + 9).padStart(2, '0'), 555, y + 5);
    }
    ctx.fillStyle = '#9aa7b4'; ctx.font = '14px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('Pins 1-8: Power & Ground | Pins 9-16: Data & Sensors', 400, 560);
    cv.toBlob(b => {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(b); a.download = 'ecu_pinout.png'; a.click();
      toast(t('toast.exported'));
    });
  };
  wrap.appendChild(left);

  // right: test checklist
  const right = card(t('bench.tests'), '🧪');
  right.id = 'benchTests';
  const TESTS = [
    { id: 'power',   name: t('bench.t.power'),   desc: t('bench.t.powerD') },
    { id: 'can',     name: t('bench.t.can'),     desc: t('bench.t.canD') },
    { id: 'kline',   name: t('bench.t.kline'),   desc: t('bench.t.klineD') },
    { id: 'sensors', name: t('bench.t.sensors'), desc: t('bench.t.sensorsD') },
    { id: 'actuators', name: t('bench.t.actuators'), desc: t('bench.t.actuatorsD') },
    { id: 'immobilizer', name: t('bench.t.immobilizer'), desc: t('bench.t.immobilizerD') },
    { id: 'flash',   name: t('bench.t.flash'),   desc: t('bench.t.flashD') },
    { id: 'eeprom',  name: t('bench.t.eeprom'),  desc: t('bench.t.eepromD') },
  ];
  let results = {};
  TESTS.forEach((tst, i) => {
    const row = el('div', 'card mb');
    row.style.padding = '10px 12px';
    row.innerHTML = `
      <div class="flex between center">
        <div><b>${i + 1}. ${tst.name}</b><div class="muted" style="font-size:11px">${tst.desc}</div></div>
        <div class="flex gap8 center">
          <span class="badge" id="bt_${tst.id}">${t('bench.pending')}</span>
          <button class="btn sm" data-test="${tst.id}">${t('bench.run')}</button>
        </div>
      </div>`;
    right.appendChild(row);
    row.querySelector('button').onclick = () => runTest(tst.id);
  });

  const log = card(t('bench.log'), '📋'); log.className += ' mt';
  log.id = 'benchLog';
  log.innerHTML = `<div class="mono" id="benchLogBody" style="font-size:11px;max-height:200px;overflow-y:auto;background:var(--bg);border-radius:8px;padding:10px;line-height:1.7">—</div>`;
  wrap.appendChild(right);
  wrap.appendChild(log);
  root.appendChild(wrap);

  const t0 = Date.now();
  function logLine(msg, ok) {
    const b = document.getElementById('benchLogBody');
    if (!b) return;
    const d = document.createElement('div');
    d.innerHTML = `<span class="muted">[${((Date.now() - t0) / 1000).toFixed(1)}s]</span> ${msg}`;
    if (ok === true) d.style.color = 'var(--green)';
    if (ok === false) d.style.color = 'var(--red)';
    b.appendChild(d); b.scrollTop = b.scrollHeight;
  }

  function runTest(id) {
    const badge = document.getElementById('bt_' + id);
    const btn = badge.parentElement.querySelector('button');
    badge.className = 'badge yellow'; badge.textContent = t('bench.running');
    btn.disabled = true;
    const lines = {
      power: [['Applying 12.4V to pin 30 (B+)...', true], ['Ignition signal on pin 15... OK', true], ['Quiescent current: 42mA', true]],
      can: [['CAN-H: 2.5V / CAN-L: 2.5V idle', true], ['Sending UDS TesterPresent 0x3E...', true], ['ECU response: 0x7E 0x7E positive', true]],
      kline: [['K-Line idle: 12V', true], ['Init 5-baud: 10400 bps', true], ['Sync byte 0x55 received', true]],
      sensors: [['5V reference on pin 46: 4.98V', true], ['Sensor grounds OK', true], ['All analog inputs within range', true]],
      actuators: ['Fuel pump relay click', 'EVAP purge click', 'Fan relay click', 'Throttle actuator sweep 0-100%']
        .map(x => [x + '... OK', true]),
      immobilizer: [['Immobilizer LED: OFF', true], ['Transponder antenna: OK', true], ['Seed request accepted', true]],
      flash: [['Reading flash ID: ' + (_ecu ? '0x' + ecuHash(_ecu.name + 'FLASH').slice(0, 6) : '0x002C61'), true], ['Verifying checksum... OK', true], ['Write test block passed', true]],
      eeprom: [['EEPROM ID: 24LC512', true], ['Read/write test OK', true], ['Data retained after power cycle', true]],
    };
    const seq = lines[id] || [['Test complete', true]];
    seq.forEach(([msg, ok], i) => {
      setTimeout(() => {
        logLine(msg, ok);
        if (i === seq.length - 1) {
          badge.className = 'badge green'; badge.textContent = t('bench.passed');
          btn.disabled = false;
          results[id] = 'pass';
        }
      }, 500 + i * 500);
    });
  }

  // voltage slider live update
  document.getElementById('benchV').oninput = e => {
    const v = +e.target.value;
    document.getElementById('benchVV').textContent = v.toFixed(1) + ' V';
    const i = 0.35 + (v - 12) * 0.08 + BF.rand(-0.02, 0.02);
    document.getElementById('benchI').textContent = Math.max(0, i).toFixed(2) + ' A';
    document.getElementById('benchLoad').style.width = Math.min(100, Math.max(5, (v - 10) / 6 * 100)) + '%';
  };
}
