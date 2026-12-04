/* ============ Guided Fault Finding — VCDS SFD-style wizard ============ */
function page_guided(root) {
  const wrap = el('div');
  wrap.innerHTML = `<div class="flex between mb"><h2 style="margin:0"><span class="ico">🧭</span>${t('guid.title')}</h2>
    <button class="btn sm" id="guidRestart">↺ ${t('common.refresh')}</button></div>
    <div class="card" id="guidCard"></div>`;
  root.appendChild(wrap);

  // symptom → causes → tests flow (VCDS guided fault finding style)
  const FLOW = {
    start: {
      title: 'guid.s1.title', desc: 'guid.s1.desc',
      options: [
        ['engine', '🔧', 'guid.s1.engine'],
        ['electrical', '⚡', 'guid.s1.electrical'],
        ['trans', '⚙️', 'guid.s1.trans'],
        ['body', '🚗', 'guid.s1.body'],
        ['warning', '⚠️', 'guid.s1.warning'],
      ]
    },
    engine: {
      title: 'guid.s2.engine', desc: 'guid.s2.desc',
      options: [
        ['misfire', '💨', 'guid.e.misfire'],
        ['stall', '🛑', 'guid.e.stall'],
        ['overheat', '🌡️', 'guid.e.overheat'],
        ['noStart', '🔑', 'guid.e.noStart'],
        ['poorFuel', '⛽', 'guid.e.poorFuel'],
      ]
    },
    electrical: {
      title: 'guid.s2.electrical', desc: 'guid.s2.desc',
      options: [
        ['battery', '🔋', 'guid.el.battery'],
        ['drain', '🔌', 'guid.el.drain'],
        ['lights', '💡', 'guid.el.lights'],
        ['sensors', '📡', 'guid.el.sensors'],
      ]
    },
    trans: {
      title: 'guid.s2.trans', desc: 'guid.s2.desc',
      options: [
        ['shift', '🔄', 'guid.tr.shift'],
        ['slip', '🌀', 'guid.tr.slip'],
        ['hard', '💪', 'guid.tr.hard'],
      ]
    },
    body: {
      title: 'guid.s2.body', desc: 'guid.s2.desc',
      options: [
        ['window', '🪟', 'guid.b.window'],
        ['lock', '🔐', 'guid.b.lock'],
        ['ac', '❄️', 'guid.b.ac'],
      ]
    },
    warning: {
      title: 'guid.s2.warning', desc: 'guid.s2.desc',
      options: [
        ['cel', '🔶', 'guid.w.cel'],
        ['airbag', '🛡️', 'guid.w.airbag'],
        ['abs', '🛞', 'guid.w.abs'],
        ['tpms', '🛞', 'guid.w.tpms'],
      ]
    },
    // leaf nodes: causes + tests
    misfire: { causes: ['guid.c.mis1','guid.c.mis2','guid.c.mis3','guid.c.mis4'], tests: ['guid.t.scan','guid.t.freeze','guid.t.cylbal','guid.t.fuelpress'] },
    stall: { causes: ['guid.c.stall1','guid.c.stall2','guid.c.stall3','guid.c.stall4'], tests: ['guid.t.idle','guid.t.scan','guid.t.fuelpress','guid.t.battery'] },
    overheat: { causes: ['guid.c.oh1','guid.c.oh2','guid.c.oh3','guid.c.oh4'], tests: ['guid.t.coolant','guid.t.fan','guid.t.thermo','guid.t.pressure'] },
    noStart: { causes: ['guid.c.ns1','guid.c.ns2','guid.c.ns3','guid.c.ns4'], tests: ['guid.t.battery','guid.t.starter','guid.t.fuelpress','guid.t.immob'] },
    poorFuel: { causes: ['guid.c.pf1','guid.c.pf2','guid.c.pf3','guid.c.pf4'], tests: ['guid.t.afr','guid.c.inject','guid.t.scan','guid.t.fuelpress'] },
    battery: { causes: ['guid.c.bat1','guid.c.bat2','guid.c.bat3','guid.c.bat4'], tests: ['guid.t.volt','guid.t.load','guid.t.alternator','guid.t.parasitic'] },
    drain: { causes: ['guid.c.dr1','guid.c.dr2','guid.c.dr3'], tests: ['guid.t.parasitic','guid.t.scan','guid.t.sleep'] },
    lights: { causes: ['guid.c.lt1','guid.c.lt2','guid.c.lt3'], tests: ['guid.t.volt','guid.t.relay','guid.t.scan'] },
    sensors: { causes: ['guid.c.sen1','guid.c.sen2','guid.c.sen3'], tests: ['guid.t.signal','guid.t.volt','guid.t.scan'] },
    shift: { causes: ['guid.c.sh1','guid.c.sh2','guid.c.sh3','guid.c.sh4'], tests: ['guid.t.transadapt','guid.t.oil','guid.t.scan'] },
    slip: { causes: ['guid.c.sl1','guid.c.sl2','guid.c.sl3'], tests: ['guid.t.clutch','guid.t.transadapt','guid.t.oil'] },
    hard: { causes: ['guid.c.hd1','guid.c.hd2','guid.c.hd3'], tests: ['guid.t.transadapt','guid.t.oil','guid.t.scan'] },
    window: { causes: ['guid.c.win1','guid.c.win2','guid.c.win3'], tests: ['guid.t.actuator','guid.t.coding','guid.t.scan'] },
    lock: { causes: ['guid.c.lk1','guid.c.lk2','guid.c.lk3'], tests: ['guid.t.immob','guid.t.coding','guid.t.scan'] },
    ac: { causes: ['guid.c.ac1','guid.c.ac2','guid.c.ac3'], tests: ['guid.t.actuator','guid.t.pressure','guid.t.scan'] },
    cel: { causes: ['guid.c.cel1','guid.c.cel2','guid.c.cel3','guid.c.cel4'], tests: ['guid.t.scan','guid.t.freeze','guid.t.cleardtc','guid.t.readiness'] },
    airbag: { causes: ['guid.c.ab1','guid.c.ab2','guid.c.ab3'], tests: ['guid.t.scan','guid.t.crashdata','guid.t.squib'] },
    abs: { causes: ['guid.c.abs1','guid.c.abs2','guid.c.abs3'], tests: ['guid.t.scan','guid.t.blood','guid.t.wheel'] },
    tpms: { causes: ['guid.c.tp1','guid.c.tp2','guid.c.tp3'], tests: ['guid.t.scan','guid.t.relearn','guid.t.pressure'] },
  };

  let path = [];

  // recommended test → destination page
  const TEST_PAGES = {
    'guid.t.scan': '#/scanner', 'guid.t.freeze': '#/freezeframe', 'guid.t.volt': '#/voltmeter',
    'guid.t.battery': '#/battery', 'guid.t.coolant': '#/sensors', 'guid.t.fuelpress': '#/fueltrim',
    'guid.t.readiness': '#/readiness', 'guid.t.cylbal': '#/tests', 'guid.t.idle': '#/live',
    'guid.t.immob': '#/unlock', 'guid.t.actuator': '#/actuators', 'guid.t.pressure': '#/tests',
    'guid.t.transadapt': '#/adapt', 'guid.t.oil': '#/service', 'guid.t.signal': '#/sensors',
    'guid.t.load': '#/battery', 'guid.t.alternator': '#/voltmeter', 'guid.t.parasitic': '#/battery',
    'guid.t.relay': '#/tests', 'guid.t.sleep': '#/battery', 'guid.t.coding': '#/coding',
    'guid.t.clutch': '#/adapt', 'guid.t.crashdata': '#/mode09', 'guid.t.squib': '#/tests',
    'guid.t.blood': '#/tests', 'guid.t.wheel': '#/tests', 'guid.t.relearn': '#/tests',
    'guid.t.cleardtc': '#/faults', 'guid.t.afr': '#/fueltrim', 'guid.t.inject': '#/actuators',
    'guid.t.starter': '#/tests', 'guid.t.fan': '#/actuators', 'guid.t.thermo': '#/sensors',
  };

  function render() {
    const c = document.getElementById('guidCard');
    const node = path.length ? FLOW[path[path.length-1]] : FLOW.start;
    const isLeaf = node.causes;
    const NAMES = { start:'guid.start', engine:'guid.n.engine', electrical:'guid.n.electrical', trans:'guid.n.trans', body:'guid.n.body', warning:'guid.n.warning',
      misfire:'guid.e.misfire', stall:'guid.e.stall', overheat:'guid.e.overheat', noStart:'guid.e.noStart', poorFuel:'guid.e.poorFuel',
      battery:'guid.el.battery', drain:'guid.el.drain', lights:'guid.el.lights', sensors:'guid.el.sensors',
      shift:'guid.tr.shift', slip:'guid.tr.slip', hard:'guid.tr.hard', window:'guid.b.window', lock:'guid.b.lock', ac:'guid.b.ac',
      cel:'guid.w.cel', airbag:'guid.w.airbag', abs:'guid.w.abs', tpms:'guid.w.tpms' };
    const crumbs = path.map((p,i) => `<span class="badge blue" style="cursor:pointer" data-back="${i}">${esc(t(NAMES[p]||p))}</span>`).join(' › ');
    let html = `<div class="mb">${crumbs || `<b>${t('guid.start')}</b>`}</div>
      <div id="guidVitals" class="flex gap8 wrap mb"></div>
      <h3>${t(node.title)}</h3><div class="muted mb" style="font-size:13px">${t(node.desc)}</div>`;
    if (isLeaf) {
      html += `<div class="grid cols-2 gap8 mt">
        <div><h4>${t('guid.possible')}</h4><ul>${node.causes.map(x => `<li>${t(x)}</li>`).join('')}</ul></div>
        <div><h4>${t('guid.recommended')}</h4><ul>${node.tests.map(x => `<li><a href="${TEST_PAGES[x] || '#/scanner'}" style="color:var(--accent)">${t(x)}</a></li>`).join('')}</ul></div></div>
        <div class="flex gap8 mt"><button class="btn primary" id="guidGo">🔧 ${t('guid.gotoScan')}</button>
        <button class="btn" id="guidCopy">📋 ${t('guid.copyPlan')}</button></div>`;
    } else {
      html += `<div class="grid cols-2 gap8 mt">` + node.options.map(([id,ico,key]) =>
        `<button class="btn" style="text-align:start;height:auto;padding:12px" data-go="${id}"><b>${ico} ${t(key)}</b></button>`).join('') + `</div>`;
    }
    c.innerHTML = html;
    c.querySelectorAll('[data-go]').forEach(b => b.onclick = () => { path.push(b.dataset.go); render(); });
    c.querySelectorAll('[data-back]').forEach(b => b.onclick = () => { path = path.slice(0, +b.dataset.back + 1); render(); });
    const go = document.getElementById('guidGo');
    if (go) go.onclick = () => { location.hash = '#/scanner'; };
    const cp = document.getElementById('guidCopy');
    if (cp) cp.onclick = () => {
      const txt = `Guided Fault Finding — ${t(node.title)}\nCauses:\n${node.causes.map(x=>'- '+t(x)).join('\n')}\nTests:\n${node.tests.map(x=>'- '+t(x)).join('\n')}`;
      navigator.clipboard?.writeText(txt); toast(t('common.copied'));
    };
  }

  // live vitals strip — context while diagnosing
  let vitLv = null;
  const updVitals = () => {
    const box = document.getElementById('guidVitals');
    if (!box) { clearInterval(vitLv); return; }
    const S = BF.sim.state;
    const cell = (ico, txt, bad) => `<span class="badge ${bad ? 'red' : 'blue'}">${ico} ${txt}</span>`;
    box.innerHTML =
      cell('🔑', S.engineOn ? `${Math.round(S.rpm)} rpm` : t('dash.engineOff'), !S.engineOn) +
      cell('⚡', `${S.volt.toFixed(1)}V`, S.volt < 12.2 || S.volt > 14.8) +
      cell('🌡️', `${BF.temp(S.coolantC)}${BF.tempUnit()}`, S.coolantC > 105 || S.coolantC < 70) +
      cell('🚗', `${BF.speed(S.speedKmh)} ${BF.speedUnit()}`, false) +
      cell('⛽', `${Math.round(S.fuelLevelPct)}%`, S.fuelLevelPct < 15);
  };
  setTimeout(updVitals, 60);
  vitLv = setInterval(updVitals, 1500);
  if (window.BFApp && BFApp.timers) BFApp.timers.push(vitLv);

  document.getElementById('guidRestart').onclick = () => { path = []; render(); };
  render();
}
