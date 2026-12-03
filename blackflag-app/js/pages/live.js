/* ============ Live Data — simulated streaming PIDs ============ */
function page_live(root) {
  const wrap = el('div', 'grid');
  wrap.style.gridTemplateColumns = '300px 1fr';
  wrap.style.gap = '14px';

  // left controls
  const left = card(t('live.title'), '📊');
  left.appendChild(el('div', 'muted mb', t('live.subtitle')));

  // ---- adapter / connection ----
  const adpCard = el('div', 'card mb');
  adpCard.innerHTML = `<h3 style="font-size:13px"><span class="ico">🔌</span>${t('live.adapter')}</h3>`;
  const adpType = document.createElement('select');
  adpType.innerHTML = `<option value="usb">USB — ELM327 v1.5</option>
    <option value="bt">Bluetooth — V-LINK / STN</option>
    <option value="wifi">WiFi — OBDLink MX+</option>`;
  const adpPort = document.createElement('select');
  adpPort.innerHTML = `<option>COM3</option><option>COM4</option><option>COM5</option>
    <option>Bluetooth SPP</option><option>192.168.0.10:35000</option>`;
  const testBtn = el('button', 'btn sm mt', t('live.testConn'));
  const adpLog = el('div', 'mono hidden');
  adpLog.style.cssText = 'font-size:10px;background:var(--bg);border-radius:6px;padding:8px;margin-top:8px;line-height:1.7;max-height:120px;overflow:auto';
  adpCard.appendChild(el('div','fld',t('live.adpType'))); adpCard.appendChild(adpType);
  adpCard.appendChild(el('div','fld mt',t('live.adpPort'))); adpCard.appendChild(adpPort);
  const tRow = el('div','flex gap8 mt'); tRow.appendChild(testBtn);
  adpCard.appendChild(tRow); adpCard.appendChild(adpLog);
  left.appendChild(adpCard);

  testBtn.onclick = () => {
    adpLog.classList.remove('hidden'); adpLog.innerHTML = '';
    const lines = ['>ATZ', 'ELM327 v1.5', '>ATE0', 'OK', '>ATH1', 'OK',
      '>ATSP0', 'OK', '>0100', '>41 00 BE 3F A8 13', '>010C', '>41 0C 1A F8', '>010D', '>41 0D 64'];
    lines.forEach((l, i) => {
      setTimeout(() => {
        const d = document.createElement('div');
        d.textContent = l;
        d.style.color = l.startsWith('>') ? 'var(--accent)' : 'var(--green)';
        adpLog.appendChild(d); adpLog.scrollTop = adpLog.scrollHeight;
        if (i === lines.length - 1) {
          const ok = el('div'); ok.textContent = '✔ ' + t('live.connOk');
          ok.style.color = 'var(--green)'; adpLog.appendChild(ok);
        }
      }, i * 90);
    });
  };

  const pidSel = document.createElement('select');
  pidSel.multiple = true; pidSel.size = 8;
  pidSel.style.width = '100%';
  const PID_LIST = [
    ['010C','Engine RPM'], ['010D','Vehicle Speed'], ['0105','Coolant Temp'],
    ['010F','Intake Air Temp'], ['0111','Throttle Position'], ['0104','Engine Load'],
    ['0106','STFT Bank 1'], ['0107','LTFT Bank 1'], ['010B','MAP'],
    ['0141','O2 Sensor B1S1'], ['015C','EGR'], ['0113','O2 B1S2']
  ];
  /* merge user-defined PIDs saved in PID Explorer (customPids) */
  if (typeof customPids === 'function') {
    customPids().forEach(c => {
      const id = '01' + c.hex.toString(16).toUpperCase().padStart(2, '0');
      if (!PID_LIST.some(x => x[0] === id)) PID_LIST.push([id, `★ ${c.name}`]);
    });
  }
  PID_LIST.forEach(([id, n]) => {
    const o = document.createElement('option');
    o.value = id; o.textContent = `${id} — ${n}`; o.selected = true;
    pidSel.appendChild(o);
  });
  const pidLbl = el('div', 'fld'); pidLbl.textContent = t('live.pids');
  const pidWrap = el('div'); pidWrap.appendChild(pidLbl); pidWrap.appendChild(pidSel);
  // custom PID input
  const custRow = el('div', 'flex gap8 mt');
  const custInp = document.createElement('input');
  custInp.className = 'input'; custInp.placeholder = '0100'; custInp.maxLength = 4;
  custInp.style.cssText = 'width:70px;font-family:monospace;text-transform:uppercase';
  const custBtn = el('button', 'btn sm', t('live.addPid'));
  custRow.appendChild(custInp); custRow.appendChild(custBtn);
  pidWrap.appendChild(custRow);
  custBtn.onclick = () => {
    const v = custInp.value.trim().toUpperCase();
    if (!/^[0-9A-F]{4}$/.test(v) || PID_LIST.some(x => x[0] === v)) { custInp.value = ''; return; }
    PID_LIST.push([v, t('live.customPid')]);
    const o = document.createElement('option');
    o.value = v; o.textContent = `${v} — ${t('live.customPid')}`; o.selected = true;
    pidSel.appendChild(o);
    custInp.value = ''; toast(t('toast.saved'));
  };
  custInp.onkeydown = e => { if (e.key === 'Enter') custBtn.click(); };
  const selRow = el('div', 'flex gap8 mt');
  const allB = el('button', 'btn ghost sm', t('common.all'));
  const noneB = el('button', 'btn ghost sm', t('common.none'));
  allB.onclick = () => [...pidSel.options].forEach(o => o.selected = true);
  noneB.onclick = () => [...pidSel.options].forEach(o => o.selected = false);
  selRow.appendChild(allB); selRow.appendChild(noneB);
  pidWrap.appendChild(selRow);
  left.appendChild(pidWrap);

  // ---- threshold alerts ----
  const thrCard = el('div', 'card mb');
  thrCard.innerHTML = `<h3 style="font-size:13px"><span class="ico">🚨</span>${t('live.thresholds')}</h3>
    <div class="muted" style="font-size:11px">${t('live.thrDesc')}</div>`;
  const thrBody = el('div'); thrBody.id = 'thrBody';
  thrCard.appendChild(thrBody);
  left.appendChild(thrCard);
  const thresholds = {}; // pid -> {min, max}

  function buildThresholds() {
    thrBody.innerHTML = '';
    GAUGES.forEach(g => {
      const row = el('div', 'flex between mb');
      row.style.cssText = 'font-size:11px;gap:6px;align-items:center';
      const lbl = el('span', 'mono'); lbl.style.width = '70px'; lbl.textContent = g.label;
      const mk = (ph, key) => {
        const inp = document.createElement('input');
        inp.type = 'number'; inp.placeholder = ph; inp.className = 'input';
        inp.style.cssText = 'width:56px;padding:2px 5px;font-size:11px';
        inp.value = thresholds[g.pid]?.[key] ?? '';
        inp.onchange = () => {
          thresholds[g.pid] = thresholds[g.pid] || {};
          thresholds[g.pid][key] = inp.value === '' ? null : +inp.value;
        };
        return inp;
      };
      const rng = el('span'); rng.style.cssText = 'color:var(--muted);font-size:10px';
      rng.textContent = `${g.min}–${g.max}`;
      row.appendChild(lbl); row.appendChild(mk('min','min')); row.appendChild(rng); row.appendChild(mk('max','max'));
      thrBody.appendChild(row);
    });
  }

  const prog = progressBar(0); prog.className = 'progress mb hidden'; prog.id = 'liveProg';
  left.appendChild(prog);
  const status = el('div', 'muted mb'); status.id = 'liveStatus';
  status.textContent = t('live.disconnected');
  const statusRow = el('div', 'flex between center mb');
  statusRow.appendChild(status);
  const statusMeta = el('span', 'muted mono'); statusMeta.id = 'liveMeta'; statusMeta.style.fontSize = '10.5px';
  statusRow.appendChild(statusMeta);
  left.appendChild(statusRow);

  const btns = el('div', 'flex gap8 wrap');
  const connBtn = el('button', 'btn primary', `▶ ${t('common.connect')}`);
  const freezeBtn = el('button', 'btn sm', `📸 ${t('live.freeze')}`);
  const recBtn = el('button', 'btn sm hidden', `⏺ ${t('live.record')}`);
  btns.appendChild(connBtn); btns.appendChild(freezeBtn); btns.appendChild(recBtn);
  left.appendChild(btns);

  const profLbl = el('div', 'fld mt'); profLbl.textContent = t('live.profiles');
  const profs = el('div', 'flex gap8 wrap'); profs.id = 'liveProfs';
  const PROFILES = {
    idle:    { label: '🅿️ ' + t('live.prof.idle'),    base: 850,  amp: 40,  spd: 0 },
    cruise:  { label: '🚗 ' + t('live.prof.cruise'),  base: 2800, amp: 90,  spd: 120 },
    accel:   { label: '🚀 ' + t('live.prof.accel'),   base: 4200, amp: 1400,spd: 0 },
    wot:     { label: '🔥 ' + t('live.prof.wot'),     base: 6500, amp: 600, spd: 0 },
  };
  let profile = 'idle';
  Object.keys(PROFILES).forEach(k => {
    const b = el('button', 'btn sm' + (k === 'idle' ? ' primary' : ''), PROFILES[k].label);
    b.dataset.prof = k;
    b.onclick = () => {
      profile = k;
      profs.querySelectorAll('button').forEach(x => { x.classList.remove('primary'); });
      b.classList.add('primary');
    };
    profs.appendChild(b);
  });
  const profW = el('div'); profW.appendChild(profLbl); profW.appendChild(profs);
  left.appendChild(profW);

  const snapCard = card(t('live.snapshot'), '📸'); snapCard.id = 'snapCard'; snapCard.className += ' hidden';
  left.appendChild(snapCard);

  const recCard = card(t('live.recording'), '⏺'); recCard.id = 'recCard'; recCard.className += ' hidden';
  left.appendChild(recCard);

  wrap.appendChild(left);

  // right: gauges + chart
  const right = el('div', 'grid cols-3');
  right.style.gap = '14px'; right.style.alignContent = 'start';
  wrap.appendChild(right);
  root.appendChild(wrap);

  let connected = false, timer = null, phase = 0, connectT0 = 0;
  const snap = {};
  let recording = false, recData = [], recTimer = null;

  const GAUGES = [
    { pid: '010C', label: 'RPM', unit: 'rpm', min: 0, max: 8000, color: accentColor(), warn: 7000,
      fn: p => 800 + p * 65 + Math.sin(phase) * 120 + BF.rand(-30, 30) },
    { pid: '010D', label: 'Speed', unit: BF.speedUnit(), min: 0, max: BF.isImperial() ? 150 : 240, color: '#58a6ff', warn: BF.isImperial() ? 125 : 200,
      fn: p => Math.max(0, p * 210 + Math.sin(phase * 0.7) * 8 + BF.rand(-2, 2)) },
    { pid: '0105', label: 'Coolant', unit: BF.tempUnit(), min: BF.isImperial() ? 68 : 20, max: BF.isImperial() ? 266 : 130, color: '#f85149', warn: BF.isImperial() ? 230 : 110,
      fn: p => 88 + Math.sin(phase * 0.2) * 4 + BF.rand(-0.5, 0.5) },
    { pid: '010F', label: 'Intake Air', unit: BF.tempUnit(), min: BF.isImperial() ? -4 : -20, max: BF.isImperial() ? 176 : 80, color: '#3fb950', warn: BF.isImperial() ? 140 : 60,
      fn: p => 32 + p * 18 + Math.sin(phase * 0.5) * 3 },
    { pid: '0111', label: 'Throttle', unit: '%', min: 0, max: 100, color: '#d2a8ff', warn: 95,
      fn: p => 12 + p * 55 + Math.sin(phase * 1.3) * 15 },
    { pid: '0104', label: 'Load', unit: '%', min: 0, max: 100, color: '#f0883e', warn: 90,
      fn: p => 25 + p * 45 + Math.sin(phase * 0.9) * 10 },
  ];

  GAUGES.forEach(g => {
    const cardEl = el('div', 'card');
    cardEl.innerHTML = `<div class="flex between mb8" style="font-size:10px">
      <span class="mono muted">${g.pid}</span>
      <span class="badge gray">${g.unit} · ⚠${g.warn}</span></div>
      <canvas id="g_${g.pid}" style="width:100%;height:120px"></canvas>
      <div class="g-stats muted" style="font-size:10px;font-family:var(--mono,monospace);margin-top:4px"></div>`;
    right.appendChild(cardEl);
    g.cv = cardEl.querySelector('canvas');
    g.statsEl = cardEl.querySelector('.g-stats');
    g.hist = [];
    g.el = cardEl;
  });
  buildThresholds();
  const chartCard = card(t('live.rpmChart'), '📈');
  chartCard.style.gridColumn = '1 / -1';
  const cv = el('canvas'); cv.style.width = '100%'; cv.style.height = '160px'; cv.id = 'liveChart';
  chartCard.appendChild(cv);
  right.appendChild(chartCard);

  const rpmHist = [];
  const pidHist = {}; // per-PID history for multi-line overlay
  const PID_COLORS = [accentColor(),'#58a6ff','#3fb950','#d2a8ff','#f85149','#f0883e','#79c0ff','#a5d6ff'];

  function selectedPids() {
    return [...pidSel.selectedOptions].map(o => o.value);
  }

  const profParams = () => PROFILES[profile] || PROFILES.idle;
  function tick() {
    if (!connected) return;
    phase += 0.15;
    const pr = profParams();
    // p varies with profile: idle=small oscillation, cruise=steady, accel/WOT=ramp cycles
    const p = pr.base > 2000
      ? (Math.sin(phase * 0.25) + 1) / 2 * 0.9 + 0.05
      : (Math.sin(phase * 0.4) + 1) / 2 * 0.35 + 0.05;
    const sel = selectedPids();
    const rpm = Math.min(8000, Math.max(700, pr.base + Math.sin(phase * (pr.base > 2000 ? 0.25 : 0.4)) * pr.amp * 0.4 + BF.rand(-25, 25) + p * pr.amp * 0.3));
    const spdKmh = pr.spd + p * pr.spd * 0.2;
    // publish the full sensor set to the shared simulated vehicle
    if (BF.sim) {
      BF.sim.force({ hold: true,
        rpm, speedKmh: spdKmh, engineOn: true,
        coolantC: GAUGES[2].fn(p), intakeC: GAUGES[3].fn(p),
        throttlePct: GAUGES[4].fn(p), loadPct: GAUGES[5].fn(p),
      });
    }
    let viol = 0;
    GAUGES.forEach(g => {
      if (!sel.includes(g.pid)) { g.el.style.opacity = '.25'; g.el.style.outline = ''; return; }
      g.el.style.opacity = '';
      let v = g.pid === '010C' ? rpm : g.pid === '010D' ? spdKmh : g.fn(p);
      if (g.pid === '010D') v = BF.speed(v);
      else if (g.pid === '0105' || g.pid === '010F') v = BF.temp(v);
      gauge(g.cv, v, g.min, g.max, g.label, g.unit, g.warn);
      // obdium-parity stats: latest / min / max / avg over recent samples
      g.hist.push(+v.toFixed(2));
      if (g.hist.length > 60) g.hist.shift();
      if (g.statsEl && g.hist.length > 3) {
        const mn = Math.min(...g.hist), mx = Math.max(...g.hist);
        const av = g.hist.reduce((a, b) => a + b, 0) / g.hist.length;
        g.statsEl.textContent = `min ${mn} · avg ${av.toFixed(1)} · max ${mx}`;
      }
      // threshold check
      const th = thresholds[g.pid];
      const bad = th && ((th.min != null && v < th.min) || (th.max != null && v > th.max));
      g.el.style.outline = bad ? '2px solid var(--red)' : '';
      if (bad) viol++;
    });
    const st = document.getElementById('liveStatus');
    if (st) st.innerHTML = viol
      ? `<span class="badge red">🚨 ${viol} ${t('live.thrAlert')}</span>`
      : `<span class="badge green">● ${t('live.connected')}</span>`;
    const meta = document.getElementById('liveMeta');
    if (meta) {
      const up = connectT0 ? Math.floor((Date.now() - connectT0) / 1000) : 0;
      meta.textContent = `${sel.length} PIDs · ${Math.floor(up / 60)}:${String(up % 60).padStart(2, '0')}`;
    }
    rpmHist.push(rpm);
    if (rpmHist.length > 120) rpmHist.shift();
    // multi-PID overlay: track every selected PID, normalize each to its gauge range
    const selNow = selectedPids();
    selNow.forEach(pid => {
      const g = GAUGES.find(x => x.pid === pid);
      let v;
      if (g) v = g.pid === '010C' ? rpm : g.pid === '010D' ? spdKmh : g.fn(p);
      else {
        // extra PIDs: deterministic-ish synthetic values per PID
        const seed = pid.charCodeAt(3) * 37 + pid.charCodeAt(4) * 11;
        v = ((Math.sin(phase * 0.3 + seed) + 1) / 2) * 100;
      }
      (pidHist[pid] = pidHist[pid] || []).push(+v.toFixed(2));
      if (pidHist[pid].length > 90) pidHist[pid].shift();
    });
    // prune removed PIDs
    Object.keys(pidHist).forEach(k => { if (!selNow.includes(k)) delete pidHist[k]; });
    const shown = selNow.slice(0, 6);
    const series = shown.map((pid, i) => {
      const g = GAUGES.find(x => x.pid === pid);
      const data = pidHist[pid] || [];
      const norm = g ? data.map(v => (v - g.min) / (g.max - g.min)) : data.map(v => v / 100);
      const name = g ? g.label : (PID_LIST.find(x => x[0] === pid) || [pid, pid])[1];
      return { label: name, data: norm, color: PID_COLORS[i % PID_COLORS.length] };
    });
    if (series.length > 1) multiLineChart(cv, series, { normalize: true });
    else lineChart(cv, rpmHist.slice(-60), { min: 0, max: 8000 });
    // legend rows for all selected PIDs (compact)
    document.querySelectorAll('.live-extra').forEach(e => e.remove());
    selNow.forEach((pid, i) => {
      const [id, name] = PID_LIST.find(x => x[0] === pid) || [pid, pid];
      const row = el('div', 'live-extra muted');
      row.style.cssText = 'font-size:11px;font-family:monospace;display:flex;gap:6px;align-items:center';
      const h = pidHist[pid] || [];
      const stat = h.length ? ` <span class="muted">${h[h.length-1]} / ${Math.min(...h)} / ${Math.max(...h)}</span>` : '';
      row.innerHTML = `<span style="width:10px;height:3px;background:${PID_COLORS[i%8]};display:inline-block"></span>${id} ${name}${stat}`;
      chartCard.appendChild(row);
    });
    if (recording) {
      recData.push({ t: Date.now(), rpm: +rpm.toFixed(0), p: +p.toFixed(3) });
    }
  }

  connBtn.onclick = () => {
    if (connected) {
      connected = false;
      clearInterval(timer); timer = null;
      if (BF.sim) BF.sim.force({ hold: false, engineOn: true });
      connBtn.innerHTML = `▶ ${t('common.connect')}`;
      connBtn.classList.remove('danger'); connBtn.classList.add('primary');
      status.textContent = t('live.disconnected');
      status.className = 'muted mb';
      recBtn.classList.add('hidden');
      return;
    }
    connected = true; phase = BF.rand(0, 6); connectT0 = Date.now();
    connBtn.innerHTML = `■ ${t('common.disconnect')}`;
    connBtn.classList.remove('primary'); connBtn.classList.add('danger');
    status.textContent = t('live.connecting'); status.className = 'mb';
    status.style.color = 'var(--yellow)';
    prog.classList.remove('hidden'); prog.firstElementChild.style.width = '0%';
    let p = 0;
    const pi = setInterval(() => {
      p += BF.rand(15, 35);
      prog.firstElementChild.style.width = Math.min(100, p) + '%';
      if (p >= 100) {
        clearInterval(pi);
        prog.classList.add('hidden');
        status.textContent = t('live.connected'); status.style.color = 'var(--green)';
        recBtn.classList.remove('hidden');
        timer = setInterval(tick, 200);
        BFApp.timers.push(timer);
        tick();
      }
    }, 120);
    BFApp.timers.push(pi);
  };

  freezeBtn.onclick = () => {
    const c = document.getElementById('snapCard');
    c.classList.remove('hidden');
    const p = (Math.sin(phase*0.4)+1)/2;
    const vals = {};
    const rows = selectedPids().map(pid => {
      const g = GAUGES.find(x => x.pid === pid);
      const v = g ? +g.fn(p).toFixed(1) : +BF.rand(0,100).toFixed(1);
      vals[pid] = v;
      return `<div class="flex between" style="font-size:12px;font-family:monospace">
        <span>${pid}</span><b>${v}</b></div>`;
    }).join('');
    // persist snapshot
    const snaps = BF.store.get('snapshots', []);
    const veh = BF.vehicle();
    snaps.unshift({ ts: Date.now(),
      vehicle: veh ? `${veh.make || ''} ${veh.model || ''}`.trim() : null,
      profile: profile, vals });
    BF.store.set('snapshots', snaps.slice(0, 30));
    c.innerHTML = `<h3><span class="ico">📸</span>${t('live.snapshot')}</h3>
      <div class="mono" style="font-size:11px">${new Date().toLocaleTimeString()}</div>
      <div class="mt" style="display:grid;gap:4px">${rows || '<span class="muted">—</span>'}</div>
      <div class="flex gap8 mt8"><button class="btn sm" id="snapPrint">🖨 ${t('diag.print')}</button></div>
      <div id="snapHist" class="mt"></div>`;
    c.querySelector('#snapPrint').onclick = () => {
      const veh = BF.vehicle();
      BFReport.open({
        title: t('live.snapshot'), tag: 'LIVE',
        meta: [
          ['Vehicle', veh ? esc(`${veh.make || ''} ${veh.model || ''}`.trim()) : '—'],
          ['Profile', esc(profile)],
          ['Time', new Date().toLocaleString()],
        ],
        sections: [{
          icon: '📸', title: t('live.snapshot'),
          body: BFReport.table(['PID', 'Value', 'Unit', 'min', 'avg', 'max'],
            Object.entries(vals).map(([pid, v]) => {
              const g = GAUGES.find(x => x.pid === pid);
              const h = g && g.hist ? g.hist : [];
              return [`<span class="doc-code">${pid}</span>`, v, g ? g.unit : '',
                h.length ? Math.min(...h) : '—',
                h.length ? (h.reduce((a, b) => a + b, 0) / h.length).toFixed(1) : '—',
                h.length ? Math.max(...h) : '—'];
            })),
        }],
      });
    };
    renderSnapHistory();
    toast(t('toast.saved'));
  };

  function renderSnapHistory() {
    const box = document.getElementById('snapHist');
    if (!box) return;
    const snaps = BF.store.get('snapshots', []).slice(0, 5);
    if (!snaps.length) return;
    box.innerHTML = `<div class="muted" style="font-size:10px;margin-bottom:3px">${t('live.snapHistory')}</div>` +
      snaps.map((s, i) => `<div class="flex between" style="font-size:10px;font-family:monospace;padding:2px 0">
        <span class="muted">${new Date(s.ts).toLocaleTimeString()}</span>
        <span>${Object.entries(s.vals).slice(0,3).map(([k,v])=>`${k}:${v}`).join(' ')}</span>
        ${i === 0 ? '' : `<button class="btn sm" data-sdel="${s.ts}" style="padding:0 6px;font-size:9px">✕</button>`}
      </div>`).join('');
    box.querySelectorAll('[data-sdel]').forEach(b => b.onclick = () => {
      BF.store.set('snapshots', BF.store.get('snapshots', []).filter(x => x.ts !== +b.dataset.sdel));
      renderSnapHistory();
    });
  }

  recBtn.onclick = () => {
    recording = !recording;
    recBtn.innerHTML = recording ? `⏹ ${t('live.stopRec')}` : `⏺ ${t('live.record')}`;
    recBtn.classList.toggle('danger', recording);
    const c = document.getElementById('recCard');
    if (recording) {
      recData = [];
      c.classList.remove('hidden');
      c.innerHTML = `<h3><span class="ico">⏺</span>${t('live.recording')}</h3>
        <div class="mono" id="recCount" style="font-size:12px">0 samples</div>`;
      recTimer = setInterval(() => {
        const e = document.getElementById('recCount');
        if (e) e.textContent = `${recData.length} samples`;
        if (!connected) { clearInterval(recTimer); recording = false; }
      }, 500);
      BFApp.timers.push(recTimer);
    } else {
      if (recTimer) clearInterval(recTimer);
      // download CSV + keep for playback
      downloadCSV('live_data.csv', ['time_ms','rpm','throttle_phase'],
        recData.map(r => [r.t, r.rpm, r.p]));
      const rec = { data: recData.slice(-600), ts: Date.now(), n: recData.length };
      BF.store.set('lastRecording', rec);
      const recs = BF.store.get('recordings', []);
      recs.unshift({ id: 'rec_' + rec.ts, ts: rec.ts, n: rec.n,
        data: rec.data, vehicle: BF.vehicle() ? BF.vehicle().name || BF.vehicle().make : null });
      BF.store.set('recordings', recs.slice(0, 30));
      c.innerHTML = `<h3><span class="ico">✅</span>${t('live.saved')}</h3>
        <div class="muted" style="font-size:12px">${recData.length} samples → live_data.csv</div>
        <div class="flex gap8 mt">
          <button class="btn sm" id="playRec">▶ ${t('live.playback')}</button>
          <button class="btn sm" id="dlRec">⬇ ${t('live.downloadRec')}</button>
        </div>`;
      const pb = document.getElementById('playRec');
      if (pb) pb.onclick = () => playback(recData);
      const dl = document.getElementById('dlRec');
      if (dl) dl.onclick = () => {
        const rec = BF.store.get('lastRecording');
        if (rec) downloadCSV('live_data.csv', ['time_ms','rpm','throttle_phase'],
          rec.data.map(r => [r.t, r.rpm, r.p]));
      };
      toast(t('toast.exported'));
    }
  };

  // playback a recording on the RPM chart
  function playback(data) {
    if (!data || data.length < 2) { toast(t('live.noRec'), 2500); return; }
    const chartCv = document.getElementById('liveChart');
    let i = 0;
    const stepMs = Math.max(30, 4000 / data.length);
    const iv = setInterval(() => {
      const slice = data.slice(0, i).map(r => r.rpm);
      if (slice.length > 1) lineChart(chartCv, slice.slice(-90), { min: 0, max: 8000, color: '#3fb950' });
      i += Math.max(1, Math.floor(data.length / 90));
      if (i >= data.length) { clearInterval(iv); }
    }, stepMs);
    BFApp.timers.push(iv);
    toast(t('live.playing'));
  }
}
