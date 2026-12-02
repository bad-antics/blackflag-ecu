/* ============ Live Data — simulated streaming PIDs ============ */
function page_live(root) {
  const wrap = el('div', 'grid');
  wrap.style.gridTemplateColumns = '300px 1fr';
  wrap.style.gap = '14px';

  // left controls
  const left = card(t('live.title'), '📊');
  left.appendChild(el('div', 'muted mb', t('live.subtitle')));

  const pidSel = document.createElement('select');
  pidSel.multiple = true; pidSel.size = 8;
  pidSel.style.width = '100%';
  const PID_LIST = [
    ['010C','Engine RPM'], ['010D','Vehicle Speed'], ['0105','Coolant Temp'],
    ['010F','Intake Air Temp'], ['0111','Throttle Position'], ['0104','Engine Load'],
    ['0106','STFT Bank 1'], ['0107','LTFT Bank 1'], ['010B','MAP'],
    ['0141','O2 Sensor B1S1'], ['015C','EGR'], ['0113','O2 B1S2']
  ];
  PID_LIST.forEach(([id, n]) => {
    const o = document.createElement('option');
    o.value = id; o.textContent = `${id} — ${n}`; o.selected = true;
    pidSel.appendChild(o);
  });
  const pidLbl = el('div', 'fld'); pidLbl.textContent = t('live.pids');
  const pidWrap = el('div'); pidWrap.appendChild(pidLbl); pidWrap.appendChild(pidSel);
  left.appendChild(pidWrap);

  const prog = progressBar(0); prog.className = 'progress mb hidden'; prog.id = 'liveProg';
  left.appendChild(prog);
  const status = el('div', 'muted mb'); status.id = 'liveStatus';
  status.textContent = t('live.disconnected');
  left.appendChild(status);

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

  let connected = false, timer = null, phase = 0;
  const snap = {};
  let recording = false, recData = [], recTimer = null;

  const GAUGES = [
    { pid: '010C', label: 'RPM', unit: 'rpm', min: 0, max: 8000, color: '#ff6b1a', warn: 7000,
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
    cardEl.innerHTML = `<canvas id="g_${g.pid}" style="width:100%;height:120px"></canvas>`;
    right.appendChild(cardEl);
    g.cv = cardEl.querySelector('canvas');
    g.el = cardEl;
  });
  const chartCard = card(t('live.rpmChart'), '📈');
  chartCard.style.gridColumn = '1 / -1';
  const cv = el('canvas'); cv.style.width = '100%'; cv.style.height = '160px'; cv.id = 'liveChart';
  chartCard.appendChild(cv);
  right.appendChild(chartCard);

  const rpmHist = [];
  const pidHist = {}; // per-PID history for multi-line overlay
  const PID_COLORS = ['#ff6b1a','#58a6ff','#3fb950','#d2a8ff','#f85149','#f0883e','#79c0ff','#a5d6ff'];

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
    GAUGES.forEach(g => {
      if (!sel.includes(g.pid)) { g.el.style.opacity = '.25'; return; }
      g.el.style.opacity = '';
      let v = g.pid === '010C' ? rpm : g.pid === '010D' ? pr.spd + p * pr.spd * 0.2 : g.fn(p);
      if (g.pid === '010D') v = BF.speed(v);
      else if (g.pid === '0105' || g.pid === '010F') v = BF.temp(v);
      gauge(g.cv, v, g.min, g.max, g.label, g.unit, g.warn);
    });
    rpmHist.push(rpm);
    if (rpmHist.length > 120) rpmHist.shift();
    // multi-PID overlay: track every selected PID, normalize each to its gauge range
    const selNow = selectedPids();
    selNow.forEach(pid => {
      const g = GAUGES.find(x => x.pid === pid);
      let v;
      if (g) v = g.pid === '010C' ? rpm : g.pid === '010D' ? pr.spd + p * pr.spd * 0.2 : g.fn(p);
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
    else lineChart(cv, rpmHist.slice(-60), { min: 0, max: 8000, color: '#ff6b1a' });
    // legend rows for all selected PIDs (compact)
    document.querySelectorAll('.live-extra').forEach(e => e.remove());
    selNow.forEach((pid, i) => {
      const [id, name] = PID_LIST.find(x => x[0] === pid) || [pid, pid];
      const row = el('div', 'live-extra muted');
      row.style.cssText = 'font-size:11px;font-family:monospace;display:flex;gap:6px;align-items:center';
      row.innerHTML = `<span style="width:10px;height:3px;background:${PID_COLORS[i%8]};display:inline-block"></span>${id} ${name}`;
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
      connBtn.innerHTML = `▶ ${t('common.connect')}`;
      connBtn.classList.remove('danger'); connBtn.classList.add('primary');
      status.textContent = t('live.disconnected');
      status.className = 'muted mb';
      recBtn.classList.add('hidden');
      return;
    }
    connected = true; phase = BF.rand(0, 6);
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
    const rows = selectedPids().map(pid => {
      const g = GAUGES.find(x => x.pid === pid);
      return `<div class="flex between" style="font-size:12px;font-family:monospace">
        <span>${pid}</span><b>${g ? (g.fn((Math.sin(phase*0.4)+1)/2)).toFixed(1) : BF.rand(0,100).toFixed(1)}</b></div>`;
    }).join('');
    c.innerHTML = `<h3><span class="ico">📸</span>${t('live.snapshot')}</h3>
      <div class="mono" style="font-size:11px">${new Date().toLocaleTimeString()}</div>
      <div class="mt" style="display:grid;gap:4px">${rows || '<span class="muted">—</span>'}</div>`;
    toast(t('toast.saved'));
  };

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
      // download CSV
      downloadCSV('live_data.csv', ['time_ms','rpm','throttle_phase'],
        recData.map(r => [r.t, r.rpm, r.p]));
      c.innerHTML = `<h3><span class="ico">✅</span>${t('live.saved')}</h3>
        <div class="muted" style="font-size:12px">${recData.length} samples → live_data.csv</div>`;
      toast(t('toast.exported'));
    }
  };
}
