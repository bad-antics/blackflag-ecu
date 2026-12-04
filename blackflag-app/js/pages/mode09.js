/* ============ OBD-II Mode $09 — Vehicle Information ============ */
/* Mode $09 returns vehicle-level info: VIN, calibration IDs, CVNs,
   ECU names and OBD compliance — no DTCs, pure identification data. */

const M9_PIDS = [
  ['00','Supported PIDs','-'],
  ['01','VIN','17 chars'],
  ['02','Calibration ID','-'],
  ['03','Calibration Verification Number','-'],
  ['04','In-Use Performance Tracking','-'],
  ['06','ECU Name','-'],
  ['07','ECU Hardware Number','-'],
  ['08','ECU Software Number','-'],
  ['0A','ECU Application Data','-'],
  ['0B','Calibration Verification Number','-'],
];

// deterministic hash → stable calibration/CVN per ECU (not random per request)
function ecuHash(str) {
  let h = 5381;
  for (let i = 0; i < str.length; i++) h = ((h * 33) ^ str.charCodeAt(i)) >>> 0;
  return h.toString(16).padStart(8, '0').toUpperCase();
}

function resolveEcu(v) {
  let ecuStr = v.ecu;
  if (!ecuStr && v.make) {
    const hit = VEHICLE_DB.vehicles.find(x =>
      x.make.toLowerCase() === String(v.make).toLowerCase() &&
      (!v.model || x.model.toLowerCase() === String(v.model).toLowerCase()));
    ecuStr = hit && hit.ecu;
  }
  return ecuStr ? matchEcu(ecuStr) : null;
}

function m9Value(pid, veh) {
  const v = veh || BF.vehicle() || {};
  const ecu = resolveEcu(v);
  const ecuName = ecu ? `${ecu.mfr} ${ecu.name}` : 'ECM — Engine Control';
  const calId = ecu ? `${ecu.name.replace(/[^A-Z0-9]/gi, '').slice(0, 10).toUpperCase() || 'CAL'}-${ecuHash(ecu.name).slice(0, 4)}` : 'L15B-18881';
  const hwNum = ecu ? `${ecuHash(ecu.name + 'HW')}-ECU` : '39310-2AZ80';
  const swNum = ecu ? `${ecuHash(ecu.name + 'SW')}-ECU` : '89663-2AZ80';
  const cvn = ecuHash((ecu ? ecu.name : 'GEN') + '-' + pid);
  switch (pid) {
    case '01': return BF.maskVin(v.vin || '1HGCM82633A004352');
    case '02': return calId;
    case '03': return cvn;
    case '04': return 'OK';
    case '06': return ecuName;
    case '07': return hwNum;
    case '08': return swNum;
    case '0A': return ecuHash(ecuName + 'APP').slice(0, 16);
    case '0B': return ecuHash(ecuName + 'CVN');
    default: return cvn;
  }
}

function page_mode09(root) {
  const wrap = el('div', 'grid cols-2');
  wrap.style.gridTemplateColumns = 'minmax(320px,1fr) 1.4fr';

  /* ---- left: PID list + request ---- */
  const left = card(t('m9.title'), '🚗');
  left.appendChild(el('div', 'muted mb', t('m9.subtitle')));

  const vehRow = el('div', 'flex gap8 mb');
  const vehSel = el('select');
  const profiles = BF.profiles ? BF.profiles() : [];
  vehSel.innerHTML = `<option value="">${esc(t('m9.currentVehicle'))}</option>` +
    profiles.map(p => `<option value="${esc(p.id)}">${esc([p.make, p.model, p.year].filter(Boolean).join(' ') || p.name || p.vin || p.id)}</option>`).join('');
  vehRow.appendChild(vehSel);
  left.appendChild(vehRow);

  const pidList = el('div'); pidList.id = 'm9pids';
  left.appendChild(pidList);

  const logCard = card(t('m9.log'), '📟');
  const log = el('div', 'mono'); log.id = 'm9log'; log.style.cssText = 'font-size:10px;max-height:220px;overflow-y:auto;line-height:1.7';
  logCard.appendChild(log);
  left.appendChild(logCard);
  wrap.appendChild(left);

  /* ---- right: result viewer ---- */
  const right = card(t('m9.result'), '📋');
  right.id = 'm9result';
  right.appendChild(el('div', 'muted', t('m9.empty')));
  wrap.appendChild(right);
  root.appendChild(wrap);

  function renderPids() {
    const box = document.getElementById('m9pids');
    if (!box) return;
    box.innerHTML = `<div class="muted" style="font-size:11px;margin-bottom:4px">${esc(t('m9.pids'))}</div>` +
      M9_PIDS.map(([pid, name]) =>
        `<div class="flex between" style="padding:5px 0;border-bottom:1px solid var(--border)">
          <span style="font-size:12px"><code class="muted">${pid}</code> ${esc(name)}</span>
          <button class="btn sm" data-pid="${pid}" style="padding:0 8px;font-size:10px">09 ${pid} ▶</button>
        </div>`).join('');
    box.querySelectorAll('button[data-pid]').forEach(b => b.onclick = () => request(b.dataset.pid));
  }

  function request(pid) {
    const prof = profiles.find(p => p.id === vehSel.value) || null;
    const t0 = performance.now();
    const resp = '49 ' + pid + ' ' + [...m9Value(pid, prof).toString()].map(c => c.charCodeAt(0).toString(16).padStart(2,'0')).join(' ');
    const ms = Math.round(performance.now() - t0 + BF.ri(8, 40));
    const lg = document.getElementById('m9log');
    if (lg) lg.innerHTML =
      `<div style="color:var(--accent)">TX → 09 ${pid} ${ms}ms</div>` +
      `<div style="color:var(--green)">RX ← ${resp.slice(0, 80)}${resp.length > 80 ? '…' : ''}</div>` + lg.innerHTML;

    const box = document.getElementById('m9result');
    if (!box) return;
    const name = (M9_PIDS.find(p => p[0] === pid) || [pid, pid])[1];
    const val = m9Value(pid, prof);
    box.innerHTML = `<h3><span class="ico">🚗</span>${esc(t('m9.result'))} — ${esc(name)}</h3>`;
    const d = el('div');
    d.innerHTML = `<div class="mono" style="font-size:15px;padding:10px;background:var(--bg);border-radius:8px;word-break:break-all">${esc(val)}</div>
      <div class="muted mt" style="font-size:11px">${esc(t('m9.pidInfo'))} ${pid} · ${ms}ms · ISO 15765-4</div>`;
    box.appendChild(d);
    addHistory('mode09');
    toast(t('common.done'));
  }

  renderPids();
}
