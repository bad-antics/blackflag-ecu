/* ============ Performance Tuning ============ */
function page_performance(root) {
  const wrap = el('div');

  const tabs = el('div', 'tabs');
  const contents = {};
  const defs = [
    ['fuel', 'perf.fuel', buildFuel],
    ['timing', 'perf.timing', buildTiming],
    ['boost', 'perf.boost', buildBoost],
    ['limits', 'perf.limits', buildLimits],
  ];
  defs.forEach(([id, key], i) => {
    const tab = el('div', 'tab' + (i === 0 ? ' active' : ''), t(key));
    tab.dataset.tab = id;
    tab.onclick = () => {
      tabs.querySelectorAll('.tab').forEach(x => x.classList.remove('active'));
      tab.classList.add('active');
      Object.values(contents).forEach(c => c.classList.add('hidden'));
      contents[id].classList.remove('hidden');
    };
    tabs.appendChild(tab);
  });
  wrap.appendChild(tabs);

  const dynoCard = card(t('perf.dyno'), '📈');
  dynoCard.id = 'dynoCard';
  const dynoChart = document.createElement('canvas'); dynoChart.className = 'chart'; dynoChart.style.height = '200px';
  dynoCard.appendChild(dynoChart);
  wrap.appendChild(dynoCard);

  defs.forEach(([id, key, builder]) => {
    const c = el('div', 'card mt'); c.id = 'tab_' + id;
    if (id !== 'fuel') c.classList.add('hidden');
    builder(c);
    contents[id] = c;
    wrap.appendChild(c);
  });
  root.appendChild(wrap);

  function sliderRow(parent, label, min, max, def, unit) {
    const row = el('div', 'mb');
    row.innerHTML = `<div class="flex between" style="font-size:12px;margin-bottom:4px">
      <span>${label}</span><b class="mono" id="pv_${label.replace(/\W/g,'')}">${def} ${unit}</b></div>`;
    const inp = document.createElement('input');
    inp.type = 'range'; inp.min = min; inp.max = max; inp.value = def; inp.style.width = '100%';
    inp.oninput = () => {
      document.getElementById('pv_' + label.replace(/\W/g,'')).textContent = inp.value + ' ' + unit;
      updateDyno();
    };
    row.appendChild(inp); parent.appendChild(row);
    return inp;
  }

  function buildFuel(c) {
    c.innerHTML = `<h3><span class="ico">⛽</span>${t('perf.fuel')}</h3>`;
    sliderRow(c, t('perf.targetAFR'), 10.0, 15.0, 14.7, 'λ');
    sliderRow(c, 'Fuel Pressure', 30, 120, 58, 'psi');
    sliderRow(c, 'Injector Dead Time', 0, 5, 1.2, 'ms');
    sliderRow(c, 'Fuel Trim', -20, 20, 0, '%');
  }
  function buildTiming(c) {
    c.innerHTML = `<h3><span class="ico">⏱️</span>${t('perf.timing')}</h3>`;
    sliderRow(c, t('perf.wotTiming'), 0, 40, 28, '°');
    sliderRow(c, 'Idle Timing', -10, 20, 8, '°');
    sliderRow(c, 'Timing Advance Curve', -10, 30, 15, '%');
    sliderRow(c, 'Knock Retard', 0, 20, 5, '°');
  }
  function buildBoost(c) {
    c.innerHTML = `<h3><span class="ico">💨</span>${t('perf.boost')}</h3>`;
    sliderRow(c, t('perf.boostPressure'), 0, 35, 12, 'psi');
    sliderRow(c, 'Wastegate Duty', 0, 100, 60, '%');
    sliderRow(c, 'Boost By Gear', -10, 20, 5, '%');
    sliderRow(c, 'Overboost Protection', 0, 50, 20, 'psi');
  }
  function buildLimits(c) {
    c.innerHTML = `<h3><span class="ico">🚗</span>${t('perf.limits')}</h3>`;
    sliderRow(c, t('perf.revLimit'), 4000, 9000, 6800, 'rpm');
    sliderRow(c, t('perf.speedLimit'), 100, 320, 250, 'km/h');
    sliderRow(c, t('perf.gearLim'), 1, 8, 6, 'gear');
    sliderRow(c, 'Torque Limit', 50, 150, 100, '%');
  }

  // dyno simulation chart
  const hpVals = [320, 340, 365, 390, 415, 430, 425, 400];
  const tqVals = [350, 365, 375, 380, 378, 370, 355, 335];
  let baseline = null;
  const rpmLabels = ['1000','2000','3000','4000','5000','6000','7000','8000'];

  // A/B buttons above dyno card
  const abRow = el('div', 'flex gap8 mb');
  const baseBtn = el('button', 'btn sm', `📊 ${t('perf.baseline')}`);
  const clrBaseBtn = el('button', 'btn sm hidden', `✕ ${t('perf.compare')}`);
  abRow.appendChild(baseBtn); abRow.appendChild(clrBaseBtn);
  dynoCard.appendChild(abRow);
  const liveLbl = el('div', 'muted mb', '—');
  liveLbl.id = 'perfLive'; liveLbl.style.fontSize = '12px';
  dynoCard.appendChild(liveLbl);

  function dynoFactor() {
    const boost = +(document.querySelector('#tab_boost input')?.value || 12);
    const tim = +(document.querySelector('#tab_timing input')?.value || 28);
    const fuel = +(document.querySelector('#tab_fuel input')?.value || 14.7);
    // active tune from the Tunes page adds its own modifier
    const at = BF.store.get('activeTune', null);
    const tuneMul = at && at.params
      ? 1 + (at.params.boost || 0) * 0.012 + (at.params.timing || 0) * 0.003 + Math.abs(at.params.fuel || 0) * 0.002
      : 1;
    return (1 + (boost - 12) * 0.008 + (tim - 28) * 0.005 - Math.abs(fuel - 14.7) * 0.01) * tuneMul;
  }
  function currentHp() { return hpVals.map(v => Math.round(v * dynoFactor())); }

  function dualBarChart(canvas, labels, base, cur) {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const dpr = window.devicePixelRatio || 1;
    const W = canvas.clientWidth || 600, H = canvas.clientHeight || 200;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.scale(dpr, dpr); ctx.clearRect(0, 0, W, H);
    const all = [...base, ...cur];
    const max = Math.max(...all) * 1.15 || 1;
    const bw = (W - 40) / cur.length;
    ctx.font = '10px sans-serif'; ctx.textAlign = 'center';
    cur.forEach((v, i) => {
      const x = 20 + i * bw;
      // baseline bar (gray, behind)
      const hb = (base[i] / max) * (H - 44);
      ctx.fillStyle = 'rgba(128,128,128,.45)';
      ctx.fillRect(x + bw * 0.1, H - 28 - hb, bw * 0.3, hb);
      // current bar (orange)
      const hc = (v / max) * (H - 44);
      const g = ctx.createLinearGradient(0, H - 28 - hc, 0, H - 28);
      g.addColorStop(0, '#ffb347'); g.addColorStop(1, '#ff6b1a');
      ctx.fillStyle = g;
      ctx.fillRect(x + bw * 0.45, H - 28 - hc, bw * 0.35, hc);
      // delta label
      const d = v - base[i];
      ctx.fillStyle = d >= 0 ? '#3fb950' : '#f85149';
      ctx.fillText((d >= 0 ? '+' : '') + d, x + bw * 0.45 + bw * 0.175, H - 32 - hc);
      ctx.fillStyle = '#9aa7b4';
      ctx.fillText(labels[i], x + bw * 0.45 + bw * 0.175, H - 10);
    });
    // legend
    ctx.textAlign = 'start'; ctx.font = '11px sans-serif';
    ctx.fillStyle = 'rgba(128,128,128,.8)'; ctx.fillRect(W - 130, 8, 10, 10);
    ctx.fillStyle = '#9aa7b4'; ctx.fillText('Baseline', W - 116, 17);
    ctx.fillStyle = '#ff6b1a'; ctx.fillRect(W - 130, 24, 10, 10);
    ctx.fillStyle = '#e6edf3'; ctx.fillText('Current', W - 116, 33);
    ctx.textAlign = 'start';
  }

  function updateDyno() {
    const cur = currentHp();
    if (baseline) {
      dualBarChart(dynoChart, rpmLabels, baseline, cur);
    } else {
      barChart(dynoChart, rpmLabels, cur, { color: '#ff6b1a', color2: '#ffb347' });
    }
    drawLiveMarker();
  }

  // live RPM marker + power readout from the shared simulator
  function curveAt(vals, rpm) {
    const f = Math.max(0, Math.min(7.999, (rpm - 1000) / 1000));
    const i = Math.floor(f), fr = f - i;
    return vals[i] * (1 - fr) + vals[Math.min(i + 1, 7)] * fr;
  }
  function drawLiveMarker() {
    const ctx = dynoChart.getContext('2d'); if (!ctx) return;
    const W = dynoChart.clientWidth || 600, H = dynoChart.clientHeight || 200;
    const rpm = BF.sim.state.rpm;
    const f = Math.max(0, Math.min(0.999, (rpm - 1000) / 7000));
    const bw = (W - 40) / 8;
    const x = 20 + (f * 8 + 0.5) * bw;
    ctx.save();
    ctx.strokeStyle = 'rgba(88,166,255,.9)'; ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 3]);
    ctx.beginPath(); ctx.moveTo(x, 6); ctx.lineTo(x, H - 24); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#58a6ff'; ctx.font = '10px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(Math.round(rpm) + ' rpm', x, 14);
    ctx.restore();
  }
  const perfLv = setInterval(() => {
    const lbl = document.getElementById('perfLive');
    if (!lbl || !lbl.isConnected) { clearInterval(perfLv); return; }
    const S = BF.sim.state, f = dynoFactor();
    const hp = curveAt(hpVals, S.rpm) * f, tq = curveAt(tqVals, S.rpm) * f;
    const at = BF.store.get('activeTune', null);
    const tuneTag = at ? ` <span class="badge purple" style="font-size:10px">🎯 ${esc(at.name || 'tune')}</span>` : '';
    lbl.innerHTML = S.engineOn
      ? `⚡ <b class="mono">${Math.round(S.rpm)}</b> rpm → ~<b class="mono">${Math.round(hp)}</b> hp · <b class="mono">${Math.round(tq)}</b> tq <span class="muted">(dyno factor ${f.toFixed(2)}×)</span>${tuneTag}`
      : `<span class="muted">${t('dash.engineOff')} — ${t('perf.dyno')}</span>${tuneTag}`;
    drawLiveMarker();
  }, 1000);
  if (window.BFApp && BFApp.timers) BFApp.timers.push(perfLv);
  baseBtn.onclick = () => {
    baseline = currentHp();
    clrBaseBtn.classList.remove('hidden');
    toast(t('perf.baselineSet'));
    updateDyno();
  };
  clrBaseBtn.onclick = () => { baseline = null; clrBaseBtn.classList.add('hidden'); updateDyno(); };
  updateDyno();

  // redraw on resize
  window.addEventListener('resize', updateDyno);
}
