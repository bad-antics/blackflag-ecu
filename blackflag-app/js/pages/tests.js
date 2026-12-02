/* ============ System Tests — OBD-II Mode 05-08 monitors ============ */
function page_tests(root) {
  const wrap = el('div');
  const tabs = el('div', 'tabs');
  const contents = {};
  const defs = [
    ['o2', 'test.o2', buildO2],
    ['evap', 'test.evap', buildEvap],
    ['cat', 'test.cat', buildCat],
    ['egr', 'test.egr', buildEgr],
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

  defs.forEach(([id, key, builder]) => {
    const c = el('div', 'card mt'); c.id = 'tt_' + id;
    if (id !== 'o2') c.classList.add('hidden');
    builder(c);
    contents[id] = c;
    wrap.appendChild(c);
  });
  root.appendChild(wrap);

  function runBtn(parent, label, cb) {
    const b = el('button', 'btn primary sm', label || `▶ ${t('test.run')}`);
    b.onclick = cb;
    parent.appendChild(b);
    return b;
  }
  function result(parent, html) {
    const r = el('div', 'mt'); r.id = 'res_' + parent.id;
    r.innerHTML = html;
    parent.appendChild(r);
    return r;
  }

  /* ---- O2 Sensor Monitor (Mode 05) ---- */
  function buildO2(c) {
    c.innerHTML = `<h3><span class="ico">🫧</span>${t('test.o2')}</h3>
      <div class="muted mb" style="font-size:12px">${t('test.o2desc')}</div>`;
    const grid = el('div', 'grid cols-2 gap8');
    ['B1S1','B1S2','B2S1','B2S2'].forEach((s, i) => {
      const d = el('div', 'card'); d.style.padding = '10px';
      d.innerHTML = `<div class="flex between"><b class="mono">${s}</b><span class="flex gap4"><span class="badge green" style="font-size:9px">LIVE</span><span class="badge" id="o2s_${i}">${t('test.pending')}</span></span></div>
        <canvas id="o2cv_${i}" style="width:100%;height:70px;margin-top:6px"></canvas>
        <div class="muted mono" style="font-size:10px" id="o2m_${i}">—</div>`;
      grid.appendChild(d);
      // simulated waveform data — upstream sensors track BF.sim O2, downstream damped
      const upstream = i % 2 === 0;
      const center = BF.sim ? (upstream ? BF.sim.get('o2up') : BF.sim.get('o2dn')) : 0.6;
      const amp = upstream ? 0.38 : 0.1;
      const data = Array.from({length: 60}, (_, j) =>
        Math.max(0.02, Math.min(1.2, center + amp * Math.sin(j * 0.6 + i * 2) + BF.rand(-0.06, 0.06))));
      const cv = d.querySelector('canvas');
      cv._data = data;
      setTimeout(() => lineChart(cv, data, { min: 0, max: 1.2, color: ['#3fb950','#58a6ff','#d2a8ff','#f0883e'][i] }), 50);
    });
    c.appendChild(grid);
    // live O2 waveforms driven by the shared simulator (upstream tracks o2up, downstream o2dn)
    if (BF.sim) {
      const bufs = [[], [], [], []];
      const cols = ['#3fb950', '#58a6ff', '#d2a8ff', '#f0883e'];
      const liv = setInterval(() => {
        if (!document.getElementById('tt_o2') || !document.getElementById('tt_o2').isConnected) { clearInterval(liv); return; }
        const s = BF.sim.snapshot();
        for (let i = 0; i < 4; i++) {
          const upstream = i % 2 === 0;
          const base = upstream ? s.o2up : s.o2dn;
          const v = Math.max(0.02, Math.min(1.2, base + (i >= 2 ? 0.03 : 0) + BF.rand(-0.04, 0.04)));
          bufs[i].push(+v.toFixed(3)); if (bufs[i].length > 80) bufs[i].shift();
          const cv = document.getElementById('o2cv_' + i);
          if (cv && bufs[i].length > 2) lineChart(cv, bufs[i], { min: 0, max: 1.2, color: cols[i] });
          const m = document.getElementById('o2m_' + i);
          if (m && bufs[i].length > 12) {
            let cross = 0;
            for (let j = 1; j < bufs[i].length; j++) if ((bufs[i][j - 1] - 0.45) * (bufs[i][j] - 0.45) < 0) cross++;
            m.textContent = `cross: ${cross} | min: ${Math.min(...bufs[i]).toFixed(2)}V | max: ${Math.max(...bufs[i]).toFixed(2)}V`;
          }
        }
      }, 300);
      if (window.BFApp && BFApp.timers) BFApp.timers.push(liv);
    }
    const btn = runBtn(c);
    btn.onclick = () => {
      btn.disabled = true; btn.textContent = t('test.running');
      setTimeout(() => {
        c.querySelectorAll('[id^="o2s_"]').forEach((b, i) => {
          const ok = Math.random() < 0.8;
          b.className = 'badge ' + (ok ? 'green' : 'yellow');
          b.textContent = ok ? t('test.pass') : t('test.warn');
          const m = c.querySelector('#o2m_' + i);
          if (m) {
            const dd = c.querySelector('#o2cv_' + i)._data || [];
            m.textContent = `cross: ${BF.ri(5, 14)} | min: ${dd.length ? Math.min(...dd).toFixed(2) : '—'}V | max: ${dd.length ? Math.max(...dd).toFixed(2) : '—'}V`;
          }
        });
        btn.disabled = false; btn.textContent = `▶ ${t('test.run')}`;
        result(c, `<div class="badge green">${t('test.complete')} — Mode 05</div>`);
        addHistory('scan');
      }, 1500);
    };
  }

  /* ---- EVAP Test (Mode 08) ---- */
  function buildEvap(c) {
    c.innerHTML = `<h3><span class="ico">💨</span>${t('test.evap')}</h3>
      <div class="muted mb" style="font-size:12px">${t('test.evapdesc')}</div>`;
    runBtn(c).onclick = function() {
      this.disabled = true; this.textContent = t('test.running');
      const steps = [
        'EVAP system seal test...', 'Purge valve check...', 'Vent valve check...',
        'Pressure sensor calibration...', 'Small leak detection (0.020")...', 'Large leak detection (0.080")...'
      ];
      const log = result(c, `<div class="mono" id="evapLog" style="font-size:11px;background:var(--bg);border-radius:8px;padding:10px;line-height:1.8">—</div>`);
      steps.forEach((s, i) => {
        setTimeout(() => {
          const d = document.createElement('div');
          d.innerHTML = `<span class="muted">[${(i*0.8).toFixed(1)}s]</span> ${s} <span class="badge ${Math.random()<0.85?'green':'yellow'}">${Math.random()<0.85?t('test.pass'):t('test.warn')}</span>`;
          const lb = document.getElementById('evapLog'); if (lb) { lb.appendChild(d); lb.scrollTop = lb.scrollHeight; }
          if (i === steps.length - 1) {
            this.disabled = false; this.textContent = `▶ ${t('test.run')}`;
            const sum = el('div', 'mt');
            sum.innerHTML = `<div class="badge ${Math.random()<0.8?'green':'red'}">${t('test.complete')} — Mode 08 ${t('test.evap')}</div>`;
            c.appendChild(sum);
            addHistory('scan');
          }
        }, 600 + i * 700);
      });
    };
  }

  /* ---- Catalyst Monitor ---- */
  function buildCat(c) {
    c.innerHTML = `<h3><span class="ico">🔶</span>${t('test.cat')}</h3>
      <div class="muted mb" style="font-size:12px">${t('test.catdesc')}</div>`;
    const cv = document.createElement('canvas'); cv.style.width = '100%'; cv.style.height = '140px'; cv.className = 'chart';
    c.appendChild(cv);
    runBtn(c).onclick = function() {
      this.disabled = true; this.textContent = t('test.running');
      const data = Array.from({length: 50}, (_, i) => 0.5 + 0.35 * Math.sin(i * 0.3) + BF.rand(-0.1, 0.1));
      setTimeout(() => {
        lineChart(cv, data, { min: 0, max: 1.3, color: '#f0883e' });
        result(c, `<div class="grid cols-3 gap8 mt">
          <div class="card" style="padding:8px"><div class="muted" style="font-size:11px">B1S1</div><b class="mono">${(BF.sim ? BF.sim.get('o2up') : 0.5).toFixed(2)}V</b></div>
          <div class="card" style="padding:8px"><div class="muted" style="font-size:11px">B1S2</div><b class="mono">${(BF.sim ? BF.sim.get('o2dn') : 0.65).toFixed(2)}V</b></div>
          <div class="card" style="padding:8px"><div class="muted" style="font-size:11px">Δ</div><b class="mono" style="color:${Math.random()<0.8?'var(--green)':'var(--red)'}">${BF.rand(0.15,0.35).toFixed(2)}V</b></div>
        </div><div class="badge ${Math.random()<0.85?'green':'yellow'} mt">${t('test.complete')} — Mode 06 ${t('test.cat')}</div>`);
        this.disabled = false; this.textContent = `▶ ${t('test.run')}`;
        addHistory('scan');
      }, 1200);
    };
  }

  /* ---- EGR Monitor ---- */
  function buildEgr(c) {
    c.innerHTML = `<h3><span class="ico">♻️</span>${t('test.egr')}</h3>
      <div class="muted mb" style="font-size:12px">${t('test.egrdesc')}</div>`;
    runBtn(c).onclick = function() {
      this.disabled = true; this.textContent = t('test.running');
      setTimeout(() => {
        const pct = BF.rand(65, 98);
        result(c, `<div class="card" style="border-color:var(--accent)">
          <div class="flex between"><b>${t('test.egrFlow')}</b><span class="badge ${pct>75?'green':'yellow'}">${pct.toFixed(0)}%</span></div>
          <div class="progress mt"><div style="width:${pct}%"></div></div>
          <div class="grid cols-2 gap8 mt" style="font-size:12px">
            <div>Position sensor: <b class="mono">${BF.rand(0.8,4.5).toFixed(2)}V</b></div>
            <div>Duty cycle: <b class="mono">${BF.ri(30,90)}%</b></div>
          </div>
          <div class="badge ${pct>75?'green':'yellow'} mt">${t('test.complete')} — Mode 06 ${t('test.egr')}</div>
        </div>`);
        this.disabled = false; this.textContent = `▶ ${t('test.run')}`;
        addHistory('scan');
      }, 1400);
    };
  }
}
