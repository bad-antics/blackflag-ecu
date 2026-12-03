/* ============ Engine Calculator — animated cutaway + engineering model ============ */
/* Timers/observers are module-scoped so a language re-render cannot leave duplicates. */
var BF_ENG_TIMERS = [];
var BF_ENG_THEME_OBS = null;
var BF_ENG_RESIZE = null;

function page_engine(root) {
  if (BF_ENG_THEME_OBS) { BF_ENG_THEME_OBS.disconnect(); BF_ENG_THEME_OBS = null; }
  if (BF_ENG_RESIZE) { BF_ENG_RESIZE.disconnect(); BF_ENG_RESIZE = null; }
  const wrap = el('div', 'grid eng-page');
  const state = { paused: false, phase: 0 };

  const PRESETS = {
    'eng.preset.2l':   { bore: 86,  stroke: 86, cyl: 4, chamber: 50, ve: 88, rpm: 6000, boost: 0,  afr: 13.0, bsfc: 0.46, layout: 'inline' },
    'eng.preset.35l':  { bore: 94,  stroke: 84, cyl: 6, chamber: 56, ve: 90, rpm: 6000, boost: 0,  afr: 12.8, bsfc: 0.45, layout: 'v' },
    'eng.preset.5l':   { bore: 92,  stroke: 92, cyl: 8, chamber: 62, ve: 92, rpm: 6000, boost: 0,  afr: 12.6, bsfc: 0.44, layout: 'v' },
    'eng.preset.2lt':  { bore: 86,  stroke: 86, cyl: 4, chamber: 48, ve: 96, rpm: 6000, boost: 14, afr: 11.8, bsfc: 0.52, layout: 'inline' },
    'eng.preset.16t':  { bore: 79,  stroke: 81, cyl: 4, chamber: 42, ve: 95, rpm: 6500, boost: 18, afr: 11.6, bsfc: 0.53, layout: 'inline' },
    'eng.preset.62v8': { bore: 103, stroke: 92, cyl: 8, chamber: 70, ve: 93, rpm: 6000, boost: 0,  afr: 12.5, bsfc: 0.43, layout: 'v' },
  };

  const PART_GROUPS = [
    ['eng.group.core', ['block', 'head', 'camcover', 'camshaft', 'valves', 'piston', 'rod', 'crank', 'oilpan', 'timing', 'flywheel']],
    ['eng.group.air', ['intake', 'throttle', 'fuelrail', 'injector', 'coil', 'airfilter', 'turbo', 'intercooler', 'exhaust', 'cat', 'muffler']],
    ['eng.group.cool', ['radiator', 'waterpump', 'sensors']],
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
        <span class="engine-chip live dim" id="engLive" dir="ltr">⚡ —</span>
        <button type="button" class="btn sm ghost" id="engMotion" aria-pressed="false">
          <span id="engMotionIco">⏸</span> <span id="engMotionTxt" data-i18n="eng.pause">Pause</span>
        </button>
      </div>
    </div>
    <div class="engine-stage" id="engStage"></div>
    <div class="engine-legend" id="engLegend"></div>`;
  const stage = hero.querySelector('#engStage');
  const legendEl = hero.querySelector('#engLegend');
  const chip = hero.querySelector('#engChip');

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

  /* ---------------- engine drawing ---------------- */
  let lastSig = '';

  function renderEngine() {
    const layout = layoutSel.value === 'v' ? 'v' : 'inline';
    const cyl = Math.max(1, Math.min(12, Math.round(+cylInp.value || 4)));
    const sig = layout + ':' + cyl;
    if (sig === lastSig) return;
    lastSig = sig;
    stage.innerHTML = engineSVG(layout, cyl, state.phase);
    if (typeof applyI18n === 'function') applyI18n(stage);
    const lab = chip.querySelector('[data-i18n]');
    lab.dataset.i18n = 'eng.layout.' + layout;
    lab.textContent = t(lab.dataset.i18n);
    chip.querySelector('b').textContent = cyl;
  }

  function engineSVG(layout, cyl, phase) {
    const H = 520, crankY = 380;
    const n = Math.max(1, Math.min(12, cyl | 0));
    const span = 480, mid = 520;
    const xs = n === 1 ? [mid] : Array.from({ length: n }, (_, i) => mid - span / 2 + i * span / (n - 1));
    const step = n > 1 ? span / (n - 1) : span;
    const bw = Math.max(24, Math.min(layout === 'v' ? 60 : 68, step * 0.74));
    const L = 205;
    const pistTop = -L + 18;
    const vAng = layout === 'v' && n > 1 ? 21 : 0;

    const cyls = xs.map((x, i) => {
      const a = vAng ? (i % 2 ? vAng : -vAng) : 0;
      return `<g class="eng-cyl" transform="rotate(${a} ${x} ${crankY})">
        <rect class="eng-barrel" data-p="block" x="${x - bw / 2}" y="${crankY - L}" width="${bw}" height="${L - 14}" rx="7"/>
        <rect class="eng-bore" data-p="block" x="${x - bw / 2 + 7}" y="${crankY - L + 8}" width="${bw - 14}" height="${L - 32}" rx="5"/>
        <line class="eng-coolant" x1="${x - bw / 2 + 2}" y1="${crankY - L + 32}" x2="${x - bw / 2 + 2}" y2="${crankY - 34}"/>
        <line class="eng-coolant" x1="${x + bw / 2 - 2}" y1="${crankY - L + 32}" x2="${x + bw / 2 - 2}" y2="${crankY - 34}"/>
        <rect class="eng-head" data-p="head" x="${x - bw / 2 - 7}" y="${crankY - L - 26}" width="${bw + 14}" height="28" rx="6"/>
        <line class="eng-cam" data-p="camshaft" x1="${x - bw / 2 + 2}" y1="${crankY - L - 32}" x2="${x + bw / 2 - 2}" y2="${crankY - L - 32}"/>
        <line class="eng-valve in" data-p="valves" x1="${x - bw / 4}" y1="${crankY - L - 24}" x2="${x - bw / 4 + 5}" y2="${crankY - L - 2}"/>
        <line class="eng-valve ex" data-p="valves" x1="${x + bw / 4}" y1="${crankY - L - 24}" x2="${x + bw / 4 - 5}" y2="${crankY - L - 2}"/>
        <line class="eng-rail" data-p="fuelrail" x1="${x - bw / 2 - 8}" y1="${crankY - L - 17}" x2="${x + bw / 2 + 8}" y2="${crankY - L - 17}"/>
        <line class="eng-injector" data-p="injector" x1="${x}" y1="${crankY - L - 17}" x2="${x}" y2="${crankY - L - 3}"/>
        <rect class="eng-cover" data-p="camcover" x="${x - bw / 2 - 4}" y="${crankY - L - 40}" width="${bw + 8}" height="16" rx="6"/>
        <rect class="eng-coil" data-p="coil" x="${x - 7}" y="${crankY - L - 54}" width="14" height="12" rx="3"/>
        <line class="eng-plug" data-p="coil" x1="${x}" y1="${crankY - L - 50}" x2="${x}" y2="${crankY - L - 20}"/>
        <line class="eng-rod" data-p="rod" id="engRod${i}" x1="${x}" y1="${crankY + pistTop + 26}" x2="${x}" y2="${crankY - 6}"/>
        <g id="engPiston${i}">
          <rect class="eng-piston" data-p="piston" x="${x - bw / 2 + 8}" y="${crankY + pistTop}" width="${bw - 16}" height="26" rx="4"/>
          <line class="eng-ring" x1="${x - bw / 2 + 9}" y1="${crankY + pistTop + 5}" x2="${x + bw / 2 - 9}" y2="${crankY + pistTop + 5}"/>
          <line class="eng-ring" x1="${x - bw / 2 + 9}" y1="${crankY + pistTop + 10}" x2="${x + bw / 2 - 9}" y2="${crankY + pistTop + 10}"/>
          <line class="eng-wristpin" x1="${x - bw / 2 + 13}" y1="${crankY + pistTop + 18}" x2="${x + bw / 2 - 13}" y2="${crankY + pistTop + 18}"/>
        </g>
      </g>`;
    }).join('');

    const runners = xs.map(x =>
      `<rect class="eng-runner" data-p="intake" x="${x - 6}" y="106" width="12" height="34" rx="4"/>`).join('');

    const journals = xs.map((x, i) => `
      <g class="eng-journal" data-p="crank" id="engThrow${i}" data-x="${x}" data-y="${crankY}"
         transform="rotate(${(phase * 57.2958 + i * 40).toFixed(1)} ${x} ${crankY})">
        <line x1="${x - 12}" y1="${crankY}" x2="${x + 12}" y2="${crankY}"/>
        <circle cx="${x}" cy="${crankY}" r="3.2"/>
      </g>`).join('');

    const flyTeeth = Array.from({ length: 14 }, (_, k) => {
      const a = (k * 360 / 14) * Math.PI / 180;
      const x1 = 858 + Math.cos(a) * 40, y1 = crankY + Math.sin(a) * 40;
      const x2 = 858 + Math.cos(a) * 46, y2 = crankY + Math.sin(a) * 46;
      return `<line class="eng-tooth" x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}"/>`;
    }).join('');

    return `<svg class="engine-svg" viewBox="0 0 1000 520" role="img" aria-label="Engine cutaway">
      <defs>
        <linearGradient id="engMetal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style="stop-color:var(--card-hi)"/>
          <stop offset="1" style="stop-color:var(--bg2)"/>
        </linearGradient>
        <linearGradient id="engPistonFill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" style="stop-color:var(--text2)"/>
          <stop offset="1" style="stop-color:var(--bg3)"/>
        </linearGradient>
        <radialGradient id="engGlow" cx="50%" cy="18%" r="80%">
          <stop offset="0" style="stop-color:var(--accent);stop-opacity:.10"/>
          <stop offset="1" style="stop-color:var(--accent);stop-opacity:0"/>
        </radialGradient>
      </defs>
      <rect x="0" y="0" width="1000" height="520" fill="url(#engGlow)"/>

      <!-- crankcase + oil pan -->
      <path class="eng-case" data-p="block" d="M235 340 H805 Q826 340 826 362 V410 Q826 444 792 444 H248 Q214 444 214 410 V362 Q214 340 235 340 Z"/>
      <path class="eng-pan" data-p="oilpan" d="M265 444 H755 L726 494 Q720 504 706 504 H314 Q300 504 294 494 Z"/>
      <line class="eng-oil" x1="320" y1="472" x2="700" y2="472"/>

      <!-- crankshaft -->
      <line class="eng-crankline" data-p="crank" x1="242" y1="${crankY}" x2="800" y2="${crankY}"/>
      ${journals}
      <circle class="eng-crank-end" data-p="crank" cx="242" cy="${crankY}" r="9"/>

      <!-- timing drive -->
      <g data-p="timing">
        <circle class="eng-sprocket" cx="190" cy="${crankY}" r="21"/>
        <circle class="eng-sprocket" cx="190" cy="150" r="15"/>
        <path class="eng-belt" d="M175 ${crankY - 14} V164 M205 ${crankY - 14} V164"/>
        <circle class="eng-waterpump" data-p="waterpump" cx="218" cy="292" r="12"/>
        <circle class="eng-sensor" data-p="sensors" cx="233" cy="${crankY}" r="4.5"/>
      </g>

      <!-- cylinders -->
      ${cyls}

      <!-- intake path -->
      <g class="eng-airfilter" data-p="airfilter">
        <rect x="42" y="72" width="118" height="52" rx="10"/>
        ${[0, 1, 2, 3, 4, 5].map(k => `<line x1="${58 + k * 17}" y1="82" x2="${58 + k * 17}" y2="114"/>`).join('')}
      </g>
      <path class="eng-pipe" d="M160 98 H182"/>
      <g class="eng-throttle" data-p="throttle">
        <rect x="182" y="84" width="58" height="30" rx="8"/>
        <circle cx="211" cy="99" r="9"/>
        <line x1="204" y1="99" x2="218" y2="99"/>
      </g>
      <path class="eng-pipe" d="M240 99 H262"/>
      <rect class="eng-plenum" data-p="intake" x="262" y="78" width="520" height="34" rx="14"/>
      ${runners}
      <path class="eng-pipe" d="M782 95 H824 Q848 95 852 118 V124"/>
      <g class="eng-intercooler" data-p="intercooler">
        <rect x="852" y="124" width="122" height="44" rx="10"/>
        ${[0, 1, 2, 3, 4, 5, 6].map(k => `<line x1="${862 + k * 15}" y1="132" x2="${862 + k * 15}" y2="160"/>`).join('')}
      </g>
      <path class="eng-pipe" d="M900 168 V200"/>

      <!-- exhaust + turbo -->
      <path class="eng-exhaust" data-p="exhaust" d="M798 252 Q838 250 866 238"/>
      <g class="eng-turbo" data-p="turbo">
        <circle cx="900" cy="235" r="34"/>
        <circle cx="900" cy="235" r="17"/>
        <path d="M900 201 V218 M900 252 V269 M866 235 H883 M917 235 H934"/>
        <circle cx="900" cy="235" r="4"/>
      </g>
      <path class="eng-exhaust" d="M900 269 V315"/>
      <g class="eng-cat" data-p="cat">
        <rect x="884" y="315" width="46" height="26" rx="6"/>
        <line x1="892" y1="315" x2="892" y2="341"/>
        <line x1="906" y1="315" x2="906" y2="341"/>
        <line x1="920" y1="315" x2="920" y2="341"/>
      </g>
      <path class="eng-exhaust" d="M907 341 V360 Q907 380 927 380 H950 V442"/>
      <g class="eng-muffler" data-p="muffler">
        <rect x="922" y="442" width="58" height="40" rx="10"/>
        <line x1="930" y1="452" x2="972" y2="452"/>
        <line x1="930" y1="462" x2="972" y2="462"/>
        <line x1="930" y1="472" x2="972" y2="472"/>
      </g>

      <!-- cooling -->
      <g class="eng-radiator" data-p="radiator">
        <rect x="38" y="196" width="46" height="136" rx="8"/>
        ${[0, 1, 2, 3, 4, 5].map(k => `<line x1="46" y1="${208 + k * 20}" x2="76" y2="${208 + k * 20}"/>`).join('')}
        <circle class="eng-fan" cx="118" cy="264" r="27"/>
        <circle class="eng-fan-hub" cx="118" cy="264" r="8"/>
      </g>
      <path class="eng-hose" d="M84 210 Q140 196 196 206"/>
      <path class="eng-hose" d="M84 318 Q150 338 226 348"/>

      <!-- flywheel -->
      <g class="eng-flywheel-g" data-p="flywheel gearbox">
        ${flyTeeth}
        <circle class="eng-flywheel" cx="858" cy="${crankY}" r="38"/>
        <circle class="eng-flywheel-in" cx="858" cy="${crankY}" r="13"/>
      </g>

      <!-- electronics -->
      <g class="eng-ecu" data-p="ecu">
        <rect x="30" y="390" width="92" height="58" rx="8"/>
        <line x1="44" y1="404" x2="108" y2="404"/>
        <line x1="44" y1="418" x2="108" y2="418"/>
        <line x1="44" y1="432" x2="108" y2="432"/>
        <circle cx="40" cy="398" r="2.4"/>
      </g>
      <g class="eng-battery" data-p="battery">
        <rect x="132" y="392" width="76" height="56" rx="6"/>
        <rect x="146" y="384" width="12" height="8" rx="2"/>
        <rect x="180" y="384" width="12" height="8" rx="2"/>
        <text class="eng-volt" x="170" y="425" text-anchor="middle">12V</text>
      </g>
      <path class="eng-harness" d="M122 418 H132"/>
      <path class="eng-harness" d="M122 432 Q150 470 214 452"/>
      <circle class="eng-sensor" data-p="sensors" cx="190" cy="150" r="4"/>

      <!-- labels -->
      <text class="eng-tag" x="101" y="64" text-anchor="middle" data-i18n="eng.part.airfilter"></text>
      <text class="eng-tag" x="522" y="66" text-anchor="middle" data-i18n="eng.part.intake"></text>
      <text class="eng-tag" x="913" y="114" text-anchor="middle" data-i18n="eng.part.intercooler"></text>
      <text class="eng-tag" x="952" y="288" text-anchor="middle" data-i18n="eng.part.turbo"></text>
      <text class="eng-tag" x="61" y="188" text-anchor="middle" data-i18n="eng.part.radiator"></text>
      <text class="eng-tag" x="126" y="365" text-anchor="middle" data-i18n="eng.part.timing"></text>
      <text class="eng-tag" x="330" y="126" text-anchor="middle" data-i18n="eng.cam"></text>
      <line class="eng-leader" x1="330" y1="131" x2="330" y2="144"/>
      <text class="eng-tag" x="610" y="126" text-anchor="middle" data-i18n="eng.valves"></text>
      <line class="eng-leader" x1="610" y1="131" x2="610" y2="152"/>
      <text class="eng-tag" x="76" y="466" text-anchor="middle" data-i18n="eng.part.ecu"></text>
      <text class="eng-tag" x="170" y="466" text-anchor="middle" data-i18n="eng.part.battery"></text>
      <text class="eng-tag" x="510" y="514" text-anchor="middle" data-i18n="eng.part.oilpan"></text>
      <text class="eng-tag" x="858" y="436" text-anchor="middle" data-i18n="eng.part.flywheel"></text>
      <text class="eng-tag" x="951" y="500" text-anchor="middle" data-i18n="eng.part.muffler"></text>
    </svg>`;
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
  function animate() {
    if (state.paused) return;
    if (!document.getElementById('engPiston0') && !document.getElementById('engPiston1')) return;
    state.phase += 0.14;
    const v = readValues();
    const n = Math.max(1, Math.min(12, v.cyl || 4));
    for (let i = 0; i < n; i++) {
      const pg = document.getElementById('engPiston' + i);
      if (!pg) continue;
      const pos = (1 - Math.cos(state.phase + i * Math.PI / 3)) / 2;
      const off = pos * 52;
      pg.setAttribute('transform', `translate(0 ${off.toFixed(2)})`);
      const rod = document.getElementById('engRod' + i);
      /* rod top = piston top (crankY + pistTop) + piston height */
      if (rod) rod.setAttribute('y1', (219 + off).toFixed(2));
      const throwG = document.getElementById('engThrow' + i);
      if (throwG) {
        const x = throwG.getAttribute('data-x'), y = throwG.getAttribute('data-y');
        throwG.setAttribute('transform', `rotate(${(state.phase * 57.2958 + i * 40).toFixed(1)} ${x} ${y})`);
      }
    }
  }

  function bind() {
    [boreInp, strokeInp, chamberInp, veInp, rpmInp, boostInp, afrInp, bsfcInp].forEach(inp =>
      inp.addEventListener('input', calc));
    cylInp.addEventListener('input', () => { renderEngine(); calc(); });
    layoutSel.addEventListener('change', () => { lastSig = ''; renderEngine(); calc(); });
  }

  /* ---------------- start ---------------- */
  renderEngine();
  bind();
  calc();
  liveTick();

  BF_ENG_TIMERS.forEach(clearInterval);
  BF_ENG_TIMERS = [setInterval(animate, 55), setInterval(liveTick, 1000)];
  if (window.BFApp && BFApp.timers) BFApp.timers.push.apply(BFApp.timers, BF_ENG_TIMERS);
}
