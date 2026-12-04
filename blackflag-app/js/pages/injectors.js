/* ============ Injectors — realistic fuel-system bay (live sim) ============
   Cutaway of the intake tract, fuel rail and four port injectors.
   Spray, piston motion and valve lift share one 720° crank angle;
   every reading comes from BF.sim so the page agrees with the app. */
(function () {
  const INJ_I18N = {
    en: {
      'inj.title': 'Fuel Injectors', 'inj.subtitle': 'Sequential injection bay — live simulation',
      'inj.cyl': 'Cyl', 'inj.rail': 'Rail Pressure', 'inj.pulse': 'Pulse Width',
      'inj.duty': 'Duty Cycle', 'inj.flow': 'Fuel Flow', 'inj.balance': 'Cylinder Balance',
      'inj.spec': 'Flow Spec', 'inj.res': 'Resistance', 'inj.resp': 'Response',
      'inj.status.ok': 'OK', 'inj.status.rich': 'RICH', 'inj.status.lean': 'LEAN',
      'inj.status.off': 'OFF', 'inj.status.iso': 'ISOLATED',
      'inj.tests': 'Injector Tests', 'inj.balanceTest': '⚖ Balance Test', 'inj.leakTest': 'Leak-down Test',
      'inj.pulseTest': '⚡ Pulse Test', 'inj.ohmTest': 'Ohmmeter Check',
      'inj.log': 'Test Log', 'inj.engineOff': 'Start the engine to see live injection',
      'inj.firing': 'Firing Order', 'inj.sequential': 'Sequential', 'inj.simult': 'Simultaneous',
      'inj.mode': 'Injection Mode', 'inj.results': 'Live Data', 'inj.pass': 'PASS', 'inj.fail': 'FAIL',
      'inj.leakRate': 'Leak Rate', 'inj.drop': 'Pressure Drop', 'inj.ccMin': 'cc/min',
      'inj.ms': 'ms', 'inj.ohm': 'Ω', 'inj.specs': 'Specifications',
      'inj.spray': 'spray', 'inj.hint': 'Click an injector to inspect it',
      'inj.selected': 'Selected', 'inj.flowDev': 'Flow deviation', 'inj.pattern': 'Pattern',
      'inj.coolant': 'Rail Temp', 'inj.pwMin': 'min', 'inj.pwMax': 'max', 'inj.scope': 'Scope — Injector Voltage',
      'inj.system': 'Fuel system', 'inj.supply': 'Supply', 'inj.filter': 'Filter', 'inj.pump': 'Pump',
      'inj.sensor': 'Rail sensor', 'inj.damper': 'Damper', 'inj.phase': 'Stroke',
      'inj.dead': 'Dead time', 'inj.cycle': 'Cycle', 'inj.effPw': 'Fuel PW',
      'inj.static': 'Static flow', 'inj.delivered': 'Delivered',
      'inj.isolate': 'Isolate injector', 'inj.restore': 'Restore injector',
      'inj.isolated': 'ISOLATED', 'inj.anatomy': 'Injector anatomy', 'inj.spraying': 'Spraying',
      'inj.legend.fuel': 'Fuel', 'inj.legend.spray': 'Injection', 'inj.legend.air': 'Intake air',
      'inj.a.connector': 'Connector', 'inj.a.coil': 'Solenoid coil', 'inj.a.spring': 'Return spring',
      'inj.a.armature': 'Armature', 'inj.a.pintle': 'Pintle / needle', 'inj.a.seat': 'Valve seat',
      'inj.a.nozzle': 'Nozzle plate', 'inj.a.oring': 'O-rings',
    },
    ar: {
      'inj.title': 'بخاخات الوقود', 'inj.subtitle': 'حجرة الحقن المتسلسل — محاكاة حية',
      'inj.cyl': 'أسطوانة', 'inj.rail': 'ضغط السكة', 'inj.pulse': 'عرض النبضة',
      'inj.duty': 'دورة العمل', 'inj.flow': 'تدفق الوقود', 'inj.balance': 'توازن الأسطوانات',
      'inj.spec': 'مواصفة التدفق', 'inj.res': 'المقاومة', 'inj.resp': 'زمن الاستجابة',
      'inj.status.ok': 'سليم', 'inj.status.rich': 'غني', 'inj.status.lean': 'فقير',
      'inj.status.off': 'متوقف', 'inj.status.iso': 'معزول',
      'inj.tests': 'فحوصات البخاخ', 'inj.balanceTest': 'اختبار التوازن', 'inj.leakTest': 'اختبار التسرب',
      'inj.pulseTest': 'اختبار النبض', 'inj.ohmTest': 'فحص الأوميتر',
      'inj.log': 'سجل الفحوصات', 'inj.engineOff': 'شغّل المحرك لعرض الحقن الحي',
      'inj.firing': 'ترتيب الإشعال', 'inj.sequential': 'متسلسل', 'inj.simult': 'متزامن',
      'inj.mode': 'نمط الحقن', 'inj.results': 'البيانات الحية', 'inj.pass': 'ناجح', 'inj.fail': 'راسب',
      'inj.leakRate': 'معدل التسرب', 'inj.drop': 'هبوط الضغط', 'inj.ccMin': 'سم³/دقيقة',
      'inj.ms': 'مللي ثانية', 'inj.ohm': 'أوم', 'inj.specs': 'المواصفات',
      'inj.spray': 'رش', 'inj.hint': 'انقر بخاخاً لفحصه',
      'inj.selected': 'المحدد', 'inj.flowDev': 'انحراف التدفق', 'inj.pattern': 'النمط',
      'inj.coolant': 'حرارة السكة', 'inj.pwMin': 'أدنى', 'inj.pwMax': 'أقصى', 'inj.scope': 'الراسم — جهد البخاخ',
      'inj.system': 'منظومة الوقود', 'inj.supply': 'التغذية', 'inj.filter': 'المصفاة', 'inj.pump': 'المضخة',
      'inj.sensor': 'حساس السكة', 'inj.damper': 'مخمد النبض', 'inj.phase': 'الشوط',
      'inj.dead': 'الزمن الميت', 'inj.cycle': 'الدورة', 'inj.effPw': 'نبضة الوقود',
      'inj.static': 'التدفق الثابت', 'inj.delivered': 'المُسلَّم',
      'inj.isolate': 'عزل البخاخ', 'inj.restore': 'إعادة البخاخ',
      'inj.isolated': 'معزول', 'inj.anatomy': 'تشريح البخاخ', 'inj.spraying': 'يرش',
      'inj.legend.fuel': 'وقود', 'inj.legend.spray': 'حقن', 'inj.legend.air': 'هواء السحب',
      'inj.a.connector': 'الموصل', 'inj.a.coil': 'ملف السولينويد', 'inj.a.spring': 'نابض الإرجاع',
      'inj.a.armature': 'المحرك المغناطيسي', 'inj.a.pintle': 'الإبرة', 'inj.a.seat': 'مقعد الصمام',
      'inj.a.nozzle': 'فوهة الرش', 'inj.a.oring': 'حلقات العزل',
    },
    es: {
      'inj.title': 'Inyectores de Combustible', 'inj.subtitle': 'Cámara de inyección secuencial — simulación en vivo',
      'inj.cyl': 'Cil', 'inj.rail': 'Presión Riel', 'inj.pulse': 'Ancho Pulso',
      'inj.duty': 'Ciclo Trabajo', 'inj.flow': 'Flujo Combustible', 'inj.balance': 'Balance Cilindros',
      'inj.spec': 'Spec Flujo', 'inj.res': 'Resistencia', 'inj.resp': 'Respuesta',
      'inj.status.ok': 'OK', 'inj.status.rich': 'RICO', 'inj.status.lean': 'POBRE',
      'inj.status.off': 'OFF', 'inj.status.iso': 'AISLADO',
      'inj.tests': 'Pruebas Inyector', 'inj.balanceTest': 'Prueba Balance', 'inj.leakTest': 'Prueba Fuga',
      'inj.pulseTest': 'Prueba Pulso', 'inj.ohmTest': 'Medición Resist.',
      'inj.log': 'Registro', 'inj.engineOff': 'Arranca el motor para ver inyección en vivo',
      'inj.firing': 'Orden Encendido', 'inj.sequential': 'Secuencial', 'inj.simult': 'Simultáneo',
      'inj.mode': 'Modo Inyección', 'inj.results': 'Datos en Vivo', 'inj.pass': 'PASS', 'inj.fail': 'FAIL',
      'inj.leakRate': 'Tasa Fuga', 'inj.drop': 'Caída Presión', 'inj.ccMin': 'cc/min',
      'inj.ms': 'ms', 'inj.ohm': 'Ω', 'inj.specs': 'Especificaciones',
      'inj.spray': 'pulv', 'inj.hint': 'Click en un inyector para inspeccionarlo',
      'inj.selected': 'Seleccionado', 'inj.flowDev': 'Desviación flujo', 'inj.pattern': 'Patrón',
      'inj.coolant': 'Temp. Riel', 'inj.pwMin': 'mín', 'inj.pwMax': 'máx', 'inj.scope': 'Osciloscopio — Voltaje Inyector',
      'inj.system': 'Sistema combustible', 'inj.supply': 'Alimentación', 'inj.filter': 'Filtro', 'inj.pump': 'Bomba',
      'inj.sensor': 'Sensor riel', 'inj.damper': 'Amortiguador', 'inj.phase': 'Carrera',
      'inj.dead': 'Tiempo muerto', 'inj.cycle': 'Ciclo', 'inj.effPw': 'PW combustible',
      'inj.static': 'Caudal estático', 'inj.delivered': 'Entregado',
      'inj.isolate': 'Aislar inyector', 'inj.restore': 'Restaurar inyector',
      'inj.isolated': 'AISLADO', 'inj.anatomy': 'Anatomía del inyector', 'inj.spraying': 'Pulverizando',
      'inj.legend.fuel': 'Combustible', 'inj.legend.spray': 'Inyección', 'inj.legend.air': 'Aire admisión',
      'inj.a.connector': 'Conector', 'inj.a.coil': 'Bobina solenoide', 'inj.a.spring': 'Muelle retorno',
      'inj.a.armature': 'Armadura', 'inj.a.pintle': 'Aguja', 'inj.a.seat': 'Asiento válvula',
      'inj.a.nozzle': 'Placa tobera', 'inj.a.oring': 'Juntas tóricas',
    },
    fr: {
      'inj.title': 'Injecteurs Carburant', 'inj.subtitle': 'Rampe d\'injection séquentielle — simulation en direct',
      'inj.cyl': 'Cyl', 'inj.rail': 'Pression Rampe', 'inj.pulse': 'Largeur Impulsion',
      'inj.duty': 'Rapport Cyclique', 'inj.flow': 'Débit Carburant', 'inj.balance': 'Équilibre Cylindres',
      'inj.spec': 'Spec Débit', 'inj.res': 'Résistance', 'inj.resp': 'Réponse',
      'inj.status.ok': 'OK', 'inj.status.rich': 'RICHE', 'inj.status.lean': 'PAUVRE',
      'inj.status.off': 'OFF', 'inj.status.iso': 'ISOLÉ',
      'inj.tests': 'Tests Injecteur', 'inj.balanceTest': 'Test Équilibre', 'inj.leakTest': 'Test Fuite',
      'inj.pulseTest': 'Test Impulsion', 'inj.ohmTest': 'Test Ohmmètre',
      'inj.log': 'Journal Tests', 'inj.engineOff': 'Démarrez le moteur pour voir l\'injection en direct',
      'inj.firing': 'Ordre Allumage', 'inj.sequential': 'Séquentiel', 'inj.simult': 'Simultané',
      'inj.mode': 'Mode Injection', 'inj.results': 'Données Directes', 'inj.pass': 'PASS', 'inj.fail': 'FAIL',
      'inj.leakRate': 'Taux Fuite', 'inj.drop': 'Chute Pression', 'inj.ccMin': 'cc/min',
      'inj.ms': 'ms', 'inj.ohm': 'Ω', 'inj.specs': 'Spécifications',
      'inj.spray': 'pulv', 'inj.hint': 'Cliquez un injecteur pour l\'inspecter',
      'inj.selected': 'Sélectionné', 'inj.flowDev': 'Écart débit', 'inj.pattern': 'Schéma',
      'inj.coolant': 'Temp. Rampe', 'inj.pwMin': 'min', 'inj.pwMax': 'max', 'inj.scope': 'Oscilloscope — Tension Injecteur',
      'inj.system': 'Circuit carburant', 'inj.supply': 'Alimentation', 'inj.filter': 'Filtre', 'inj.pump': 'Pompe',
      'inj.sensor': 'Capteur rampe', 'inj.damper': 'Amortisseur', 'inj.phase': 'Temps',
      'inj.dead': 'Temps mort', 'inj.cycle': 'Cycle', 'inj.effPw': 'PW carburant',
      'inj.static': 'Débit statique', 'inj.delivered': 'Délivré',
      'inj.isolate': 'Isoler injecteur', 'inj.restore': 'Restaurer injecteur',
      'inj.isolated': 'ISOLÉ', 'inj.anatomy': 'Anatomie injecteur', 'inj.spraying': 'Pulvérisation',
      'inj.legend.fuel': 'Carburant', 'inj.legend.spray': 'Injection', 'inj.legend.air': 'Air admission',
      'inj.a.connector': 'Connecteur', 'inj.a.coil': 'Bobine solénoïde', 'inj.a.spring': 'Ressort retour',
      'inj.a.armature': 'Armature', 'inj.a.pintle': 'Aiguille', 'inj.a.seat': 'Siège soupape',
      'inj.a.nozzle': 'Plaque gicleur', 'inj.a.oring': 'Joints toriques',
    },
  };
  Object.keys(INJ_I18N).forEach(l => Object.assign(I18N[l] || (I18N[l] = {}), INJ_I18N[l]));

  const CYLS = 4;
  const ORDER = [0, 2, 3, 1];              // firing order 1-3-4-2
  const SPEC_CC = 240;                     // cc/min @ 3 bar
  const DEV = [1.8, -1.2, 3.1, -2.4];      // per-cylinder flow deviation %
  const RES = [14.2, 13.8, 15.1, 14.6];    // solenoid resistance
  const RESP = [2.1, 2.4, 1.9, 2.6];       // mechanical response ms
  const CX = [215, 415, 615, 815];         // cylinder centre lines
  const mod = (a, n) => ((a % n) + n) % n;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  function page_injectors(root) {
    const wrap = el('div');
    wrap.className = 'inj-page';
    wrap.innerHTML = `
      <div class="inj-head">
        <div>
          <h2 class="inj-title"><span class="ico">💉</span> ${t('inj.title')}</h2>
          <div class="muted inj-sub">${t('inj.subtitle')}</div>
        </div>
        <div class="inj-tools">
          <label class="inj-mode"><span>${t('inj.mode')}</span>
            <select id="injMode" class="input">
              <option value="seq">${t('inj.sequential')}</option>
              <option value="sim">${t('inj.simult')}</option>
            </select>
          </label>
          <button type="button" class="btn sm" id="injBalance">${t('inj.balanceTest')}</button>
          <button type="button" class="btn sm" id="injLeak">${t('inj.leakTest')}</button>
          <button type="button" class="btn sm" id="injPulse">${t('inj.pulseTest')}</button>
          <button type="button" class="btn sm" id="injOhm">${t('inj.ohmTest')}</button>
        </div>
      </div>
      <div class="inj-grid">
        <div class="inj-main">
          <div class="card inj-stage-card">
            <div class="inj-stage-top">
              <div class="inj-legend">
                <span><i style="background:#f5b942"></i>${t('inj.legend.fuel')}</span>
                <span><i style="background:#2dd4bf"></i>${t('inj.legend.spray')}</span>
                <span><i style="background:#7dd3fc"></i>${t('inj.legend.air')}</span>
              </div>
              <div id="injPhaseChip" class="inj-phase-chip">—</div>
            </div>
            <svg id="injSvg" viewBox="0 0 960 440" role="img" aria-label="${esc(t('inj.title'))}"></svg>
          </div>
          <div class="card inj-detail" id="injSelCard"></div>
        </div>
        <div class="inj-side">
          <div class="card" id="injLive"></div>
          <div class="card mt" id="injScopeCard">
            <h3 class="inj-h3">📈 <span id="injScopeTitle">${t('inj.scope')}</span></h3>
            <canvas id="injScope" width="620" height="132"></canvas>
            <div class="muted inj-scope-read" id="injScopeRead">—</div>
          </div>
          <div class="card mt" id="injBal"></div>
          <div class="card mt" id="injSpecs"></div>
          <div class="card mt" id="injLogCard">
            <h3 class="inj-h3">🧪 ${t('inj.log')}</h3>
            <div id="injLog" class="mono inj-log">—</div>
          </div>
        </div>
      </div>`;
    root.appendChild(wrap);

    const svg = document.getElementById('injSvg');
    const liveEl = document.getElementById('injLive');
    const balEl = document.getElementById('injBal');
    const specsEl = document.getElementById('injSpecs');
    const logEl = document.getElementById('injLog');
    const selEl = document.getElementById('injSelCard');
    const phaseChip = document.getElementById('injPhaseChip');

    /* ---------------- state & physical model ---------------- */
    let selected = 0;
    let simult = false;
    const isolated = new Set();
    const pulseUntil = {};
    let angle = 0;
    let lastTs = performance.now();
    let curS = BF.sim.snapshot();
    let leakOffset = 0;
    let leakIv = null;
    let balanceUntil = 0;

    const deadMs = s => 0.8 * Math.pow(13.5 / Math.max(9, s.volt || 13.5), 2);
    const cycleMs = s => 120000 / Math.max(1, s.rpm);
    const staticFlow = s => SPEC_CC * Math.sqrt(Math.max(0.2, (s.fuelPressKpa || 0) / 300));
    const pwFuel = s => Math.max(0, s.injPulseMs - deadMs(s));

    function flowCc(i, s) {
      if (isolated.has(i) || !s.engineOn || !s.injOn) return 0;
      return +(staticFlow(s) * pwFuel(s) / cycleMs(s) * (1 + DEV[i] / 100)).toFixed(1);
    }
    function flowTotal(s) {
      return +(CX.reduce((a, _, i) => a + flowCc(i, s), 0) * 60 / 1000).toFixed(2);
    }
    function statusOf(i, s) {
      if (isolated.has(i)) return 'iso';
      if (!s.engineOn || !s.injOn) return 'off';
      if (DEV[i] > 2) return 'rich';
      if (DEV[i] < -2) return 'lean';
      return 'ok';
    }
    const ST_CLS = { ok: 'green', rich: 'amber', lean: 'blue', off: 'muted', iso: 'red' };
    const STROKES = ['power', 'exhaust', 'intake', 'compression'];

    /* ---------------- SVG scene ---------------- */
    const defs = `<defs>
      <linearGradient id="injRailG" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#eef3f5"/><stop offset=".3" stop-color="#c6cfd4"/>
        <stop offset=".68" stop-color="#828d94"/><stop offset="1" stop-color="#465057"/>
      </linearGradient>
      <linearGradient id="injBodyG" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#e3eaee"/><stop offset=".32" stop-color="#b6c0c6"/>
        <stop offset=".62" stop-color="#7d888f"/><stop offset="1" stop-color="#4a545b"/>
      </linearGradient>
      <linearGradient id="injSteelG" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#f1f5f7"/><stop offset=".45" stop-color="#b9c3c9"/>
        <stop offset="1" stop-color="#66727a"/>
      </linearGradient>
      <linearGradient id="injConnG" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#4a555c"/><stop offset="1" stop-color="#1c2328"/>
      </linearGradient>
      <linearGradient id="injDeckG" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#59656d"/><stop offset="1" stop-color="#333d44"/>
      </linearGradient>
      <linearGradient id="injPistonG" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#aab5bb"/><stop offset=".5" stop-color="#758088"/><stop offset="1" stop-color="#465057"/>
      </linearGradient>
      <linearGradient id="injSprayG" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#5eead4" stop-opacity=".9"/>
        <stop offset=".55" stop-color="#2dd4bf" stop-opacity=".5"/>
        <stop offset="1" stop-color="#2dd4bf" stop-opacity="0"/>
      </linearGradient>
      <filter id="injShadow" x="-20%" y="-30%" width="140%" height="180%">
        <feDropShadow dx="0" dy="2" stdDeviation="2" flood-color="#000" flood-opacity=".45"/>
      </filter>
      ${CX.map((cx, i) => `<clipPath id="injClip${i}"><rect x="${cx - 56}" y="203" width="82" height="48" rx="5"/></clipPath>`).join('')}
    </defs>`;

    const supply = `<g class="inj-supply" filter="url(#injShadow)">
      <rect x="14" y="158" width="42" height="70" rx="10" fill="url(#injBodyG)" stroke="#39434a" stroke-width="1.5"/>
      <rect x="20" y="166" width="30" height="9" rx="3" fill="#1c2429"/>
      <path d="M20 186 H50 M20 192 H50 M20 198 H50" stroke="#55626a" stroke-width="2" opacity=".55"/>
      <circle cx="35" cy="212" r="6" fill="#2b353b" stroke="#6b7780"/>
      <text x="35" y="243" class="inj-small" text-anchor="middle">${t('inj.pump')}</text>
      <text x="35" y="253" class="inj-small" text-anchor="middle" opacity=".6">${t('inj.filter')}</text>
    </g>
    <path class="inj-fuel-line" d="M56 176 H92 V105 H102"/>
    <path class="inj-fuel-flow" id="injFuelFlow" d="M56 176 H92 V105 H102"/>
    <text x="76" y="93" class="inj-small" text-anchor="middle">${t('inj.supply')}</text>`;

    const plenum = `<g class="inj-plenum">
      <path d="M120 74 Q120 30 168 30 H900 Q946 30 946 74 V76 H120 Z" fill="#263037" stroke="#414c54" stroke-width="1.5"/>
      <path d="M138 40 H880" stroke="#3d4951" stroke-width="2"/>
      <text x="540" y="58" class="inj-small" text-anchor="middle" opacity=".65">INTAKE PLENUM</text>
      <g class="inj-tb">
        <rect x="66" y="34" width="56" height="40" rx="9" fill="url(#injBodyG)" stroke="#39434a" stroke-width="1.3"/>
        <circle cx="94" cy="54" r="13" fill="#141b20" stroke="#5d6971"/>
        <ellipse cx="94" cy="54" rx="10" ry="3" fill="#8b969d" transform="rotate(-18 94 54)"/>
        <text x="94" y="86" class="inj-small" text-anchor="middle" opacity=".65">THROTTLE</text>
      </g>
    </g>`;

    const runners = CX.map((cx, i) => `<g class="inj-runner-g" data-cyl="${i}">
      <path class="inj-runner" d="M${cx} 74 C${cx} 132 ${cx - 36} 176 ${cx - 18} 230"/>
      <path class="inj-runner-core" d="M${cx} 78 C${cx} 132 ${cx - 34} 176 ${cx - 18} 226"/>
      <path class="inj-air" id="injAir${i}" d="M${cx} 82 C${cx} 134 ${cx - 32} 178 ${cx - 18} 224" opacity="0"/>
      <rect x="${cx - 48}" y="226" width="66" height="10" rx="3" fill="#4b565e" stroke="#2b343a"/>
    </g>`).join('');

    const head = `<g class="inj-head">
      <rect x="48" y="232" width="880" height="22" rx="5" fill="url(#injDeckG)" stroke="#48535a" stroke-width="1.4"/>
      <text x="62" y="247" class="inj-small" opacity=".8">CYLINDER HEAD</text>
      ${CX.map(cx => `<circle cx="${cx - 46}" cy="243" r="2.6" fill="#69757d" stroke="#2b343a"/>
        <circle cx="${cx + 46}" cy="243" r="2.6" fill="#69757d" stroke="#2b343a"/>`).join('')}
    </g>`;

    const chamber = i => {
      const cx = CX[i];
      return `<g class="inj-cyl" data-cyl="${i}">
        <rect class="inj-chamber" x="${cx - 28}" y="252" width="56" height="96" rx="9" fill="#0d1317" stroke="#39434a" stroke-width="1.4"/>
        <ellipse class="inj-flash" id="injFlash${i}" cx="${cx}" cy="292" rx="23" ry="15" fill="#ff8a3d" opacity="0"/>
        <g class="inj-valve in" id="injVIn${i}">
          <line x1="${cx - 15}" y1="236" x2="${cx - 15}" y2="270" stroke="#c7d0d5" stroke-width="4"/>
          <ellipse cx="${cx - 15}" cy="272" rx="9" ry="3.6" fill="#dce4e8" stroke="#55616a" stroke-width="1"/>
        </g>
        <g class="inj-valve ex" id="injVEx${i}">
          <line x1="${cx + 15}" y1="236" x2="${cx + 15}" y2="270" stroke="#aeb8be" stroke-width="4"/>
          <ellipse cx="${cx + 15}" cy="272" rx="9" ry="3.6" fill="#c9d2d7" stroke="#55616a" stroke-width="1"/>
        </g>
        <g class="inj-sparkplug">
          <rect x="${cx - 2.6}" y="234" width="5.2" height="26" rx="1.4" fill="#cbd4d9" stroke="#4d585f"/>
          <path d="M${cx - 4} 262 H${cx + 4}" stroke="#9ea9af" stroke-width="2"/>
        </g>
        <path class="inj-bore" d="M${cx - 28} 252 V344 M${cx + 28} 252 V344" stroke="#2b343a" stroke-width="2"/>
        <g class="inj-piston" id="injPist${i}">
          <rect x="${cx - 24}" y="286" width="48" height="26" rx="4" fill="url(#injPistonG)" stroke="#2c353b" stroke-width="1.4"/>
          <path d="M${cx - 24} 292 H${cx + 24} M${cx - 24} 297 H${cx + 24}" stroke="#1d2429" stroke-width="1.6" opacity=".8"/>
          <circle cx="${cx}" cy="305" r="4" fill="#2a3339" stroke="#6c7880"/>
        </g>
        <path d="M${cx - 28} 344 H${cx + 28}" stroke="#2b343a" stroke-width="2" opacity=".45"/>
        <text class="inj-phase" id="injPhase${i}" x="${cx}" y="362">—</text>
        <text class="inj-pw" id="injPw${i}" x="${cx}" y="379">—</text>
        <text class="inj-cyl-tag" x="${cx}" y="397">CYL ${i + 1}</text>
      </g>`;
    };

    const injector = i => {
      const cx = CX[i], ix = cx - 34;
      return `<g class="inj-unit" data-cyl="${i}" tabindex="0" role="button" aria-pressed="false"
                  aria-label="CYL ${i + 1} — ${esc(t('inj.a.coil'))}">
        <rect class="inj-feedcup" x="${ix - 7}" y="114" width="14" height="8" rx="2" fill="#aeb9bf" stroke="#48535a"/>
        <g class="inj-hw">
          <rect class="inj-body" x="${ix - 8}" y="120" width="16" height="66" rx="5" fill="url(#injBodyG)" stroke="#48535a" stroke-width="1.3"/>
          <rect x="${ix - 6.2}" y="126" width="2.6" height="52" rx="1.3" fill="#fff" opacity=".32"/>
          <rect class="inj-ring" x="${ix - 9}" y="124" width="18" height="4.6" rx="1.8" fill="#0b0f12"/>
          <rect class="inj-ring" x="${ix - 9}" y="180" width="18" height="4.6" rx="1.8" fill="#0b0f12"/>
          <path class="inj-conn" d="M${ix - 8} 130 h-11 q-3 0 -3 3 v11 q0 3 3 3 h11 Z" fill="url(#injConnG)" stroke="#2a3238"/>
          <circle class="inj-led" cx="${ix - 17}" cy="134" r="1.7" fill="#4ade80"/>
          <path class="inj-clip" d="M${ix - 9} 148 q-9 1 -8 9 q1 7 8 6" fill="none" stroke="#9aa5ac" stroke-width="1.8"/>
          <path class="inj-neck" d="M${ix - 5} 186 L${ix - 4} 199 H${ix + 4} L${ix + 5} 186 Z" fill="url(#injSteelG)" stroke="#48535a" stroke-width="1"/>
          <path class="inj-tip" d="M${ix - 4} 199 H${ix + 4} L${ix + 2.4} 207 H${ix - 2.4} Z" fill="#c6d0d5" stroke="#48535a" stroke-width="1"/>
          <circle cx="${ix - 2}" cy="207.2" r=".8" fill="#070a0c"/>
          <circle cx="${ix}" cy="207.2" r=".8" fill="#070a0c"/>
          <circle cx="${ix + 2}" cy="207.2" r=".8" fill="#070a0c"/>
        </g>
        <g class="inj-spray-wrap" clip-path="url(#injClip${i})">
          <path class="inj-spray" id="injSpray${i}" d="M${ix - 2} 207 L${ix + 2} 207 L${cx + 12} 243 L${cx - 38} 243 Z" fill="url(#injSprayG)" opacity="0"/>
          <path class="inj-spray-core" id="injSprayCore${i}" d="M${ix - 1} 207 L${ix + 1} 207 L${cx - 2} 241 L${cx - 24} 241 Z" fill="#8ff4e8" opacity="0"/>
          <g class="inj-drops" id="injDrops${i}" opacity="0">
            ${[[-9, 220], [3, 226], [-16, 232], [8, 234], [-3, 238]].map(([dx, dy]) =>
              `<circle cx="${cx + dx}" cy="${dy}" r="${dy > 230 ? 1.5 : 1.1}" fill="#5eead4"/>`).join('')}
          </g>
        </g>
        <rect class="inj-sel" x="${ix - 13}" y="115" width="26" height="98" rx="8" fill="none" stroke="#2dd4bf" stroke-width="2" opacity="0"/>
        <title>CYL ${i + 1} — ${esc(t('inj.a.coil'))}</title>
        <rect class="inj-hit" x="${cx - 56}" y="88" width="102" height="168" fill="transparent"/>
      </g>`;
    };

    const rail = `<g class="inj-rail-g" filter="url(#injShadow)">
      <rect x="100" y="94" width="800" height="22" rx="11" fill="url(#injRailG)" stroke="#3b454c" stroke-width="1.4"/>
      <rect x="108" y="97" width="784" height="3.4" rx="1.7" fill="#fff" opacity=".35"/>
      <rect x="108" y="108" width="784" height="2" fill="#000" opacity=".18"/>
      <circle cx="100" cy="105" r="6.5" fill="#5c676f" stroke="#2f383e"/>
      <circle cx="900" cy="105" r="6.5" fill="#5c676f" stroke="#2f383e"/>
      <rect x="298" y="115" width="12" height="6" rx="2" fill="#3c464d"/>
      <rect x="698" y="115" width="12" height="6" rx="2" fill="#3c464d"/>
      <text x="470" y="109" class="inj-small" text-anchor="middle" opacity=".75">FUEL RAIL · 3 BAR</text>
    </g>
    <g class="inj-sensor">
      <rect x="852" y="80" width="24" height="17" rx="3" fill="#333d44" stroke="#66737b"/>
      <path d="M857 80 v-6 h6 v6" fill="none" stroke="#66737b"/>
      <text x="870" y="75" class="inj-small" text-anchor="middle">${t('inj.sensor')}</text>
    </g>
    <circle cx="500" cy="92" r="7" fill="url(#injSteelG)" stroke="#48535a"/>
    <text x="500" y="80" class="inj-small" text-anchor="middle" opacity=".65">${t('inj.damper')}</text>`;

    svg.innerHTML = defs + supply + plenum + runners + head +
      CX.map((_, i) => chamber(i)).join('') + rail +
      CX.map((_, i) => injector(i)).join('') +
      `<text x="530" y="428" class="inj-firing" text-anchor="middle">${t('inj.firing')}: ${ORDER.map(n => n + 1).join(' → ')}</text>`;

    /* per-cylinder element refs */
    const units = CX.map((_, i) => svg.querySelector('.inj-unit[data-cyl="' + i + '"]'));
    const sprayEls = CX.map((_, i) => document.getElementById('injSpray' + i));
    const sprayCoreEls = CX.map((_, i) => document.getElementById('injSprayCore' + i));
    const dropEls = CX.map((_, i) => document.getElementById('injDrops' + i));
    const bodyEls = CX.map((_, i) => units[i].querySelector('.inj-body'));
    const ledEls = CX.map((_, i) => units[i].querySelector('.inj-led'));
    const selEls = CX.map((_, i) => units[i].querySelector('.inj-sel'));
    const phaseEls = CX.map((_, i) => document.getElementById('injPhase' + i));
    const pwEls = CX.map((_, i) => document.getElementById('injPw' + i));
    const pistEls = CX.map((_, i) => document.getElementById('injPist' + i));
    const vInEls = CX.map((_, i) => document.getElementById('injVIn' + i));
    const vExEls = CX.map((_, i) => document.getElementById('injVEx' + i));
    const flashEls = CX.map((_, i) => document.getElementById('injFlash' + i));
    const airEls = CX.map((_, i) => document.getElementById('injAir' + i));
    const fuelFlowEl = document.getElementById('injFuelFlow');

    /* ---------------- selected-injector anatomy ---------------- */
    const ANAT_ROWS = ['connector', 'coil', 'spring', 'armature', 'pintle', 'seat', 'nozzle', 'oring'];
    const anatSvg = `<svg viewBox="0 0 210 300" class="inj-anat-svg" role="img" aria-label="${esc(t('inj.anatomy'))}">
      <defs>
        <linearGradient id="anatBodyG" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#e6edf1"/><stop offset=".4" stop-color="#b3bec5"/>
          <stop offset="1" stop-color="#59656d"/>
        </linearGradient>
        <linearGradient id="anatConnG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#4a555c"/><stop offset="1" stop-color="#1b2227"/>
        </linearGradient>
        <linearGradient id="anatSprayG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#5eead4" stop-opacity=".9"/><stop offset="1" stop-color="#2dd4bf" stop-opacity="0"/>
        </linearGradient>
      </defs>
      <path d="M105 4 V16" stroke="#f5b942" stroke-width="3" stroke-linecap="round"/>
      <path d="M97 10 h16" stroke="#f5b942" stroke-width="2.4" stroke-linecap="round"/>
      <rect x="56" y="24" width="40" height="32" rx="5" fill="url(#anatConnG)" stroke="#2a3238"/>
      <path d="M64 34 h10 M64 42 h10" stroke="#8b969d" stroke-width="2"/>
      <rect x="88" y="18" width="34" height="18" rx="4" fill="url(#anatBodyG)" stroke="#48535a"/>
      <path d="M96 24 h18 M96 28 h18" stroke="#6f7b83" stroke-width="1.4"/>
      <rect x="82" y="34" width="46" height="202" rx="10" fill="url(#anatBodyG)" stroke="#48535a" stroke-width="1.4"/>
      <rect x="88" y="42" width="4" height="180" rx="2" fill="#fff" opacity=".35"/>
      <rect x="88" y="58" width="34" height="60" rx="4" fill="#7c4a2a" stroke="#a8673a"/>
      <g stroke="#e0a15f" stroke-width="1.5" fill="none" opacity=".9">
        ${Array.from({ length: 6 }, (_, k) => `<path d="M92 ${66 + k * 8} q7 -4 14 0 t14 0"/>`).join('')}
      </g>
      <rect id="anatCoilGlow" x="86" y="56" width="38" height="64" rx="6" fill="#34d399" opacity="0"/>
      <path d="M101 124 l8 5 l-8 5 l8 5 l-8 5 l8 5 l-8 5" fill="none" stroke="#c3ccd1" stroke-width="2.2"/>
      <g id="anatMoving">
        <rect x="94" y="148" width="22" height="28" rx="3" fill="#aab5bb" stroke="#55616a"/>
        <rect x="102" y="176" width="6" height="44" rx="2" fill="#d4dde1" stroke="#66727a"/>
        <path d="M102 220 h6 l2 7 h-10 Z" fill="#c2ccd1"/>
      </g>
      <path d="M88 226 h34 l-5 10 h-24 Z" fill="#8d989f" stroke="#4d585f"/>
      <rect x="93" y="236" width="24" height="10" rx="2" fill="#b8c2c8" stroke="#4d585f"/>
      <circle cx="99" cy="246" r="1.2" fill="#070a0c"/><circle cx="105" cy="246" r="1.2" fill="#070a0c"/><circle cx="111" cy="246" r="1.2" fill="#070a0c"/>
      <rect x="80" y="70" width="50" height="6" rx="3" fill="#0b0f12"/>
      <rect x="80" y="198" width="50" height="6" rx="3" fill="#0b0f12"/>
      <g id="anatSpray" opacity="0">
        <path d="M105 250 L94 278 L116 278 Z" fill="url(#anatSprayG)"/>
        ${[[-8, 272], [0, 280], [8, 272], [-4, 286], [5, 286]].map(([x, y]) =>
          `<circle cx="${105 + x}" cy="${y}" r="1.3" fill="#5eead4"/>`).join('')}
      </g>
      ${[[1, 'connector', 54, 32, 70, 40], [2, 'coil', 158, 82, 124, 82], [3, 'spring', 158, 140, 112, 140],
        [4, 'armature', 158, 160, 118, 160], [5, 'pintle', 158, 196, 110, 196], [6, 'seat', 158, 228, 122, 228],
        [7, 'nozzle', 158, 248, 119, 244], [8, 'oring', 54, 202, 80, 201]]
        .map(([n, , bx, by, lx, ly]) => `
          <line x1="${bx}" y1="${by}" x2="${lx}" y2="${ly}" stroke="#6b7780" stroke-width="1" stroke-dasharray="2 3"/>
          <circle cx="${bx}" cy="${by}" r="8" fill="#0f766e" stroke="#5eead4" stroke-width="1"/>
          <text x="${bx}" y="${by + 3}" text-anchor="middle" font-size="8.5" font-weight="700" fill="#fff">${n}</text>`).join('')}
    </svg>`;

    selEl.innerHTML = `<div class="inj-anat">
      <div>${anatSvg}</div>
      <div class="inj-anat-right">
        <div class="inj-anat-head">
          <b id="anatTitle"></b>
          <span class="badge" id="anatBadge"></span>
          <span class="muted" id="anatNote"></span>
        </div>
        <div class="inj-anat-vals">
          <div class="inj-anat-val"><small>${t('inj.pulse')}</small><b id="anatPw">—</b></div>
          <div class="inj-anat-val"><small>${t('inj.duty')}</small><b id="anatDuty">—</b></div>
          <div class="inj-anat-val"><small>${t('inj.delivered')}</small><b id="anatFlow">—</b></div>
          <div class="inj-anat-val"><small>${t('inj.res')}</small><b id="anatRes">—</b></div>
        </div>
        <div class="inj-anat-actions">
          <button type="button" class="btn sm ghost" id="injIsolate"></button>
          <span class="muted" style="font-size:10px">${t('inj.hint')}</span>
        </div>
        <ol class="inj-anat-list">
          ${ANAT_ROWS.map((k, i) => `<li><span class="n">${i + 1}</span><span>${t('inj.a.' + k)}</span></li>`).join('')}
        </ol>
      </div>
    </div>`;

    const anatMoving = document.getElementById('anatMoving');
    const anatCoilGlow = document.getElementById('anatCoilGlow');
    const anatSpray = document.getElementById('anatSpray');
    const anatTitle = document.getElementById('anatTitle');
    const anatBadge = document.getElementById('anatBadge');
    const anatNote = document.getElementById('anatNote');
    const anatPw = document.getElementById('anatPw');
    const anatDuty = document.getElementById('anatDuty');
    const anatFlow = document.getElementById('anatFlow');
    const anatRes = document.getElementById('anatRes');
    const anatIsolate = document.getElementById('injIsolate');

    /* ---------------- log ---------------- */
    function log(msg) {
      if (logEl.textContent.trim() === '—') logEl.innerHTML = '';
      const d = document.createElement('div');
      d.className = 'inj-log-row';
      d.innerHTML = `<span class="muted">[${new Date().toLocaleTimeString()}]</span> ${msg}`;
      logEl.prepend(d);
      while (logEl.children.length > 30) logEl.lastChild.remove();
    }

    /* ---------------- live cards ---------------- */
    function renderLive(s) {
      const rail = Math.max(0, (s.fuelPressKpa || 0) - leakOffset);
      const temp = 38 + (rail - 200) * 0.06;
      const dead = deadMs(s);
      const eff = Math.max(0, s.injPulseMs - dead);
      const cyc = cycleMs(s);
      const kpi = (k, v, tone) => `<div class="inj-kpi"><small>${k}</small><b${tone ? ` style="color:${tone}"` : ''}>${v}</b></div>`;
      liveEl.innerHTML = `<h3 class="inj-h3">📊 ${t('inj.results')}</h3>
        <div class="inj-kpis">
          ${kpi(t('inj.rail'), `${rail.toFixed(0)} kPa`, leakOffset > 6 ? 'var(--amber)' : '')}
          ${kpi(t('inj.coolant'), `${temp.toFixed(0)} °C`)}
          ${kpi(t('inj.pulse'), `${s.injPulseMs.toFixed(2)} ${t('inj.ms')}`)}
          ${kpi(t('inj.duty'), `${s.injDutyPct.toFixed(1)} %`, s.injDutyPct > 80 ? 'var(--amber)' : '')}
          ${kpi(t('inj.flow'), `${s.fuelFlowLs.toFixed(1)} L/h`)}
          ${kpi(t('inj.mode'), simult ? t('inj.simult') : t('inj.sequential'))}
        </div>
        <div class="inj-mini">
          <span>${t('inj.dead')} <b>${dead.toFixed(2)} ${t('inj.ms')}</b></span>
          <span>${t('inj.effPw')} <b>${eff.toFixed(2)} ${t('inj.ms')}</b></span>
          <span>${t('inj.cycle')} <b>${cyc.toFixed(1)} ${t('inj.ms')}</b></span>
          <span>${t('inj.delivered')} <b>${s.engineOn ? flowTotal(s).toFixed(2) : '0.00'} L/h</b></span>
        </div>
        ${!s.engineOn ? `<div class="inj-off-note">${t('inj.engineOff')}</div>` : ''}`;
    }

    let balBtns = null;
    function renderBal(s) {
      const html = CX.map((_, i) => {
        const st = statusOf(i, s);
        const fl = flowCc(i, s);
        const pct = clamp(fl / 90 * 100, 0, 100);
        const color = st === 'rich' ? 'var(--amber)' : st === 'lean' ? 'var(--blue)'
          : st === 'iso' ? 'var(--red)' : 'var(--accent)';
        const selCls = i === selected ? ' is-sel' : '';
        const stCls = 'badge ' + ST_CLS[st];
        return `<button type="button" class="inj-bal-row${selCls}" data-cyl="${i}">
          <span class="inj-bal-top"><b>CYL ${i + 1}</b>
            <span class="${stCls}">${t('inj.status.' + st)}</span>
            <span class="mono">${fl.toFixed(1)} ${t('inj.ccMin')}</span></span>
          <span class="inj-bal-bar"><i style="width:${pct.toFixed(0)}%;background:${color}"></i></span>
          <span class="inj-bal-sub mono">${DEV[i] > 0 ? '+' : ''}${DEV[i]}% · ${RES[i]}${t('inj.ohm')} · ${RESP[i]}${t('inj.ms')}</span>
        </button>`;
      }).join('');
      if (balBtns) {
        // patch existing rows in place — avoids DOM churn / focus loss each tick
        for (let i = 0; i < balBtns.length; i++) {
          const btn = balBtns[i];
          btn.classList.toggle('is-sel', i === selected);
          const st = statusOf(i, s);
          const stBadge = btn.querySelector('.inj-bal-top .badge');
          stBadge.className = 'badge ' + ST_CLS[st];
          stBadge.textContent = t('inj.status.' + st);
          btn.querySelector('.inj-bal-top .mono').textContent = `${flowCc(i, s).toFixed(1)} ${t('inj.ccMin')}`;
          const bar = btn.querySelector('.inj-bal-bar i');
          bar.style.width = clamp(flowCc(i, s) / 90 * 100, 0, 100).toFixed(0) + '%';
          bar.style.background = st === 'rich' ? 'var(--amber)' : st === 'lean' ? 'var(--blue)' : st === 'iso' ? 'var(--red)' : 'var(--accent)';
        }
        return;
      }
      balEl.innerHTML = `<h3 class="inj-h3">⚖ ${t('inj.balance')}</h3><div class="inj-bal">${html}</div>`;
      balBtns = Array.from(balEl.querySelectorAll('.inj-bal-row'));
      balBtns.forEach(btn => { btn.onclick = () => selectCyl(+btn.dataset.cyl); });
    }

    function renderSpecs() {
      specsEl.innerHTML = `<h3 class="inj-h3">📋 ${t('inj.specs')}</h3>
        <div class="inj-spec-row"><span class="muted">${t('inj.spec')}</span><b class="mono">${SPEC_CC} ${t('inj.ccMin')} @ 3 bar</b></div>
        <div class="inj-spec-row"><span class="muted">${t('inj.static')}</span><b class="mono" id="injStaticSpec">—</b></div>
        <div class="inj-spec-row"><span class="muted">${t('inj.res')}</span><b class="mono">12 – 16 ${t('inj.ohm')}</b></div>
        <div class="inj-spec-row"><span class="muted">${t('inj.resp')}</span><b class="mono">&lt; 3.0 ${t('inj.ms')}</b></div>
        <div class="inj-spec-row"><span class="muted">${t('inj.pwMin')} / ${t('inj.pwMax')}</span><b class="mono">1.5 – 12 ${t('inj.ms')}</b></div>
        <div class="inj-spec-row"><span class="muted">${t('inj.pattern')}</span><b class="mono">EV6 · 4-hole</b></div>
        <div class="muted" style="font-size:10px;margin-top:6px">Bosch 0 280 158 / DENSO 23690-XXXXX</div>`;
    }

    function renderPw(s) {
      const cyc = cycleMs(s);
      CX.forEach((_, i) => {
        let txt = '—';
        if (isolated.has(i)) txt = t('inj.isolated');
        else if (s.engineOn && s.injOn) txt = `${s.injPulseMs.toFixed(2)} ${t('inj.ms')} · ${(s.injPulseMs / cyc * 100).toFixed(0)}%`;
        if (performance.now() < balanceUntil && s.engineOn) txt = `${DEV[i] > 0 ? '+' : ''}${DEV[i]}%`;
        pwEls[i].textContent = txt;
      });
      const spec = document.getElementById('injStaticSpec');
      if (spec) spec.textContent = `${staticFlow(s).toFixed(0)} ${t('inj.ccMin')} @ ${(s.fuelPressKpa || 0).toFixed(0)} kPa`;
    }

    function renderAnatomy(s) {
      const st = statusOf(selected, s);
      const cyc = cycleMs(s);
      anatTitle.textContent = `${t('inj.cyl')} ${selected + 1}`;
      anatBadge.className = 'badge ' + ST_CLS[st];
      anatBadge.textContent = t('inj.status.' + st);
      anatPw.textContent = s.engineOn ? `${s.injPulseMs.toFixed(2)} ${t('inj.ms')}` : '—';
      anatDuty.textContent = s.engineOn ? `${(s.injPulseMs / cyc * 100).toFixed(1)} %` : '—';
      anatFlow.textContent = s.engineOn ? `${flowCc(selected, s).toFixed(1)} ${t('inj.ccMin')}` : '—';
      anatRes.textContent = `${RES[selected]} ${t('inj.ohm')}`;
      anatNote.textContent = isolated.has(selected) ? t('inj.isolated')
        : s.engineOn ? t('inj.spraying') : '';
      anatIsolate.textContent = isolated.has(selected) ? '♻ ' + t('inj.restore') : '⛔ ' + t('inj.isolate');
      anatIsolate.classList.toggle('active', isolated.has(selected));
      units.forEach((u, i) => u.setAttribute('aria-pressed', i === selected ? 'true' : 'false'));
    }

    function selectCyl(i) {
      selected = clamp(i, 0, CYLS - 1);
      renderAnatomy(curS);
      balEl.querySelectorAll('.inj-bal-row').forEach(b =>
        b.classList.toggle('is-sel', +b.dataset.cyl === selected));
      units.forEach((u, k) => u.classList.toggle('sel', k === selected));
      paint(performance.now());
    }

    /* ---------------- oscilloscope ---------------- */
    const scopeCv = document.getElementById('injScope');
    const scopeCtx = scopeCv.getContext('2d');
    const scopeRead = document.getElementById('injScopeRead');
    const scopeTitle = document.getElementById('injScopeTitle');
    const SW = 620, SH = 132;
    let palKey = '', pal = null;

    function palette() {
      const key = document.body.className + '|' + document.documentElement.lang;
      if (key !== palKey) {
        const cs = getComputedStyle(document.documentElement);
        pal = {
          accent: cs.getPropertyValue('--accent').trim() || '#14b8a6',
          border: cs.getPropertyValue('--border').trim() || '#2a343a',
          text: cs.getPropertyValue('--text3').trim() || '#8a959c',
          green: cs.getPropertyValue('--green').trim() || '#22c55e',
        };
        palKey = key;
      }
      return pal;
    }

    function injVolts(tMs, cyl, s) {
      if (!s.engineOn) return 0;
      const T = 120000 / Math.max(1, s.rpm);
      const pulse = Math.max(1.2, s.injPulseMs);
      const vBat = s.volt || 13.8;
      const starts = simult ? [0, T / 2] : [ORDER.indexOf(cyl) * T / 4];
      for (const start of starts) {
        const rel = mod(tMs - start, T);
        if (rel < pulse) return 1.6 + (rel / pulse) * 0.9;
        if (rel < pulse + 0.9) return vBat + (58 - vBat) * Math.exp(-(rel - pulse) / 0.28);
      }
      return vBat + Math.sin(tMs * 0.05 + cyl) * 0.08;
    }

    function drawScope() {
      const s = curS, p = palette();
      const W = SW, H = SH, padL = 30, padR = 10, padT = 8, padB = 20;
      scopeCtx.clearRect(0, 0, W, H);
      scopeCtx.lineWidth = 1;
      scopeCtx.strokeStyle = p.border;
      scopeCtx.fillStyle = p.text;
      scopeCtx.font = '9px monospace';

      for (let gx = 0; gx <= 10; gx++) {
        const x = padL + (gx / 10) * (W - padL - padR);
        scopeCtx.beginPath(); scopeCtx.moveTo(x, padT); scopeCtx.lineTo(x, H - padB); scopeCtx.stroke();
      }
      for (let gy = 0; gy <= 4; gy++) {
        const y = padT + (gy / 4) * (H - padT - padB);
        scopeCtx.beginPath(); scopeCtx.moveTo(padL, y); scopeCtx.lineTo(W - padR, y); scopeCtx.stroke();
      }
      [0, 15, 30, 60].forEach(v => {
        const y = H - padB - (v / 65) * (H - padT - padB);
        scopeCtx.fillText(v + 'V', 2, y + 3);
      });

      if (!s.engineOn) {
        scopeCtx.fillStyle = p.text;
        scopeCtx.font = '12px sans-serif';
        scopeCtx.fillText(t('inj.engineOff'), W / 2 - 74, H / 2);
        scopeRead.textContent = '—';
        return;
      }

      const T = 120000 / Math.max(1, s.rpm);
      const now = performance.now();
      const x0 = now - T, x1 = now;
      const toX = tMs => padL + ((tMs - x0) / (x1 - x0)) * (W - padL - padR);
      const toY = v => H - padB - (clamp(v, 0, 65) / 65) * (H - padT - padB);

      const trace = (cyl, color, width, alpha) => {
        scopeCtx.save();
        scopeCtx.globalAlpha = alpha;
        scopeCtx.strokeStyle = color;
        scopeCtx.lineWidth = width;
        if (cyl === selected) { scopeCtx.shadowColor = color; scopeCtx.shadowBlur = 4; }
        scopeCtx.beginPath();
        for (let x = 0; x <= W - padL - padR; x += 1.5) {
          const tMs = x0 + (x / (W - padL - padR)) * T;
          const v = injVolts(tMs, cyl, s);
          const px = padL + x, py = toY(v);
          x === 0 ? scopeCtx.moveTo(px, py) : scopeCtx.lineTo(px, py);
        }
        scopeCtx.stroke();
        scopeCtx.restore();
      };

      CX.forEach((_, cyl) => { if (cyl !== selected) trace(cyl, p.text, 1, 0.3); });
      trace(selected, p.accent, 1.8, 1);

      [0, 180, 360, 540, 720].forEach(d => {
        const x = padL + (d / 720) * (W - padL - padR);
        scopeCtx.fillStyle = p.text;
        scopeCtx.fillText(d + '°', x - 7, H - 4);
      });
      const pv = injVolts(now, selected, s);
      scopeRead.innerHTML = `CYL ${selected + 1} · ${t('inj.pulse')}: <b>${s.injPulseMs.toFixed(2)}${t('inj.ms')}</b>
        · ${t('inj.duty')}: <b>${s.injDutyPct.toFixed(1)}%</b> · V(now): <b>${pv.toFixed(1)} V</b>`;
      scopeTitle.textContent = `${t('inj.scope')} — CYL ${selected + 1}`;
    }

    /* ---------------- animation ---------------- */
    function liftAt(rel, center, dur) {
      const d = mod(rel - center + 360, 720) - 360;
      if (Math.abs(d) > dur / 2) return 0;
      return Math.pow(Math.cos(Math.PI * d / dur), 0.9);
    }

    function paint(now) {
      const s = curS;
      const cyc = cycleMs(s);
      const pwDeg = clamp(s.injPulseMs / cyc * 720, 0, 700);
      const seq = !simult;
      const onNow = [];

      if (fuelFlowEl) {
        fuelFlowEl.style.animationDuration = s.engineOn
          ? Math.max(0.35, 2.4 - s.fuelFlowLs * 0.06).toFixed(2) + 's' : '4s';
      }

      for (let i = 0; i < CYLS; i++) {
        const fire = ORDER.indexOf(i) * 180;
        const rel = mod(angle - fire, 720);          // 0 = power TDC
        const p = s.engineOn ? (1 - Math.cos(rel * Math.PI / 180)) / 2 : 0;
        pistEls[i].setAttribute('transform', 'translate(0,' + (p * 26).toFixed(2) + ')');

        const inLift = s.engineOn ? liftAt(rel, 450, 210) : 0;
        const exLift = s.engineOn ? liftAt(rel, 270, 210) : 0;
        vInEls[i].setAttribute('transform', 'translate(0,' + (inLift * 6).toFixed(2) + ')');
        vExEls[i].setAttribute('transform', 'translate(0,' + (exLift * 6).toFixed(2) + ')');
        airEls[i].setAttribute('opacity', (inLift * 0.85).toFixed(2));
        airEls[i].setAttribute('stroke-dashoffset', (-angle * 0.9).toFixed(1));

        const flash = s.engineOn ? Math.max(0, 1 - rel / 42) : 0;
        flashEls[i].setAttribute('opacity', (flash * 0.85).toFixed(2));

        let on = 0;
        if (s.engineOn && s.injOn && !isolated.has(i)) {
          if (seq) {
            if (mod(angle - mod(fire - 355, 720), 720) <= pwDeg) on = 1;
          } else if (angle <= pwDeg || (angle >= 360 && angle <= 360 + pwDeg)) {
            on = 1;
          }
        }
        if (now < (pulseUntil[i] || 0)) on = 1;
        onNow[i] = on;

        sprayEls[i].setAttribute('opacity', on ? '0.9' : '0');
        sprayCoreEls[i].setAttribute('opacity', on ? '0.85' : '0');
        dropEls[i].setAttribute('opacity', on ? '0.85' : '0');
        bodyEls[i].setAttribute('stroke', on ? '#2dd4bf' : '#48535a');
        bodyEls[i].setAttribute('stroke-width', on ? '2' : '1.3');
        ledEls[i].setAttribute('fill', isolated.has(i) ? '#ef4444' : on ? '#fbbf24' : '#4ade80');
        units[i].classList.toggle('firing', !!on);
        units[i].classList.toggle('isolated', isolated.has(i));
        units[i].classList.toggle('sel', i === selected);
        selEls[i].setAttribute('opacity', i === selected ? '1' : '0');

        const stroke = STROKES[Math.floor(rel / 180)];
        const label = t('eng.stroke.' + stroke);
        if (phaseEls[i].textContent !== label) phaseEls[i].textContent = label;
        phaseEls[i].setAttribute('data-stroke', stroke);
      }

      const srel = mod(angle - ORDER.indexOf(selected) * 180, 720);
      const sstroke = STROKES[Math.floor(srel / 180)];
      const chipTxt = !s.engineOn
        ? `CYL ${selected + 1} · ${t('inj.engineOff')}`
        : `CYL ${selected + 1} · ${t('eng.stroke.' + sstroke)}` + (onNow[selected] ? ' · ' + t('inj.spraying') : '');
      phaseChip.textContent = chipTxt;
      phaseChip.setAttribute('data-stroke', !s.engineOn ? 'off' : (onNow[selected] ? 'spray' : sstroke));

      anatMoving.setAttribute('transform', 'translate(0,' + (onNow[selected] ? 4 : 0) + ')');
      anatCoilGlow.setAttribute('opacity', onNow[selected] ? '0.32' : '0');
      anatSpray.setAttribute('opacity', onNow[selected] ? '0.9' : '0');
    }

    /* ---------------- interaction ---------------- */
    units.forEach((u, i) => {
      u.addEventListener('click', () => selectCyl(i));
      u.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectCyl(i); }
      });
    });

    anatIsolate.onclick = () => {
      if (isolated.has(selected)) {
        isolated.delete(selected);
        log(`♻ CYL ${selected + 1} — ${t('inj.restore')}`);
      } else {
        isolated.add(selected);
        log(`⛔ CYL ${selected + 1} — ${t('inj.isolate')}`);
      }
      renderAnatomy(curS);
      renderBal(curS);
    };

    document.getElementById('injMode').onchange = e => {
      simult = e.target.value === 'sim';
      log(`${t('inj.pattern')}: ${simult ? t('inj.simult') : t('inj.sequential')}`);
      drawScope();
    };

    /* ---------------- test routines ---------------- */
    document.getElementById('injBalance').onclick = () => {
      const s = curS = BF.sim.snapshot();
      if (!s.engineOn) { log('⚠ ' + t('inj.engineOff')); return; }
      const flows = CX.map((_, i) => flowCc(i, s));
      const avg = flows.reduce((a, b) => a + b, 0) / flows.length;
      const spread = avg ? ((Math.max(...flows) - Math.min(...flows)) / avg) * 100 : 0;
      const worstDev = Math.max(...DEV.map(Math.abs));
      log(`⚖ ${t('inj.balanceTest')} — ${t('inj.flowDev')} ${worstDev.toFixed(1)}% · spread ${spread.toFixed(1)}% → ${spread < 4 ? t('inj.pass') : t('inj.fail')}`);
      CX.forEach((_, i) => log(`   CYL ${i + 1}: ${DEV[i] > 0 ? '+' : ''}${DEV[i]}% · ${flows[i].toFixed(1)} ${t('inj.ccMin')}`));
      balanceUntil = performance.now() + 5000;
    };

    document.getElementById('injLeak').onclick = () => {
      if (leakIv) { clearInterval(leakIv); leakIv = null; }
      const s0 = curS.fuelPressKpa || 0;
      leakOffset = 0;
      log(`💧 ${t('inj.leakTest')}: ${s0.toFixed(0)} kPa → ${t('inj.drop')}`);
      let n = 0;
      leakIv = setInterval(() => {
        n++;
        leakOffset = Math.min(78, s0 * (0.012 * n + Math.random() * 0.004));
        log(`   t+${(n * 0.5).toFixed(1)}s · ${leakOffset.toFixed(1)} kPa`);
        if (n >= 6) {
          clearInterval(leakIv); leakIv = null;
          const leak = 4 + Math.random() * 14;
          log(`💧 ${t('inj.leakRate')}: ${leak.toFixed(1)} ml/min → ${leak < 10 ? t('inj.pass') : t('inj.fail')}`);
          setTimeout(() => { leakOffset = 0; }, 2400);
        }
      }, 500);
      if (window.BFApp && BFApp.timers) BFApp.timers.push(leakIv);
    };

    document.getElementById('injPulse').onclick = () => {
      log(`⚡ ${t('inj.pulseTest')}: ${ORDER.map(c => c + 1).join('-')}`);
      let k = 0;
      const iv = setInterval(() => {
        if (!root.isConnected) { clearInterval(iv); return; }
        if (k >= ORDER.length) {
          clearInterval(iv);
          log(`⚡ ${t('inj.pulseTest')}: ${RESP.every(r => r < 3) ? t('inj.pass') : t('inj.fail')}`);
          return;
        }
        const cyl = ORDER[k];
        pulseUntil[cyl] = performance.now() + 230;
        log(`   CYL ${cyl + 1} → ${RESP[cyl]}${t('inj.ms')}`);
        k++;
      }, 480);
      if (window.BFApp && BFApp.timers) BFApp.timers.push(iv);
    };

    document.getElementById('injOhm').onclick = () => {
      log(`🔌 ${t('inj.ohmTest')}:`);
      CX.forEach((_, i) => {
        const ok = RES[i] >= 12 && RES[i] <= 16;
        log(`   CYL ${i + 1}: ${RES[i]}${t('inj.ohm')} → ${ok ? t('inj.pass') : t('inj.fail')}`);
      });
    };

    /* ---------------- boot & loops ---------------- */
    renderSpecs();
    selectCyl(0);
    renderLive(curS);
    renderBal(curS);
    renderPw(curS);
    drawScope();

    function tick() {
      if (!root.isConnected) { clearInterval(liveIv); clearInterval(scopeIv); return; }
      curS = BF.sim.snapshot();
      renderLive(curS);
      renderBal(curS);
      renderAnatomy(curS);
      renderPw(curS);
    }
    const liveIv = setInterval(tick, 170);
    const scopeIv = setInterval(drawScope, 90);
    if (window.BFApp && BFApp.timers) { BFApp.timers.push(liveIv); BFApp.timers.push(scopeIv); }

    let lastTs2 = performance.now();
    let raf = requestAnimationFrame(function frame(ts) {
      if (!root.isConnected) { cancelAnimationFrame(raf); return; }
      const dt = Math.min(120, Math.max(0, (ts || performance.now()) - lastTs2));
      lastTs2 = ts || performance.now();
      if (curS.engineOn && isFinite(dt)) angle = mod(angle + dt * curS.rpm * 0.006, 720);
      paint(ts);
      raf = requestAnimationFrame(frame);
    });
  }
  window.page_injectors = page_injectors;
})();
