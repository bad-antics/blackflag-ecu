/* ============ Engine Calculator — animated cutaway + engineering model ============ */
/* Timers/observers are module-scoped so a language re-render cannot leave duplicates. */
var BF_ENG_TIMERS = [];
var BF_ENG_THEME_OBS = null;
var BF_ENG_RESIZE = null;
var BF_ENG_RAF = 0;

function page_engine(root) {
  if (BF_ENG_THEME_OBS) { BF_ENG_THEME_OBS.disconnect(); BF_ENG_THEME_OBS = null; }
  if (BF_ENG_RESIZE) { BF_ENG_RESIZE.disconnect(); BF_ENG_RESIZE = null; }
  if (BF_ENG_RAF) { cancelAnimationFrame(BF_ENG_RAF); BF_ENG_RAF = 0; }
  const wrap = el('div', 'grid eng-page');
  const state = { paused: false, crank: 0, lastTs: 0, showIdle: false };

  const PRESETS = {
    'eng.preset.2l':   { bore: 86,  stroke: 86, cyl: 4, chamber: 50, ve: 88, rpm: 6000, boost: 0,  afr: 13.0, bsfc: 0.46, layout: 'inline' },
    'eng.preset.35l':  { bore: 94,  stroke: 84, cyl: 6, chamber: 56, ve: 90, rpm: 6000, boost: 0,  afr: 12.8, bsfc: 0.45, layout: 'v' },
    'eng.preset.5l':   { bore: 92,  stroke: 92, cyl: 8, chamber: 62, ve: 92, rpm: 6000, boost: 0,  afr: 12.6, bsfc: 0.44, layout: 'v' },
    'eng.preset.2lt':  { bore: 86,  stroke: 86, cyl: 4, chamber: 48, ve: 96, rpm: 6000, boost: 14, afr: 11.8, bsfc: 0.52, layout: 'inline' },
    'eng.preset.16t':  { bore: 79,  stroke: 81, cyl: 4, chamber: 42, ve: 95, rpm: 6500, boost: 18, afr: 11.6, bsfc: 0.53, layout: 'inline' },
    'eng.preset.62v8': { bore: 103, stroke: 92, cyl: 8, chamber: 70, ve: 93, rpm: 6000, boost: 0,  afr: 12.5, bsfc: 0.43, layout: 'v' },
  };

  const PART_GROUPS = [
    ['eng.group.core', ['block', 'head', 'camcover', 'camshaft', 'valves', 'piston', 'rod', 'crank', 'oilpan', 'oilpump', 'timing', 'flywheel']],
    ['eng.group.air', ['airfilter', 'intake', 'throttle', 'fuelrail', 'injector', 'coil', 'turbo', 'wastegate', 'intercooler', 'exhaust', 'cat', 'muffler']],
    ['eng.group.cool', ['radiator', 'fan', 'waterpump', 'thermostat', 'sensors']],
    ['eng.group.elec', ['ecu', 'battery', 'gearbox']],
  ];

  /* ---------------- hero: animated cutaway ---------------- */
  const hero = el('section', 'card engine-hero');
  hero.innerHTML = `
    <div class="engine-hero-head">
      <div>
        <h3><span class="ico">🛠️</span><span data-i18n="eng.heroTitle"></span></h3>
        <div class="card-sub" data-i18n="eng.heroSub"></div>
      </div>
      <div class="engine-hero-actions">
        <span class="engine-chip" id="engChip"><span data-i18n="eng.layout.inline">Inline</span> · <b>4</b></span>
        <span class="engine-chip alt" id="engFireChip"><span data-i18n="eng.firing">Firing order</span> <b dir="ltr">1-3-4-2</b></span>
        <span class="engine-chip live dim" id="engLive" dir="ltr">⚡ —</span>
        <button type="button" class="btn sm ghost" id="engIdle" aria-pressed="false">
          <span>💤</span> <span data-i18n="eng.showIdle">Idle parts</span>
        </button>
        <button type="button" class="btn sm ghost" id="engMotion" aria-pressed="false">
          <span id="engMotionIco">⏸</span> <span id="engMotionTxt" data-i18n="eng.pause">Pause</span>
        </button>
      </div>
    </div>
    <div class="engine-stage" id="engStage"></div>
    <div class="engine-livebar" id="engLivebar">
      <div class="engine-activity" id="engActivity"></div>
      <div class="eng-stroke-key">
        <span class="eng-sk s0" data-i18n="eng.stroke.intake"></span>
        <span class="eng-sk s1" data-i18n="eng.stroke.compression"></span>
        <span class="eng-sk s2" data-i18n="eng.stroke.power"></span>
        <span class="eng-sk s3" data-i18n="eng.stroke.exhaust"></span>
      </div>
    </div>
    <div class="engine-legend" id="engLegend"></div>`;
  const stage = hero.querySelector('#engStage');
  const legendEl = hero.querySelector('#engLegend');
  const chip = hero.querySelector('#engChip');
  const activityEl = hero.querySelector('#engActivity');

  legendEl.innerHTML = PART_GROUPS.map(([groupKey, parts]) => `
    <div class="engine-part-group">
      <h4 data-i18n="${groupKey}"></h4>
      <div class="engine-part-list">
        ${parts.map(p => `<button type="button" class="engine-part" data-part="${p}" data-i18n="eng.part.${p}"></button>`).join('')}
      </div>
    </div>`).join('');

  function highlight(part) {
    stage.querySelectorAll('.is-hl').forEach(n => n.classList.remove('is-hl'));
    if (!part) return;
    stage.querySelectorAll('[data-p~="' + part + '"]').forEach(n => n.classList.add('is-hl'));
  }
  legendEl.querySelectorAll('.engine-part').forEach(node => {
    node.onmouseenter = () => highlight(node.dataset.part);
    node.onmouseleave = () => highlight(null);
    node.onfocus = () => highlight(node.dataset.part);
    node.onblur = () => highlight(null);
  });

  /* ---------------- stats strip ---------------- */
  const statsCard = el('section', 'card engine-stats-card');
  statsCard.innerHTML = `<div class="engine-stats" id="engStats"></div>`;
  const statsEl = statsCard.querySelector('#engStats');

  /* ---------------- inputs ---------------- */
  const left = card(t('eng.title'), '🔧');
  left.appendChild(el('div', 'muted mb', t('eng.subtitle')));

  const layoutRow = el('div', 'eng-layout-row');
  layoutRow.innerHTML = `<label class="fld" for="ec_layout" data-i18n="eng.layout"></label>`;
  const layoutSel = document.createElement('select');
  layoutSel.id = 'ec_layout';
  layoutSel.innerHTML = `<option value="inline">${esc(t('eng.layout.inline'))}</option>
    <option value="v">${esc(t('eng.layout.v'))}</option>`;
  layoutRow.appendChild(layoutSel);
  left.appendChild(layoutRow);

  const fieldsBox = el('div', 'eng-fields');
  left.appendChild(fieldsBox);

  const mk = (id, key, val, min, max, step, unit) => {
    const d = el('div', 'eng-field');
    d.innerHTML = `<label class="fld" for="${id}"><span data-i18n="${key}">${esc(t(key))}</span>${unit ? `<span class="unit">${esc(unit)}</span>` : ''}</label>`;
    const inp = document.createElement('input');
    inp.type = 'number'; inp.id = id; inp.value = val;
    inp.min = min; inp.max = max; inp.step = step; inp.inputMode = 'decimal';
    d.appendChild(inp); fieldsBox.appendChild(d);
    return inp;
  };

  const boreInp    = mk('ec_bore',    'eng.bore',    86,  50, 130, 0.1, 'mm');
  const strokeInp  = mk('ec_stroke',  'eng.stroke',  86,  50, 130, 0.1, 'mm');
  const cylInp     = mk('ec_cyl',     'eng.cyl',      4,   1,  12, 1,   '');
  const chamberInp = mk('ec_chamber', 'eng.chamber', 50,   5, 250, 1,   'cc');
  const veInp      = mk('ec_ve',      'eng.ve',      88,  50, 120, 1,   '%');
  const rpmInp     = mk('ec_rpm',     'eng.rpm',   6000, 800, 9500, 100, 'rpm');
  const boostInp   = mk('ec_boost',   'eng.boost',    0,   0,  50, 0.5, 'psi');
  const afrInp     = mk('ec_afr',     'eng.afr',   13.0,  9,  18, 0.1, ':1');
  const bsfcInp    = mk('ec_bsfc',    'eng.bsfc',  0.46, 0.3, 0.9, 0.01, 'lb/hp·h');

  const presets = el('div', 'eng-presets');
  Object.keys(PRESETS).forEach(key => {
    const b = el('button', 'btn sm', esc(t(key)));
    b.type = 'button';
    b.onclick = () => {
      const p = PRESETS[key];
      boreInp.value = p.bore; strokeInp.value = p.stroke; cylInp.value = p.cyl;
      chamberInp.value = p.chamber; veInp.value = p.ve; rpmInp.value = p.rpm;
      boostInp.value = p.boost; afrInp.value = p.afr; bsfcInp.value = p.bsfc;
      layoutSel.value = p.layout;
      lastSig = '';
      renderEngine();
      calc();
    };
    presets.appendChild(b);
  });
  left.appendChild(el('div', 'muted eng-presets-lbl', esc(t('eng.presets'))));
  left.appendChild(presets);

  /* ---------------- results ---------------- */
  const right = card(t('eng.results'), '📊');
  right.id = 'engChartCard';
  const chartWrap = el('div', 'eng-chart-wrap');
  const cv = document.createElement('canvas');
  cv.className = 'chart eng-chart';
  chartWrap.appendChild(cv);
  right.appendChild(chartWrap);
  const sweepEl = el('div', 'eng-sweep');
  right.appendChild(sweepEl);

  /* ---------------- engineering notes ---------------- */
  const notes = card(t('eng.notes'), '🧠');
  notes.classList.add('eng-notes');
  const warnBody = el('div', 'engine-warn');
  notes.appendChild(warnBody);
  notes.appendChild(el('div', 'eng-disclaimer', esc(t('eng.disclaimer'))));

  wrap.appendChild(hero);
  wrap.appendChild(statsCard);
  wrap.appendChild(left);
  wrap.appendChild(right);
  wrap.appendChild(notes);
  root.appendChild(wrap);

  /* ---------------- motion ---------------- */
  const motionBtn = hero.querySelector('#engMotion');
  const idleBtn = hero.querySelector('#engIdle');
  const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  state.paused = reduce;
  function syncMotion() {
    const ico = motionBtn.querySelector('#engMotionIco');
    const txt = motionBtn.querySelector('#engMotionTxt');
    ico.textContent = state.paused ? '▶' : '⏸';
    txt.dataset.i18n = state.paused ? 'eng.resume' : 'eng.pause';
    txt.textContent = t(txt.dataset.i18n);
    motionBtn.setAttribute('aria-pressed', state.paused ? 'true' : 'false');
  }
  syncMotion();
  motionBtn.onclick = () => { state.paused = !state.paused; syncMotion(); };

  function syncIdle() {
    stage.classList.toggle('show-idle', state.showIdle);
    hero.classList.toggle('show-idle', state.showIdle);
    idleBtn.setAttribute('aria-pressed', state.showIdle ? 'true' : 'false');
    idleBtn.classList.toggle('active', state.showIdle);
  }
  syncIdle();
  idleBtn.onclick = () => { state.showIdle = !state.showIdle; syncIdle(); };

  /* ---------------- engine drawing ---------------- */
  let lastSig = '';
  const Art = window.BFEngineArt;

  function simSnap() {
    try { return (BF.sim && BF.sim.snapshot) ? BF.sim.snapshot() : null; }
    catch (e) { return null; }
  }

  function engineEnv() {
    const s = simSnap();
    const running = !!(s && s.engineOn && s.rpm > 0);
    return {
      running,
      rpm: running ? s.rpm : 0,
      na: !(+boostInp.value > 0),
      coolant: running ? s.coolantC : (s && s.coolantC != null ? s.coolantC : 20),
      speed: running && s ? s.speedKmh : 0,
    };
  }

  /* grey out subsystems that are not doing work right now */
  function applyActivity() {
    const env = engineEnv();
    const info = Art ? Art.activity(env) : { active: [], idle: [] };
    const idleSet = {};
    info.idle.forEach(k => { idleSet[k] = true; });

    stage.querySelectorAll('[data-p]').forEach(node => {
      const tokens = (node.getAttribute('data-p') || '').split(/\s+/).filter(Boolean);
      const off = tokens.length > 0 && tokens.every(k => idleSet[k]);
      node.classList.toggle('is-idle', off);
    });

    stage.querySelectorAll('.engine-part').forEach(() => {});
    legendEl.querySelectorAll('.engine-part').forEach(btn => {
      btn.classList.toggle('is-idle', !!idleSet[btn.dataset.part]);
    });

    const na = !!env.na;
    stage.classList.toggle('is-na', na);
    stage.classList.toggle('is-off', !env.running);

    if (activityEl) {
      const on = info.active.length, off = info.idle.length;
      activityEl.innerHTML = `
        <span class="eng-act on"><i></i>${esc(t('eng.activeParts'))} <b>${on}</b></span>
        <span class="eng-act idle ${off ? '' : 'none'}"><i></i>${esc(t('eng.idleParts'))} <b>${off}</b></span>
        ${off ? `<span class="eng-act-hint">${esc(t('eng.idleHint'))}</span>` : `<span class="eng-act-hint">${esc(t('eng.allActive'))}</span>`}`;
    }
    return env;
  }

  function renderEngine() {
    const layout = layoutSel.value === 'v' ? 'v' : 'inline';
    const cyl = Math.max(1, Math.min(12, Math.round(+cylInp.value || 4)));
    const sig = layout + ':' + cyl;
    if (sig === lastSig) return;
    lastSig = sig;
    stage.innerHTML = Art ? Art.svg(layout, cyl) : '';
    if (typeof applyI18n === 'function') applyI18n(stage);
    applyActivity();
    if (Art) Art.paint(state.crank, layout, cyl, engineEnv());
    const lab = chip.querySelector('[data-i18n]');
    lab.dataset.i18n = 'eng.layout.' + layout;
    lab.textContent = t(lab.dataset.i18n);
    chip.querySelector('b').textContent = cyl;

    const fireEl = hero.querySelector('#engFireChip b');
    if (fireEl && Art && Art.offsets) {
      const order = Art.offsets(cyl)
        .map((o, i) => [o, i + 1])
        .sort((a, b) => a[0] - b[0])
        .map(p => p[1]);
      fireEl.textContent = order.join('-');
    }
  }

  /* ---------------- model ---------------- */
  function readValues() {
    return {
      bore: +boreInp.value || 0,
      stroke: +strokeInp.value || 0,
      cyl: Math.max(0, Math.round(+cylInp.value || 0)),
      chamber: +chamberInp.value || 0,
      ve: +veInp.value || 0,
      rpm: +rpmInp.value || 0,
      boost: +boostInp.value || 0,
      afr: +afrInp.value || 0,
      bsfc: +bsfcInp.value || 0,
      layout: layoutSel.value === 'v' ? 'v' : 'inline',
    };
  }

  const veAt = (r, ve) => ve * (0.78 + 0.22 * Math.exp(-Math.pow((r - 4200) / 2200, 2)));

  function powerAt(r, cc, ve, boostPsi, afr, bsfc) {
    const mapKpa = 101.325 + boostPsi * 6.894757;
    const airKgMin = (veAt(r, ve) / 100) * (cc / 1e6) * (r / 2) * (mapKpa / 101.325) * 1.184;
    const airLbMin = airKgMin * 2.20462;
    const fuelLbH = airLbMin * 60 / Math.max(afr, 1);
    const hp = bsfc > 0 ? fuelLbH / bsfc : 0;
    return { hp, tq: r > 0 ? hp * 5252 / r : 0, airKgMin, airLbMin, fuelLbH, mapKpa };
  }

  function statCell(labelKey, val, unit, tone) {
    return `<div class="engine-stat ${tone || ''}">
      <div class="lbl" data-i18n="${labelKey}">${esc(t(labelKey))}</div>
      <div class="val">${val}${unit ? `<small>${esc(unit)}</small>` : ''}</div>
    </div>`;
  }

  function calc() {
    const v = readValues();
    if (!v.bore || !v.stroke || !v.cyl || !v.rpm) return;

    const ccPerCyl = Math.PI / 4 * v.bore * v.bore * v.stroke / 1000; // cc
    const totalCc = ccPerCyl * v.cyl;
    const cid = totalCc / 16.387;
    const cr = v.chamber > 0 ? (ccPerCyl + v.chamber) / v.chamber : 0;
    const at = powerAt(v.rpm, totalCc, v.ve, v.boost, v.afr, v.bsfc);
    const fuelLph = at.fuelLbH * 0.453592 / 0.745;
    const mps = 2 * (v.stroke / 1000) * (v.rpm / 60);
    const hpPerL = totalCc > 0 ? at.hp / (totalCc / 1000) : 0;
    const bsRatio = v.stroke > 0 ? v.bore / v.stroke : 0;

    statsEl.innerHTML = [
      statCell('eng.displacement', totalCc.toFixed(0), 'cc · ' + (totalCc / 1000).toFixed(2) + ' L', 'accent'),
      statCell('eng.compression', cr.toFixed(2), ':1'),
      statCell('eng.hp', at.hp.toFixed(0), 'hp', 'green'),
      statCell('eng.tq', at.tq.toFixed(0), 'lb-ft', 'green'),
      statCell('eng.perCyl', ccPerCyl.toFixed(0), 'cc'),
      statCell('eng.meanPiston', mps.toFixed(1), 'm/s'),
      statCell('eng.specific', hpPerL.toFixed(1), 'hp/L'),
      statCell('eng.boreStroke', bsRatio.toFixed(2), ':1'),
      statCell('eng.map', at.mapKpa.toFixed(0), 'kPa'),
      statCell('eng.airLb', at.airLbMin.toFixed(1), 'lb/min'),
      statCell('eng.fuelflow', fuelLph.toFixed(1), 'L/h'),
      statCell('eng.cid', cid.toFixed(1), 'CID'),
    ].join('');

    /* sweep for peaks + chart */
    let bestHp = { v: 0, r: 0 }, bestTq = { v: 0, r: 0 };
    for (let r = 1500; r <= 8500; r += 250) {
      const p = powerAt(r, totalCc, v.ve, v.boost, v.afr, v.bsfc);
      if (p.hp > bestHp.v) bestHp = { v: p.hp, r };
      if (p.tq > bestTq.v) bestTq = { v: p.tq, r };
    }
    sweepEl.innerHTML = `⏱ ${esc(t('eng.peakPower'))}: <b>${bestHp.v.toFixed(0)} hp</b> ${esc(t('eng.atRpm').replace('{r}', bestHp.r))}
      <span class="dot-sep">·</span> ${esc(t('eng.peakTorque'))}: <b>${bestTq.v.toFixed(0)} lb-ft</b> ${esc(t('eng.atRpm').replace('{r}', bestTq.r))}`;

    /* warnings */
    const warns = [];
    if (cr > 13.5 || (cr > 12 && v.boost > 0)) warns.push(['bad', 'eng.warn.cr']);
    if (bsRatio && (bsRatio < 0.8 || bsRatio > 1.2)) warns.push(['warn', 'eng.warn.bs']);
    if (mps > 22) warns.push(['warn', 'eng.warn.piston']);
    if (v.boost > 24) warns.push(['warn', 'eng.warn.boost']);
    if (v.layout === 'v' && v.cyl % 2) warns.push(['warn', 'eng.warn.cyl']);
    warnBody.innerHTML = warns.length
      ? warns.map(([tone, key]) => `<div class="w ${tone}"><span class="wi">${tone === 'bad' ? '⛔' : '⚠️'}</span><span>${esc(t(key))}</span></div>`).join('')
      : `<div class="w ok"><span class="wi">✅</span><span>${esc(t('eng.ok'))}</span></div>`;

    drawChart(totalCc, v.ve, v.boost, v.afr, v.bsfc);
  }

  /* ---------------- chart ---------------- */
  function drawChart(cc, ve, boostPsi, afr, bsfc) {
    const ctx = cv.getContext('2d');
    if (!ctx) return;
    const dpr = window.devicePixelRatio || 1;
    const W = cv.clientWidth || 620, H = cv.clientHeight || 260;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);

    const cs = getComputedStyle(document.body);
    const accent = accentColor();
    const green = cs.getPropertyValue('--green').trim() || '#34d399';
    const muted = cs.getPropertyValue('--text3').trim() || '#8899aa';
    const border = cs.getPropertyValue('--border').trim() || 'rgba(128,128,128,.2)';
    const text = cs.getPropertyValue('--text2').trim() || '#c9d4e2';

    const padL = 44, padR = 18, padT = 16, padB = 30;
    const rpms = [];
    for (let r = 1500; r <= 8000; r += 250) rpms.push(r);
    const pts = rpms.map(r => powerAt(r, cc, ve, boostPsi, afr, bsfc));
    const maxH = Math.max(...pts.map(p => p.hp), 1) * 1.12;
    const maxT = Math.max(...pts.map(p => p.tq), 1) * 1.12;
    const X = i => padL + i * (W - padL - padR) / (rpms.length - 1);
    const Yh = v => H - padB - (v / maxH) * (H - padT - padB);
    const Yt = v => H - padB - (v / maxT) * (H - padT - padB);

    ctx.lineWidth = 1;
    ctx.font = '10px "Segoe UI", system-ui, sans-serif';
    ctx.textBaseline = 'middle';

    /* horizontal grid + hp scale */
    for (let g = 0; g <= 4; g++) {
      const y = padT + g * (H - padT - padB) / 4;
      ctx.strokeStyle = border;
      ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(W - padR, y); ctx.stroke();
      ctx.fillStyle = muted;
      ctx.textAlign = 'right';
      ctx.fillText((maxH * (1 - g / 4)).toFixed(0), padL - 8, y);
    }
    ctx.fillStyle = muted;
    ctx.textAlign = 'center';
    rpms.forEach((r, i) => {
      if (r % 1000) return;
      const x = X(i);
      ctx.strokeStyle = border;
      ctx.beginPath(); ctx.moveTo(x, padT); ctx.lineTo(x, H - padB); ctx.stroke();
      ctx.fillText((r / 1000) + 'k', x, H - padB + 14);
    });

    /* HP area + line */
    const grad = ctx.createLinearGradient(0, padT, 0, H - padB);
    grad.addColorStop(0, green);
    grad.addColorStop(1, 'transparent');
    ctx.beginPath();
    pts.forEach((p, i) => { const x = X(i), y = Yh(p.hp); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); });
    ctx.lineTo(X(pts.length - 1), H - padB);
    ctx.lineTo(X(0), H - padB);
    ctx.closePath();
    ctx.globalAlpha = 0.16; ctx.fillStyle = grad; ctx.fill(); ctx.globalAlpha = 1;

    ctx.beginPath();
    pts.forEach((p, i) => { const x = X(i), y = Yh(p.hp); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); });
    ctx.strokeStyle = green; ctx.lineWidth = 2.4; ctx.lineJoin = 'round'; ctx.stroke();

    /* torque line */
    ctx.beginPath();
    pts.forEach((p, i) => { const x = X(i), y = Yt(p.tq); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); });
    ctx.strokeStyle = accent; ctx.lineWidth = 2; ctx.setLineDash([5, 4]); ctx.stroke(); ctx.setLineDash([]);

    /* peak dots */
    const hpIdx = pts.reduce((best, p, i) => p.hp > pts[best].hp ? i : best, 0);
    const tqIdx = pts.reduce((best, p, i) => p.tq > pts[best].tq ? i : best, 0);
    ctx.fillStyle = green;
    ctx.beginPath(); ctx.arc(X(hpIdx), Yh(pts[hpIdx].hp), 3.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = accent;
    ctx.beginPath(); ctx.arc(X(tqIdx), Yt(pts[tqIdx].tq), 3.5, 0, Math.PI * 2); ctx.fill();

    /* legend */
    ctx.textAlign = 'left';
    ctx.fillStyle = green;
    ctx.fillRect(W - padR - 96, 10, 10, 3);
    ctx.fillStyle = text;
    ctx.fillText('HP', W - padR - 82, 12);
    ctx.fillStyle = accent;
    ctx.fillRect(W - padR - 44, 10, 10, 3);
    ctx.fillStyle = text;
    ctx.fillText('TQ', W - padR - 30, 12);
  }

  /* redraw the canvas when the theme or the card width changes */
  function redrawChart() {
    if (!document.getElementById('engStage')) return;
    const v = readValues();
    if (!v.bore || !v.stroke || !v.cyl) return;
    const cc = Math.PI / 4 * v.bore * v.bore * v.stroke / 1000 * v.cyl;
    drawChart(cc, v.ve, v.boost, v.afr, v.bsfc);
  }
  if (window.MutationObserver) {
    BF_ENG_THEME_OBS = new MutationObserver(redrawChart);
    BF_ENG_THEME_OBS.observe(document.body, { attributes: true, attributeFilter: ['class'] });
  }
  if (window.ResizeObserver) {
    BF_ENG_RESIZE = new ResizeObserver(redrawChart);
    BF_ENG_RESIZE.observe(chartWrap);
  }

  /* ---------------- live estimate ---------------- */
  function liveTick() {
    const chipEl = document.getElementById('engLive');
    if (!chipEl) return;
    const s = BF.sim && BF.sim.snapshot ? BF.sim.snapshot() : null;
    if (!s || !s.engineOn || !s.rpm) {
      chipEl.textContent = '⚡ —';
      chipEl.classList.add('dim');
      return;
    }
    const v = readValues();
    if (!v.bore || !v.stroke || !v.cyl) { chipEl.textContent = '⚡ —'; return; }
    const cc = Math.PI / 4 * v.bore * v.bore * v.stroke / 1000 * v.cyl;
    const p = powerAt(s.rpm, cc, v.ve, v.boost, v.afr, v.bsfc);
    chipEl.classList.remove('dim');
    chipEl.textContent = `⚡ ${s.rpm.toLocaleString()} rpm · ${p.hp.toFixed(0)} hp · ${p.tq.toFixed(0)} lb-ft`;
  }

  /* ---------------- animation loop ---------------- */
  function animate(ts) {
    const stageEl = document.getElementById('engStage');
    if (!stageEl || !stageEl.querySelector('svg') || !Art) { BF_ENG_RAF = 0; return; }
    BF_ENG_RAF = requestAnimationFrame(animate);

    const dt = state.lastTs ? Math.min(80, ts - state.lastTs) : 0;
    state.lastTs = ts;
    if (!state.paused) {
      const env0 = engineEnv();
      const rpm = env0.running ? env0.rpm : 800;
      const degPerMs = Math.max(0.06, rpm * 6e-5);
      state.crank = (state.crank + dt * degPerMs) % 720;
    }

    const v = readValues();
    const n = Math.max(1, Math.min(12, v.cyl || 4));
    Art.paint(state.crank, v.layout, n, engineEnv());
  }

  function bind() {
    [boreInp, strokeInp, chamberInp, veInp, rpmInp, boostInp, afrInp, bsfcInp].forEach(inp =>
      inp.addEventListener('input', calc));
    cylInp.addEventListener('input', () => { renderEngine(); calc(); });
    layoutSel.addEventListener('change', () => { lastSig = ''; renderEngine(); calc(); });
    boostInp.addEventListener('input', () => { lastSig = ''; applyActivity(); });
  }

  /* ---------------- start ---------------- */
  renderEngine();
  bind();
  calc();
  liveTick();

  BF_ENG_TIMERS.forEach(clearInterval);
  BF_ENG_TIMERS = [setInterval(() => { liveTick(); applyActivity(); }, 1200)];
  if (window.BFApp && BFApp.timers) BFApp.timers.push.apply(BFApp.timers, BF_ENG_TIMERS);
  BF_ENG_RAF = requestAnimationFrame(animate);
}
