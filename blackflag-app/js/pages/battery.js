/* ============ Battery & Charging + HV Battery diagnostics (VCDS-style) ============ */
function page_battery(root) {
  const wrap = el('div');
  wrap.innerHTML = `<div class="flex between mb"><h2 style="margin:0"><span class="ico">🔋</span>${t('batt.title')}</h2>
    <div class="tabs"><div class="tab active" data-t="lead">${t('batt.lead')}</div><div class="tab" data-t="hv">${t('batt.hv')}</div></div></div>
    <div id="battBody"></div>`;
  root.appendChild(wrap);

  const body = document.getElementById('battBody');

  function renderLead() {
    body.innerHTML = `
      <div class="card"><h3>${t('batt.leadTest')}</h3>
        <div class="grid cols-4 gap8" id="battStats"></div>
        <div class="mt"><button class="btn primary" id="battRun">▶ ${t('batt.runTest')}</button>
        <button class="btn sm ml8" id="battHist">📋 ${t('batt.history')}</button></div>
        <canvas id="battChart" class="chart mt" style="height:160px"></canvas>
        <div id="battResult" class="mt"></div></div>
      <div class="grid cols-2 gap8 mt">
        <div class="card"><h3>${t('batt.charging')}</h3><div id="battCharge"></div></div>
        <div class="card"><h3>${t('batt.tests')}</h3><div id="battTests"></div></div>
      </div>`;

    const st = document.getElementById('battStats');
    const simV = BF.sim ? BF.sim.get('volt') : 13.9;
    const stats = [
      ['12V System', `<span class="mono" id="battLiveV">${simV.toFixed(2)} V</span>`],
      ['Cranking Voltage', (simV - BF.rand(2.5, 4)).toFixed(2) + ' V'],
      ['Charging Current', `<span class="mono" id="battLiveA">—</span>`],
      ['Alternator RPM', BF.ri(1200, 6500).toLocaleString()],
    ];
    st.innerHTML = stats.map(([k,v]) => `<div class="card" style="padding:10px"><div class="muted" style="font-size:11px">${k}</div><b class="mono" style="font-size:16px">${v}</b></div>`).join('');

    // live 12V system + charging current (follows engine state)
    const biv = setInterval(() => {
      const box = document.getElementById('battStats');
      if (!box || !box.isConnected) { clearInterval(biv); return; }
      const v = BF.sim ? BF.sim.get('volt') : 12.6;
      const on = BF.sim ? BF.sim.get('engineOn') : false;
      const ve = document.getElementById('battLiveV');
      if (ve) { ve.textContent = v.toFixed(2) + ' V'; ve.style.color = v > 14.5 ? 'var(--red)' : v < 12 ? 'var(--red)' : 'var(--green)'; }
      const ae = document.getElementById('battLiveA');
      if (ae) ae.textContent = (on ? BF.rand(15, 45) : BF.rand(-0.8, 0.3)).toFixed(1) + ' A';
    }, 1000);
    if (window.BFApp && BFApp.timers) BFApp.timers.push(biv);

    // charging system analysis
    const cc = document.getElementById('battCharge');
    const charge = [
      ['Alternator Output', `${(simV + BF.rand(0, 0.4)).toFixed(2)} V`, 'green'],
      ['Ripple Voltage', `${BF.rand(20,120).toFixed(0)} mV`, BF.rand(0,1) > 0.15 ? 'green' : 'yellow'],
      ['Diode Check', BF.rand(0,1) > 0.1 ? t('test.pass') : t('test.warn'), BF.rand(0,1) > 0.1 ? 'green' : 'yellow'],
      ['Regulator', t('test.pass'), 'green'],
    ];
    cc.innerHTML = charge.map(([k,v,c]) => `<div class="flex between mb" style="font-size:13px;padding:6px 0;border-bottom:1px solid var(--border)"><span>${k}</span><span class="badge ${c}">${v}</span></div>`).join('');

    const tests = document.getElementById('battTests');
    const tlist = [
      ['batt.t.noLoad', 'batt.t.noLoadD'], ['batt.t.load', 'batt.t.loadD'],
      ['batt.t.crank', 'batt.t.crankD'], ['batt.t.parasitic', 'batt.t.parasiticD'],
    ];
    tests.innerHTML = tlist.map(([k,d]) => `<div class="mb" style="font-size:12px"><b>${t(k)}</b><div class="muted">${t(d)}</div></div>`).join('');

    document.getElementById('battRun').onclick = function() {
      this.disabled = true; this.textContent = t('test.running');
      const data = Array.from({length: 40}, () => (BF.sim ? BF.sim.get('volt') : 14) + BF.rand(-0.15, 0.15));
      setTimeout(() => {
        lineChart(document.getElementById('battChart'), data, { min: 12, max: 16, color: '#3fb950' });
        const ok = BF.rand(0,1) > 0.2;
        const avgV = +(data.reduce((a,b)=>a+b,0)/data.length).toFixed(2);
        const histArr = BF.store.get('batteryTests', []);
        histArr.unshift({ ts: Date.now(), v: avgV, ok });
        BF.store.set('batteryTests', histArr.slice(0, 30));
        document.getElementById('battResult').innerHTML =
          `<div class="badge ${ok ? 'green' : 'yellow'}">${ok ? '✔ ' + t('batt.testOk') : '⚠ ' + t('batt.testWarn')}</div>
           <div class="muted mt" style="font-size:12px">${t('batt.testNote')}</div>`;
        this.disabled = false; this.innerHTML = `▶ ${t('batt.runTest')}`;
        addHistory('scan');
      }, 1200);
    };
    document.getElementById('battHist').onclick = () => {
      const histArr = BF.store.get('batteryTests', []);
      document.getElementById('battResult').innerHTML =
        `<div class="card" style="font-size:12px"><b>${t('batt.historyTitle')}</b><div class="mt">` +
        (histArr.length
          ? histArr.slice(0, 10).map(h => `<div class="flex between" style="padding:4px 0;border-bottom:1px solid var(--border)">
              <span class="muted">${new Date(h.ts).toLocaleDateString()}</span>
              <span class="badge ${h.ok ? 'green' : 'yellow'}">${h.ok ? t('test.pass') : t('test.warn')}</span>
              <span class="mono">${h.v.toFixed(2)}V</span></div>`).join('')
          : `<div class="muted">${t('dtc.noResults')}</div>`) + `</div></div>`;
    };
  }

  function renderHV() {
    body.innerHTML = `
      <div class="card"><h3>🔋 ${t('batt.hvPack')} — ${t('batt.hybrid')}</h3>
        <div class="grid cols-4 gap8" id="hvStats"></div>
        <div class="card mt"><h3>${t('batt.cells')}</h3><div id="hvCells" class="grid cols-8 gap8"></div></div>
        <div class="grid cols-2 gap8 mt">
          <div class="card"><h3>${t('batt.temps')}</h3><div id="hvTemps"></div></div>
          <div class="card"><h3>${t('batt.health')}</h3><div id="hvHealth"></div></div>
        </div></div>`;

    const cells = 96;
    const cellV = Array.from({length: cells}, () => BF.rand(3.5, 3.75));
    const mean = cellV.reduce((a,b)=>a+b,0)/cells;
    const spread = Math.max(...cellV) - Math.min(...cellV);

    document.getElementById('hvStats').innerHTML = [
      ['Pack Voltage', (cellV.length * mean).toFixed(1) + ' V'],
      ['SOC', BF.ri(35, 95) + '%'],
      ['SOH', BF.ri(88, 99) + '%'],
      ['Max Cell Δ', spread.toFixed(3) + ' V'],
      ['Pack Current', (BF.rand(-80, 120)).toFixed(1) + ' A'],
      ['Insulation', '> 500 Ω/V'],
      ['Min Cell', Math.min(...cellV).toFixed(3) + ' V'],
      ['Max Cell', Math.max(...cellV).toFixed(3) + ' V'],
    ].map(([k,v]) => `<div class="card" style="padding:10px"><div class="muted" style="font-size:11px">${k}</div><b class="mono" style="font-size:14px">${v}</b></div>`).join('');

    document.getElementById('hvCells').innerHTML = cellV.map((v,i) => {
      const dev = Math.abs(v - mean);
      const col = dev > 0.15 ? 'var(--red)' : dev > 0.08 ? 'var(--yellow)' : 'var(--green)';
      return `<div style="text-align:center"><div style="height:24px;background:${col};border-radius:3px;opacity:.8"></div>
        <span class="mono" style="font-size:9px">${v.toFixed(2)}</span></div>`;
    }).join('');

    document.getElementById('hvTemps').innerHTML = [
      ['HV+ Module', BF.rand(22, 38).toFixed(0) + ' °C'],
      ['HV- Module', BF.rand(21, 36).toFixed(0) + ' °C'],
      ['Coolant Loop', BF.rand(25, 45).toFixed(0) + ' °C'],
      ['Coolant Return', BF.rand(20, 40).toFixed(0) + ' °C'],
      ['Coolant Flow', BF.rand(8, 25).toFixed(1) + ' L/min'],
      ['Coolant Pump', BF.ri(20, 100) + '%'],
    ].map(([k,v]) => `<div class="flex between mb" style="font-size:12px;padding:5px 0;border-bottom:1px solid var(--border)"><span>${k}</span><b class="mono">${v}</b></div>`).join('');

    const health = spread > 0.2 ? ['warn', t('batt.cellWarn')] : ['green', t('batt.cellOk')];
    document.getElementById('hvHealth').innerHTML = [
      [t('batt.soh'), BF.ri(88,99) + '%', 'green'],
      [t('batt.balance'), spread.toFixed(3) + ' V', spread > 0.15 ? 'yellow' : 'green'],
      [t('batt.insulation'), '> 500 Ω/V', 'green'],
      [t('batt.state'), health[1], health[0]],
    ].map(([k,v,c]) => `<div class="flex between mb" style="font-size:12px;padding:5px 0;border-bottom:1px solid var(--border)"><span>${k}</span><span class="badge ${c}">${v}</span></div>`).join('');
  }

  wrap.querySelectorAll('.tab').forEach(tb => {
    tb.onclick = () => {
      wrap.querySelectorAll('.tab').forEach(x => x.classList.remove('active'));
      tb.classList.add('active');
      tb.dataset.t === 'hv' ? renderHV() : renderLead();
    };
  });
  renderLead();
}
