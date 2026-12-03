/* ============ VIN Decoder ============ */
const WMI_MAP = {
  '1FT': 'Ford', '1FA': 'Ford', '1FM': 'Ford', '1GC': 'Chevrolet', '1G1': 'Chevrolet',
  '2HG': 'Honda', 'JHM': 'Honda', 'JTD': 'Toyota', '4T1': 'Toyota', '5YJ': 'Tesla',
  'WBA': 'BMW', 'WBS': 'BMW', 'WDB': 'Mercedes-Benz', 'WDD': 'Mercedes-Benz',
  'WAU': 'Audi', 'WVW': 'Volkswagen', 'WP0': 'Porsche', 'ZFA': 'Fiat',
  'KMH': 'Hyundai', 'KNA': 'Kia', 'JN1': 'Nissan', '5N1': 'Nissan',
  'JF1': 'Subaru', '4S3': 'Subaru', 'SAL': 'Land Rover', 'TRU': 'Tesla',
};
function modelYear(code) {
  const base = {A:1980,B:1981,C:1982,D:1983,E:1984,F:1985,G:1986,H:1987,J:1988,K:1989,
    L:1990,M:1991,N:1992,P:1993,R:1994,S:1995,T:1996,V:1997,W:1998,X:1999,Y:2000,
    '1':2001,'2':2002,'3':2003,'4':2004,'5':2005,'6':2006,'7':2007,'8':2008,'9':2009};
  const c = code.toUpperCase();
  if (base[c] === undefined) return null;
  // codes repeat every 30 years — return the most recent plausible year
  let y = base[c];
  while (y + 30 <= 2027) y += 30;
  return y;
}

function decodeVin(vin) {
  const v = vin.toUpperCase().replace(/[^A-Z0-9]/g, '');
  if (v.length !== 17) return null;
  if (/[IOQ]/.test(v)) return null;
  // check digit (position 9)
  const weights = [8,7,6,5,4,3,2,10,0,9,8,7,6,5,4,3,2];
  const vals = {A:1,B:2,C:3,D:4,E:5,F:6,G:7,H:8,J:1,K:2,L:3,M:4,N:5,P:7,R:9,S:2,T:3,U:4,V:5,W:6,X:7,Y:8,Z:9,
    '0':0,'1':1,'2':2,'3':3,'4':4,'5':5,'6':6,'7':7,'8':8,'9':9};
  let sum = 0, valid = true;
  for (let i = 0; i < 17; i++) {
    const val = vals[v[i]];
    if (val === undefined) { valid = false; break; }
    sum += val * weights[i];
  }
  const check = (sum % 11) === 10 ? 'X' : String(sum % 11);
  const checkOk = v[8] === check;
  const wmi = v.slice(0, 3), vds = v.slice(3, 9), vis = v.slice(9, 17);
  // WMI lookup: curated map → full NHTSA vPIC DB → extended WMI (positions 12-14)
  let make = WMI_MAP[wmi] || null;
  let wmiKey = wmi;
  const metaLookup = k => (typeof WMI_META !== 'undefined' ? WMI_META[k] : null);
  let meta = metaLookup(wmi);
  if (typeof WMI_DB_FULL !== 'undefined') {
    if (!make) make = WMI_DB_FULL[wmi] || null;
    if (!meta && wmi.endsWith('9')) {
      const ext = wmi + v.slice(11, 14);
      meta = metaLookup(ext); wmiKey = ext;
      if (!make) make = WMI_DB_FULL[ext] || null;
    }
  }
  const [country, vtype] = (meta || '|').split('|');
  const year = modelYear(v[9]);
  const plant = v[10];
  const serial = v.slice(11);
  return { vin: v, wmi, wmiKey, vds, vis, make, country, vtype, year, plant, serial, checkOk, check };
}

function findVehicle(make, year) {
  const pool = VEHICLE_DB.vehicles.filter(v =>
    !make || v.make.toLowerCase() === make.toLowerCase() ||
    v.make.toLowerCase().includes(make.toLowerCase()));
  const hit = (year ? pool.find(v => {
    const range = String(v.years || '').match(/(\d{4})\s*-\s*(\d{4})/);
    return range && year >= +range[1] && year <= +range[2];
  }) : pool[0]);
  if (!hit) return null;
  return { make: hit.make, model: hit.model, ecu: hit.ecu, protocols: hit.protocols, features: hit.features, years: hit.years };
}

function page_vindecoder(root) {
  const wrap = el('div', 'grid cols-2');
  wrap.style.gridTemplateColumns = 'minmax(320px,1fr) 1.4fr';

  // input card
  const left = card(t('vin.title'), '🔍');
  left.appendChild(el('div', 'muted mb', t('vin.subtitle')));
  const form = el('div', 'form-row');
  const vinIn = document.createElement('input');
  vinIn.id = 'vinInput'; vinIn.maxLength = 17;
  vinIn.dataset.i18nPh = 'vin.placeholder'; vinIn.style.fontFamily = 'monospace';
  vinIn.placeholder = 'e.g. 1FTEW1EP5JKD12345';
  vinIn.oninput = () => { vinIn.value = vinIn.value.toUpperCase(); };
  form.appendChild(vinIn);
  left.appendChild(form);
  const btn = el('button', 'btn primary', `🔍 ${t('vin.decode')}`);
  btn.onclick = doDecode;
  left.appendChild(btn);

  // vehicle DB quick search
  const vehLabel = el('div', 'muted mb mt', t('vin.searchVehicle'));
  const vehIn = document.createElement('input');
  vehIn.id = 'vehSearch'; vehIn.placeholder = 'Ford F-150...';
  const vehRes = el('div'); vehRes.id = 'vehRes'; vehRes.style.maxHeight = '180px'; vehRes.style.overflowY = 'auto';
  left.appendChild(vehLabel); left.appendChild(vehIn); left.appendChild(vehRes);
  wrap.appendChild(left);

  // result card
  const right = card(t('vin.result'), '📋');
  right.id = 'vinResult';
  right.innerHTML = '<div class="muted">—</div>';
  wrap.appendChild(right);
  root.appendChild(wrap);

  // history
  const histCard = card(t('vin.history'), '🕘');
  histCard.id = 'vinHistory';
  root.appendChild(histCard);

  // batch decode
  const batchCard = card(t('vin.batch'), '📋');
  batchCard.appendChild(el('div', 'muted mb', t('vin.batchDesc')));
  const ta = document.createElement('textarea');
  ta.id = 'vinBatch'; ta.rows = 4;
  ta.placeholder = '1HGBH41JXMN109186\n1FTFW1ET5DFC10312\nJTDKN3DU5A0123456';
  ta.style.cssText = 'width:100%;font-family:monospace;font-size:12px;background:var(--bg2);color:var(--fg);border:1px solid var(--border);border-radius:8px;padding:8px';
  batchCard.appendChild(ta);
  const bBtns = el('div', 'flex gap8 mt');
  const bGo = el('button', 'btn sm primary', `▶ ${t('vin.batchGo')}`);
  const bCsv = el('button', 'btn sm', `📥 ${t('common.export')}`);
  bBtns.appendChild(bGo); bBtns.appendChild(bCsv);
  batchCard.appendChild(bBtns);
  const bRes = el('div'); bRes.id = 'vinBatchRes'; bRes.className = 'mt';
  batchCard.appendChild(bRes);
  root.appendChild(batchCard);

  let batchRows = [];
  function doBatch() {
    const lines = (ta.value || '').split(/[\n,;]+/).map(s => s.trim()).filter(Boolean);
    batchRows = [];
    const res = document.getElementById('vinBatchRes');
    if (!lines.length) { res.innerHTML = `<div class="muted">—</div>`; return; }
    lines.forEach(vin => {
      const d = decodeVin(vin);
      if (!d) { batchRows.push([vin, '—', '—', '—', '—', t('vin.invalid')]); return; }
      const veh = findVehicle(d.make, d.year);
      batchRows.push([d.vin, d.make || '—', veh?.model || '—', d.year || '—', veh?.ecu || '—', d.checkOk ? '✓' : '⚠']);
    });
    res.innerHTML = '';
    res.appendChild(table(
      ['VIN', t('vin.make'), t('vin.model'), t('common.year'), t('vin.ecu'), '✓'],
      batchRows
    ));
    addHistory('vindecode');
  }
  bGo.onclick = doBatch;
  bCsv.onclick = () => {
    if (!batchRows.length) { toast(t('vin.batchEmpty'), 2000); return; }
    downloadCSV('vin_batch.csv', ['VIN','Make','Model','Year','ECU','CheckDigit'], batchRows);
    toast(t('toast.exported'));
  };

  renderHistory();

  vehIn.oninput = () => {
    const q = vehIn.value.trim().toLowerCase();
    const res = vehRes; res.innerHTML = '';
    if (q.length < 2) return;
    const hits = VEHICLE_DB.vehicles.filter(v =>
      (v.make + ' ' + v.model).toLowerCase().includes(q)).slice(0, 8);
    if (!hits.length) { res.innerHTML = `<div class="muted" style="font-size:12px">—</div>`; return; }
    hits.forEach(v => {
      const d = el('div', 'card mb');
      d.style.padding = '8px 10px'; d.style.cursor = 'pointer';
      d.innerHTML = `<div class="flex between"><b>${esc(v.make)} ${esc(v.model)}</b><span class="badge blue">${esc(v.ecu)}</span></div>
        <div class="muted" style="font-size:11px;margin-top:2px">${esc(v.years)} · ${(v.protocols||[]).join(', ')}</div>`;
      d.onclick = () => {
        BF.setVehicle({ make: v.make, model: v.model, ecu: v.ecu, years: v.years });
        right.innerHTML = `<div class="card"><div class="muted">${t('vin.result')}</div></div>`;
        right.querySelector('.card').innerHTML = `<h3><span class="ico">🚗</span>${esc(v.make)} ${esc(v.model)}</h3>
          <div class="grid cols-2 gap8">
            <div><div class="muted" style="font-size:11px">${t('vin.modelYear')}</div><b>${esc(v.years)}</b></div>
            <div><div class="muted" style="font-size:11px">${t('vin.ecu')}</div><b>${esc(v.ecu)}</b></div>
            <div><div class="muted" style="font-size:11px">${t('vin.protocols')}</div>${(v.protocols||[]).map(p=>`<span class="badge blue">${esc(p)}</span>`).join(' ')}</div>
            <div><div class="muted" style="font-size:11px">${t('common.vehicle')}</div><b>${esc(v.make)}</b></div>
          </div>` + ecuSpecsHtml(matchEcu(v.ecu), v.ecu); };
      res.appendChild(d);
    });
  };

  function ecuSpecsHtml(e, vehEcu) {
    if (!e) return '';
    return `<div class="mt"><div class="muted" style="font-size:11px;margin-bottom:4px">${t('ecu.title')} — ${esc(vehEcu || (e.mfr + ' ' + e.name))}</div>
      <div class="flex gap8 wrap" style="font-size:11px">
        <span class="badge blue">${esc(e.mfr)} ${esc(e.name)}</span>
        <span class="badge blue">${esc(e.arch)}</span>
        ${e.fuel ? `<span class="badge green">${esc(e.fuel)}</span>` : ''}
        <span class="badge orange">${esc(e.flash)}</span>
        <span class="badge yellow">🔐 ${esc(e.sec || '—')}</span>
        <span class="badge green">📥 ${esc(e.read)}</span>
        <span class="badge red">📤 ${esc(e.write)}</span>
      </div>
      <a href="#/ecus" style="font-size:11px;display:inline-block;margin-top:4px">${t('ecu.openDb')}</a></div>`;
  }

  function doDecode() {
    const vin = vinIn.value.trim();
    const d = decodeVin(vin);
    if (!d) {
      right.innerHTML = `<div class="badge red">${t('vin.invalid')}</div>`;
      return;
    }
    const veh = findVehicle(d.make, d.year);
    if (veh) BF.setVehicle({ make: veh.make, model: veh.model, ecu: veh.ecu, vin: d.vin, year: d.year });
    // save history
    const h = BF.store.get('vinHistory', []);
    h.unshift({ vin: d.vin, make: d.make, model: veh?.model, year: d.year, time: new Date().toISOString() });
    BF.store.set('vinHistory', h.slice(0, 20));
    addHistory('vindecode');

    const badge = d.checkOk
      ? `<span class="badge green">✓ ${t('vin.checkdig')}: ${d.check}</span>`
      : `<span class="badge yellow">⚠ ${t('vin.checkdig')}: ${d.check} (expected ${d.checkOk})</span>`;

    let html = `<div class="grid cols-2 gap8">`;
    const rows = [
      [t('vin.wmi'), `<span class="mono">${d.wmiKey && d.wmiKey !== d.wmi ? esc(d.wmiKey) : esc(d.wmi)}</span>`],
      [t('vin.vds'), `<span class="mono">${d.vds}</span>`],
      [t('vin.vis'), `<span class="mono">${d.vis}</span>`],
      [t('vin.modelYear'), `<b>${d.year ?? '—'}</b>`],
      [t('vin.plant'), `<span class="mono">${d.plant}</span>`],
      [t('vin.serial'), `<span class="mono">${d.serial}</span>`],
      [t('vin.make'), `<b>${esc(d.make || '—')}</b>`],
      ...(d.country ? [[t('vin.country'), `<b>${esc(d.country)}</b>`]] : []),
      ...(d.vtype ? [[t('vin.vtype'), `<b>${esc(d.vtype)}</b>`]] : []),
      [t('vin.model'), `<b>${esc(veh?.model || '—')}</b>`],
      [t('vin.ecu'), `<span class="badge orange">${esc(veh?.ecu || '—')}</span>`],
      [t('vin.protocols'), (veh?.protocols || []).map(p => `<span class="badge blue">${esc(p)}</span>`).join(' ') || '—'],
    ];
    rows.forEach(([k, v]) => {
      html += `<div><div class="muted" style="font-size:11px">${k}</div><div style="margin-top:2px">${v}</div></div>`;
    });
    html += `</div>`;
    if (veh?.features?.length) {
      html += `<div class="mt"><div class="muted" style="font-size:11px;margin-bottom:4px">${t('common.notes')}</div>` +
        veh.features.map(f => `<span class="badge purple">${esc(f)}</span>`).join(' ') + `</div>`;
    }
    if (veh) html += ecuSpecsHtml(matchEcu(veh.ecu), veh.ecu);
    if (!veh) html = `<div class="badge yellow mb">${t('vin.notFound')}</div>` + html;
    html = `<div class="mb flex between center wrap gap8"><span>${badge}</span>
      <span class="flex gap8"><button class="btn sm" id="vinNhtsa">🌐 ${t('vin.nhtsa')}</button>
      <button class="btn sm" id="vinRecalls">🚨 ${t('vin.checkRecalls')}</button>
      <button class="btn sm" id="vinPrint">🖨 ${t('diag.print')}</button></span></div>` + html;
    right.innerHTML = html;
    right.querySelector('#vinNhtsa').onclick = () => nhtsaDecode(d.vin, veh);
    right.querySelector('#vinRecalls').onclick = () => {
      BF.store.set('recallsPrefill', { make: d.make || '', model: veh?.model || '', year: d.year || '' });
      location.hash = '#/recalls';
    };
    right.querySelector('#vinPrint').onclick = () => {
      const w = window.open('', '_blank', 'width=720,height=800');
      if (!w) return;
      w.document.write(`<!DOCTYPE html><html><head><title>VIN ${esc(d.vin)}</title><style>
        body{font-family:system-ui;background:#fff;color:#111;padding:28px;max-width:640px;margin:auto}
        h1{font-size:20px} table{border-collapse:collapse;width:100%;margin-top:14px;font-size:13px}
        td,th{border:1px solid #ccc;padding:7px 10px;text-align:left} th{background:#f4f4f4;width:35%}
        .badge{display:inline-block;padding:2px 8px;border-radius:10px;font-size:11px;background:#eef}
        @media print{button{display:none}}
      </style></head><body><h1>VIN Decode — ${esc(d.vin)}</h1>
      <table>${rows.map(([k,v]) => `<tr><th>${esc(k)}</th><td>${v}</td></tr>`).join('')}</table>
      ${veh ? `<p style="margin-top:14px;font-size:12px;color:#555">ECU: ${esc(veh.ecu||'—')} · ${esc(d.make||'')} ${esc(veh.model||'')}</p>` : ''}
      <script>window.onload=()=>window.print()<\/script></body></html>`);
      w.document.close();
    };
    renderHistory();
  }

  /* full NHTSA vPIC decode — engine/ transmission/ fuel/ drive/ EV data */
  async function nhtsaDecode(vin, veh) {
    const box = document.getElementById('vinNhtsaOut');
    if (box) { box.remove(); return; }
    const host = el('div', 'card mt'); host.id = 'vinNhtsaOut';
    host.innerHTML = `<div class="muted">${esc(t('vin.nhtsaLoading'))}</div>`;
    right.appendChild(host);
    try {
      const res = await fetch(`https://vpic.nhtsa.dot.gov/api/vehicles/DecodeVinValues/${encodeURIComponent(vin)}?format=json`);
      const data = await res.json();
      const r = (data.Results || [])[0] || {};
      const F = [
        ['Model', r.Model], ['Model Year', r.ModelYear], ['Make', r.Make],
        ['Body Class', r.BodyClass], ['Vehicle Type', r.VehicleType],
        ['Displacement', r.DisplacementL ? r.DisplacementL + ' L' : ''],
        ['Cylinders', r.EngineCylinders], ['Power', r.EngineHP ? r.EngineHP + ' hp' : ''],
        ['Engine Config', r.EngineConfiguration],
        ['Fuel', r.FuelTypePrimary], ['Transmission', r.TransmissionStyle],
        ['Drive', r.DriveType], ['Electrification', r.ElectrificationLevel],
        ['Battery', r.BatteryKWh ? r.BatteryKWh + ' kWh' : ''],
        ['Plant', [r.PlantCity, r.PlantCountry].filter(Boolean).join(', ')],
        ['Series', r.Series], ['Trim', r.Trim], ['Doors', r.Doors],
      ].filter(([, v]) => v !== undefined && v !== null && v !== '');
      if (!F.length) { host.innerHTML = `<div class="muted">${esc(t('vin.nhtsaEmpty'))}</div>`; return; }
      host.innerHTML = `<h3><span class="ico">🌐</span>NHTSA vPIC</h3>` +
        `<div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:6px;font-size:12px">` +
        F.map(([k, v]) => `<div><div class="muted" style="font-size:10px">${esc(k)}</div><b>${esc(String(v))}</b></div>`).join('') +
        `</div>` +
        (r.AdditionalErrorText ? `<div class="muted mt" style="font-size:11px">⚠ ${esc(r.AdditionalErrorText)}</div>` : '');
    } catch (e) {
      host.innerHTML = `<div class="badge red">${esc(t('vin.nhtsaFail'))}</div>`;
    }
  }

  function renderHistory() {
    const h = BF.store.get('vinHistory', []);
    const c = document.getElementById('vinHistory');
    if (!c) return;
    c.innerHTML = `<h3><span class="ico">🕘</span>${t('vin.history')}</h3>`;
    if (!h.length) { c.innerHTML += '<div class="muted">—</div>'; return; }
    c.appendChild(table(
      [t('vin.result'), t('vin.make'), t('vin.model'), t('common.year'), 'VIN'],
      h.slice(0, 10).map(x => [
        `<span class="badge green">${new Date(x.time).toLocaleDateString()}</span>`,
        esc(x.make || '—'), esc(x.model || '—'), esc(x.year || '—'),
        `<span class="mono">${esc(x.vin)}</span>`
      ])
    ));
  }
}
