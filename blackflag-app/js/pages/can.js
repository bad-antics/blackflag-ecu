/* ============ CAN Bus Monitor — raw frame stream ============ */
const CAN_IDS = [
  ['0x7E0', 'ECM/PCM'], ['0x7E1', 'TCM'], ['0x7E4', 'ABS'], ['0x7E2', 'Airbag'],
  ['0x7E3', 'Cluster'], ['0x7B0', 'BCM'], ['0x1A0', 'EPS'], ['0x2C1', 'SRS'],
  ['0x330', 'HVAC'], ['0x3E7', 'Gateway'], ['0x7DF', 'OBD Broadcast'], ['0x18DB33F1', 'TP Func'],
];

function page_can(root) {
  const wrap = el('div', 'grid');
  wrap.style.gridTemplateColumns = '280px 1fr';
  wrap.style.gap = '14px';

  // left controls
  const left = card(t('can.title'), '📡');
  left.appendChild(el('div', 'muted mb', t('can.subtitle')));

  const speedSel = document.createElement('select');
  speedSel.innerHTML = `<option value="500">CAN 500kbit/s</option><option value="250">CAN 250kbit/s</option><option value="1000">CAN-FD 1Mbit/s</option>`;
  const spdRow = el('div', 'form-row'); spdRow.appendChild(speedSel);
  left.appendChild(spdRow);

  const filtLbl = el('div', 'fld mt'); filtLbl.textContent = t('can.filter');
  const filtInp = document.createElement('input');
  filtInp.id = 'canFilter'; filtInp.placeholder = '0x7E0, 0x7E1...';
  const filtW = el('div'); filtW.appendChild(filtLbl); filtW.appendChild(filtInp);
  left.appendChild(filtW);

  const stat = el('div', 'muted mb mt'); stat.id = 'canStat'; stat.textContent = '0 ' + t('can.frames');
  left.appendChild(stat);

  const btns = el('div', 'flex gap8');
  const startBtn = el('button', 'btn primary', `▶ ${t('can.start')}`);
  const stopBtn = el('button', 'btn danger hidden', `■ ${t('can.stop')}`);
  btns.appendChild(startBtn); btns.appendChild(stopBtn);
  left.appendChild(btns);
  wrap.appendChild(left);

  // right: frame table + rate chart
  const right = el('div'); right.style.display = 'grid'; right.style.gap = '14px'; right.style.alignContent = 'start';

  const tblCard = card('', '📋'); tblCard.id = 'canTable';
  tblCard.innerHTML = `<div class="muted">—</div>`;
  right.appendChild(tblCard);

  const chartCard = card(t('can.rate'), '📈'); chartCard.id = 'canChartCard';
  const cv = el('canvas'); cv.style.width = '100%'; cv.style.height = '120px'; cv.id = 'canChart';
  chartCard.appendChild(cv);
  right.appendChild(chartCard);

  wrap.appendChild(right);
  root.appendChild(wrap);

  let running = false, timer = null, count = 0;
  const frames = [];
  const rateHist = [];

  function filtOk(id) {
    const f = filtInp.value.trim().toUpperCase();
    if (!f) return true;
    return f.split(',').some(x => x.trim() && id.toUpperCase().includes(x.trim()));
  }

  function randFrame() {
    const [id, name] = BF.pick(CAN_IDS);
    const dlc = BF.ri(0, 8);
    const data = Array.from({ length: dlc }, () => BF.ri(0, 255).toString(16).padStart(2, '0').toUpperCase()).join(' ');
    return { id, name, data, dir: Math.random() < 0.4 ? 'TX' : 'RX', time: performance.now() };
  }

  // sim-aware frames: powertrain IDs carry live OBD-style payloads,
  // bus goes quiet when the engine is off
  const B = n => (n & 0xFF).toString(16).padStart(2, '0').toUpperCase();
  function simFrame() {
    const S = BF.sim.state, on = S.engineOn, r = Math.random();
    let id, name;
    if (!on) {
      if (r < 0.4) { id = '0x3E7'; name = 'Gateway'; }
      else if (r < 0.7) { id = '0x7E3'; name = 'Cluster'; }
      else if (r < 0.9) { id = '0x7B0'; name = 'BCM'; }
      else { const p = BF.pick(CAN_IDS); id = p[0]; name = p[1]; }
    } else {
      if (r < 0.34) { id = '0x7E0'; name = 'ECM/PCM'; }
      else if (r < 0.48) { id = '0x7E1'; name = 'TCM'; }
      else if (r < 0.58) { id = '0x7E4'; name = 'ABS'; }
      else if (r < 0.68) { id = '0x7E3'; name = 'Cluster'; }
      else if (r < 0.78) { id = '0x3E7'; name = 'Gateway'; }
      else { const p = BF.pick(CAN_IDS); id = p[0]; name = p[1]; }
    }
    const dir = Math.random() < 0.4 ? 'TX' : 'RX';
    let data;
    if (id === '0x7E0' && on) {
      // OBD Mode $01 responses packed: RPM(010C) + Speed(010D)
      const rpmEnc = Math.round(S.rpm * 4);
      const spd = Math.min(255, Math.round(S.speedKmh));
      data = `04 41 0C ${B(rpmEnc >> 8)} ${B(rpmEnc)} 41 0D ${B(spd)} ${B(S.gear)}`;
    } else if (id === '0x7E1' && on) {
      const thr = Math.min(255, Math.round(S.throttlePct * 2.55));
      data = `04 41 0D ${B(Math.min(255, Math.round(S.speedKmh)))} ${B(S.gear)} 41 11 ${B(thr)} ${B(Math.round(S.volt * 10))}`;
    } else {
      const dlc = BF.ri(2, 8);
      data = Array.from({ length: dlc }, () => BF.ri(0, 255).toString(16).padStart(2, '0').toUpperCase()).join(' ');
    }
    return { id, name, data, dir, time: performance.now() };
  }

  function renderRows() {
    const c = document.getElementById('canTable');
    const show = frames.slice(-40).reverse();
    c.innerHTML = `<h3><span class="ico">📋</span>${t('can.title')} (${count})</h3>`;
    c.appendChild(table(
      ['#', t('can.time'), t('can.id'), t('scan.module'), t('can.dir'), t('can.data')],
      show.map((f, i) => [
        `<span class="muted mono">${frames.length - i}</span>`,
        `<span class="mono muted">${(f.time / 1000).toFixed(3)}s</span>`,
        `<span class="mono badge ${f.dir === 'TX' ? 'orange' : 'blue'}">${f.id}</span>`,
        esc(f.name),
        `<span class="badge ${f.dir === 'TX' ? 'orange' : 'green'}">${f.dir}</span>`,
        `<span class="mono" style="font-size:11px">${f.data || '—'}</span>`
      ])
    ));
  }

  function tick() {
    if (!running) return;
    // engine off → bus mostly silent; engine on → normal bus load
    const n = BF.sim.state.engineOn ? BF.ri(1, 4) : (Math.random() < 0.6 ? 0 : 1);
    for (let i = 0; i < n; i++) {
      const f = simFrame();
      if (!filtOk(f.id)) continue;
      frames.push(f); count++;
    }
    rateHist.push(n);
    if (rateHist.length > 60) rateHist.shift();
    document.getElementById('canStat').textContent = `${count} ${t('can.frames')}`;
    renderRows();
    lineChart(document.getElementById('canChart'), rateHist, { min: 0, max: 8, color: '#3fb950' });
  }

  startBtn.onclick = () => {
    running = true; count = 0; frames.length = 0; rateHist.length = 0;
    startBtn.classList.add('hidden'); stopBtn.classList.remove('hidden');
    timer = setInterval(tick, 200);
    BFApp.timers.push(timer);
    toast(t('can.start') + '...');
  };
  stopBtn.onclick = () => {
    running = false; clearInterval(timer);
    startBtn.classList.remove('hidden'); stopBtn.classList.add('hidden');
    addHistory('scan');
  };
  filtInp.oninput = () => { frames.length = 0; count = 0; };
}
