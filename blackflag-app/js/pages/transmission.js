/* ============ Transmission — gearbox / torque-converter cutaway (live sim) ============ */
/* SVG of torque converter + planetary gearsets + clutches / valve body + oil pump,
   solenoids + TCM; animated shift engagement synced to BF.sim. */
(function () {
  const TX_I18N = {
    en: {
      'tx.title': 'Transmission', 'tx.subtitle': 'Gearbox hydraulic & gear set — live simulation',
      'tx.gear': 'Gear', 'tx.tcClutch': 'TC Clutch Pressure', 'tx.oilt': 'Gear Oil Temp', 'tx.oilf': 'Gear Oil Flow',
      'tx.rpm': 'RPM', 'tx.tcm': 'TCM', 'tx.oil': 'Gear Oil', 'tx.press': 'TC Clutch Pressure', 'tx.state': 'State',
      'tx.status.ok': 'OK', 'tx.status.rich': 'RICH', 'tx.status.lean': 'LEAN', 'tx.status.off': 'OFF', 'tx.status.iso': 'ISOLATED',
      'tx.status.bad': 'FAULT',
      'tx.state.ok': 'OK', 'tx.state.warn': 'WARN', 'tx.state.bad': 'FAULT', 'tx.state.idle': 'IDLE', 'tx.state.off': 'OFF',
      'tx.fault': 'Fault', 'tx.faultLoc': 'Fault location',
      'tx.tests': 'Trans Tests', 'tx.shift': '⚙ Shift Test', 'tx.sol': '🔧 Solenoid Check', 'tx.log': 'Log',
      'tx.engineOff': 'Start the engine to see live transmission',
      'tx.phase': 'Stage', 'tx.hint': 'Click a component to inspect it',
      'tx.isolate': 'Isolate', 'tx.restore': 'Restore', 'tx.isolated': 'ISOLATED',
      'tx.anatomy': 'Component anatomy', 'tx.legend.oil': 'Gear oil', 'tx.legend.clutch': 'Clutch', 'tx.legend.ctrl': 'Control',
      'tx.a.tc': 'Torque converter', 'tx.a.imp': 'Impeller / pump', 'tx.a.stator': 'Stator / clutch pack', 'tx.a.gears': 'Planetary gears',
      'tx.a.vb': 'Valve body', 'tx.a.pump': 'Oil pump', 'tx.a.sol': 'Solenoids', 'tx.a.tcm': 'TCM',
    },
    ar: {
      'tx.title': 'ناقل الحركة', 'tx.subtitle': 'شبكة هيدروليكية ومجموعات تروس — محاكاة حية',
      'tx.gear': 'الغيار', 'tx.tcClutch': 'ضغط محول العزم', 'tx.oilt': 'حرارة زيت الناقل', 'tx.oilf': 'تدفق زيت الناقل',
      'tx.rpm': 'الدوران', 'tx.tcm': 'TCM', 'tx.oil': 'زيت الناقل', 'tx.press': 'ضغط المحول', 'tx.state': 'الحالة',
      'tx.status.ok': 'سليم', 'tx.status.rich': 'غني', 'tx.status.lean': 'فقير', 'tx.status.off': 'متوقف', 'tx.status.iso': 'معزول',
      'tx.status.bad': 'عطل',
      'tx.state.ok': 'سليم', 'tx.state.warn': 'تحذير', 'tx.state.bad': 'عطل', 'tx.state.idle': 'تشغيل', 'tx.state.off': 'متوقف',
      'tx.fault': 'عطل', 'tx.faultLoc': 'موقع العطل',
      'tx.tests': 'اختبارات الناقل', 'tx.shift': '⚙ اختبار التبديل', 'tx.sol': '🔧 فحص السولونويد', 'tx.log': 'السجل',
      'tx.engineOff': 'شغّل المحرك لعرض بيانات الناقل الحية',
      'tx.phase': 'المرحلة', 'tx.hint': 'انقر على مكون لفحصه',
      'tx.isolate': 'عزل', 'tx.restore': 'إعادة', 'tx.isolated': 'معزول',
      'tx.anatomy': 'تشريح المكون', 'tx.legend.oil': 'زيت المغناطيس', 'tx.legend.clutch': 'المشد', 'tx.legend.ctrl': 'التحكم',
      'tx.a.tc': 'محول العزم', 'tx.a.imp': 'الشحم / المضخة', 'tx.a.stator': 'البوابة / حزام المشد', 'tx.a.gears': 'التروس الكوكبية',
      'tx.a.vb': 'مخ الأوامر', 'tx.a.pump': 'مضخة الزيت', 'tx.a.sol': 'صمامات التحكم', 'tx.a.tcm': 'TCM',
    },
    es: {
      'tx.title': 'Transmisión', 'tx.subtitle': 'Hidráulica de caja & conjunto de engranajes — simulación en vivo',
      'tx.gear': 'Marcha', 'tx.tcClutch': 'Presión TC', 'tx.oilt': 'Temp. Aceite', 'tx.oilf': 'Flujo Aceite',
      'tx.rpm': 'RPM', 'tx.tcm': 'TCM', 'tx.oil': 'Aceite', 'tx.press': 'Presión TC', 'tx.state': 'Estado',
      'tx.status.ok': 'OK', 'tx.status.rich': 'RICO', 'tx.status.lean': 'POBRE', 'tx.status.off': 'OFF', 'tx.status.iso': 'AISLADO',
      'tx.status.bad': 'FAULT',
      'tx.state.ok': 'OK', 'tx.state.warn': 'WARN', 'tx.state.bad': 'FAULT', 'tx.state.idle': 'IDLE', 'tx.state.off': 'OFF',
      'tx.fault': 'Fallo', 'tx.faultLoc': 'Ubicación del fallo',
      'tx.tests': 'Pruebas Transmisión', 'tx.shift': '⚙ Prueba de Cambio', 'tx.sol': '🔧 Revisión Solenoide', 'tx.log': 'Registro',
      'tx.engineOff': 'Arranca el motor para ver la transmisión en vivo',
      'tx.phase': 'Fase', 'tx.hint': 'Haz clic en un componente para inspeccionarlo',
      'tx.isolate': 'Aislar', 'tx.restore': 'Restaurar', 'tx.isolated': 'AISLADO',
      'tx.anatomy': 'Anatomía', 'tx.legend.oil': 'Aceite', 'tx.legend.clutch': 'Embrague', 'tx.legend.ctrl': 'Control',
      'tx.a.tc': 'Caja toroidal', 'tx.a.imp': 'Impulso / bomba', 'tx.a.stator': 'Estator / kit embrague', 'tx.a.gears': 'Entraîneuses planétaires',
      'tx.a.vb': 'Cuerpo de válvulas', 'tx.a.pump': 'Bomba de aceite', 'tx.a.sol': 'Solenoides', 'tx.a.tcm': 'TCM',
    },
    fr: {
      'tx.title': 'Transmission', 'tx.subtitle': 'Hydraulique boîte & set d’engrenages — simulation en direct',
      'tx.gear': 'Rapport', 'tx.tcClutch': 'Pression TC', 'tx.oilt': 'Temp. Huile', 'tx.oilf': 'Débit Huile',
      'tx.rpm': 'RPM', 'tx.tcm': 'TCM', 'tx.oil': 'Huile', 'tx.press': 'Pression TC', 'tx.state': 'État',
      'tx.status.ok': 'OK', 'tx.status.rich': 'RICH', 'tx.status.lean': 'PAUVRE', 'tx.status.off': 'OFF', 'tx.status.iso': 'ISOLÉ',
      'tx.status.bad': 'DÉFAUT',
      'tx.state.ok': 'OK', 'tx.state.warn': 'WARN', 'tx.state.bad': 'DÉFAUT', 'tx.state.idle': 'IDLE', 'tx.state.off': 'OFF',
      'tx.fault': 'Défaut', 'tx.faultLoc': 'Localisation de la panne',
      'tx.tests': 'Tests Transmission', 'tx.shift': '⚙ Test Chg. / Emb.', 'tx.sol': '🔧 Contrôle Solénoïde', 'tx.log': 'Journal',
      'tx.engineOff': 'Démarrez le moteur pour voir la transmission en direct',
      'tx.phase': 'Phase', 'tx.hint': 'Cliquez un composant pour l’inspecter',
      'tx.isolate': 'Isole', 'tx.restore': 'Restaurer', 'tx.isolated': 'ISOLÉ',
      'tx.anatomy': 'Anatomie', 'tx.legend.oil': 'Huile', 'tx.legend.clutch': 'Embrayage', 'tx.legend.ctrl': 'Contrôle',
      'tx.a.tc': 'Coupleur', 'tx.a.imp': 'Impulsion / pompe', 'tx.a.stator': 'Sator / pack embrayage', 'tx.a.gears': 'Entraîneuses planétaires',
      'tx.a.vb': 'Corps hydraulique', 'tx.a.pump': 'Pompe à huile', 'tx.a.sol': 'Solenoïdes', 'tx.a.tcm': 'TCM',
    },
  };
  Object.keys(TX_I18N).forEach(l => Object.assign(I18N[l] || (I18N[l] = {}), TX_I18N[l]));

  function page_transmission(root) {
    const wrap = el('div');
    wrap.className = 'inj-page';
    wrap.innerHTML = `
      <div class="inj-head">
        <div>
          <h2 class="inj-title"><span class="ico">⚙️</span> ${t('tx.title')}</h2>
          <div class="muted inj-sub">${t('tx.subtitle')}</div>
        </div>
        <div class="inj-tools">
          <button type="button" class="btn sm" id="injShift">${t('tx.shift')}</button>
          <button type="button" class="btn sm" id="injSol">${t('tx.sol')}</button>
        </div>
      </div>
      <div class="inj-grid">
        <div class="inj-main">
          <div class="card inj-stage-card">
            <div class="inj-stage-top">
              <div class="inj-legend">
                <span><i style="background:#f5b942"></i>${t('tx.legend.oil')}</span>
                <span><i style="background:#2dd4bf"></i>${t('tx.legend.clutch')}</span>
                <span><i style="background:#7dd3fc"></i>${t('tx.legend.ctrl')}</span>
              </div>
              <div id="injPhaseChip" class="inj-phase-chip">—</div>
            </div>
            <div class="inj-fault-banner" id="injFaultBanner"></div>
            <svg id="injSvg" viewBox="0 0 960 440" role="img" aria-label="${esc(t('tx.title'))}"></svg>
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
            <h3 class="inj-h3">🧪 ${t('tx.log')}</h3>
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
    const scopeCv = document.getElementById('injScope');
    const scopeCtx = scopeCv.getContext('2d');
    const scopeRead = document.getElementById('injScopeRead');
    const scopeTitle = document.getElementById('injScopeTitle');
    const isoBtn = document.getElementById('injIsolate');
    const shiftBtn = document.getElementById('injShift');
    const solBtn = document.getElementById('injSol');

    let selected = 0;
    let engaged = false;
    let solOn = [true, true];
    let angle = 0;
    let curS = BF.sim.snapshot();

    const mod = (a, n) => ((a % n) + n) % n;
    const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

    const tcPress = s => s.engineOn ? +(1.4 + (s.loadPct || 0) * 0.018 + (s.rpm || 0) / 750).toFixed(2) : 0;
    const gearOilTemp = s => +(34 + (s.transTempC || 40) * 0.4 + (s.loadPct || 0) * 0.06).toFixed(1);
    const gearOilFlow = s => +(((s.rpm || 0) / 60) * 0.85).toFixed(2);
    const tcmSt = s => !s.engineOn ? 'off' : !engaged ? 'idle' : ((s.loadPct || 0) > 70 ? 'shift' : 'hold');

    const PART_NAMES = ['tx.a.tc', 'tx.a.imp', 'tx.a.stator', 'tx.a.gears', 'tx.a.vb', 'tx.a.pump', 'tx.a.sol', 'tx.a.tcm'];
    const UNIT_PARTS = ['tc', 'gears', 'vb', 'pump', 'tcm', 'sol', 'sol'];

    function faultForUnit(i, s, engNow) {
      if (!s || !s.engineOn) return null;
      const slip = s.tcSlipPct || 0, ttemp = s.transTempC || 40;
      if (i === 5 || i === 6) {
        const idx = i - 5;
        if (engNow && (s.loadPct || 0) > 50 && !solOn[idx]) return { state: 'bad', code: 'P0741', txt: `Solenoid ${['SOL A', 'SOL B'][idx]} not energizing during shift`, sev: 'bad', part: 'sol' };
        return null;
      }
      const base = UNIT_PARTS[i];
      if (base === 'tc') {
        if (slip > 40) return { state: 'bad', code: 'P0715', txt: `Torque converter clutch slip — ${slip.toFixed(0)}%`, sev: 'bad', part: 'tc' };
        if (slip > 20) return { state: 'warn', code: 'P0715', txt: `TC clutch slip elevated — ${slip.toFixed(0)}%`, sev: 'warn', part: 'tc' };
        return null;
      }
      if (base === 'gears') {
        if (ttemp > 118) return { state: 'bad', code: 'P0218', txt: `Transmission oil over temperature — ${ttemp.toFixed(0)}°C`, sev: 'bad', part: 'gears' };
        if (ttemp > 95) return { state: 'warn', code: 'P0218', txt: `Gear oil temperature high — ${ttemp.toFixed(0)}°C`, sev: 'warn', part: 'gears' };
        if ((s.gear || 0) < 1) return { state: 'bad', code: 'P0730', txt: 'Invalid gear ratio', sev: 'bad', part: 'gears' };
        return null;
      }
      if (base === 'vb') {
        if (ttemp > 105) return { state: 'warn', code: 'P0218', txt: 'Valve body thermal stress', sev: 'warn', part: 'vb' };
        return null;
      }
      if (base === 'pump') {
        if ((s.fuelFlowLs || 0) < 8) return { state: 'warn', code: 'P0750', txt: 'Oil pump flow below specification', sev: 'warn', part: 'pump' };
        return null;
      }
      if (base === 'tcm') {
        if (s.rpm > 5600) return { state: 'warn', code: 'P0730', txt: 'TCM overspeed protection active', sev: 'warn', part: 'tcm' };
        return null;
      }
      return null;
    }
    function txLiveFault(s, engNow) {
      for (let i = 0; i < 7; i++) { const f = faultForUnit(i, s, engNow); if (f) return f; }
      return null;
    }
    function nameFor(k) { return t('tx.a.' + k); }

    function log(msg) {
      if (logEl.textContent.trim() === '—') logEl.innerHTML = '';
      const d = document.createElement('div');
      d.className = 'inj-log-row';
      d.innerHTML = `<span class="muted">[${new Date().toLocaleTimeString()}]</span> ${msg}`;
      logEl.prepend(d);
      while (logEl.children.length > 30) logEl.lastChild.remove();
    }

    const defs = `<defs>
      <linearGradient id="txBodyG" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#e3eaee"/><stop offset=".32" stop-color="#b6c0c6"/><stop offset=".62" stop-color="#7d888f"/><stop offset="1" stop-color="#4a545b"/>
      </linearGradient>
      <linearGradient id="txSteelG" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#f1f5f7"/><stop offset=".45" stop-color="#b9c3c9"/><stop offset="1" stop-color="#66727a"/>
      </linearGradient>
      <linearGradient id="txDeckG" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#59656d"/><stop offset="1" stop-color="#333d44"/>
      </linearGradient>
      <linearGradient id="txPistonG" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#aab5bb"/><stop offset=".5" stop-color="#758088"/><stop offset="1" stop-color="#465057"/>
      </linearGradient>
      <linearGradient id="txSprayG" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#5eead4" stop-opacity=".9"/><stop offset=".55" stop-color="#2dd4bf" stop-opacity=".5"/><stop offset="1" stop-color="#2dd4bf" stop-opacity="0"/>
      </linearGradient>
      <filter id="txShadow" x="-20%" y="-30%" width="140%" height="180%">
        <feDropShadow dx="0" dy="2" stdDeviation="2" flood-color="#000" flood-opacity=".45"/>
      </filter>
    </defs>`;

    const svgHtml = `<rect x="10" y="10" width="940" height="420" rx="14" fill="url(#txBodyG)" stroke="#39434a" stroke-width="1.5"/>
      <rect x="10" y="10" width="940" height="420" rx="14" fill="none" stroke="#39434a" stroke-width="1.5"/>
      <text x="30" y="36" class="inj-small">TORQUE CONVERTER + GEARBOX</text>

      <line x1="70" y1="220" x2="185" y2="220" stroke="#8a959c" stroke-width="5" stroke-linecap="round"/>
      <circle cx="70" cy="220" r="12" fill="#333d44" stroke="#66737b"/>

      <g class="inj-unit" id="txUnitTC" data-part="tc" tabindex="0" role="button" aria-pressed="false">
        <rect class="inj-sel" x="180" y="150" width="150" height="140" rx="10" fill="none" stroke="#2dd4bf" stroke-width="2" opacity="0"/>
        <rect class="inj-hit" x="180" y="150" width="150" height="140" fill="transparent"/>
        <g class="inj-body" id="txStator">
          <circle cx="250" cy="220" r="42" fill="none" stroke="#7dd3fc" stroke-width="2" stroke-dasharray="5 6" opacity="0.8"/>
          <circle cx="250" cy="220" r="34" fill="url(#txSteelG)" stroke="#48535a" stroke-width="1.5"/>
          <circle cx="250" cy="220" r="27" fill="#0d1317" stroke="#39434a" stroke-width="1.4"/>
          <rect id="txClutch" x="221" y="212" width="58" height="16" rx="8" fill="#2b353b" stroke="#6b7780" stroke-width="1"/>
          <g id="txClutchDisc"><circle cx="250" cy="220" r="29" fill="#39434a" stroke="#5d6971" stroke-width="1.2"/><circle cx="250" cy="220" r="20" fill="#141b20" stroke="#39434a" stroke-width="1"/></g>
        </g>
        <g id="txImpeller">
          <circle cx="250" cy="220" r="45" fill="none" stroke="#7dd3fc" stroke-width="2" stroke-dasharray="3 5" opacity="0.9"/>
          <circle cx="250" cy="220" r="36" fill="url(#txSteelG)" stroke="#48535a" stroke-width="1.5"/>
          <circle cx="250" cy="220" r="28" fill="#0d1317" stroke="#39434a" stroke-width="1.2"/>
          <circle cx="250" cy="220" r="40" fill="none" stroke="#3a444b" stroke-width="1.5" stroke-dasharray="2 3"/>
        </g>
      </g>

      <g class="inj-unit" id="txUnitGEARS" data-part="gears">
        <rect class="inj-sel" x="360" y="130" width="300" height="180" rx="10" fill="none" stroke="#2dd4bf" stroke-width="2" opacity="0"/>
        <rect class="inj-hit" x="360" y="130" width="300" height="180" fill="transparent"/>
        <g class="inj-body">
          <rect x="360" y="130" width="300" height="180" rx="10" fill="#141b20" stroke="#39434a" stroke-width="1.5"/>
          <circle cx="420" cy="220" r="24" fill="url(#txSteelG)" stroke="#48535a" stroke-width="1.4"/>
          <circle cx="420" cy="220" r="46" fill="none" stroke="#4a545b" stroke-width="3"/>
          <circle cx="420" cy="220" r="7" fill="#0d1317" stroke="#39434a" stroke-width="1"/>
          <rect x="452" y="186" width="120" height="68" rx="8" fill="none" stroke="#6b7780" stroke-width="2"/>
          <circle cx="505" cy="220" r="16" fill="none" stroke="#5d6971" stroke-width="2"/>
          <g id="txPlanets">
            <circle cx="560" cy="162" r="13" fill="url(#txBodyG)" stroke="#7d888f" stroke-width="1.4"/>
            <circle cx="560" cy="278" r="13" fill="url(#txBodyG)" stroke="#7d888f" stroke-width="1.4"/>
          </g>
          <line x1="360" y1="220" x2="660" y2="220" stroke="#39434a" stroke-width="2" stroke-dasharray="4 4"/>
        </g>
      </g>

      <g class="inj-unit" id="txUnitVB" data-part="vb">
        <rect class="inj-sel" x="700" y="120" width="210" height="180" rx="10" fill="none" stroke="#2dd4bf" stroke-width="2" opacity="0"/>
        <rect class="inj-hit" x="700" y="120" width="210" height="180" fill="transparent"/>
        <g class="inj-body">
          <rect x="700" y="120" width="210" height="180" rx="10" fill="#141b20" stroke="#39434a" stroke-width="1.5"/>
          <rect x="716" y="136" width="178" height="148" rx="6" fill="none" stroke="#39434a" stroke-width="1.5"/>
          <path d="M716 192 h178 M716 238 h178" stroke="#2b353b" stroke-width="7"/>
          <circle cx="805" cy="160" r="12" fill="#0d1317" stroke="#66737b"/>
          <circle cx="805" cy="230" r="12" fill="#0d1317" stroke="#66737b"/>
          <g class="tx-plunger" id="txPlunger1"><rect x="799" y="146" width="12" height="11" rx="3" fill="#39434a"/></g>
          <g class="tx-plunger" id="txPlunger2"><rect x="799" y="216" width="12" height="11" rx="3" fill="#39434a"/></g>
        </g>
      </g>

      <g class="inj-unit" id="txUnitPUMP" data-part="pump">
        <rect class="inj-sel" x="180" y="330" width="130" height="70" rx="10" fill="none" stroke="#2dd4bf" stroke-width="2" opacity="0"/>
        <rect class="inj-hit" x="180" y="330" width="130" height="70" fill="transparent"/>
        <g class="inj-body">
          <circle cx="245" cy="365" r="26" fill="url(#txBodyG)" stroke="#7d888f" stroke-width="1.4"/>
          <path d="M232 365 h26 M245 352 v26" stroke="#39434a" stroke-width="2"/>
        </g>
      </g>

      <g class="inj-unit" id="txUnitTCM" data-part="tcm">
        <rect class="inj-sel" x="700" y="330" width="130" height="70" rx="10" fill="none" stroke="#2dd4bf" stroke-width="2" opacity="0"/>
        <rect class="inj-hit" x="700" y="330" width="130" height="70" fill="transparent"/>
        <g class="inj-body">
          <rect x="700" y="330" width="130" height="70" rx="8" fill="url(#txDeckG)" stroke="#48535a" stroke-width="1.4"/>
          <text x="765" y="370" class="inj-small" text-anchor="middle">TCM</text>
        </g>
      </g>

      <g class="inj-unit" id="txUnitSol1" data-part="sol">
        <rect class="inj-sel" x="560" y="30" width="90" height="50" rx="8" fill="none" stroke="#2dd4bf" stroke-width="2" opacity="0"/>
        <rect class="inj-hit" x="560" y="30" width="90" height="50" fill="transparent"/>
        <g class="inj-body">
          <rect x="560" y="30" width="90" height="50" rx="8" fill="url(#txDeckG)" stroke="#48535a" stroke-width="1.4"/>
          <text x="605" y="60" class="inj-small" text-anchor="middle">SOL A</text>
        </g>
      </g>

      <g class="inj-unit" id="txUnitSol2" data-part="sol">
        <rect class="inj-sel" x="665" y="30" width="90" height="50" rx="8" fill="none" stroke="#2dd4bf" stroke-width="2" opacity="0"/>
        <rect class="inj-hit" x="665" y="30" width="90" height="50" fill="transparent"/>
        <g class="inj-body">
          <rect x="665" y="30" width="90" height="50" rx="8" fill="url(#txDeckG)" stroke="#48535a" stroke-width="1.4"/>
          <text x="710" y="60" class="inj-small" text-anchor="middle">SOL B</text>
        </g>
      </g>

      <text x="480" y="428" class="inj-firing" text-anchor="middle">GEAR / SHIFT</text>`;

    svg.innerHTML = defs + svgHtml;

    const tcStator = document.getElementById('txStator');
    const impeller = document.getElementById('txImpeller');
    const planets = document.getElementById('txPlanets');
    const clutch = document.getElementById('txClutch');
    const clutchDisc = document.getElementById('txClutchDisc');
    const solA = document.getElementById('txUnitSol1');
    const solB = document.getElementById('txUnitSol2');
    const vbG = document.getElementById('txUnitVB');
    const pumpG = document.getElementById('txUnitPUMP');
    const tcmG = document.getElementById('txUnitTCM');
    const gearG = document.getElementById('txUnitGEARS');
    const tcG = document.getElementById('txUnitTC');

    function renderAnatomy(s) {
      const engNow = s.engineOn && ((+s.gear || 0) > 0 || engaged);
      const f = faultForUnit(selected, s, engNow);
      const stCls = f ? f.state : 'ok';
      const partName = t(PART_NAMES[selected]);
      let btnTxt = t('tx.isolate');
      if (selected === 4) btnTxt = engaged ? t('tx.restore') : t('tx.isolate');
      if (selected === 5 || selected === 6) btnTxt = solOn[selected - 5] ? t('tx.restore') : t('tx.isolate');
      selEl.innerHTML = `<div class="inj-anat">
        <div>
          <div style="font-size:11px;color:var(--text3);margin-bottom:6px">${t('tx.anatomy')}</div>
          <div style="font-size:22px;font-weight:800;color:var(--text)">${partName}</div>
          <div style="margin-top:6px"><span class="inj-anat-state ${stCls}"><i></i><b>${t('tx.status.' + stCls)}</b></span>${f ? `<span class="mono" style="font-size:11px;color:var(--red);font-weight:800">${esc(f.code)}</span>` : ''}</div>
          <div class="inj-anat-vals" style="grid-template-columns:1fr 1fr;margin-top:10px">
            <div class="inj-anat-val"><small>${t('tx.press')}</small><b>${tcPress(s).toFixed(2)} bar</b></div>
            <div class="inj-anat-val"><small>${t('tx.oilt')}</small><b>${gearOilTemp(s).toFixed(0)}°C</b></div>
            ${f ? `<div class="inj-anat-val"><small>${t('tx.state')}</small><b>${t('tx.status.' + f.state)}</b></div>` : ''}
          </div>
          <div class="inj-anat-actions">
            <button type="button" class="btn sm ghost" id="injIsolate">${btnTxt}</button>
            <span class="muted" style="font-size:10px">${t('tx.hint')}</span>
          </div>
        </div>
        <ol class="inj-anat-list">
          ${PART_NAMES.map((k, i) => `<li><span class="n">${i + 1}</span><span>${t(k)}</span></li>`).join('')}
        </ol>
      </div>`;
      document.getElementById('injIsolate').onclick = () => {
        if (selected === 4) {
          engaged = !engaged;
          log(`${t('tx.isolate')}: ${t('tx.a.tcm')} → ${engaged ? t('tx.status.ok') : t('tx.status.off')}`);
        } else if (selected === 5 || selected === 6) {
          solOn[selected - 5] = !solOn[selected - 5];
          log(`${t('tx.isolate')}: ${t('tx.a.sol')} → ${solOn[selected - 5] ? 'ON' : 'OFF'}`);
        } else {
          engaged = !engaged;
          log(`${t('tx.isolate')}: ${t(PART_NAMES[selected])} → ${engaged ? t('tx.status.ok') : t('tx.status.off')}`);
        }
        renderAnatomy(curS);
      };
    }

    function renderLive(s) {
      const engNow = s.engineOn && ((+s.gear || 0) > 0 || engaged);
      const gf = engNow ? txLiveFault(s, engNow) : null;
      liveEl.innerHTML = `<h3 class="inj-h3">📊 LIVE</h3>
        <div class="inj-kpis">
          <div class="inj-kpi"><small>${t('tx.gear')}</small><b>${s.gear}</b></div>
          <div class="inj-kpi"><small>${t('tx.tcClutch')}</small><b>${tcPress(s).toFixed(2)} bar</b></div>
          <div class="inj-kpi"><small>${t('tx.oilt')}</small><b>${gearOilTemp(s).toFixed(0)} °C</b></div>
          <div class="inj-kpi"><small>${t('tx.oilf')}</small><b>${gearOilFlow(s).toFixed(1)} L/h</b></div>
          <div class="inj-kpi"><small>${t('tx.rpm')}</small><b>${s.rpm}</b></div>
          <div class="inj-kpi"><small>${t('tx.tcm')}</small><b>${tcmSt(s)}</b></div>
        </div>
        <div class="inj-mini">
          <span>${t('tx.press')}<b>${tcPress(s).toFixed(2)} bar</b></span>
          <span>${t('tx.oilt')}<b>${gearOilTemp(s).toFixed(0)}°C</b></span>
          <span>${t('tx.oilf')}<b>${gearOilFlow(s).toFixed(1)} L/h</b></span>
          <span>${t('tx.state')}<b>${tcmSt(s)}</b></span>
        </div>
        <div class="inj-fault-banner ${gf ? gf.state : 'ok'}" id="injLiveFault">
          <span>${gf ? '⚠ <b>' + t('tx.faultLoc') + ':</b> ' + nameFor(gf.part) + ' — <b>' + gf.code + '</b> — ' + gf.txt : '✅ <b>' + t('tx.status.ok') + '</b>'}</span>
        </div>
        ${!s.engineOn ? `<div class="inj-off-note">${t('tx.engineOff')}</div>` : ''}`;
      const fb = document.getElementById('injFaultBanner');
      if (fb) { fb.className = 'inj-fault-banner ' + (gf ? gf.state : 'ok'); fb.innerHTML = gf ? `<span>⚠ <b>${t('tx.faultLoc')}:</b> ${nameFor(gf.part)} — <b>${gf.code}</b> — ${gf.txt}</span>` : `<span>✅ <b>${t('tx.status.ok')}</b></span>`; }
    }

    function renderSpecs() {
      specsEl.innerHTML = `<h3 class="inj-h3">📋 SPECS</h3>
        <div class="inj-spec-row"><span class="muted">Torque converter</span><b>0.8–1.5 ratio</b></div>
        <div class="inj-spec-row"><span class="muted">Gearbox</span><b>6-speed / 8-speed</b></div>
        <div class="inj-spec-row"><span class="muted">Gear oil</span><b>75W-90</b></div>
        <div class="inj-spec-row"><span class="muted">TC clutch</span><b>450 Nm</b></div>`;
    }

    let palKey = '', pal = null;
    const SW = 620, SH = 132;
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
    function hydPress(tMs, s) {
      if (!s.engineOn) return 0;
      const T = 120000 / Math.max(1, s.rpm);
      const press = tcPress(s);
      const starts = [0, T / 2];
      for (const start of starts) {
        const rel = mod(tMs - start, T);
        const v = 40 + press * 12 * Math.exp(-rel / 8);
        if (rel < 4) return v;
      }
      return press;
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
      for (let v = 0; v <= 60; v += 15) {
        const y = H - padB - (v / 60) * (H - padT - padB);
        scopeCtx.fillText(v + 'bar', 2, y + 3);
      }
      if (!s.engineOn) {
        scopeCtx.fillStyle = p.text;
        scopeCtx.font = '12px sans-serif';
        scopeCtx.fillText(t('tx.engineOff'), W / 2 - 74, H / 2);
        scopeRead.textContent = '—';
        return;
      }
      const T = 120000 / Math.max(1, s.rpm);
      const now = performance.now();
      const x0 = now - T, x1 = now;
      const toX = tMs => padL + ((tMs - x0) / (x1 - x0)) * (W - padL - padR);
      const toY = v => H - padB - (clamp(v, 0, 80) / 80) * (H - padT - padB);
      scopeCtx.save();
      scopeCtx.strokeStyle = p.accent;
      scopeCtx.lineWidth = 1.6;
      scopeCtx.beginPath();
      for (let x = 0; x <= W - padL - padR; x += 1.5) {
        const tMs = x0 + (x / (W - padL - padR)) * T;
        const v = hydPress(tMs, s);
        const px = padL + x, py = toY(v);
        if (x === 0) scopeCtx.moveTo(px, py); else scopeCtx.lineTo(px, py);
      }
      scopeCtx.stroke();
      scopeCtx.restore();
      [0, 180, 360, 540, 720].forEach(d => {
        const x = padL + (d / 720) * (W - padL - padR);
        scopeCtx.fillStyle = p.text;
        scopeCtx.fillText(d + '°', x - 7, H - 4);
      });
      scopeRead.innerHTML = `TC: <b>${tcPress(s).toFixed(2)}</b> bar · ${t('tx.oilt')}: <b>${gearOilTemp(s).toFixed(0)}°C</b>`;
      scopeTitle.textContent = t('inj.scope') + ' — TC';
    }

    function applyUnitFaults(s, engNow) {
      if (!svg) return;
      svg.querySelectorAll('.inj-unit').forEach((u, i) => u.classList.toggle('fault', !!faultForUnit(i, s, engNow)));
    }
    function paint(now) {
      const s = curS;
      const gearNum = +s.gear || 0;
      const engagedNow = s.engineOn && ((gearNum > 0) || engaged);
      const engNow = s.engineOn && ((+s.gear || 0) > 0 || engaged);
      const gf = engNow ? txLiveFault(s, engNow) : null;
      applyUnitFaults(s, engNow);
      const slipPct = s.tcSlipPct || 0;
      const stAng = (engNow && engaged) ? angle * 4 : (s.engineOn ? Math.max(0, angle * 4 * (1 - slipPct / 90)) : 0);
      if (tcStator) {
        tcStator.setAttribute('opacity', (engNow && engaged) ? '0.95' : '0.25');
        tcStator.setAttribute('stroke', (engNow && engaged) ? '#2dd4bf' : '#66737b');
        tcStator.setAttribute('transform', `rotate(${(engNow && engaged ? angle * 4 : Math.max(0, angle * 4 * (1 - slipPct / 90))).toFixed(1)} 250 220`);
      }
      if (clutchDisc) clutchDisc.setAttribute('opacity', (engNow && engaged) ? '1' : '0.25');
      if (impeller) impeller.setAttribute('transform', `rotate(${(angle * 4).toFixed(1)} 250 220)`);
      if (planets) planets.setAttribute('transform', `rotate(${(angle * 2).toFixed(1)} 500 220)`);
      if (solA) solA.classList.toggle('firing', solOn[0]);
      if (solB) solB.classList.toggle('firing', solOn[1]);
      if (vbG) vbG.classList.toggle('firing', engNow && engaged && (s.loadPct || 0) > 50);
      phaseChip.textContent = `GEAR ${s.gear} · ${t('tx.phase')} ${t('eng.stroke.power')}` + (engNow ? '' : ` · ${t('tx.status.off')}`);
      phaseChip.setAttribute('data-stroke', engNow ? 'spray' : 'power');
    }

    const units = [
      document.getElementById('txUnitTC'),
      document.getElementById('txUnitGEARS'),
      document.getElementById('txUnitVB'),
      document.getElementById('txUnitPUMP'),
      document.getElementById('txUnitTCM'),
      document.getElementById('txUnitSol1'),
      document.getElementById('txUnitSol2'),
    ];
    units.forEach((u, i) => {
      if (!u) return;
      u.addEventListener('click', () => {
        selected = i;
        renderAnatomy(curS);
        units.forEach((uu, j) => { if (uu) uu.classList.toggle('sel', j === i); });
        paint(performance.now());
      });
      u.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selected = i; renderAnatomy(curS); }
      });
    });

    shiftBtn.onclick = () => {
      engaged = !engaged;
      log(`${t('tx.shift')}: ${tcmSt(curS)} → ${engaged ? t('tx.status.ok') : t('tx.status.off')}`);
      renderAnatomy(curS);
      paint(performance.now());
    };
    solBtn.onclick = () => {
      solOn = [solOn[0] === false, solOn[1]];
      log(`${t('tx.sol')}: SOL A=${solOn[0] ? 'ON' : 'OFF'} SOL B=${solOn[1] ? 'ON' : 'OFF'}`);
      renderAnatomy(curS);
      paint(performance.now());
    };
    if (isoBtn) {
      isoBtn.onclick = () => {
        if (selected === 6) {
          solOn = [false, solOn[1]];
          log(`${t('tx.isolate')}: ${t('tx.a.sol')} → OFF`);
        } else if (selected === 7) {
          engaged = !engaged;
          log(`${t('tx.isolate')}: ${t('tx.a.tcm')} → ${engaged ? t('tx.status.ok') : t('tx.status.off')}`);
        } else {
          engaged = !engaged;
          log(`${t('tx.isolate')}: ${t(PART_NAMES[selected])} → ${engaged ? t('tx.status.ok') : t('tx.status.off')}`);
        }
        renderAnatomy(curS);
      };
    }

    renderSpecs();
    renderLive(curS);
    renderAnatomy(curS);
    drawScope();

    function tick() {
      if (!root.isConnected) { clearInterval(liveIv); clearInterval(scopeIv); return; }
      curS = BF.sim.snapshot();
      const engNowT = curS.engineOn && ((+curS.gear || 0) > 0 || engaged);
      applyUnitFaults(curS, engNowT);
      renderLive(curS);
      renderAnatomy(curS);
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
  window.page_transmission = page_transmission;
})();
