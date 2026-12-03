/* ============ PID Explorer — Mode $01 supported PID map ============ */
/* Full Mode $01 PID space 0x01-0x7F with support bitmap, descriptions,
   units and live values from the shared simulated vehicle. */

// [hex, name, unit, min, max, group] — group: engine/exhaust/fuel/obd
const PID_MAP = [
  [0x01,'Monitor Status (MIL)','flags',0,0,'obd'],
  [0x03,'Fuel System Status','flags',0,0,'fuel'],
  [0x04,'Calculated Engine Load','%',0,100,'engine','100/255 * A'],
  [0x05,'Engine Coolant Temperature','°C',-40,140,'engine','A - 40'],
  [0x06,'Short Term Fuel Trim B1','%',-25,25,'fuel','(100/128 * A) - 100'],
  [0x07,'Long Term Fuel Trim B1','%',-25,25,'fuel','(100/128 * A) - 100'],
  [0x08,'Short Term Fuel Trim B2','%',-25,25,'fuel','(100/128 * A) - 100'],
  [0x09,'Long Term Fuel Trim B2','%',-25,25,'fuel','(100/128 * A) - 100'],
  [0x0A,'Fuel Pressure','kPa',0,300,'fuel','3 * A'],
  [0x0B,'Intake MAP','kPa',10,255,'engine','A'],
  [0x0C,'Engine RPM','rpm',0,8000,'engine','((256 * A)+B) / 4'],
  [0x0D,'Vehicle Speed','km/h',0,220,'engine','A'],
  [0x0E,'Timing Advance','°',-64,64,'engine','A/2 - 64'],
  [0x0F,'Intake Air Temperature','°C',-40,120,'engine','A - 40'],
  [0x10,'MAF Air Flow','g/s',0,655,'engine','((256 * A)+B) / 100'],
  [0x11,'Throttle Position','%',0,100,'engine','100/255 * A'],
  [0x12,'Commanded Secondary Air','%',0,100,'engine'],
  [0x13,'O2 Sensors Present','flags',0,0,'exhaust'],
  [0x14,'O2 Voltage B1S1','V',0,1.275,'exhaust','V: A / 200 %: 100/128B - 100'],
  [0x15,'O2 Voltage B1S2','V',0,1.275,'exhaust','V: A / 200 %: 100/128B - 100'],
  [0x16,'O2 Voltage B2S1','V',0,1.275,'exhaust','V: A / 200 %: 100/128B - 100'],
  [0x17,'O2 Voltage B2S2','V',0,1.275,'exhaust','V: A / 200 %: 100/128B - 100'],
  [0x18,'OBD Standard','flags',0,0,'obd','V: A / 200 %: 100/128B - 100'],
  [0x1F,'Run Time Since Engine Start','s',0,86400,'obd','(256 * A) + B'],
  [0x20,'Supported PIDs 21-40','bitmap',0,0,'obd'],
  [0x21,'Distance with MIL On','km',0,65535,'obd','(256 * A) + B'],
  [0x23,'Fuel Rail Pressure','kPa',0,1000,'fuel','10(256A + B)'],
  [0x2E,'Commanded EGR','%',0,100,'engine','100/255 * A'],
  [0x2F,'EGR Error','%',-100,100,'engine','100/255 * A'],
  [0x31,'Distance Since DTC Cleared','km',0,65535,'obd','(256 * A)+B'],
  [0x33,'Barometric Pressure','kPa',0,110,'engine','A'],
  [0x3C,'Catalyst Temp B1S1','°C',0,900,'exhaust','(((256 * A)+B) / 10) - 40'],
  [0x3D,'Catalyst Temp B2S1','°C',0,900,'exhaust','(((256 * A)+B) / 10) - 40'],
  [0x3E,'Catalyst Temp B1S2','°C',0,900,'exhaust','(((256 * A)+B) / 10) - 40'],
  [0x3F,'Catalyst Temp B2S2','°C',0,900,'exhaust','(((256 * A)+B) / 10) - 40'],
  [0x42,'Control Module Voltage','V',0,16,'engine','((256 * A)+B) / 1000'],
  [0x43,'Absolute Load','%',0,257,'engine','(100/255) * (256A + B)'],
  [0x44,'Equivalence Ratio','λ',0,2,'fuel','(2/65536) * (256A + B)'],
  [0x45,'Relative Throttle','%',0,100,'engine','100/255 * A'],
  [0x46,'Ambient Air Temperature','°C',-40,60,'engine','A - 40'],
  [0x47,'Absolute Throttle','%',0,100,'engine','100/255 * A'],
  [0x48,'Commanded Throttle Actuator','%',0,100,'engine'],
  [0x49,'Fuel Pressure (rel)','kPa',0,500,'fuel'],
  [0x4A,'Commanded Intake Throttle','%',0,100,'engine'],
  [0x4B,'Boost Pressure','kPa',0,300,'engine'],
  [0x51,'Fuel Injection Timing','°',-64,64,'fuel'],
  [0x5C,'Oil Temperature','°C',-40,150,'engine','A - 40'],
  [0x5E,'Engine Fuel Rate','L/h',0,50,'fuel','((256 * A)+B) / 20'],
  [0x61,'Driver Demand Torque','%',0,100,'engine','A - 125'],
  [0x62,'Actual Engine Torque','%',0,100,'engine','A - 125'],
  [0x63,'Engine Ref Torque','%',0,100,'engine','256A + B'],
  [0x64,'Engine Torque Data','flags',0,0,'engine','Subtract 125 from A - E'],
  /* modern PIDs (>0x7F) — WWH-OBD / SCR / hybrid / EV (from obdium SAE set) */
  [0x81,'AECD Engine Runtime','s',0,0,'obd'],
  [0x82,'AECD Engine Runtime 2','s',0,0,'obd'],
  [0x83,'NOx Sensor','flags',0,0,'exhaust'],
  [0x84,'Manifold Surface Temp','°C',-40,200,'engine'],
  [0x85,'NOx Reagent Level','%',0,100,'exhaust','100/255 * F'],
  [0x86,'Particulate Matter Sensor','flags',0,0,'exhaust'],
  [0x88,'SCR Inducement System','flags',0,0,'exhaust'],
  [0x89,'AECD Runtime #11-#15','s',0,0,'obd'],
  [0x8A,'AECD Runtime #16-#20','s',0,0,'obd'],
  [0x8B,'Diesel Aftertreatment','flags',0,0,'exhaust'],
  [0x8C,'Wideband O2 Sensor','V',0,5,'exhaust'],
  [0x8D,'Throttle Position G','%',0,100,'engine'],
  [0x8E,'Engine Friction Torque','%',-125,100,'engine','A - 125'],
  [0x8F,'PM Sensor Bank 1&2','flags',0,0,'exhaust'],
  [0x90,'WWH-OBD System Info','h',0,0,'obd'],
  [0x91,'WWH-OBD System Info 2','h',0,0,'obd'],
  [0x92,'Fuel System Control','flags',0,0,'fuel'],
  [0x93,'WWH-OBD Counters','h',0,0,'obd'],
  [0x94,'NOx Warning/Inducement','flags',0,0,'exhaust'],
  [0x98,'Exhaust Gas Temp S1','°C',-40,1000,'exhaust'],
  [0x99,'Exhaust Gas Temp S2','°C',-40,1000,'exhaust'],
  [0x9A,'Hybrid/EV Battery Voltage','V',0,1000,'engine'],
  [0x9B,'DEF Fluid Level','%',0,100,'exhaust','100/255 * D'],
  [0x9C,'O2 Sensor Data','flags',0,0,'exhaust'],
  [0x9D,'Engine Fuel Rate','g/s',0,500,'fuel'],
  [0x9E,'Exhaust Flow Rate','kg/h',0,500,'exhaust'],
  [0x9F,'Fuel System Usage','%',0,100,'fuel'],
  [0xA1,'NOx Corrected','ppm',0,3000,'exhaust'],
  [0xA2,'Cylinder Fuel Rate','mg/stroke',0,0,'fuel','((256 * A)+B) / 32'],
  [0xA3,'EVAP Vapor Pressure','Pa',0,32500,'fuel'],
  [0xA4,'Transmission Actual Gear','ratio',0,8,'engine','((256 * C) + D) / 1000'],
  [0xA5,'DEF Dosing Command','%',0,100,'exhaust','B / 2'],
  [0xA6,'Odometer','km',0,2000000,'obd','(A(2^24) + B(2^16) + C(2^8) + D) / 10'],
  [0xA7,'NOx Conc S3/S4','ppm',0,3000,'exhaust'],
  [0xA8,'NOx Corrected S3/S4','ppm',0,3000,'exhaust'],
  [0xA9,'ABS Disable Switch','flags',0,0,'obd'],
  [0xC3,'Fuel Level Input A/B','%',0,100,'fuel'],
  [0xC4,'DPN Diagnostic Time','s',0,0,'exhaust'],
  [0xC5,'Fuel Pressure A/B','kPa',0,3000,'fuel'],
  [0xC7,'Distance Since Reflash','km',0,65535,'obd'],
];

// user-defined PIDs tracked like built-ins (stored in BF.store 'customPids')
function customPids() { return BF.store.get('customPids', []); }

// deterministic support per "vehicle" — hash of VIN or constant
function pidSupported(pid, vehKey) {
  let h = 0;
  for (const ch of (vehKey || 'DEFAULT')) h = (Math.imul(h, 31) + ch.charCodeAt(0)) >>> 0;
  h = (h + pid * 2654435761) >>> 0;
  return (h % 100) < 78; // ~78% supported — realistic for modern ECUs
}

function pidLiveValue(row) {
  const s = BF.sim ? BF.sim.snapshot() : null;
  if (!s) return null;
  const n = row[1];
  if (/RPM/.test(n)) return s.rpm;
  if (/Speed/.test(n)) return s.speedKmh;
  if (/Coolant/.test(n)) return s.coolantC;
  if (/Throttle/.test(n)) return s.throttlePct;
  if (/Load/.test(n)) return s.loadPct;
  if (/Fuel Trim|LTFT|STFT/.test(n)) return n.includes('Long') ? s.ltft1 : s.stft1;
  if (/MAP|Boost/.test(n)) return s.mapKpa;
  if (/Voltage/.test(n)) return s.volt;
  if (/Fuel Pressure|Rail/.test(n)) return +(180 + Math.random() * 80).toFixed(0);
  if (/O2 Voltage/.test(n)) return +(0.1 + Math.random() * 0.8).toFixed(2);
  if (/MAF/.test(n)) return +(2 + Math.random() * 60).toFixed(1);
  if (/Intake Air/.test(n)) return +(s.intakeC || 30);
  if (/Fuel Rate/.test(n)) return +(1.5 + Math.random() * 8).toFixed(1);
  return null;
}

function page_pidmap(root) {
  const wrap = el('div', 'grid cols-2');
  wrap.style.gridTemplateColumns = 'minmax(300px,1.2fr) 1fr';

  const left = card(t('pm.title'), '🧭');
  left.appendChild(el('div', 'muted mb', t('pm.subtitle')));

  const ctrl = el('div', 'flex gap8 mb');
  const search = el('input'); search.placeholder = t('pm.search'); search.style.flex = '1';
  const grpSel = el('select');
  grpSel.innerHTML = `<option value="">${esc(t('pm.allGroups'))}</option>` +
    ['engine','exhaust','fuel','obd','custom'].map(g => `<option value="${g}">${esc(t('pm.g.' + g))}</option>`).join('');
  const addBtn = el('button', 'btn sm', `＋ ${t('pm.addC')}`);
  ctrl.appendChild(search); ctrl.appendChild(grpSel); ctrl.appendChild(addBtn);
  left.appendChild(ctrl);

  // inline add-custom-PID form (hidden until ＋ clicked)
  const cform = el('div', 'mb hidden');
  cform.style.cssText = 'display:flex;gap:6px;flex-wrap:wrap';
  const cHex = el('input'); cHex.placeholder = t('pm.cHex'); cHex.style.width = '90px';
  const cName = el('input'); cName.placeholder = t('pm.cName'); cName.style.flex = '1'; cName.style.minWidth = '120px';
  const cUnit = el('input'); cUnit.placeholder = t('pm.cUnit'); cUnit.style.width = '70px';
  const cGo = el('button', 'btn sm primary', t('pm.cAdd'));
  const cNo = el('button', 'btn sm ghost', '✕');
  cform.append(cHex, cName, cUnit, cGo, cNo);
  left.appendChild(cform);
  addBtn.onclick = () => { cform.classList.toggle('hidden'); if (!cform.classList.contains('hidden')) cHex.focus(); };
  cNo.onclick = () => cform.classList.add('hidden');
  cGo.onclick = () => {
    const hx = parseInt(cHex.value.replace(/^0x/i, ''), 16);
    const nm = cName.value.trim(), un = cUnit.value.trim() || '—';
    if (!hx || hx < 1 || hx > 0xFF || !nm) { toast(t('pm.cBad'), 2500); return; }
    const list = customPids().filter(c => c.hex !== hx);
    list.push({ hex: hx, name: nm, unit: un });
    BF.store.set('customPids', list);
    cHex.value = cName.value = cUnit.value = '';
    cform.classList.add('hidden');
    selected = null; render(); toast(t('toast.saved'));
  };

  const countEl = el('div', 'muted'); countEl.style.fontSize = '11px';
  left.appendChild(countEl);

  const listEl = el('div'); listEl.id = 'pmList';
  listEl.style.cssText = 'max-height:520px;overflow-y:auto;margin-top:6px';
  left.appendChild(listEl);
  wrap.appendChild(left);

  const right = card(t('pm.detail'), '🔬');
  right.id = 'pmDetail';
  right.appendChild(el('div', 'muted', t('pm.empty')));
  wrap.appendChild(right);
  root.appendChild(wrap);

  /* manufacturer-specific PIDs — GM Europe Mode $22 (from obdium model-pids) */
  if (typeof GME_PIDS !== 'undefined' && GME_PIDS.length) {
    const mfr = card(t('pm.mfrTitle'), '🔧');
    mfr.appendChild(el('div', 'muted mb', t('pm.mfrSub')));
    const ms = el('input'); ms.className = 'input'; ms.placeholder = t('pm.search'); ms.style.maxWidth = '320px';
    mfr.appendChild(ms);
    const mList = el('div'); mList.style.cssText = 'max-height:300px;overflow-y:auto;margin-top:6px';
    const mDet = el('div', 'mt'); mDet.id = 'pmMfrDetail';
    mfr.appendChild(mList); mfr.appendChild(mDet);
    root.appendChild(mfr);
    function renderMfr() {
      const q = ms.value.trim().toLowerCase();
      const rows = GME_PIDS.filter(r => !q || r[3].toLowerCase().includes(q) || r[0].toLowerCase().includes(q));
      mList.innerHTML = '';
      rows.slice(0, 200).forEach(r => {
        const row = el('div', 'flex between');
        row.style.cssText = 'padding:4px 8px;border-bottom:1px solid var(--border);cursor:pointer;font-size:12px';
        row.innerHTML = `<span><code class="muted">0x${esc(r[0])}</code> ${esc(r[3])}</span>
          <span class="badge gray" style="font-size:9px">$22</span>`;
        row.onclick = () => {
          mDet.innerHTML = `<div class="mt" style="border-top:1px solid var(--border);padding-top:8px">
            <b class="mono">0x${esc(r[0])}</b> — ${esc(r[3])}
            <div class="grid cols-2 gap8 mt">
              <div><div class="muted" style="font-size:10px">${esc(t('pm.formula'))}</div><code class="mono" style="font-size:12px">${esc(r[1])}</code></div>
              <div><div class="muted" style="font-size:10px">${esc(t('m6.unit'))}</div>${esc(r[2])}</div>
            </div>
            <div class="muted mt" style="font-size:11px">Mode $22 PID · GM Europe (GME)</div></div>`;
        };
        mList.appendChild(row);
      });
      if (!rows.length) mList.appendChild(el('div', 'muted', t('common.none')));
      else if (rows.length > 200) mList.appendChild(el('div', 'muted', `… ${rows.length - 200} more`));
    }
    ms.oninput = renderMfr;
    renderMfr();
  }

  const vehKey = () => { const v = BF.vehicle(); return v ? (v.vin || v.make + v.model) : 'DEFAULT'; };
  let selected = null;

  function render() {
    const q = search.value.trim().toLowerCase();
    const g = grpSel.value;
    const std = PID_MAP.filter(r =>
      (!q || r[1].toLowerCase().includes(q) || ('0x' + r[0].toString(16).toUpperCase()).includes(q)) &&
      (!g || r[5] === g));
    const cust = customPids()
      .filter(c => (!q || c.name.toLowerCase().includes(q) || c.hex.toString(16).includes(q.toLowerCase().replace('0x',''))) && (!g || g === 'custom'))
      .map(c => [c.hex, c.name, c.unit || '—', 0, 0, 'custom']);
    const rows = g === 'custom' ? cust : std.concat(cust);
    const sup = rows.filter(r => r[5] === 'custom' || pidSupported(r[0], vehKey())).length;
    countEl.textContent = `${rows.length} PIDs · ${sup} ${t('pm.supported')} (${Math.round(sup / Math.max(rows.length,1) * 100)}%)`;

    const box = document.getElementById('pmList');
    if (!box) return;
    box.innerHTML = '';
    rows.forEach(r => {
      const isCust = r[5] === 'custom';
      const sup2 = isCust || pidSupported(r[0], vehKey());
      const row = el('div', 'flex between');
      row.style.cssText = 'padding:5px 8px;border-bottom:1px solid var(--border);cursor:pointer;font-size:12px' +
        (selected === r[0] ? ';background:var(--accent-dim,rgba(45,212,191,.08))' : '');
      row.innerHTML = `<span><code class="muted">0x${r[0].toString(16).toUpperCase().padStart(2,'0')}</code> ${esc(r[1])}${isCust ? ' <span class="badge purple" style="font-size:9px">'+esc(t('pm.g.custom'))+'</span>' : ''}</span>
        <span class="badge ${isCust ? 'purple' : (sup2 ? 'green' : 'gray')}" style="font-size:9px">${isCust ? '＋' : (sup2 ? '✓' : '—')}</span>`;
      row.onclick = () => { selected = r[0]; render(); showDetail(r); };
      box.appendChild(row);
    });
  }

  function showDetail(r) {
    const box = document.getElementById('pmDetail');
    if (!box) return;
    const isCust = r[5] === 'custom';
    const sup2 = isCust || pidSupported(r[0], vehKey());
    const live = pidLiveValue(r);
    box.innerHTML = `<h3><span class="ico">🔬</span>0x${r[0].toString(16).toUpperCase().padStart(2,'0')} — ${esc(r[1])}</h3>`;
    const d = el('div');
    d.innerHTML = `
      <div class="grid cols-2 gap8">
        <div><div class="muted" style="font-size:10px">${esc(t('pm.support'))}</div>
          <span class="badge ${isCust ? 'purple' : (sup2 ? 'green' : 'gray')}">${isCust ? esc(t('pm.g.custom')) : (sup2 ? t('pm.yes') : t('pm.no'))}</span></div>
        <div><div class="muted" style="font-size:10px">${esc(t('pm.group'))}</div>${esc(t('pm.g.' + r[5]))}</div>
        <div><div class="muted" style="font-size:10px">${esc(t('m6.unit'))}</div>${esc(r[2])}</div>
        <div><div class="muted" style="font-size:10px">${esc(t('pm.range'))}</div>${(r[3] !== 0 || r[4] !== 0) ? `${r[3]} – ${r[4]}` : '—'}</div>
        ${r[6] ? `<div style="grid-column:1/-1"><div class="muted" style="font-size:10px">${esc(t('pm.formula'))}</div><code class="mono" style="font-size:12px">${esc(r[6])}</code></div>` : ''}
      </div>
      ${live !== null ? (() => { const cv = BF.convert(+live, r[2]); return `<div class="mt"><div class="muted" style="font-size:10px">${esc(t('pm.liveValue'))}</div>
        <div class="mono" style="font-size:20px"><b>${(+cv.v).toFixed(cv.u === 'V' || cv.u === 'λ' ? 3 : cv.u === '%' ? 1 : 0)}</b> <span class="muted" style="font-size:12px">${esc(cv.u)}</span></div></div>`; })() : ''}
      <div class="muted mt" style="font-size:11px">Mode 01 PID 0x${r[0].toString(16).toUpperCase().padStart(2,'0')} · ${esc(t('pm.note'))}</div>`;
    if (isCust) {
      const del = el('button', 'btn danger sm mt', `🗑 ${t('common.delete')}`);
      del.onclick = () => {
        BF.store.set('customPids', customPids().filter(c => c.hex !== r[0]));
        selected = null; render();
        box.innerHTML = `<div class="muted">${esc(t('pm.empty'))}</div>`;
        toast(t('toast.cleared'));
      };
      d.appendChild(del);
    }
    box.appendChild(d);
  }

  search.oninput = render;
  grpSel.onchange = render;
  render();
}
