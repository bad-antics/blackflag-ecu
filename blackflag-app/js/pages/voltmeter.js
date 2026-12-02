/* ============ Voltage Meter ============ */
function page_voltmeter(root) {
  const wrap = el('div', 'grid cols-2');
  wrap.style.gridTemplateColumns = 'minmax(280px,1fr) 1.6fr';

  const left = card(t('volt.title'), '⚡');
  left.appendChild(el('div', 'muted mb', t('volt.subtitle')));

  const gaugeWrap = el('div', 'gauge-wrap');
  const cv = document.createElement('canvas');
  cv.style.width = '220px'; cv.style.height = '150px';
  gaugeWrap.appendChild(cv);
  left.appendChild(gaugeWrap);

  const stats = el('div', 'grid cols-3 gap8 mb');
  const statEls = {};
  [['min','volt.min'],['max','volt.max'],['avg','volt.avg']].forEach(([k, key]) => {
    const c = el('div', 'card stat-card');
    c.style.padding = '10px';
    const num = el('div', 'num'); num.id = 'vm_' + k; num.style.fontSize = '18px'; num.textContent = '—';
    const lbl = el('div', 'lbl'); lbl.textContent = t(key);
    c.appendChild(num); c.appendChild(lbl);
    stats.appendChild(c); statEls[k] = num;
  });
  left.appendChild(stats);

  const warnEl = el('div', 'badge yellow hidden mb'); warnEl.id = 'vmWarn';
  left.appendChild(warnEl);

  const btns = el('div', 'flex gap8');
  const startBtn = el('button', 'btn primary', `▶ ${t('volt.start')}`);
  const stopBtn = el('button', 'btn danger hidden', `■ ${t('volt.stop')}`);
  btns.appendChild(startBtn); btns.appendChild(stopBtn);
  left.appendChild(btns);
  wrap.appendChild(left);

  const right = card(t('volt.chart'), '📊');
  const chart = document.createElement('canvas');
  chart.className = 'chart'; chart.style.height = '280px';
  right.appendChild(chart);
  wrap.appendChild(right);
  root.appendChild(wrap);

  let running = false, vals = [], timer = null;
  const hist = [];

  function tick() {
    // simulated voltage: idle ~13.8, cranking dips, noise
    let v = 13.8 + BF.rand(-0.4, 0.4);
    if (Math.random() < 0.03) v = BF.rand(10.5, 11.8); // dip
    if (Math.random() < 0.02) v = BF.rand(14.8, 15.8); // spike
    vals.push(v); hist.push(v);
    if (vals.length > 200) vals.shift();
    if (hist.length > 120) hist.shift();

    gauge(cv, v, 9, 16, t('volt.system'), 'V', 15.5);
    lineChart(chart, hist, { min: 9, max: 16, color: '#ff6b1a' });

    statEls.min.textContent = Math.min(...vals).toFixed(2);
    statEls.max.textContent = Math.max(...vals).toFixed(2);
    statEls.avg.textContent = (vals.reduce((a,b)=>a+b,0)/vals.length).toFixed(2);

    const warn = warnEl;
    if (v < 11.5) { warn.textContent = '⚠ ' + t('volt.warn.low'); warn.classList.remove('hidden'); }
    else if (v > 15.5) { warn.textContent = '⚠ ' + t('volt.warn.high'); warn.classList.remove('hidden'); }
    else warn.classList.add('hidden');
  }

  startBtn.onclick = () => {
    if (running) return;
    running = true; vals = []; hist.length = 0;
    startBtn.classList.add('hidden'); stopBtn.classList.remove('hidden');
    tick();
    timer = setInterval(tick, 200);
    BFApp.timers.push(timer);
  };
  stopBtn.onclick = () => {
    running = false; clearInterval(timer);
    startBtn.classList.remove('hidden'); stopBtn.classList.add('hidden');
  };
}
