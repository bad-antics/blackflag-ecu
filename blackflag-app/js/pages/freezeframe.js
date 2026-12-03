/* ============ Freeze Frame Data (OBD-II Mode $02) ============ */
/* The ECU stores a snapshot of sensor values at the moment a DTC is set.
   This page reconstructs that snapshot per fault code (simulated, but
   deterministic per code so the same fault always shows the same frame). */

// Mode $02 freeze-frame PIDs: [hex, name, unit, min, max]
const FF_PIDS = [
  ['0x05','Coolant Temperature','°C',-40,140],
  ['0x06','Short Term Fuel Trim B1','%',-25,25],
  ['0x07','Long Term Fuel Trim B1','%',-25,25],
  ['0x08','Short Term Fuel Trim B2','%',-25,25],
  ['0x09','Long Term Fuel Trim B2','%',-25,25],
  ['0x0B','Intake Manifold Absolute Pressure','kPa',10,255],
  ['0x0C','Engine RPM','rpm',0,8000],
  ['0x0D','Vehicle Speed','km/h',0,220],
  ['0x0E','Timing Advance','°',-64,64],
  ['0x0F','Intake Air Temperature','°C',-40,120],
  ['0x10','MAF Air Flow Rate','g/s',0,655],
  ['0x11','Throttle Position','%',0,100],
  ['0x14','O2 Sensor Voltage B1S1','V',0,1.275],
  ['0x1C','OBD Standard','-',0,1],
  ['0x21','Distance Traveled With MIL On','km',0,65535],
  ['0x2E','Commanded EGR','%',0,100],
  ['0x2F','EGR Error','%',-100,100],
  ['0x30','Commanded EVAP Purge','%',0,100],
  ['0x31','Fuel Tank Level Input','%',0,100],
  ['0x33','Barometric Pressure','kPa',0,110],
  ['0x42','Control Module Voltage','V',0,16],
  ['0x43','Absolute Load Value','%',0,257],
  ['0x44','Equivalence Ratio λ','λ',0,2],
];

// deterministic PRNG seeded by fault code
function ffSeed(code) {
  let h = 2166136261;
  for (const ch of code) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619) >>> 0; }
  return () => { h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0; h = Math.imul(h ^ (h >>> 13), 3266489909) >>> 0; return ((h ^= h >>> 16) >>> 0) / 4294967296; };
}

// plausible driving context per fault family
function ffContext(code, rnd) {
  const n = c => parseInt(c.slice(1, 5), 16);
  const v = n(code);
  // misfire P0300-P0325 → usually under load
  if (v >= 0x300 && v <= 0x325) return { rpm: 1800 + rnd() * 900, spd: 30 + rnd() * 60, thr: 35 + rnd() * 45 };
  // EVAP P0450-P0499 → often at idle / parked
  if (v >= 0x450 && v <= 0x499) return { rpm: 700 + rnd() * 400, spd: 0, thr: 12 + rnd() * 15 };
  // catalyst P0420-P0439 → steady cruise
  if (v >= 0x420 && v <= 0x439) return { rpm: 1600 + rnd() * 500, spd: 55 + rnd() * 30, thr: 22 + rnd() * 20 };
  // fuel trim P0170-P0175 → idle or light load
  if (v >= 0x170 && v <= 0x175) return { rpm: 750 + rnd() * 500, spd: rnd() < 0.5 ? 0 : 20 + rnd() * 40, thr: 14 + rnd() * 25 };
  // O2 sensor P0130-P0167 → warm engine cruise
  if (v >= 0x130 && v <= 0x167) return { rpm: 1400 + rnd() * 800, spd: 20 + rnd() * 70, thr: 20 + rnd() * 40 };
  return { rpm: 900 + rnd() * 2200, spd: rnd() * 90, thr: 15 + rnd() * 55 };
}

function page_freezeframe(root) {
  const wrap = el('div', 'grid cols-2');
  wrap.style.gridTemplateColumns = 'minmax(280px,1fr) 1.6fr';

  const left = card(t('ff.title'), '❄️');
  left.appendChild(el('div', 'muted mb', t('ff.subtitle')));

  /* code picker */
  const selWrap = el('div', 'mb');
  const codes = [...new Set(BF.store.get('dtcHistory', []).flatMap(s => (s.codes || []).map(c => c.code)))];
  const sel = el('select');
  sel.innerHTML = `<option value="">${esc(t('ff.select'))}</option>` +
    codes.map(c => `<option>${esc(c)}</option>`).join('');
  selWrap.appendChild(sel);
  left.appendChild(selWrap);

  const manRow = el('div', 'flex gap8 mb');
  const manInp = el('input'); manInp.placeholder = 'P0300'; manInp.style.flex = '1'; manInp.style.fontFamily = 'monospace';
  const capBtn = el('button', 'btn primary', `▶ ${t('ff.capture')}`);
  manRow.appendChild(manInp); manRow.appendChild(capBtn);
  left.appendChild(manRow);

  const meta = el('div', 'muted'); meta.id = 'ffMeta'; meta.style.fontSize = '11px';
  left.appendChild(meta);

  const histWrap = el('div', 'mt'); histWrap.id = 'ffHistWrap';
  left.appendChild(histWrap);

  const expBtn = el('button', 'btn sm mt hidden', `⬇ ${t('common.export')}`);
  expBtn.id = 'ffExp';
  left.appendChild(expBtn);
  const prnBtn = el('button', 'btn sm mt hidden', `🖨 ${t('rp.print')}`);
  prnBtn.id = 'ffPrn';
  left.appendChild(prnBtn);

  const note = el('div', 'card mt', `<div class="muted" style="font-size:11px">${esc(t('ff.note'))}</div>`);
  note.style.padding = '10px';
  left.appendChild(note);
  wrap.appendChild(left);

  const right = card(t('ff.frame'), '📸');
  right.id = 'ffResults';
  right.appendChild(el('div', 'muted', t('ff.empty')));
  wrap.appendChild(right);
  root.appendChild(wrap);

  function currentCode() { return (manInp.value || sel.value || '').trim().toUpperCase(); }

  function capture() {
    const code = currentCode();
    if (!/^[PCBU][0-9A-F]{4}$/.test(code)) { toast(t('ff.badCode'), 2500); return; }
    const rnd = ffSeed(code);
    const ctx = ffContext(code, rnd);
    const rows = FF_PIDS.map(([hex, name, unit, mn, mx]) => {
      let v;
      // anchor key PIDs to the driving context for coherence
      if (name === 'Engine RPM') v = ctx.rpm;
      else if (name === 'Vehicle Speed') v = ctx.spd;
      else if (name === 'Throttle Position') v = ctx.thr;
      else if (name === 'Intake Manifold Absolute Pressure') v = 101 - ctx.thr * 0.55 + rnd() * 8;
      else if (name === 'Long Term Fuel Trim B1' || name === 'Short Term Fuel Trim B1') v = (rnd() - 0.5) * 18;
      else if (name === 'Long Term Fuel Trim B2' || name === 'Short Term Fuel Trim B2') v = (rnd() - 0.5) * 14;
      else if (name === 'Coolant Temperature') v = 88 + rnd() * 8;
      else if (name === 'Intake Air Temperature') v = 25 + rnd() * 25;
      else if (name === 'O2 Sensor Voltage B1S1') v = 0.1 + rnd() * 0.9;
      else if (name === 'Commanded EVAP Purge') v = code.startsWith('P04') ? 0 : rnd() * 30;
      else if (name === 'Fuel Tank Level Input') v = 20 + rnd() * 60;
      else if (name === 'Control Module Voltage') v = 13.6 + rnd() * 0.9;
      else if (name === 'Absolute Load Value') v = 25 + rnd() * 55;
      else if (name === 'Equivalence Ratio λ') v = 0.95 + rnd() * 0.12;
      else if (name === 'Distance Traveled With MIL On') v = Math.floor(rnd() * 400);
      else if (name === 'Timing Advance') v = 8 + rnd() * 28;
      else if (name === 'MAF Air Flow Rate') v = 3 + rnd() * 90;
      else if (name === 'EGR Error' || name === 'Commanded EGR') v = code.startsWith('P040') ? rnd() * 30 : rnd() * 10;
      else if (name === 'Barometric Pressure') v = 95 + rnd() * 15;
      else v = mn + rnd() * (mx - mn);
      v = Math.max(mn, Math.min(mx, v));
      const dec = unit === 'V' || unit === 'λ' ? 3 : unit === '%' ? 1 : unit === 'km/h' || unit === '°' || unit === '°C' || unit === 'kPa' || unit === 'g/s' ? 0 : 0;
      return { hex, name, unit, v: +v.toFixed(dec === 3 ? 3 : 1), raw: v };
    });

    // live capture: when the powertrain sim is running, override PIDs with real sim values
    let live = false;
    try {
      const s = BF.sim && BF.sim.snapshot ? BF.sim.snapshot() : null;
      if (s && s.engineOn) {
        live = true;
        const put = (nm, val) => { const r = rows.find(x => x.name === nm); if (r && isFinite(val)) r.v = +val.toFixed(r.unit === 'V' || r.unit === 'λ' ? 3 : 1); };
        put('Engine RPM', s.rpm); put('Vehicle Speed', s.speedKmh);
        put('Coolant Temperature', s.coolantC); put('Intake Air Temperature', s.intakeC);
        put('Throttle Position', s.throttlePct); put('Intake Manifold Absolute Pressure', s.mapKpa);
        put('Fuel Tank Level Input', s.fuelLevelPct); put('Control Module Voltage', s.volt);
        put('O2 Sensor Voltage B1S1', s.o2up); put('Short Term Fuel Trim B1', s.stft1);
        put('Long Term Fuel Trim B1', s.ltft1);
      }
    } catch (e) {}

    const desc = dtcDesc(code);
    // persist latest frame per code
    const hist = BF.store.get('ffHistory', []);
    const frame = { code, ts: Date.now(), desc, live, rows: rows.map(r => ({ hex: r.hex, name: r.name, unit: r.unit, v: r.v })) };
    const rest = hist.filter(f => f.code !== code);
    BF.store.set('ffHistory', [frame, ...rest].slice(0, 30));
    renderFrame(frame);
    renderHistory();
    document.getElementById('ffMeta').innerHTML =
      `${esc(t('ff.frameFor'))}: <b class="mono">${code}</b><br>${esc(desc || '')}`;
    document.getElementById('ffExp').classList.remove('hidden');
    document.getElementById('ffPrn').classList.remove('hidden');
    addHistory('freezeframe');
    toast(t('ff.captured'));
  }

  function renderFrame(f) {
    const box = document.getElementById('ffResults');
    if (!box) return;
    box.innerHTML = `<h3><span class="ico">📸</span>${f.code} — ${esc(f.desc || t('ff.frame'))}${f.live ? ' <span class="badge green" style="font-size:10px">● LIVE</span>' : ''}</h3>` +
      `<div class="muted mb" style="font-size:11px">${esc(t('ff.frameFor'))}: ${f.code} · ${new Date(f.ts).toLocaleString()}</div>`;
    box.appendChild(table(['PID', t('ff.pid'), t('m6.unit'), t('ff.value')],
      f.rows.map(r => { const c = BF.convert(r.v, r.unit); return [`<code>${r.hex}</code>`, esc(r.name), c.u, `<b class="mono">${c.v}</b>`]; })));
  }

  function renderHistory() {
    const wrap = document.getElementById('ffHistWrap');
    if (!wrap) return;
    const hist = BF.store.get('ffHistory', []);
    if (!hist.length) { wrap.innerHTML = ''; return; }
    wrap.innerHTML = `<div class="muted" style="font-size:10px;margin-bottom:3px">${esc(t('ff.history'))}</div>`;
    hist.slice(0, 8).forEach(f => {
      const b = el('button', 'btn sm', `<span class="mono">${f.code}</span> <span class="muted" style="font-size:9px">${new Date(f.ts).toLocaleDateString()}</span>`);
      b.style.cssText = 'display:block;width:100%;text-align:left;margin-bottom:3px;font-size:10px;padding:4px 8px';
      b.onclick = () => { manInp.value = f.code; renderFrame(f); };
      wrap.appendChild(b);
    });
  }

  document.getElementById('ffExp').onclick = () => {
    const code = currentCode();
    const f = BF.store.get('ffHistory', []).find(x => x.code === code) ||
      (document.getElementById('ffResults').querySelector('h3') ? { code, rows: FF_PIDS.map(r => ({hex:r[0],name:r[1],unit:r[2],v:''})) } : null);
    if (!f || !f.rows.length) { toast(t('ff.empty'), 2000); return; }
    downloadCSV(`freezeframe_${code}.csv`, ['PID', 'Parameter', 'Unit', 'Value'],
      f.rows.map(r => [r.hex, r.name, r.unit, r.v]));
    toast(t('toast.exported'));
  };

  document.getElementById('ffPrn').onclick = () => { if (window.print) window.print(); };

  capBtn.onclick = capture;
  sel.onchange = () => { if (sel.value) { manInp.value = sel.value; capture(); } };
  manInp.onkeydown = e => { if (e.key === 'Enter') capture(); };
  renderHistory();

  // deep-link: Fault Tracker "Freeze Frame" button stashes the code here
  const pending = BF.store.get('ffCode', null);
  if (pending) {
    BF.store.set('ffCode', null);
    manInp.value = pending;
    setTimeout(capture, 50);
  }
}
