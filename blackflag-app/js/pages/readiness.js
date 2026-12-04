/* ============ I/M Readiness — Emissions Monitors (OBD-II Mode 06) ============ */
const IM_MONITORS = [
  { id: 'misfire', name: 'Misfire Monitor', group: 'continuous' },
  { id: 'fuel',    name: 'Fuel System Monitor', group: 'continuous' },
  { id: 'components', name: 'Comprehensive Components', group: 'continuous' },
  { id: 'catalyst', name: 'Catalyst Monitor', group: 'noncont' },
  { id: 'o2',       name: 'Oxygen Sensor Monitor', group: 'noncont' },
  { id: 'o2heat',   name: 'O2 Heater Monitor', group: 'noncont' },
  { id: 'egr',      name: 'EGR / VVT Monitor', group: 'noncont' },
  { id: 'evap',     name: 'EVAP Monitor', group: 'noncont' },
  { id: 'secair',   name: 'Secondary Air Monitor', group: 'noncont' },
  { id: 'ac',       name: 'A/C Refrigerant Monitor', group: 'noncont' },
  { id: 'nmhc',     name: 'NMHC Catalyst Monitor', group: 'noncont' },
  { id: 'boost',    name: 'Boost Pressure Monitor', group: 'noncont' },
];

function page_readiness(root) {
  const wrap = el('div', 'grid');
  wrap.style.gridTemplateColumns = 'minmax(300px,1fr) 1.5fr';
  wrap.style.gap = '14px';

  // left: vehicle + controls
  const left = card(t('readiness.title'), '🌿');
  left.appendChild(el('div', 'muted mb', t('readiness.subtitle')));

  const vehIn = document.createElement('input');
  vehIn.id = 'rdVeh'; vehIn.placeholder = t('readiness.vehicle');
  vehIn.value = BF.store.get('rdVehicle', 'Ford F-150 3.5L EcoBoost');
  const vehLbl = el('div', 'fld'); vehLbl.textContent = t('common.vehicle');
  const vehW = el('div'); vehW.appendChild(vehLbl); vehW.appendChild(vehIn);
  left.appendChild(vehW);

  const prog = progressBar(0); prog.className = 'progress mb hidden'; prog.id = 'rdProg';
  left.appendChild(prog);
  const status = el('div', 'muted mb'); status.id = 'rdStatus';
  status.textContent = '—';
  left.appendChild(status);

  const btns = el('div', 'flex gap8 wrap');
  const runBtn = el('button', 'btn primary', `▶ ${t('readiness.run')}`);
  const rstBtn = el('button', 'btn sm', `🔄 ${t('readiness.reset')}`);
  btns.appendChild(runBtn); btns.appendChild(rstBtn);
  left.appendChild(btns);

  // overall status card
  const overall = card(t('readiness.overall'), '📊'); overall.id = 'rdOverall';
  overall.className += ' mt';
  left.appendChild(overall);

  // drive cycle assistant — live checklist driven by BF.sim
  const dc = card(t('readiness.driveCycle'), '🚗'); dc.className += ' mt';
  dc.innerHTML = `<div id="dcList"></div>
    <div class="flex gap8 mt"><button class="btn sm" id="dcReset">🔄 ${t('common.reset') || 'Reset'}</button>
    <span class="muted" id="dcHint" style="font-size:10.5px;align-self:center"></span></div>
    <div class="muted" style="font-size:11px;margin-top:6px">${t('readiness.note')}</div>`;
  left.appendChild(dc);
  wrap.appendChild(left);

  // right: monitors list
  const right = card(t('readiness.monitors'), '🔬'); right.id = 'rdMonitors';
  right.innerHTML = `<div class="muted">—</div>`;
  wrap.appendChild(right);
  root.appendChild(wrap);

  let monitors = null;
  const savedRd = BF.store.get('readinessResult', null);
  if (savedRd && savedRd.monitors) { monitors = savedRd.monitors; setTimeout(render, 0); }

  /* ---- live drive-cycle tracker ---- */
  const DC_STEPS = [
    { k: 'rd.dc.cold',   ico: '❄️', need: 6,  test: s => s.engineOn && s.coolantC < 98 },
    { k: 'rd.dc.idle',   ico: '🅿️', need: 9,  test: s => s.engineOn && s.speedKmh < 8 },
    { k: 'rd.dc.cruise', ico: '🚗', need: 12, test: s => s.speedKmh > 50 },
    { k: 'rd.dc.decel',  ico: '🛑', need: 6,  test: s => s.speedKmh < 12 && dcFast },
    { k: 'rd.dc.cruise2',ico: '🔁', need: 12, test: s => s.speedKmh > 50 },
  ];
  let dcProg = [0, 0, 0, 0, 0], dcDone = [false, false, false, false, false], dcFast = false;
  function dcTick() {
    const box = document.getElementById('dcList');
    if (!box || !box.isConnected) { clearInterval(dcIv); return; }
    if (!BF.sim) return;
    const s = BF.sim.snapshot();
    if (s.speedKmh > 50) dcFast = true;
    let html = '';
    DC_STEPS.forEach((st, i) => {
      const active = !dcDone[i] && DC_STEPS.slice(0, i).every((_, j) => dcDone[j]);
      let p = dcProg[i];
      if (active && st.test(s)) { p = Math.min(st.need, p + 0.5); dcProg[i] = p; }
      else if (active) dcProg[i] = Math.max(0, p - 0.25);
      if (active && p >= st.need) { dcDone[i] = true; }
      const pct = Math.round(p / st.need * 100);
      const badge = dcDone[i] ? '<span class="badge green">✓</span>'
        : active ? `<span class="badge blue">${pct}%</span>` : '<span class="badge gray">○</span>';
      html += `<div class="flex between mb" style="font-size:11.5px;gap:8px;align-items:center">
        <span style="flex:0 0 20px">${st.ico}</span>
        <span style="flex:1">${t(st.k)}</span>${badge}
        <span class="progress" style="flex:0 0 70px;height:6px"><span style="display:block;height:100%;width:${dcDone[i] ? 100 : pct}%;background:${dcDone[i] ? 'var(--green)' : 'var(--accent)'};border-radius:3px"></span></span>
      </div>`;
    });
    box.innerHTML = html;
    const allDone = dcDone.every(Boolean);
    const hint = document.getElementById('dcHint');
    if (hint) hint.textContent = allDone ? '✔ ' + t('readiness.dcDone') : t('readiness.dcHint');
    if (allDone) {
      // completing the drive cycle flips most non-continuous monitors to ready
      if (monitors) monitors.forEach(m => { if (m.status === 'notready' && Math.random() < 0.8) m.status = 'ready'; });
      render();
    }
  }
  const dcIv = setInterval(dcTick, 500);
  if (window.BFApp && BFApp.timers) BFApp.timers.push(dcIv);
  dcTick();
  document.getElementById('dcReset').onclick = () => {
    dcProg = [0, 0, 0, 0, 0]; dcDone = [false, false, false, false, false]; dcFast = false; dcTick();
  };

  function randomMonitors() {
    // simulate: continuous usually ready, non-continuous depends on drive cycle
    return IM_MONITORS.map(m => {
      let s;
      if (m.group === 'continuous') s = Math.random() < 0.9 ? 'ready' : 'notready';
      else s = BF.pick(['ready','ready','ready','notready','unsupported']);
      return { ...m, status: s };
    });
  }

  function render() {
    const c = document.getElementById('rdMonitors');
    if (!monitors) { c.innerHTML = `<div class="muted">—</div>`; return; }
    let html = '';
    ['continuous','noncont'].forEach(g => {
      const items = monitors.filter(m => m.group === g);
      html += `<h3 style="font-size:13px;margin:10px 0 6px">${g === 'continuous' ? t('readiness.continuous') : t('readiness.noncontinuous')}</h3>`;
      html += table(
        [t('common.name'), t('readiness.monitor'), t('common.status')],
        items.map(m => [
          `<span class="mono muted">${m.id.toUpperCase()}</span>`,
          esc(m.name),
          m.status === 'ready' ? `<span class="badge green">${t('readiness.ready')}</span>`
          : m.status === 'notready' ? `<span class="badge yellow">${t('readiness.notready')}</span>`
          : `<span class="badge">${t('readiness.unsupported')}</span>`
        ])
      ).outerHTML;
    });
    c.innerHTML = `<h3><span class="ico">🔬</span>${t('readiness.monitors')}</h3>` + html;

    // overall
    const ready = monitors.filter(m => m.status === 'ready').length;
    const notr = monitors.filter(m => m.status === 'notready').length;
    const uns = monitors.filter(m => m.status === 'unsupported').length;
    const pct = Math.round(ready / monitors.length * 100);
    const oc = document.getElementById('rdOverall');
    oc.innerHTML = `<h3><span class="ico">📊</span>${t('readiness.overall')}</h3>
      <div class="prog mb"><div class="prog-fill" style="width:${pct}%"></div></div>
      <div class="flex between" style="font-size:12px">
        <span><span class="badge green">${ready} ${t('readiness.ready')}</span></span>
        <span><span class="badge yellow">${notr} ${t('readiness.notready')}</span></span>
        <span><span class="badge">${uns} ${t('readiness.unsupported')}</span></span>
      </div>
      <div class="mt" style="font-size:13px"><b>${pct}%</b> ${t('readiness.complete')}</div>`;
  }

  function run() {
    BF.store.set('rdVehicle', vehIn.value.trim());
    const progEl = document.getElementById('rdProg');
    const st = document.getElementById('rdStatus');
    progEl.classList.remove('hidden'); progEl.firstElementChild.style.width = '0%';
    st.textContent = t('readiness.querying'); st.style.color = 'var(--yellow)';
    runBtn.disabled = true; rstBtn.disabled = true;
    let p = 0;
    const iv = setInterval(() => {
      p += BF.rand(10, 25);
      progEl.firstElementChild.style.width = Math.min(100, p) + '%';
      st.textContent = `${t('readiness.mode06')} — ${Math.min(100, Math.round(p))}%`;
      if (p >= 100) {
        clearInterval(iv);
        progEl.classList.add('hidden');
        st.textContent = t('readiness.done'); st.style.color = 'var(--green)';
        monitors = randomMonitors();
        BF.store.set('readinessResult', { ts: Date.now(), vehicle: vehIn.value.trim(), monitors });
        render();
        runBtn.disabled = false; rstBtn.disabled = false;
        toast(t('common.done'));
        addHistory('scan');
      }
    }, 150);
    BFApp.timers.push(iv);
  }

  runBtn.onclick = run;
  rstBtn.onclick = () => { monitors = null; document.getElementById('rdMonitors').innerHTML = '<div class="muted">—</div>'; document.getElementById('rdOverall').innerHTML = ''; };
}
