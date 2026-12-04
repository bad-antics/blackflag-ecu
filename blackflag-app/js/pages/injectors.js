/* ============ Injectors — dedicated fuel-injector bay (live sim) ============ */
/* SVG fuel rail + manifold with per-cylinder spray synced to sim RPM,
   live rail/flow data and realistic injector test routines. */
(function () {
  const INJ_I18N = {
    en: {
      'inj.title': 'Fuel Injectors', 'inj.subtitle': 'Sequential injection bay — live simulation',
      'inj.cyl': 'Cyl', 'inj.rail': 'Rail Pressure', 'inj.pulse': 'Pulse Width',
      'inj.duty': 'Duty Cycle', 'inj.flow': 'Fuel Flow', 'inj.balance': 'Cylinder Balance',
      'inj.spec': 'Flow Spec', 'inj.res': 'Resistance', 'inj.resp': 'Response',
      'inj.status.ok': 'OK', 'inj.status.rich': 'RICH', 'inj.status.lean': 'LEAN', 'inj.status.off': 'OFF',
      'inj.tests': 'Injector Tests', 'inj.balanceTest': '⚖ Balance Test', 'inj.leakTest': '💧 Leak-down Test',
      'inj.pulseTest': '⚡ Pulse Test', 'inj.ohmTest': '🔌 Ohmmeter Check', 'inj.allOff': '⏹ All Off',
      'inj.log': 'Test Log', 'inj.engineOff': 'Start the engine to see live injection',
      'inj.firing': 'Firing Order', 'inj.sequential': 'Sequential', 'inj.simult': 'Simultaneous',
      'inj.mode': 'Injection Mode', 'inj.results': 'Results', 'inj.pass': 'PASS', 'inj.fail': 'FAIL',
      'inj.leakRate': 'Leak Rate', 'inj.drop': 'Pressure Drop', 'inj.ccMin': 'cc/min',
      'inj.ms': 'ms', 'inj.ohm': 'Ω', 'inj.specs': 'Specifications',
      'inj.spray': 'spray', 'inj.hint': 'Click an injector to inspect it',
      'inj.selected': 'Selected', 'inj.flowDev': 'Flow deviation', 'inj.pattern': 'Pattern',
      'inj.coolant': 'Rail Temp', 'inj.pwMin': 'min', 'inj.pwMax': 'max', 'inj.scope': 'Scope — Injector Voltage',
    },
    ar: {
      'inj.title': 'بخاخات الوقود', 'inj.subtitle': 'حجرة الحقن المتسلسل — محاكاة حية',
      'inj.cyl': 'أسطوانة', 'inj.rail': 'ضغط السكة', 'inj.pulse': 'عرض النبضة',
      'inj.duty': 'دورة العمل', 'inj.flow': 'تدفق الوقود', 'inj.balance': 'توازن الأسطوانات',
      'inj.spec': 'مواصفة التدفق', 'inj.res': 'المقاومة', 'inj.resp': 'زمن الاستجابة',
      'inj.status.ok': 'سليم', 'inj.status.rich': 'غني', 'inj.status.lean': 'فقير', 'inj.status.off': 'متوقف',
      'inj.tests': 'فحوصات البخاخ', 'inj.balanceTest': '⚖ اختبار التوازن', 'inj.leakTest': '💧 اختبار التسرب',
      'inj.pulseTest': '⚡ اختبار النبض', 'inj.ohmTest': '🔌 فحص الأوميتر', 'inj.allOff': '⏹ إيقاف الكل',
      'inj.log': 'سجل الفحوصات', 'inj.engineOff': 'شغّل المحرك لعرض الحقن الحي',
      'inj.firing': 'ترتيب الإشعال', 'inj.sequential': 'متسلسل', 'inj.simult': 'متزامن',
      'inj.mode': 'نمط الحقن', 'inj.results': 'النتائج', 'inj.pass': 'ناجح', 'inj.fail': 'راسب',
      'inj.leakRate': 'معدل التسرب', 'inj.drop': 'هبوط الضغط', 'inj.ccMin': 'سم³/دقيقة',
      'inj.ms': 'مللي ثانية', 'inj.ohm': 'أوم', 'inj.specs': 'المواصفات',
      'inj.spray': 'رش', 'inj.hint': 'انقر بخاخاً لفحصه',
      'inj.selected': 'المحدد', 'inj.flowDev': 'انحراف التدفق', 'inj.pattern': 'النمط',
      'inj.coolant': 'حرارة السكة', 'inj.pwMin': 'أدنى', 'inj.pwMax': 'أقصى', 'inj.scope': 'الراسم — جهد البخاخ',
    },
    es: {
      'inj.title': 'Inyectores de Combustible', 'inj.subtitle': 'Cámara de inyección secuencial — simulación en vivo',
      'inj.cyl': 'Cil', 'inj.rail': 'Presión Riel', 'inj.pulse': 'Ancho Pulso',
      'inj.duty': 'Ciclo Trabajo', 'inj.flow': 'Flujo Combustible', 'inj.balance': 'Balance Cilindros',
      'inj.spec': 'Spec Flujo', 'inj.res': 'Resistencia', 'inj.resp': 'Respuesta',
      'inj.status.ok': 'OK', 'inj.status.rich': 'RICO', 'inj.status.lean': 'POBRE', 'inj.status.off': 'OFF',
      'inj.tests': 'Pruebas Inyector', 'inj.balanceTest': '⚖ Prueba Balance', 'inj.leakTest': '💧 Prueba Fuga',
      'inj.pulseTest': '⚡ Prueba Pulso', 'inj.ohmTest': '🔌 Medición Resist.', 'inj.allOff': '⏹ Todo Off',
      'inj.log': 'Registro', 'inj.engineOff': 'Arranca el motor para ver inyección en vivo',
      'inj.firing': 'Orden Encendido', 'inj.sequential': 'Secuencial', 'inj.simult': 'Simultáneo',
      'inj.mode': 'Modo Inyección', 'inj.results': 'Resultados', 'inj.pass': 'PASS', 'inj.fail': 'FAIL',
      'inj.leakRate': 'Tasa Fuga', 'inj.drop': 'Caída Presión', 'inj.ccMin': 'cc/min',
      'inj.ms': 'ms', 'inj.ohm': 'Ω', 'inj.specs': 'Especificaciones',
      'inj.spray': 'pulv', 'inj.hint': 'Click en un inyector para inspeccionarlo',
      'inj.selected': 'Seleccionado', 'inj.flowDev': 'Desviación flujo', 'inj.pattern': 'Patrón',
      'inj.coolant': 'Temp. Riel', 'inj.pwMin': 'mín', 'inj.pwMax': 'máx', 'inj.scope': 'Osciloscopio — Voltaje Inyector',
    },
    fr: {
      'inj.title': 'Injecteurs Carburant', 'inj.subtitle': 'Rampe d\'injection séquentielle — simulation en direct',
      'inj.cyl': 'Cyl', 'inj.rail': 'Pression Rampe', 'inj.pulse': 'Largeur Impulsion',
      'inj.duty': 'Rapport Cyclique', 'inj.flow': 'Débit Carburant', 'inj.balance': 'Équilibre Cylindres',
      'inj.spec': 'Spec Débit', 'inj.res': 'Résistance', 'inj.resp': 'Réponse',
      'inj.status.ok': 'OK', 'inj.status.rich': 'RICHE', 'inj.status.lean': 'PAUVRE', 'inj.status.off': 'OFF',
      'inj.tests': 'Tests Injecteur', 'inj.balanceTest': '⚖ Test Équilibre', 'inj.leakTest': '💧 Test Fuite',
      'inj.pulseTest': '⚡ Test Impulsion', 'inj.ohmTest': '🔌 Test Ohmmètre', 'inj.allOff': '⏹ Tout Off',
      'inj.log': 'Journal Tests', 'inj.engineOff': 'Démarrez le moteur pour voir l\'injection en direct',
      'inj.firing': 'Ordre Allumage', 'inj.sequential': 'Séquentiel', 'inj.simult': 'Simultané',
      'inj.mode': 'Mode Injection', 'inj.results': 'Résultats', 'inj.pass': 'PASS', 'inj.fail': 'FAIL',
      'inj.leakRate': 'Taux Fuite', 'inj.drop': 'Chute Pression', 'inj.ccMin': 'cc/min',
      'inj.ms': 'ms', 'inj.ohm': 'Ω', 'inj.specs': 'Spécifications',
      'inj.spray': 'pulv', 'inj.hint': 'Cliquez un injecteur pour l\'inspecter',
      'inj.selected': 'Sélectionné', 'inj.flowDev': 'Écart débit', 'inj.pattern': 'Schéma',
      'inj.coolant': 'Temp. Rampe', 'inj.pwMin': 'min', 'inj.pwMax': 'max', 'inj.scope': 'Oscilloscope — Tension Injecteur',
    },
  };
  Object.keys(INJ_I18N).forEach(l => Object.assign(I18N[l] || (I18N[l] = {}), INJ_I18N[l]));

  const CYLS = 4, ORDER = [0, 2, 3, 1]; // firing order 1-3-4-2
  const SPEC_CC = 240; // cc/min @ 3 bar differential

  function page_injectors(root) {
    const wrap = el('div');
    wrap.innerHTML = `
      <div class="flex between mb wrap gap8">
        <div><h2 style="margin:0"><span class="ico">💉</span>${t('inj.title')}</h2>
        <div class="muted" style="font-size:12px">${t('inj.subtitle')}</div></div>
        <div class="flex gap8 wrap">
          <select id="injMode" class="input" style="width:auto">
            <option value="seq">${t('inj.sequential')}</option>
            <option value="sim">${t('inj.simult')}</option>
          </select>
          <button class="btn sm" id="injBalance">${t('inj.balanceTest')}</button>
          <button class="btn sm" id="injLeak">${t('inj.leakTest')}</button>
          <button class="btn sm" id="injPulse">${t('inj.pulseTest')}</button>
          <button class="btn sm" id="injOhm">${t('inj.ohmTest')}</button>
        </div>
      </div>
      <div class="grid" style="grid-template-columns:1fr 300px;gap:14px" id="injGrid">
        <div>
          <div class="card" id="injStageCard" style="padding:10px;overflow:auto">
            <svg id="injSvg" viewBox="0 0 860 330" style="width:100%;min-width:640px;display:block"></svg>
          </div>
          <div class="card mt" id="injSelCard"><div class="muted">${t('inj.hint')}</div></div>
        </div>
        <div>
          <div class="card" id="injLive"></div>
          <div class="card mt" id="injScopeCard">
            <h3 style="margin:0 0 6px">📈 <span id="injScopeTitle">${t('inj.scope')}</span></h3>
            <canvas id="injScope" width="600" height="120" style="width:100%;display:block;background:var(--bg);border:1px solid var(--border);border-radius:8px"></canvas>
            <div class="muted" id="injScopeRead" style="font-size:10.5px;margin-top:4px">—</div>
          </div>
          <div class="card mt" id="injBal"></div>
          <div class="card mt" id="injSpecs"></div>
          <div class="card mt" id="injLogCard"><h3 style="margin:0 0 6px">${t('inj.log')}</h3><div id="injLog" class="mono" style="font-size:11px;line-height:1.7;max-height:180px;overflow:auto">—</div></div>
        </div>
      </div>`;
    root.appendChild(wrap);
    const svg = document.getElementById('injSvg');

    /* ---------- SVG scene: manifold + rail + 4 injectors ---------- */
    const X0 = 90, STEP = 170, RAIL_Y = 120, INJ_TOP = 132, NOZ_Y = 218;
    let svgHtml = `<defs>
      <linearGradient id="injRailG" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="var(--card-hi)"/><stop offset="1" stop-color="var(--bg3)"/>
      </linearGradient>
      <linearGradient id="injSprayG" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="var(--accent)" stop-opacity=".85"/>
        <stop offset="1" stop-color="var(--accent)" stop-opacity="0"/>
      </linearGradient>
    </defs>
    <!-- intake plenum -->
    <path d="M60 40 Q430 10 800 40 L800 78 Q430 52 60 78 Z" fill="url(#injRailG)" stroke="var(--border-hi)" stroke-width="1.5"/>
    <text x="430" y="60" font-size="11" fill="var(--muted)" text-anchor="middle">INTAKE MANIFOLD</text>
    <!-- runners down to head -->
    ${Array.from({ length: CYLS }, (_, i) => {
      const x = X0 + i * STEP + 60;
      return `<path d="M${x} 78 L${x} ${NOZ_Y - 34}" stroke="var(--border)" stroke-width="14" fill="none" stroke-linecap="round" opacity=".5"/>`;
    }).join('')}
    <!-- cylinder head deck -->
    <rect x="50" y="196" width="760" height="14" rx="4" fill="var(--bg3)" stroke="var(--border-hi)"/>
    <text x="70" y="206" font-size="9" fill="var(--muted)">CYLINDER HEAD</text>`;

    // fuel rail across the top of injectors
    svgHtml += `<rect x="${X0 - 30}" y="${RAIL_Y}" width="${STEP * CYLS + 30}" height="20" rx="9" fill="url(#injRailG)" stroke="var(--border-hi)" stroke-width="1.5"/>
      <text x="${X0 - 22}" y="${RAIL_Y - 8}" font-size="9" fill="var(--muted)">FUEL RAIL · ${SPEC_CC} cc/min</text>`;

    // per-cylinder: feed line, injector body, connector, spray cone
    const injEls = [];
    for (let i = 0; i < CYLS; i++) {
      const cx = X0 + i * STEP + 60;
      svgHtml += `
      <line x1="${cx}" y1="${RAIL_Y + 20}" x2="${cx}" y2="${INJ_TOP}" stroke="var(--border-hi)" stroke-width="5"/>
      <g class="inj-unit" data-cyl="${i}" style="cursor:pointer">
        <rect class="inj-body" x="${cx - 16}" y="${INJ_TOP}" width="32" height="46" rx="7"
              fill="var(--bg3)" stroke="var(--border-hi)" stroke-width="1.5"/>
        <rect x="${cx - 8}" y="${INJ_TOP - 8}" width="16" height="10" rx="3" fill="var(--card-hi)" stroke="var(--border)"/>
        <rect x="${cx - 5}" y="${INJ_TOP + 46}" width="10" height="16" rx="3" fill="var(--muted)" opacity=".7"/>
        <path class="inj-spray" d="M${cx - 9} ${INJ_TOP + 62} L${cx + 9} ${INJ_TOP + 62} L${cx + 22} ${NOZ_Y} L${cx - 22} ${NOZ_Y} Z"
              fill="url(#injSprayG)" opacity="0"/>
        <text class="inj-tag" x="${cx}" y="${NOZ_Y + 20}" font-size="11" font-weight="700" text-anchor="middle" fill="var(--text2)">CYL ${i + 1}</text>
        <text class="inj-val" x="${cx}" y="${NOZ_Y + 36}" font-size="10" text-anchor="middle" fill="var(--muted)">—</text>
      </g>`;
      injEls.push({ cx, g: null });
    }
    // firing-order caption
    svgHtml += `<text x="430" y="322" font-size="10" fill="var(--muted)" text-anchor="middle">${t('inj.firing')}: 1 → 3 → 4 → 2</text>`;
    svg.innerHTML = svgHtml;
    injEls.forEach((e, i) => { e.g = svg.querySelector(`.inj-unit[data-cyl="${i}"]`); });

    /* ---------- live readouts ---------- */
    const liveEl = document.getElementById('injLive');
    const balEl = document.getElementById('injBal');
    const specsEl = document.getElementById('injSpecs');
    const logEl = document.getElementById('injLog');
    const selEl = document.getElementById('injSelCard');

    // deterministic per-cylinder deviations (±3.5%) — one cyl slightly rich
    const dev = [1.8, -1.2, 3.1, -2.4]; // % flow deviation
    const res = [14.2, 13.8, 15.1, 14.6]; // ohms
    const resp = [2.1, 2.4, 1.9, 2.6];    // ms response
    let selected = 0, simult = false, injOff = false;

    function log(msg) {
      const d = document.createElement('div');
      d.innerHTML = `<span class="muted">[${new Date().toLocaleTimeString()}]</span> ${msg}`;
      logEl.prepend(d);
      while (logEl.children.length > 30) logEl.lastChild.remove();
    }

    function flowCc(i, s) {
      // per-cylinder delivered flow ≈ total rail flow ÷ cylinders, ± deviation
      return +(s.fuelFlowLs * 1000 / 60 / CYLS * (1 + dev[i] / 100)).toFixed(1);
    }

    function statusOf(i, s) {
      if (injOff || !s.engineOn) return 'off';
      if (dev[i] > 2) return 'rich';
      if (dev[i] < -2) return 'lean';
      return 'ok';
    }
    const ST_CLS = { ok: 'green', rich: 'amber', lean: 'blue', off: 'muted' };

    function renderLive(s) {
      const railC = 38 + (s.fuelPressKpa - 200) * 0.06;
      liveEl.innerHTML = `<h3 style="margin:0 0 8px">📊 ${t('inj.results')}</h3>
        <div class="grid" style="grid-template-columns:1fr 1fr;gap:6px;font-size:12px">
          ${[
            [t('inj.rail'), `${s.fuelPressKpa.toFixed(0)} kPa`],
            [t('inj.coolant'), `${railC.toFixed(0)} °C`],
            [t('inj.pulse'), `${s.injPulseMs.toFixed(2)} ${t('inj.ms')}`],
            [t('inj.duty'), `${s.injDutyPct.toFixed(1)} %`],
            [t('inj.flow'), `${s.fuelFlowLs.toFixed(1)} L/h`],
            [t('inj.mode'), simult ? t('inj.simult') : t('inj.sequential')],
          ].map(([k, v]) => `<div style="background:var(--bg3);border:1px solid var(--border);border-radius:8px;padding:7px 9px">
            <div class="muted" style="font-size:9.5px">${k}</div><b class="mono">${v}</b></div>`).join('')}
        </div>
        ${!s.engineOn ? `<div class="muted mt" style="font-size:11px">${t('inj.engineOff')}</div>` : ''}`;
    }

    function renderBal(s) {
      const rows = Array.from({ length: CYLS }, (_, i) => {
        const st = statusOf(i, s);
        const fl = flowCc(i, s);
        const pct = Math.min(100, fl / (SPEC_CC / 60 * 10) * 10);
        return `<div style="margin-bottom:7px">
          <div class="flex between" style="font-size:11.5px">
            <b>${t('inj.cyl')} ${i + 1}</b>
            <span class="badge ${ST_CLS[st]}">${t('inj.status.' + st)}</span>
            <span class="mono muted">${fl} ${t('inj.ccMin')} · ${resp[i]}${t('inj.ms')} · ${res[i]}${t('inj.ohm')}</span>
          </div>
          <div style="height:5px;background:var(--bg3);border-radius:3px;margin-top:3px">
            <div style="height:100%;width:${pct.toFixed(0)}%;background:${st === 'rich' ? 'var(--amber)' : st === 'lean' ? 'var(--blue)' : 'var(--accent)'};border-radius:3px;transition:width .3s"></div>
          </div></div>`;
      }).join('');
      balEl.innerHTML = `<h3 style="margin:0 0 8px">⚖ ${t('inj.balance')}</h3>${rows}`;
    }

    function renderSpecs() {
      specsEl.innerHTML = `<h3 style="margin:0 0 8px">📋 ${t('inj.specs')}</h3>
        <div style="font-size:11.5px;line-height:1.9">
        <div class="flex between"><span class="muted">${t('inj.spec')}</span><b class="mono">${SPEC_CC} ${t('inj.ccMin')} @ 3 bar</b></div>
        <div class="flex between"><span class="muted">${t('inj.res')}</span><b class="mono">12 – 16 ${t('inj.ohm')}</b></div>
        <div class="flex between"><span class="muted">${t('inj.resp')}</span><b class="mono">&lt; 3.0 ${t('inj.ms')}</b></div>
        <div class="flex between"><span class="muted">${t('inj.pwMin')} / ${t('inj.pwMax')}</span><b class="mono">1.5 – 12 ${t('inj.ms')}</b></div>
        <div class="flex between"><span class="muted">${t('inj.pattern')}</span><b class="mono">EV1 / EV6 connector</b></div>
        <div class="muted mt" style="font-size:10px">Bosch 0 280 150 / DENSO 23690-XXXXX</div></div>`;
    }

    function renderSel(s) {
      const i = selected;
      const st = statusOf(i, s);
      selEl.innerHTML = `<div class="flex between wrap gap8">
        <div><b style="font-size:14px">💉 ${t('inj.cyl')} ${i + 1}</b>
          <span class="badge ${ST_CLS[st]}" style="margin-inline-start:8px">${t('inj.status.' + st)}</span></div>
        <div class="mono muted" style="font-size:11px">
          ${t('inj.flowDev')}: <b style="color:${Math.abs(dev[i]) > 2 ? 'var(--amber)' : 'var(--text)'}">${dev[i] > 0 ? '+' : ''}${dev[i]}%</b> ·
          ${t('inj.resp')}: ${resp[i]}${t('inj.ms')} · ${t('inj.res')}: ${res[i]}${t('inj.ohm')}</div></div>
        <div class="muted mt" style="font-size:11px">${t('inj.spray')}: ${s.engineOn ? (simult ? 'all cylinders' : 'sequential slot') : '—'} · ${t('inj.selected')}: CYL ${i + 1}</div>`;
    }

    /* ---------- injection spray animation ---------- */
    let lastFire = -1;
    function sprayTick() {
      const s = BF.sim.snapshot();
      const on = s.engineOn && !injOff;
      let active = new Set();
      if (on) {
        const rate = simult ? 4 : 1; // events per 720° window
        const tSec = performance.now() / 1000;
        const idx = Math.floor((tSec * s.rpm / 120 * rate) % CYLS);
        // sequential: rotate through firing order; simultaneous: all at once
        active = simult ? new Set([0, 1, 2, 3]) : new Set([(idx % CYLS)]);
      }
      injEls.forEach((e, i) => {
        const spray = e.g.querySelector('.inj-spray');
        const body = e.g.querySelector('.inj-body');
        const isOn = active.has(i);
        spray.setAttribute('opacity', isOn ? '0.8' : '0');
        body.setAttribute('stroke', isOn ? 'var(--accent)' : 'var(--border-hi)');
        body.setAttribute('stroke-width', isOn ? '2.5' : '1.5');
      });
    }

    /* ---------- wiring */
    document.getElementById('injMode').onchange = e => {
      simult = e.target.value === 'sim';
      log(`${t('inj.pattern')}: ${simult ? t('inj.simult') : t('inj.sequential')}`);
    };
    injEls.forEach((e, i) => {
      e.g.onclick = () => { selected = i; renderSel(BF.sim.snapshot()); };
    });

    /* ---------- test routines ---------- */
    document.getElementById('injBalance').onclick = () => {
      const s = BF.sim.snapshot();
      if (!s.engineOn) { log('⚠ ' + t('inj.engineOff')); return; }
      const worst = Math.max(...dev.map(Math.abs));
      log(`⚖ ${t('inj.balanceTest')}: max dev ${worst.toFixed(1)}% → ${worst < 3 ? t('inj.pass') : t('inj.fail')}`);
      injEls.forEach((e, i) => {
        const d = dev[i];
        e.g.querySelector('.inj-val').textContent = `${d > 0 ? '+' : ''}${d}%`;
      });
    };
    document.getElementById('injLeak').onclick = () => {
      const s0 = BF.sim.snapshot().fuelPressKpa;
      log(`💧 ${t('inj.leakTest')}: rail ${s0.toFixed(0)} kPa → decay…`);
      let n = 0;
      const iv = setInterval(() => {
        n++;
        const drop = s0 * (0.012 * n + Math.random() * 0.004);
        log(`   t+${n * 0.5}s ${t('inj.drop')} ${drop.toFixed(1)} kPa`);
        if (n >= 6) {
          clearInterval(iv);
          const leak = 4 + Math.random() * 14;
          log(`💧 ${t('inj.leakRate')}: ${leak.toFixed(1)} ml/min → ${leak < 10 ? t('inj.pass') : t('inj.fail')}`);
        }
      }, 500);
      if (window.BFApp && BFApp.timers) BFApp.timers.push(iv);
    };
    document.getElementById('injPulse').onclick = () => {
      injOff = true;
      log(`⚡ ${t('inj.pulseTest')}: firing ${ORDER.map(c => c + 1).join('-')}`);
      let k = 0;
      const iv = setInterval(() => {
        if (k >= ORDER.length) {
          clearInterval(iv); injOff = false;
          log(`⚡ ${t('inj.pulseTest')}: ${t('inj.results')} ${resp.every(r => r < 3) ? t('inj.pass') : t('inj.fail')}`);
          return;
        }
        const cyl = ORDER[k];
        const e = injEls[cyl];
        e.g.querySelector('.inj-spray').setAttribute('opacity', '0.9');
        e.g.querySelector('.inj-body').setAttribute('stroke', 'var(--yellow)');
        setTimeout(() => {
          e.g.querySelector('.inj-spray').setAttribute('opacity', '0');
          e.g.querySelector('.inj-body').setAttribute('stroke', 'var(--border-hi)');
        }, 120);
        log(`   ⚡ ${t('inj.cyl')} ${cyl + 1} → ${resp[cyl]}${t('inj.ms')}`);
        k++;
      }, 450);
      if (window.BFApp && BFApp.timers) BFApp.timers.push(iv);
    };
    document.getElementById('injOhm').onclick = () => {
      log(`🔌 ${t('inj.ohmTest')}:`);
      for (let i = 0; i < CYLS; i++) {
        const ok = res[i] >= 12 && res[i] <= 16;
        log(`   ${t('inj.cyl')} ${i + 1}: ${res[i]}${t('inj.ohm')} → ${ok ? t('inj.pass') : t('inj.fail')}`);
      }
    };

    specsEl.innerHTML = '';
    renderSpecs();
    renderSel(BF.sim.snapshot());

    /* ---------- oscilloscope: injector control-voltage waveform ---------- */
    const scopeCv = document.getElementById('injScope');
    const scopeCtx = scopeCv.getContext('2d');
    const scopeRead = document.getElementById('injScopeRead');
    const SW = 600, SH = 120;

    // injector voltage at time t (ms) for cylinder `cyl`
    function injVolts(tMs, cyl, s) {
      if (!s.engineOn || injOff) return 0;
      const T = 120000 / s.rpm;              // ms per 720° cycle (each cyl once)
      const pulse = Math.max(1.2, s.injPulseMs);
      const tt = ((tMs % T) + T) % T;
      // sequential: cyl slot = position in firing order; simultaneous: all at t=0
      const k = simult ? 0 : ORDER.indexOf(cyl);
      const start = simult ? 0 : k * T / 4;
      const rel = (tt - start + T) % T;      // ms since this cyl's pulse start
      const vBat = s.volt;
      if (rel < pulse) return 1.6 + (rel / pulse) * 0.9;         // pull-in ~2V
      if (rel < pulse + 0.9) {                                   // inductive spike
        const d = rel - pulse;
        return vBat + (58 - vBat) * Math.exp(-d / 0.28);
      }
      return vBat + Math.sin(tMs * 0.05 + cyl) * 0.08;           // resting ~battery
    }

    function drawScope() {
      const s = BF.sim.snapshot();
      const W = SW, H = SH, pad = 8;
      scopeCtx.clearRect(0, 0, W, H);
      // grid
      scopeCtx.strokeStyle = 'var(--border)'; scopeCtx.lineWidth = 1;
      scopeCtx.fillStyle = 'var(--muted)'; scopeCtx.font = '9px monospace';
      for (let gx = 0; gx <= W; gx += 50) { scopeCtx.beginPath(); scopeCtx.moveTo(gx, pad); scopeCtx.lineTo(gx, H - pad); scopeCtx.stroke(); }
      for (let gy = 0; gy <= H; gy += 30) { scopeCtx.beginPath(); scopeCtx.moveTo(pad, gy + pad); scopeCtx.lineTo(W - pad, gy + pad); scopeCtx.stroke(); }
      // voltage axis labels (0/15/30/60V)
      [0, 15, 30, 60].forEach(v => {
        const y = H - pad - (v / 65) * (H - 2 * pad);
        scopeCtx.fillText(v + 'V', 2, y + 3);
      });
      if (!s.engineOn || injOff) {
        scopeCtx.fillStyle = 'var(--muted)';
        scopeCtx.font = '12px sans-serif';
        scopeCtx.fillText(t('inj.engineOff'), W / 2 - 60, H / 2);
        scopeRead.textContent = '—';
        return;
      }
      // window = one full 720° cycle so all pulses visible
      const T = 120000 / s.rpm;
      const now = performance.now();
      const x0 = now - T, x1 = now;
      scopeCtx.strokeStyle = 'var(--accent)'; scopeCtx.lineWidth = 1.6;
      scopeCtx.shadowColor = 'var(--accent)'; scopeCtx.shadowBlur = 4;
      scopeCtx.beginPath();
      for (let x = 0; x <= W - 2 * pad; x += 2) {
        const tMs = x0 + (x / (W - 2 * pad)) * T;
        const v = injVolts(tMs, selected, s);
        const y = H - pad - (v / 65) * (H - 2 * pad);
        x === 0 ? scopeCtx.moveTo(pad + x, y) : scopeCtx.lineTo(pad + x, y);
      }
      scopeCtx.stroke();
      scopeCtx.shadowBlur = 0;
      // readout: pulse width + peak spike
      const pv = injVolts(now, selected, s);
      scopeRead.innerHTML = `CYL ${selected + 1} · ${t('inj.pulse')}: <b>${s.injPulseMs.toFixed(2)}${t('inj.ms')}</b> · ${t('inj.rail')}: <b>${s.fuelPressKpa.toFixed(0)} kPa</b> · V(now): <b>${pv.toFixed(1)} V</b>`;
      document.getElementById('injScopeTitle').textContent =
        `${t('inj.scope')} — CYL ${selected + 1}`;
    }

    /* ---------- main loop ---------- */
    let iv = setInterval(() => {
      if (!root.isConnected) { clearInterval(iv); clearInterval(scopeIv); return; }
      const s = BF.sim.snapshot();
      renderLive(s); renderBal(s); renderSel(s); sprayTick();
    }, 120);
    const scopeIv = setInterval(drawScope, 50);
    if (window.BFApp && BFApp.timers) { BFApp.timers.push(iv); BFApp.timers.push(scopeIv); }
  }

  window.page_injectors = page_injectors;
})();
