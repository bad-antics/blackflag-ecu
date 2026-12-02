/* ============ Trip Computer — fuel economy & distance ============ */
function page_trip(root) {
  const wrap = el('div');
  wrap.innerHTML = `<div class="flex between mb"><h2 style="margin:0"><span class="ico">⛽</span>${t('trip.title')}</h2>
    <div class="flex gap8">
      <select id="tripVeh" class="input" style="width:auto"></select>
      <button class="btn sm" id="tripReset">${t('trip.reset')}</button>
    </div></div>
    <div class="card"><div class="grid cols-4 gap8" id="tripStats"></div></div>
    <div class="grid cols-2 gap8 mt">
      <div class="card"><h3>${t('trip.econHist')}</h3><canvas id="tripChart" class="chart"></canvas></div>
      <div class="card"><h3>${t('trip.tripA')} vs ${t('trip.tripB')}</h3><div id="tripAB"></div></div>
    </div>
    <div class="card mt"><h3>${t('trip.hist')}</h3><div id="tripLog" class="muted" style="font-size:12px">—</div></div>`;
  root.appendChild(wrap);

  const imperial = BF.isImperial();
  const distUnit = imperial ? 'mi' : 'km';
  const fuelUnit = imperial ? 'gal' : 'L';
  const convD = imperial ? 1.609 : 1;   // base stored as km → display mi
  const convF = imperial ? 0.264 : 1;   // base stored as L → display gal

  // vehicle selector
  const vs = document.getElementById('tripVeh');
  vs.innerHTML = '<option value="">— select vehicle —</option>' +
    Object.entries(VEHICLE_DB).map(([id, v]) => `<option value="${id}">${v.make} ${v.model}</option>`).join('');
  const curVeh = BF.vehicle();
  if (curVeh && curVeh.id) vs.value = curVeh.id;
  vs.onchange = () => {
    const v = VEHICLE_DB[vs.value];
    if (v) BF.setVehicle({ id: vs.value, make: v.make, model: v.model, year: `${v.years[0]}–${v.years[1]}` });
    else BF.clearVehicle();
    render();
  };

  let trips = BF.store.get('tripData', {});
  let curTrip = 'A';

  function seedTrip(v) {
    const base = v ? (v.mpgCity || 25) : 24;
    const dist = BF.rand(80, 420) * convD;
    const fuel = dist / (base * (1 + BF.rand(-0.15, 0.2))) / convF;
    return { dist, fuel, fuelKwh: dist / Math.max(1, base * 0.12), start: Date.now() };
  }
  if (!trips[vs.value || 'default']) {
    trips[vs.value || 'default'] = { A: seedTrip(VEHICLE_DB[vs.value]), B: seedTrip(VEHICLE_DB[vs.value]) };
    BF.store.set('tripData', trips);
  }

  function fmtEcon(t) { // L/100km or MPG
    if (!t || !t.dist) return '—';
    if (fuelUnit === 'gal') return (t.dist / Math.max(0.1, t.fuel)).toFixed(1) + ' MPG';
    return (t.fuel / t.dist * 100).toFixed(1) + ' L/100km';
  }

  function render() {
    const key = vs.value || 'default';
    const tt = trips[key] || (trips[key] = { A: seedTrip(VEHICLE_DB[vs.value]), B: seedTrip(VEHICLE_DB[vs.value]) });
    BF.store.set('tripData', trips);
    const st = document.getElementById('tripStats');
    st.innerHTML = [
      [t('trip.dist'), tt.A.dist.toFixed(0) + ' ' + distUnit],
      [t('trip.fuel'), tt.A.fuel.toFixed(1) + ' ' + fuelUnit],
      [t('trip.avgEcon'), fmtEcon(tt.A)],
      [t('trip.odo'), Math.round((BF.sim ? BF.sim.get('odoKm') : BF.rand(42000, 180000)) * convD).toLocaleString() + ' ' + distUnit],
      [t('trip.tripBFuel'), tt.B.fuel.toFixed(1) + ' ' + fuelUnit],
      [t('trip.tripBEcon'), fmtEcon(tt.B)],
      [t('trip.duration'), '3h 24m'],
      [t('trip.speed'), BF.speed(BF.sim ? BF.sim.get('speedKmh') : BF.rand(40, 130)) + ' ' + BF.speedUnit()],
    ].map(([k, v]) => `<div class="card" style="padding:10px"><div class="muted" style="font-size:11px">${k}</div><b class="mono" style="font-size:16px">${v}</b></div>`).join('');

    // economy history chart (simulated 20 points)
    const hist = Array.from({length: 20}, () => BF.rand(18, 42));
    const cv = document.getElementById('tripChart');
    setTimeout(() => lineChart(cv, hist, { min: 15, max: 45, color: '#3fb950' }), 50);

    document.getElementById('tripAB').innerHTML = `
      <table class="data mt"><thead><tr><th></th><th>Trip A</th><th>Trip B</th></tr></thead><tbody>
      <tr><td>${t('trip.dist')}</td><td class="mono">${tt.A.dist.toFixed(0)} ${distUnit}</td><td class="mono">${tt.B.dist.toFixed(0)} ${distUnit}</td></tr>
      <tr><td>${t('trip.fuel')}</td><td class="mono">${tt.A.fuel.toFixed(1)} ${fuelUnit}</td><td class="mono">${tt.B.fuel.toFixed(1)} ${fuelUnit}</td></tr>
      <tr><td>${t('trip.avgEcon')}</td><td class="mono">${fmtEcon(tt.A)}</td><td class="mono">${fmtEcon(tt.B)}</td></tr>
      </tbody></table>`;

    // log recent economy readings
    const log = document.getElementById('tripLog');
    log.innerHTML = Array.from({length: 8}, (_, i) => {
      const h = new Date(Date.now() - i * 3600000 - BF.rand(0, 300000)).toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'});
      return `<div class="flex between" style="padding:4px 0;border-bottom:1px solid var(--border)">
        <span class="muted">${h}</span><span>${imperial ? (BF.rand(25,55)).toFixed(1) + ' MPG' : (BF.rand(8,18)).toFixed(1) + ' km/L'}</span><span class="mono muted">${BF.ri(3000, 8000)} RPM</span></div>`;
    }).join('');
  }

  document.getElementById('tripReset').onclick = () => {
    const key = vs.value || 'default';
    trips[key] = { A: seedTrip(VEHICLE_DB[vs.value]), B: trips[key]?.B || seedTrip(VEHICLE_DB[vs.value]) };
    BF.store.set('tripData', trips); render();
    addHistory('scan');
  };
  render();
}
