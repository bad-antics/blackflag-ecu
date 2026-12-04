/* ============ Ignition — coil-on-plug bay (live sim) ============
   Four ignition coils feeding spark plugs in firing order 1-3-4-2.
   Spark arcs, dwell ramp and secondary spikes share one 720° crank
   angle; every reading comes from BF.sim. */
(function () {
  const IGN_I18N = {
    en: {
      'ign.title': 'Ignition System', 'ign.subtitle': 'Coil-on-plug bay — live simulation',
      'ign.cyl': 'Cyl', 'ign.firing': 'Firing Order', 'ign.dwell': 'Dwell Time',
      'ign.advance': 'Spark Advance', 'ign.knock': 'Knock Retard', 'ign.misfire': 'Misfires',
      'ign.sync': 'CKP/CMP Sync', 'ign.synced': 'SYNCED', 'ign.syncBad': 'NO SYNC',
      'ign.tests': 'Ignition Tests', 'ign.dwellTest': '⏱ Dwell Test', 'ign.coilTest': '🔌 Coil Check',
      'ign.secTest': '⚡ Secondary Output', 'ign.misfireTest': '🔍 Misfire Monitor',
      'ign.log': 'Test Log', 'ign.engineOff': 'Start the engine to see live ignition',
      'ign.results': 'Live Data', 'ign.pass': 'PASS', 'ign.fail': 'FAIL',
      'ign.specs': 'Specifications', 'ign.balance': 'Coil Balance',
      'ign.primaryR': 'Primary R', 'ign.secondaryR': 'Secondary R', 'ign.secKv': 'Secondary kV',
      'ign.sparkGap': 'Plug Gap', 'ign.selected': 'Selected', 'ign.dwellDev': 'Dwell deviation',
      'ign.estKv': 'Est. kV', 'ign.scope': 'Scope — Secondary Voltage',
      'ign.hint': 'Click a coil or plug to inspect', 'ign.ohm': 'Ω', 'ign.kv': 'kV',
      'ign.ms': 'ms', 'ign.deg': '°', 'ign.evts': 'events', 'ign.coil': 'Coil',
      'ign.plug': 'Plug', 'ign.piston': 'Piston', 'ign.healthy': 'Healthy',
      'ign.spec.dwell': 'Dwell spec', 'ign.spec.adv': 'Advance range', 'ign.spec.gap': 'Gap spec',
      'ign.stat.idle': 'Idle dwell', 'ign.stat.load': 'Loaded dwell', 'ign.stat.max': 'Max advance',
      'ign.read': 'Reading', 'ign.expected': 'Expected', 'ign.result': 'Result',
      'ign.isolate': 'Isolate coil', 'ign.restore': 'Restore coil', 'ign.isolated': 'ISOLATED',
      'ign.sparking': 'Sparking', 'ign.legend.coil': 'Coil', 'ign.legend.spark': 'Spark',
      'ign.legend.pwr': 'Power stroke',
      'ign.scopeMode': 'Scope Mode', 'ign.scopePri': 'Primary Current', 'ign.scopeAll': 'All Cylinders',
      'ign.ckpTitle': 'CKP / CMP Sensors', 'ign.ckp': 'CKP', 'ign.cmp': 'CMP', 'ign.reluctor': 'Reluctor wheel',
      'ign.inSync': 'IN SYNC', 'ign.noSync': 'NO SYNC', 'ign.toothHz': 'tooth freq',
      'ign.pressure': 'Cylinder Pressure', 'ign.sparks': 'Recent Sparks', 'ign.jitter': 'jitter',
      'ign.gapMeas': 'Measured Gap', 'ign.electrode': 'Electrode', 'ign.wear': 'Wear',
      'ign.cond': 'Condition', 'ign.good': 'Good', 'ign.warn': 'Worn', 'ign.bad': 'Bad',
      'ign.priCur': 'Primary I', 'ign.dwellRamp': 'Dwell ramp', 'ign.collapse': 'Field collapse',
      'ign.coilTemp': 'Coil Temp', 'ign.knockSens': 'Knock Sensor', 'ign.knockSensOk': 'Listening',
      'ign.satTest': '🧲 Saturation Test', 'ign.satSpec': 'I dwell ≥ 6 A', 'ign.ringing': 'LC ringing',
      'ign.sparkDur': 'Spark duration', 'ign.multi': 'Multi-channel',
      'ign.print': 'Print Report', 'ign.perCoil': 'Per-Coil Readings', 'ign.sysData': 'System Data',
      'ign.recentSparks': 'Recent Spark Events', 'ign.testLog': 'Test Log',
    },
    ar: {
      'ign.title': 'منظومة الإشعال', 'ign.subtitle': 'حجرة البواكير — محاكاة حية',
      'ign.cyl': 'أسطوانة', 'ign.firing': 'ترتيب الإشعال', 'ign.dwell': 'زمن الدوام',
      'ign.advance': 'تقديم الإشعال', 'ign.knock': 'تأخير الطرق', 'ign.misfire': 'التخبطات',
      'ign.sync': 'مزامنة CKP/CMP', 'ign.synced': 'متزامن', 'ign.syncBad': 'غير متزامن',
      'ign.tests': 'فحوصات الإشعال', 'ign.dwellTest': 'اختبار الدوام', 'ign.coilTest': 'فحص البكرة',
      'ign.secTest': 'خرج الثانوي', 'ign.misfireTest': 'مراقب التخبط',
      'ign.log': 'سجل الفحوصات', 'ign.engineOff': 'شغّل المحرك لعرض الإشعال الحي',
      'ign.results': 'البيانات الحية', 'ign.pass': 'ناجح', 'ign.fail': 'راسب',
      'ign.specs': 'المواصفات', 'ign.balance': 'توازن البواكير',
      'ign.primaryR': 'مقاومة الأولي', 'ign.secondaryR': 'مقاومة الثانوي', 'ign.secKv': 'ثانوي kV',
      'ign.sparkGap': 'فجوة البواكي', 'ign.selected': 'المحدد', 'ign.dwellDev': 'انحراف الدوام',
      'ign.estKv': 'kV تقديري', 'ign.scope': 'الراسم — جهد الثانوي',
      'ign.hint': 'انقر بكرة أو بواكياً للفحص', 'ign.ohm': 'أوم', 'ign.kv': 'كيلوفولت',
      'ign.ms': 'مللي ثانية', 'ign.deg': '°', 'ign.evts': 'حدث', 'ign.coil': 'بكرة',
      'ign.plug': 'بواكي', 'ign.piston': 'مكبس', 'ign.healthy': 'سليم',
      'ign.spec.dwell': 'مواصفة الدوام', 'ign.spec.adv': 'نطاق التقديم', 'ign.spec.gap': 'مواصفة الفجوة',
      'ign.stat.idle': 'دوام التباطؤ', 'ign.stat.load': 'دوام الحمل', 'ign.stat.max': 'أقصى تقديم',
      'ign.read': 'القراءة', 'ign.expected': 'المتوقع', 'ign.result': 'النتيجة',
      'ign.isolate': 'عزل البكرة', 'ign.restore': 'إعادة البكرة', 'ign.isolated': 'معزول',
      'ign.sparking': 'يشرر', 'ign.legend.coil': 'بكرة', 'ign.legend.spark': 'شرارة',
      'ign.legend.pwr': 'شوط القدرة',
      'ign.scopeMode': 'نمط الراسم', 'ign.scopePri': 'تيار الأولي', 'ign.scopeAll': 'كل الأسطوانات',
      'ign.ckpTitle': 'حساسا CKP/CMP', 'ign.ckp': 'CKP', 'ign.cmp': 'CMP', 'ign.reluctor': 'عجلة الترس',
      'ign.inSync': 'متزامن', 'ign.noSync': 'لا مزامنة', 'ign.toothHz': 'تردد الأسنان',
      'ign.pressure': 'ضغط الأسطوانة', 'ign.sparks': 'أحداث الشرر الأخيرة', 'ign.jitter': 'تذبذب',
      'ign.gapMeas': 'الفجوة المقاسة', 'ign.electrode': 'القطب', 'ign.wear': 'التآكل',
      'ign.cond': 'الحالة', 'ign.good': 'جيدة', 'ign.warn': 'متآكلة', 'ign.bad': 'سيئة',
      'ign.priCur': 'تيار الأولي', 'ign.dwellRamp': 'منحدر الدوام', 'ign.collapse': 'انهيار الحقل',
      'ign.coilTemp': 'حرارة البكرة', 'ign.knockSens': 'حساس الطرق', 'ign.knockSensOk': 'يستمع',
      'ign.satTest': 'اختبار التشبع', 'ign.satSpec': 'تيار الدوام ≥ 6A', 'ign.ringing': 'رنين LC',
      'ign.sparkDur': 'مدة الشرارة', 'ign.multi': 'متعدد القنوات',
      'ign.print': 'طباعة التقرير', 'ign.perCoil': 'قراءات كل بكرة', 'ign.sysData': 'بيانات المنظومة',
      'ign.recentSparks': 'أحداث الشرر الأخيرة', 'ign.testLog': 'سجل الفحوصات',
    },
    es: {
      'ign.title': 'Sistema de Encendido', 'ign.subtitle': 'Cámara bobinas COP — simulación en vivo',
      'ign.cyl': 'Cil', 'ign.firing': 'Orden Encendido', 'ign.dwell': 'Tiempo Dwell',
      'ign.advance': 'Avance Encendido', 'ign.knock': 'Retardo Picado', 'ign.misfire': 'Fallos',
      'ign.sync': 'Sync CKP/CMP', 'ign.synced': 'SINCRONIZADO', 'ign.syncBad': 'SIN SYNC',
      'ign.tests': 'Pruebas Encendido', 'ign.dwellTest': 'Prueba Dwell', 'ign.coilTest': 'Test Bobina',
      'ign.secTest': 'Salida Secundario', 'ign.misfireTest': 'Monitor Fallos',
      'ign.log': 'Registro Pruebas', 'ign.engineOff': 'Arranque el motor para ver encendido en vivo',
      'ign.results': 'Datos en Vivo', 'ign.pass': 'PASS', 'ign.fail': 'FAIL',
      'ign.specs': 'Especificaciones', 'ign.balance': 'Equilibrio Bobinas',
      'ign.primaryR': 'R Primario', 'ign.secondaryR': 'R Secundario', 'ign.secKv': 'Secundario kV',
      'ign.sparkGap': 'Distancia Bujía', 'ign.selected': 'Seleccionado', 'ign.dwellDev': 'Desviación dwell',
      'ign.estKv': 'kV est.', 'ign.scope': 'Osciloscopio — Tensión Secundario',
      'ign.hint': 'Pulse bobina o bujía para inspeccionar', 'ign.ohm': 'Ω', 'ign.kv': 'kV',
      'ign.ms': 'ms', 'ign.deg': '°', 'ign.evts': 'eventos', 'ign.coil': 'Bobina',
      'ign.plug': 'Bujía', 'ign.piston': 'Pistón', 'ign.healthy': 'Correcto',
      'ign.spec.dwell': 'Spec dwell', 'ign.spec.adv': 'Rango avance', 'ign.spec.gap': 'Spec gap',
      'ign.stat.idle': 'Dwell ralentí', 'ign.stat.load': 'Dwell carga', 'ign.stat.max': 'Avance máx',
      'ign.read': 'Lectura', 'ign.expected': 'Esperado', 'ign.result': 'Resultado',
      'ign.isolate': 'Aislar bobina', 'ign.restore': 'Restaurar bobina', 'ign.isolated': 'AISLADO',
      'ign.sparking': 'Chispa', 'ign.legend.coil': 'Bobina', 'ign.legend.spark': 'Chispa',
      'ign.legend.pwr': 'Ciclo potencia',
      'ign.scopeMode': 'Modo Osciloscopio', 'ign.scopePri': 'Corriente Primario', 'ign.scopeAll': 'Todos Cilindros',
      'ign.ckpTitle': 'Sensores CKP/CMP', 'ign.ckp': 'CKP', 'ign.cmp': 'CMP', 'ign.reluctor': 'Rueda reluctora',
      'ign.inSync': 'SINCRONIZADO', 'ign.noSync': 'SIN SYNC', 'ign.toothHz': 'freq. dientes',
      'ign.pressure': 'Presión Cilindro', 'ign.sparks': 'Chispas Recientes', 'ign.jitter': 'jitter',
      'ign.gapMeas': 'Gap Medido', 'ign.electrode': 'Electrodo', 'ign.wear': 'Desgaste',
      'ign.cond': 'Estado', 'ign.good': 'Bueno', 'ign.warn': 'Desgastado', 'ign.bad': 'Malo',
      'ign.priCur': 'I Primario', 'ign.dwellRamp': 'Rampa dwell', 'ign.collapse': 'Colapso campo',
      'ign.coilTemp': 'Temp. Bobina', 'ign.knockSens': 'Sensor Picado', 'ign.knockSensOk': 'Escuchando',
      'ign.satTest': 'Test Saturación', 'ign.satSpec': 'I dwell ≥ 6A', 'ign.ringing': 'Oscilación LC',
      'ign.sparkDur': 'Duración chispa', 'ign.multi': 'Multicanal',
      'ign.print': 'Imprimir Informe', 'ign.perCoil': 'Lecturas por Bobina', 'ign.sysData': 'Datos Sistema',
      'ign.recentSparks': 'Chispas Recientes', 'ign.testLog': 'Registro Pruebas',
    },
    fr: {
      'ign.title': 'Système d\'Allumage', 'ign.subtitle': 'Culasse bobines COP — simulation en direct',
      'ign.cyl': 'Cyl', 'ign.firing': 'Ordre Allumage', 'ign.dwell': 'Temps Dwell',
      'ign.advance': 'Avance Allumage', 'ign.knock': 'Retard Détonation', 'ign.misfire': 'Ratés',
      'ign.sync': 'Sync CKP/CMP', 'ign.synced': 'SYNCHRONISÉ', 'ign.syncBad': 'PAS DE SYNC',
      'ign.tests': 'Tests Allumage', 'ign.dwellTest': 'Test Dwell', 'ign.coilTest': 'Test Bobine',
      'ign.secTest': 'Sortie Secondaire', 'ign.misfireTest': 'Moniteur Ratés',
      'ign.log': 'Journal Tests', 'ign.engineOff': 'Démarrez le moteur pour voir l\'allumage en direct',
      'ign.results': 'Données Directes', 'ign.pass': 'PASS', 'ign.fail': 'FAIL',
      'ign.specs': 'Spécifications', 'ign.balance': 'Équilibre Bobines',
      'ign.primaryR': 'R Primaire', 'ign.secondaryR': 'R Secondaire', 'ign.secKv': 'Secondaire kV',
      'ign.sparkGap': 'Écart Bougie', 'ign.selected': 'Sélectionné', 'ign.dwellDev': 'Écart dwell',
      'ign.estKv': 'kV est.', 'ign.scope': 'Oscilloscope — Tension Secondaire',
      'ign.hint': 'Cliquez bobine ou bougie pour inspecter', 'ign.ohm': 'Ω', 'ign.kv': 'kV',
      'ign.ms': 'ms', 'ign.deg': '°', 'ign.evts': 'événements', 'ign.coil': 'Bobine',
      'ign.plug': 'Bougie', 'ign.piston': 'Piston', 'ign.healthy': 'Bon',
      'ign.spec.dwell': 'Spec dwell', 'ign.spec.adv': 'Plage avance', 'ign.spec.gap': 'Spec écart',
      'ign.stat.idle': 'Dwell ralenti', 'ign.stat.load': 'Dwell charge', 'ign.stat.max': 'Avance max',
      'ign.read': 'Lecture', 'ign.expected': 'Attendu', 'ign.result': 'Résultat',
      'ign.isolate': 'Isoler bobine', 'ign.restore': 'Restaurer bobine', 'ign.isolated': 'ISOLÉ',
      'ign.sparking': 'Étincelle', 'ign.legend.coil': 'Bobine', 'ign.legend.spark': 'Étincelle',
      'ign.legend.pwr': 'Temps puissance',
      'ign.scopeMode': 'Mode Oscilloscope', 'ign.scopePri': 'Courant Primaire', 'ign.scopeAll': 'Tous Cylindres',
      'ign.ckpTitle': 'Capteurs CKP/CMP', 'ign.ckp': 'CKP', 'ign.cmp': 'CMP', 'ign.reluctor': 'Couronne reluctante',
      'ign.inSync': 'EN SYNC', 'ign.noSync': 'PAS DE SYNC', 'ign.toothHz': 'freq. dents',
      'ign.pressure': 'Pression Cylindre', 'ign.sparks': 'Étincelles Récentes', 'ign.jitter': 'gigue',
      'ign.gapMeas': 'Écart Mesuré', 'ign.electrode': 'Électrode', 'ign.wear': 'Usure',
      'ign.cond': 'État', 'ign.good': 'Bon', 'ign.warn': 'Usé', 'ign.bad': 'Mauvais',
      'ign.priCur': 'I Primaire', 'ign.dwellRamp': 'Rampe dwell', 'ign.collapse': 'Effondrement champ',
      'ign.coilTemp': 'Temp. Bobine', 'ign.knockSens': 'Capteur cliquetis', 'ign.knockSensOk': 'À l\'écoute',
      'ign.satTest': 'Test Saturation', 'ign.satSpec': 'I dwell ≥ 6A', 'ign.ringing': 'Oscillation LC',
      'ign.sparkDur': 'Durée étincelle', 'ign.multi': 'Multicanal',
      'ign.print': 'Imprimer Rapport', 'ign.perCoil': 'Relevés par Bobine', 'ign.sysData': 'Données Système',
      'ign.recentSparks': 'Étincelles Récentes', 'ign.testLog': 'Journal Tests',
    },
  };
  Object.keys(IGN_I18N).forEach(l => Object.assign(I18N[l] || (I18N[l] = {}), IGN_I18N[l]));

  const CYLS = 4;
  const ORDER = [0, 2, 3, 1];            // firing order 1-3-4-2
  const CX = [215, 415, 615, 815];       // cylinder centre lines
  const PRI_R = [1.42, 1.55, 1.38, 1.61]; // primary winding Ω
  const SEC_R = [7.8, 8.4, 7.2, 8.9];     // secondary winding kΩ
  const EST_KV = [28.4, 31.2, 27.8, 30.5]; // estimated secondary output
  const DWELL_DEV = [0.3, -0.7, 1.1, -0.4]; // per-coil dwell deviation ms
  const GAP = 0.8;                        // plug gap mm
  const GAP_WEAR = [0.06, -0.04, 0.11, 0.02]; // per-plug gap deviation mm
  const COIL_TEMP0 = [62, 58, 66, 60];    // resting coil temp °C
  const mod = (a, n) => ((a % n) + n) % n;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const firingPos = c => ORDER.indexOf(c);          // 0..3 → spark 180° apart
  const sparkAngle = c => firingPos(c) * 180;       // crank angle of TDC-power event

  function page_ignition(root) {
    const wrap = el('div');
    wrap.className = 'ign-page';
    wrap.innerHTML = `
      <div class="ign-head">
        <div>
          <h2 class="ign-title"><span class="ico">⚡</span> ${t('ign.title')}</h2>
          <div class="muted ign-sub">${t('ign.subtitle')}</div>
        </div>
        <div class="ign-tools">
          <button type="button" class="btn sm" id="ignDwell">${t('ign.dwellTest')}</button>
          <button type="button" class="btn sm" id="ignCoil">${t('ign.coilTest')}</button>
          <button type="button" class="btn sm" id="ignSec">${t('ign.secTest')}</button>
          <button type="button" class="btn sm" id="ignMis">${t('ign.misfireTest')}</button>
          <button type="button" class="btn sm" id="ignSat">${t('ign.satTest')}</button>
          <button type="button" class="btn sm" id="ignPrint">🖨 ${t('ign.print')}</button>
        </div>
      </div>
      <div class="ign-grid">
        <div class="ign-main">
          <div class="card ign-stage-card">
            <div class="ign-stage-top">
              <div class="ign-legend">
                <span><i style="background:#f5b942"></i>${t('ign.legend.coil')}</span>
                <span><i style="background:#fb7185"></i>${t('ign.legend.spark')}</span>
                <span><i style="background:#34d399"></i>${t('ign.legend.pwr')}</span>
              </div>
              <div id="ignPhaseChip" class="ign-phase-chip">—</div>
            </div>
            <svg id="ignSvg" viewBox="0 0 960 470" role="img" aria-label="${esc(t('ign.title'))}"></svg>
          </div>
          <div class="card ign-detail" id="ignSelCard"></div>
        </div>
        <div class="ign-side">
          <div class="card" id="ignLive"></div>
          <div class="card mt" id="ignCkpCard">
            <h3 class="ign-h3">🛞 <span>${t('ign.ckpTitle')}</span></h3>
            <svg id="ignCkpSvg" viewBox="0 0 300 96" class="ign-ckp-svg"></svg>
            <div class="muted ign-scope-read" id="ignCkpRead">—</div>
          </div>
          <div class="card mt" id="ignScopeCard">
            <h3 class="ign-h3">📈 <span id="ignScopeTitle">${t('ign.scope')}</span>
              <select id="ignScopeMode" class="input ign-scope-mode">
                <option value="sec">${t('ign.scope')}</option>
                <option value="pri">${t('ign.scopePri')}</option>
                <option value="all">${t('ign.scopeAll')}</option>
              </select>
            </h3>
            <canvas id="ignScope" width="620" height="132"></canvas>
            <div class="muted ign-scope-read" id="ignScopeRead">—</div>
          </div>
          <div class="card mt" id="ignPressCard">
            <h3 class="ign-h3">📉 <span id="ignPressTitle">${t('ign.pressure')} — CYL 1</span></h3>
            <canvas id="ignPress" width="620" height="88"></canvas>
          </div>
          <div class="card mt" id="ignBal"></div>
          <div class="card mt" id="ignSpecs"></div>
          <div class="card mt" id="ignLogCard">
            <h3 class="ign-h3">🧪 ${t('ign.log')}</h3>
            <div id="ignLog" class="mono ign-log">—</div>
          </div>
        </div>
      </div>`;
    root.appendChild(wrap);

    const svg = wrap.querySelector('#ignSvg');
    const NS = 'http://www.w3.org/2000/svg';
    const S = (tag, attrs, parent) => {
      const n = document.createElementNS(NS, tag);
      for (const k in attrs) n.setAttribute(k, attrs[k]);
      (parent || svg).appendChild(n); return n;
    };
    const TXT = (x, y, str, cls, parent) => {
      const n = S('text', { x, y, class: cls || '', 'text-anchor': 'middle' }, parent);
      n.textContent = str; return n;
    };

    /* ---------- static scene ---------- */
    TXT(480, 26, `${t('ign.firing')}: 1 → 3 → 4 → 2`, 'ign-small', svg);

    /* coil rail */
    S('rect', { x: 60, y: 42, width: 840, height: 16, rx: 5, fill: '#151b20', stroke: '#2a343b', 'stroke-width': 1 }, svg);
    TXT(480, 78, 'COIL RAIL — COP', 'ign-small', svg);

    /* per-cylinder: coil pack + wire + plug + cylinder + piston */
    const units = [];
    for (let c = 0; c < CYLS; c++) {
      const x = CX[c];
      const g = S('g', { class: 'ign-unit', 'data-cyl': c, tabindex: '0', role: 'button' }, svg);
      /* coil pack */
      S('rect', { x: x - 52, y: 88, width: 104, height: 56, rx: 9, fill: '#1b242b', stroke: '#3a4750', 'stroke-width': 1.6, class: 'ign-coil-body' }, g);
      S('rect', { x: x - 52, y: 88, width: 104, height: 56, rx: 9, fill: 'none', stroke: 'var(--accent)', 'stroke-width': 2, class: 'ign-sel', opacity: 0 }, g);
      S('rect', { x: x - 40, y: 98, width: 80, height: 8, rx: 3, fill: '#2a343b' }, g);
      S('rect', { x: x - 40, y: 112, width: 80, height: 8, rx: 3, fill: '#2a343b' }, g);
      TXT(x, 128, `C${c + 1}`, 'ign-cyl-tag', g);
      /* primary terminals */
      S('rect', { x: x - 14, y: 146, width: 10, height: 12, fill: '#f5b942' }, g);
      S('rect', { x: x + 4, y: 146, width: 10, height: 12, fill: '#7dd3fc' }, g);
      /* high-tension wire */
      S('path', { d: `M${x + 60} 144 C ${x + 95} 200, ${x + 95} 240, ${x + 30} 292`, fill: 'none', stroke: '#1d252a', 'stroke-width': 7, 'stroke-linecap': 'round', class: 'ign-wire' }, g);
      S('path', { d: `M${x + 60} 144 C ${x + 95} 200, ${x + 95} 240, ${x + 30} 292`, fill: 'none', stroke: '#3a4750', 'stroke-width': 4, 'stroke-linecap': 'round' }, g);
      /* plug */
      S('rect', { x: x + 22, y: 286, width: 16, height: 30, rx: 3, fill: '#c8d2d8', stroke: '#8a979e', 'stroke-width': 1, class: 'ign-plug-body' }, g);
      S('line', { x1: x + 30, y1: 316, x2: x + 30, y2: 330, stroke: '#e8eef0', 'stroke-width': 3, 'stroke-linecap': 'round' }, g);
      /* gap spark arc (hidden unless firing) */
      const arc = S('path', { d: `M${x + 26} 330 L${x + 30} 342 L${x + 34} 330`, fill: 'none', stroke: '#fb7185', 'stroke-width': 2.4, class: 'ign-arc', opacity: 0, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g);
      /* cylinder block */
      S('rect', { x: x - 78, y: 344, width: 156, height: 118, rx: 10, fill: '#141a1f', stroke: '#2a343b', 'stroke-width': 1.5, class: 'ign-cyl-block' }, g);
      /* bore highlight */
      S('rect', { x: x - 34, y: 350, width: 68, height: 108, rx: 6, fill: '#0d1216', stroke: '#1f2a31', 'stroke-width': 1 }, g);
      /* piston */
      const piston = S('rect', { x: x - 30, y: 440, width: 60, height: 18, rx: 3, fill: '#3a4750', stroke: '#55636c', 'stroke-width': 1, class: 'ign-piston' }, g);
      S('line', { x1: x - 22, y1: 444, x2: x + 22, y2: 444, stroke: '#55636c', 'stroke-width': 1.4 }, g);
      S('line', { x1: x - 22, y1: 452, x2: x + 22, y2: 452, stroke: '#55636c', 'stroke-width': 1.4 }, g);
      /* stroke label */
      const stroke = TXT(x, 420, '', 'ign-stroke', g);
      /* misfire flash ring */
      S('rect', { x: x - 52, y: 88, width: 104, height: 56, rx: 9, fill: 'none', stroke: '#ef4444', 'stroke-width': 2.5, class: 'ign-misfire-ring', opacity: 0 }, g);
      units.push({ g, c, arc, piston, stroke, x });
      g.addEventListener('click', () => selectCyl(c));
      g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectCyl(c); } });
    }

    /* ---------- CKP/CMP sensor visualisation ---------- */
    const ckpSvg = wrap.querySelector('#ignCkpSvg');
    const ckpNS = 'http://www.w3.org/2000/svg';
    const mk = (tag, attrs, parent) => {
      const n = document.createElementNS(ckpNS, tag);
      for (const k in attrs) n.setAttribute(k, attrs[k]);
      (parent || ckpSvg).appendChild(n); return n;
    };
    mk('text', { x: 75, y: 14, 'text-anchor': 'middle', 'font-size': 9, fill: '#9fb0ba', 'font-family': 'monospace' }, ckpSvg).textContent = 'CKP';
    mk('text', { x: 218, y: 14, 'text-anchor': 'middle', 'font-size': 9, fill: '#9fb0ba', 'font-family': 'monospace' }, ckpSvg).textContent = 'CMP';
    /* CKP pickup */
    mk('rect', { x: 68, y: 18, width: 14, height: 12, rx: 2, fill: '#3a4750', stroke: '#55636c' }, ckpSvg);
    /* reluctor wheel group (rotates with crank) */
    const ckpWheel = mk('g', {}, ckpSvg);
    for (let i = 0; i < 36; i++) {
      const a = i * 10 * Math.PI / 180;
      mk('line', {
        x1: 75 + Math.cos(a) * 30, y1: 52 + Math.sin(a) * 30,
        x2: 75 + Math.cos(a) * 37, y2: 52 + Math.sin(a) * 37,
        stroke: '#55636c', 'stroke-width': 3,
      }, ckpWheel);
    }
    mk('circle', { cx: 75, cy: 52, r: 30, fill: 'none', stroke: '#3a4750', 'stroke-width': 4 }, ckpWheel);
    mk('circle', { cx: 75, cy: 52, r: 6, fill: '#f5b942' }, ckpWheel);
    mk('circle', { cx: 75, cy: 52, r: 26, fill: 'none', stroke: '#55636c', 'stroke-width': 1, 'stroke-dasharray': '4 3' }, ckpWheel);
    /* CMP pickup + cam (half crank speed) */
    mk('rect', { x: 211, y: 18, width: 14, height: 12, rx: 2, fill: '#3a4750', stroke: '#55636c' }, ckpSvg);
    const cmpWheel = mk('g', {}, ckpSvg);
    mk('ellipse', { cx: 218, cy: 50, rx: 12, ry: 22, fill: 'none', stroke: '#55636c', 'stroke-width': 4 }, cmpWheel);
    mk('ellipse', { cx: 218, cy: 28, rx: 12, ry: 8, fill: '#34d399', opacity: .8 }, cmpWheel);
    mk('circle', { cx: 218, cy: 50, r: 5, fill: '#7dd3fc' }, cmpWheel);
    /* status line */
    const ckpSyncTxt = mk('text', { x: 150, y: 90, 'text-anchor': 'middle', 'font-size': 10, 'font-weight': 800, 'font-family': 'monospace' }, ckpSvg);
    mk('line', { x1: 140, y1: 76, x2: 160, y2: 76, stroke: '#2a343b' }, ckpSvg);

    /* ---------- state ---------- */
    let angle = 0;               // 0..720 crank degrees
    let sel = 0;                 // selected cylinder
    let curS = null;
    let logLines = [];
    const isolated = new Set();
    const coilTemp = [...COIL_TEMP0];  // live coil temps °C
    const sparkLog = [];               // recent spark events
    let scopeMode = 'sec';
    const sparkMarks = [false, false, false, false]; // spark edge detect

    /* ---------- selection detail card ---------- */
    function selectCyl(c) {
      sel = c;
      svg.querySelectorAll('.ign-unit').forEach(u => u.classList.toggle('sel', +u.dataset.cyl === c));
      wrap.querySelector('#ignScopeTitle').textContent = `${t('ign.scope')} — CYL ${c + 1}`;
      const pt = wrap.querySelector('#ignPressTitle');
      if (pt) pt.textContent = `${t('ign.pressure')} — CYL ${c + 1}`;
      renderSel(curS || { engineOn: false, rpm: 0 });
      drawScope();
      drawPressure();
    }
    function renderSel(s) {
      const c = sel;
      const dwell = s.engineOn ? s.coilDwellMs + DWELL_DEV[c] : 0;
      const kv = s.engineOn ? EST_KV[c] * (0.9 + s.loadPct / 500) : 0;
      const prim = PRI_R[c], sec = SEC_R[c];
      const gap = GAP + GAP_WEAR[c];
      const wearPct = clamp(Math.abs(gap - GAP) / 0.15 * 100 + 15, 0, 100);
      const wearKey = wearPct > 66 ? 'ign.bad' : wearPct > 33 ? 'ign.warn' : 'ign.good';
      const sparkDur = s.engineOn ? (0.8 + kv / 60).toFixed(2) : '—';
      wrap.querySelector('#ignSelCard').innerHTML = `
        <h3 class="ign-h3">${t('ign.coil')} ${c + 1} · ${t('ign.plug')} ${c + 1}</h3>
        <div class="ign-anat">
          <svg viewBox="0 0 120 150" class="ign-anat-svg">
            <rect x="20" y="8" width="80" height="44" rx="8" fill="#1b242b" stroke="#3a4750" stroke-width="1.6"/>
            <rect x="32" y="16" width="56" height="6" rx="3" fill="#2a343b"/>
            <rect x="32" y="26" width="56" height="6" rx="3" fill="#2a343b"/>
            <text x="60" y="42" text-anchor="middle" font-size="9" fill="#9fb0ba" font-family="monospace">COP ${c + 1}</text>
            <rect x="55" y="52" width="10" height="14" fill="#f5b942"/>
            <path d="M60 66 C 82 84, 82 100, 60 116" fill="none" stroke="#3a4750" stroke-width="5" stroke-linecap="round"/>
            <rect x="52" y="110" width="16" height="26" rx="3" fill="#c8d2d8" stroke="#8a979e"/>
            <line x1="60" y1="136" x2="60" y2="144" stroke="#e8eef0" stroke-width="3"/>
            <circle cx="60" cy="72" r="7" fill="none" stroke="#fb7185" stroke-width="1.6" class="ign-anat-ring"/>
          </svg>
          <div class="ign-read-grid">
            <div><span class="muted">${t('ign.dwell')}</span><b>${s.engineOn ? dwell.toFixed(2) + ' ' + t('ign.ms') : '—'}</b></div>
            <div><span class="muted">${t('ign.secKv')}</span><b>${s.engineOn ? kv.toFixed(1) + ' ' + t('ign.kv') : '—'}</b></div>
            <div><span class="muted">${t('ign.primaryR')}</span><b>${prim.toFixed(2)} ${t('ign.ohm')}</b></div>
            <div><span class="muted">${t('ign.secondaryR')}</span><b>${(sec / 1000).toFixed(1)} k${t('ign.ohm')}</b></div>
            <div><span class="muted">${t('ign.gapMeas')}</span><b>${gap.toFixed(2)} mm</b></div>
            <div><span class="muted">${t('ign.electrode')} ${t('ign.wear')}</span><b style="color:${wearPct>66?'var(--red)':wearPct>33?'#fbbf24':'#34d399'}">${wearPct.toFixed(0)}% · ${t(wearKey)}</b></div>
            <div><span class="muted">${t('ign.coilTemp')}</span><b>${coilTemp[c].toFixed(0)} °C</b></div>
            <div><span class="muted">${t('ign.sparkDur')}</span><b>${sparkDur}${s.engineOn ? ' ms' : ''}</b></div>
            <div><span class="muted">${t('ign.firing')}</span><b>1 → 3 → 4 → 2</b></div>
            <div><span class="muted">${t('ign.knockSens')}</span><b>${s.engineOn ? (s.knockRetard > 0 ? '⚠ ' + s.knockRetard + '°' : '✓ ' + t('ign.knockSensOk')) : '—'}</b></div>
          </div>
        </div>
        <div class="ign-sel-actions">
          <button type="button" class="btn sm" id="ignIsoBtn">${isolated.has(sel) ? t('ign.restore') : t('ign.isolate')}</button>
          <span class="muted">${isolated.has(sel) ? '⚠ ' + t('ign.isolated') : ''}</span>
        </div>`;
      wrap.querySelector('#ignIsoBtn').onclick = () => {
        isolated.has(sel) ? isolated.delete(sel) : isolated.add(sel);
        svg.querySelectorAll('.ign-unit').forEach(u => u.classList.toggle('isolated', isolated.has(+u.dataset.cyl)));
        renderSel(curS || { engineOn: false, rpm: 0 });
      };
    }

    /* ---------- live card ---------- */
    function renderLive(s) {
      const spark = s.engineOn && s.cmpSync !== false;
      const cells = [
        [t('ign.results'), spark ? '⚡ LIVE' : t('ign.engineOff'), ''],
        ['RPM', s.engineOn ? Math.round(s.rpm).toLocaleString() : '—', ''],
        [t('ign.dwell'), s.engineOn ? s.coilDwellMs.toFixed(2) + ' ' + t('ign.ms') : '—', ''],
        [t('ign.advance'), s.engineOn ? s.sparkAdvDeg + ' ' + t('ign.deg') : '—', ''],
        [t('ign.knock'), s.engineOn ? (s.knockRetard > 0 ? '−' + s.knockRetard + '°' : '0°') : '—',
          s.knockRetard > 2 ? 'bad' : ''],
        [t('ign.misfire'), s.engineOn ? s.misfireCount + ' ' + t('ign.evts') : '—',
          s.misfireCount > 0 ? 'warn' : ''],
        [t('ign.sync'), s.engineOn ? (s.cmpSync ? `✓ ${t('ign.synced')}` : `✗ ${t('ign.syncBad')}`) : '—',
          s.engineOn && !s.cmpSync ? 'bad' : 'ok'],
        ['V', s.volt.toFixed(2) + ' V', s.volt < 12 || s.volt > 15 ? 'bad' : ''],
      ];
      wrap.querySelector('#ignLive').innerHTML =
        `<h3 class="ign-h3">📊 ${cells[0][0]}</h3><div class="ign-live-grid">` +
        cells.slice(1).map(c =>
          `<div class="ign-live-cell ${c[2]}"><span class="muted">${c[0]}</span><b>${c[1]}</b></div>`).join('') +
        `</div>` +
        `<div class="ign-sparklog"><div class="muted ign-sparklog-h">⚡ ${t('ign.sparks')}</div>` +
        (sparkLog.length ? sparkLog.map(e =>
          `<div class="ign-sparklog-row"><b>C${e.c + 1}</b><span>${e.kv.toFixed(0)} kV · ${t('ign.jitter')} ±${e.jit.toFixed(2)}°</span><span class="muted">${new Date(e.t).toLocaleTimeString()}</span></div>`).join('')
          : `<div class="muted">—</div>`) + `</div>`;
    }

    /* ---------- coil balance ---------- */
    function renderBal(s) {
      const maxD = 1.6;
      const rows = Array.from({ length: CYLS }, (_, c) => {
        const dev = s.engineOn ? DWELL_DEV[c] : 0;
        const kv = s.engineOn ? EST_KV[c] : 0;
        const pct = s.engineOn ? clamp(Math.abs(dev) / maxD * 100, 0, 100) : 0;
        const col = isolated.has(c) ? '#ef4444' : Math.abs(dev) > 0.9 ? '#fbbf24' : '#34d399';
        return `<div class="ign-bal-row ${isolated.has(c) ? 'iso' : ''}" data-c="${c}" style="cursor:pointer">
          <span class="ign-bal-name">${t('ign.coil')} ${c + 1}</span>
          <div class="ign-bal-bar"><i style="width:${pct}%;background:${col}"></i></div>
          <span class="ign-bal-val">${s.engineOn ? (dev >= 0 ? '+' : '') + dev.toFixed(1) + ' ms · ' + kv.toFixed(0) + ' kV' : '—'}</span>
        </div>`;
      }).join('');
      wrap.querySelector('#ignBal').innerHTML =
        `<h3 class="ign-h3">⚖ ${t('ign.balance')}</h3>${rows}`;
      wrap.querySelectorAll('.ign-bal-row').forEach(r =>
        r.addEventListener('click', () => selectCyl(+r.dataset.c)));
    }

    /* ---------- specs ---------- */
    function renderSpecs() {
      const rows = [
        [t('ign.primaryR'), PRI_R.map(r => r.toFixed(2)).join(' / ') + ' ' + t('ign.ohm')],
        [t('ign.secondaryR'), SEC_R.map(r => (r / 1000).toFixed(1)).join(' / ') + ' k' + t('ign.ohm')],
        [t('ign.secKv'), EST_KV.map(k => k.toFixed(0)).join(' / ') + ' ' + t('ign.kv')],
        [t('ign.sparkGap'), GAP.toFixed(1) + ' mm'],
        [t('ign.spec.dwell'), '1.6 – 4.4 ' + t('ign.ms')],
        [t('ign.spec.adv'), '8 – 38 ' + t('ign.deg')],
        [t('ign.spec.gap'), '0.6 – 1.0 mm'],
      ];
      wrap.querySelector('#ignSpecs').innerHTML =
        `<h3 class="ign-h3">📋 ${t('ign.specs')}</h3>` +
        rows.map(r => `<div class="ign-spec-row"><span class="muted">${r[0]}</span><b class="mono">${r[1]}</b></div>`).join('');
    }

    /* ---------- oscilloscope (sec / pri / all) ---------- */
    const scopeCv = wrap.querySelector('#ignScope');
    const sctx = scopeCv.getContext('2d');
    const pressCv = wrap.querySelector('#ignPress');
    const pctx = pressCv ? pressCv.getContext('2d') : null;

    /* crank-angle → secondary voltage (kV) with LC ringing after spark */
    function secKvAt(c, a, s) {
      if (!s || !s.engineOn) return s ? s.volt || 0 : 0;
      const pos = sparkAngle(c);
      let d = mod(a - s.sparkAdvDeg - pos + 720, 720);
      if (d > 360) d -= 720;
      const dwellDeg = (s.coilDwellMs / 1000) * s.rpm * 6;
      if (d < -dwellDeg || d >= 8) return s.volt || 13.8;
      if (d < 0) return 13 + 2 * (1 - (-d) / Math.max(1, dwellDeg));      // slow rise on secondary
      if (d < 0.18) return EST_KV[c] * (0.85 + s.loadPct / 400);          // main spike
      // LC ringing — decaying ~15 kHz oscillation around 0
      const rd = d - 0.18;
      const amp = EST_KV[c] * 0.55 * Math.exp(-2.6 * rd);
      return amp * Math.sin(2 * Math.PI * 14 * rd);
    }

    /* crank-angle → primary current (A) */
    function priAt(c, a, s) {
      if (!s || !s.engineOn) return 0;
      const pos = sparkAngle(c);
      let d = mod(a - s.sparkAdvDeg - pos + 720, 720);
      if (d > 360) d -= 720;
      const dwellDeg = Math.max(1, (s.coilDwellMs / 1000) * s.rpm * 6);
      if (d < -dwellDeg || d >= 0) return d >= 0 ? 0 : 0;
      const frac = (d + dwellDeg) / dwellDeg;              // 0→1 through dwell
      const imax = (s.volt || 13.8) / (PRI_R[c] + 0.6);    // ~7A
      return imax * (1 - Math.exp(-3.2 * frac));
    }

    function drawScope() {
      const W = scopeCv.width, H = scopeCv.height;
      sctx.clearRect(0, 0, W, H);
      sctx.fillStyle = '#0d1216'; sctx.fillRect(0, 0, W, H);
      sctx.strokeStyle = '#1f2a31'; sctx.lineWidth = 1;
      for (let g = 0; g <= 4; g++) {
        const y = H - 14 - g * (H - 26) / 4;
        sctx.beginPath(); sctx.moveTo(0, y); sctx.lineTo(W, y); sctx.stroke();
      }
      const s = curS;
      const c = sel;
      const mode = scopeMode;

      if (mode === 'all') {
        /* whole 720° cycle — all four coils, firing order colours */
        const COLS = ['#fb7185', '#f5b942', '#34d399', '#7dd3fc'];
        const maxKv = 40;
        for (let cc = 0; cc < CYLS; cc++) {
          sctx.strokeStyle = COLS[cc]; sctx.lineWidth = 1.5; sctx.beginPath();
          for (let x = 0; x < W; x++) {
            const a = (x / W) * 720;
            const v = secKvAt(cc, a, s);
            const y = H / 2 - clamp(v / maxKv, -1, 1) * (H / 2 - 10);
            x === 0 ? sctx.moveTo(x, y) : sctx.lineTo(x, y);
          }
          sctx.stroke();
        }
        /* order labels under trace */
        sctx.fillStyle = '#9fb0ba'; sctx.font = '9px monospace'; sctx.textAlign = 'center';
        ORDER.forEach((cc, i) => {
          const x = ((sparkAngle(cc) % 720) / 720) * W;
          sctx.fillText('C' + (cc + 1), x, H - 2);
        });
        wrap.querySelector('#ignScopeRead').textContent = s && s.engineOn
          ? `${t('ign.multi')} · ${t('ign.firing')}: 1→3→4→2 · ${Math.round(s.rpm)} rpm`
          : t('ign.engineOff');
        return;
      }

      if (mode === 'pri') {
        /* primary current — dwell ramp then instant collapse at spark */
        sctx.strokeStyle = '#f5b942'; sctx.lineWidth = 1.8; sctx.beginPath();
        const maxA = 10;
        let liveA = 0;
        for (let x = 0; x < W; x++) {
          const a = angle + (x / W - 0.5) * 40;
          const v = priAt(c, a, s);
          const y = H - 12 - clamp(v / maxA, 0, 1) * (H - 24);
          x === 0 ? sctx.moveTo(x, y) : sctx.lineTo(x, y);
          if (x === W - 1) liveA = v;
        }
        sctx.stroke();
        /* spark marker */
        const pos = sparkAngle(c);
        let dm = mod(angle - (s ? s.sparkAdvDeg : 0) - pos + 720, 720);
        if (dm > 360) dm -= 720;
        const mx = (dm / 40 + 0.5) * W;
        if (mx > -20 && mx < W + 20) {
          sctx.strokeStyle = '#fb7185'; sctx.setLineDash([3, 3]);
          sctx.beginPath(); sctx.moveTo(mx, 4); sctx.lineTo(mx, H - 4); sctx.stroke();
          sctx.setLineDash([]);
        }
        wrap.querySelector('#ignScopeRead').textContent = s && s.engineOn
          ? `CYL ${c + 1} · ${t('ign.priCur')} ${liveA.toFixed(1)} A · ${t('ign.dwellRamp')} → ${t('ign.collapse')}`
          : t('ign.engineOff');
        return;
      }

      /* default: secondary kV with ringing */
      sctx.strokeStyle = '#fb7185'; sctx.lineWidth = 1.8; sctx.beginPath();
      const maxKv = 40;
      const midY = H / 2;
      let liveV = 0;
      for (let x = 0; x < W; x++) {
        const a = angle + (x / W - 0.5) * 40;
        const v = secKvAt(c, a, s);
        const y = midY - clamp(v / maxKv, -1.2, 1.2) * (H / 2 - 8);
        x === 0 ? sctx.moveTo(x, y) : sctx.lineTo(x, y);
        if (x === W - 1) liveV = v;
      }
      sctx.stroke();
      sctx.strokeStyle = '#2a343b'; sctx.setLineDash([2, 4]);
      sctx.beginPath(); sctx.moveTo(0, midY); sctx.lineTo(W, midY); sctx.stroke();
      sctx.setLineDash([]);
      const pos = sparkAngle(c);
      let dm = mod(angle - (s ? s.sparkAdvDeg : 0) - pos + 720, 720);
      if (dm > 360) dm -= 720;
      const mx = (dm / 40 + 0.5) * W;
      if (mx > -20 && mx < W + 20) {
        sctx.strokeStyle = '#f5b942'; sctx.setLineDash([3, 3]);
        sctx.beginPath(); sctx.moveTo(mx, 4); sctx.lineTo(mx, H - 4); sctx.stroke();
        sctx.setLineDash([]);
      }
      wrap.querySelector('#ignScopeRead').textContent = s && s.engineOn
        ? `CYL ${c + 1} · ${t('ign.dwell')} ${(s.coilDwellMs + DWELL_DEV[c]).toFixed(2)}${t('ign.ms')} · ${t('ign.advance')} ${s.sparkAdvDeg}${t('ign.deg')} · ${liveV.toFixed(1)} kV · ${t('ign.ringing')}`
        : t('ign.engineOff');
    }

    /* ---------- cylinder pressure trace (selected cyl) ---------- */
    function drawPressure() {
      if (!pctx) return;
      const W = pressCv.width, H = pressCv.height;
      pctx.clearRect(0, 0, W, H);
      pctx.fillStyle = '#0d1216'; pctx.fillRect(0, 0, W, H);
      const s = curS;
      const c = sel;
      /* pressure model vs crank angle for this cylinder's cycle */
      const sparkPos = sparkAngle(c);
      pctx.strokeStyle = '#38bdf8'; pctx.lineWidth = 1.6; pctx.beginPath();
      const maxBar = 55;
      for (let x = 0; x < W; x++) {
        const a = mod(angle - sparkPos + x / W * 720, 720); // local cycle, 0 at spark
        let p = 1; // exhaust/intake ~atmospheric
        if (a < 180) p = 1 + 4 * (a / 180);                    // compression rise
        else if (a < 190) p = 5 + (a - 180) / 10 * 40;         // power spike after spark
        else p = Math.max(1.2, 45 * Math.exp(-(a - 190) / 60)); // expansion decay
        const y = H - 10 - clamp(p / maxBar, 0, 1) * (H - 20);
        x === 0 ? pctx.moveTo(x, y) : pctx.lineTo(x, y);
      }
      pctx.stroke();
      /* spark marker at local 0 */
      const sx = ((mod(angle - sparkPos + 720, 720)) / 720) * W;
      pctx.strokeStyle = '#f5b942'; pctx.setLineDash([3, 3]);
      pctx.beginPath(); pctx.moveTo(sx, 4); pctx.lineTo(sx, H - 4); pctx.stroke();
      pctx.setLineDash([]);
    }

    /* ---------- tests ---------- */
    function log(msg, ok) {
      logLines.unshift({ t: new Date().toLocaleTimeString(), msg, ok });
      if (logLines.length > 12) logLines.pop();
      wrap.querySelector('#ignLog').innerHTML = logLines.map(l =>
        `<div class="${l.ok === true ? 'lg-ok' : l.ok === false ? 'lg-bad' : ''}">[${l.t}] ${esc(l.msg)}</div>`).join('');
    }
    function testRows(title, rows) {
      log(`▸ ${title}`, null);
      let allOk = true;
      rows.forEach(r => { if (!r.ok) allOk = false; log(`  ${r.ok ? '✓' : '✗'} ${r.txt}`, r.ok); });
      log(allOk ? `  → ${t('ign.pass')}` : `  → ${t('ign.fail')}`, allOk);
      return allOk;
    }
    wrap.querySelector('#ignDwell').onclick = () => {
      const s = BF.sim.snapshot();
      const rows = Array.from({ length: CYLS }, (_, c) => {
        const d = s.coilDwellMs + DWELL_DEV[c];
        const ok = d >= 1.6 && d <= 4.4;
        return { ok, txt: `${t('ign.coil')} ${c + 1}: ${d.toFixed(2)}${t('ign.ms')} ${t('ign.read')} / ${t('ign.expected')} 1.6–4.4` };
      });
      testRows(t('ign.dwellTest'), rows);
    };
    wrap.querySelector('#ignCoil').onclick = () => {
      const rows = PRI_R.map((r, c) => {
        const ok = r >= 1.0 && r <= 2.0;
        return { ok, txt: `${t('ign.coil')} ${c + 1}: ${t('ign.primaryR')} ${r.toFixed(2)}${t('ign.ohm')} / ${t('ign.secondaryR')} ${(SEC_R[c] / 1000).toFixed(1)}k${t('ign.ohm')}` };
      });
      testRows(t('ign.coilTest'), rows);
    };
    wrap.querySelector('#ignSec').onclick = () => {
      const s = BF.sim.snapshot();
      const rows = EST_KV.map((k, c) => {
        const kv = s.engineOn ? k * (0.9 + s.loadPct / 500) : k;
        const ok = kv >= 24;
        return { ok, txt: `${t('ign.coil')} ${c + 1}: ${kv.toFixed(1)} ${t('ign.kv')} ${t('ign.read')}` };
      });
      testRows(t('ign.secTest'), rows);
    };
    wrap.querySelector('#ignMis').onclick = () => {
      const s = BF.sim.snapshot();
      const total = s.engineOn ? s.misfireCount : 0;
      testRows(t('ign.misfireTest'), [
        { ok: total === 0, txt: `${t('ign.misfire')}: ${total} ${t('ign.evts')}` },
        { ok: s.cmpSync !== false, txt: `CKP/CMP: ${s.cmpSync ? t('ign.synced') : t('ign.syncBad')}` },
      ]);
    };
    wrap.querySelector('#ignSat').onclick = () => {
      const s = BF.sim.snapshot();
      const rows = Array.from({ length: CYLS }, (_, c) => {
        const i = (s.volt || 13.8) / (PRI_R[c] + 0.6);
        const ok = i >= 6.0 && i <= 9.5;
        return { ok, txt: `${t('ign.coil')} ${c + 1}: I=${i.toFixed(1)} A ${t('ign.read')} / ${t('ign.expected')} ${t('ign.satSpec')}` };
      });
      testRows(t('ign.satTest'), rows);
    };
    wrap.querySelector('#ignScopeMode').addEventListener('change', e => {
      scopeMode = e.target.value;
      drawScope();
    });
    wrap.querySelector('#ignPrint').onclick = () => {
      const s = BF.sim.snapshot();
      const veh = BF.vehicle && BF.vehicle();
      const on = !!s.engineOn;
      const kvOf = c => on ? EST_KV[c] * (0.9 + s.loadPct / 500) : 0;
      const dwellOf = c => on ? s.coilDwellMs + DWELL_DEV[c] : 0;
      BFReport.open({
        title: t('ign.title'), tag: on ? 'LIVE' : 'OFF',
        subtitle: t('ign.subtitle'),
        meta: [
          ['Vehicle', veh ? esc(`${veh.make || ''} ${veh.model || ''}`.trim()) : '—'],
          ['Firing Order', '1 → 3 → 4 → 2'],
          ['Time', new Date().toLocaleString()],
        ],
        sections: [
          { icon: '📊', title: t('ign.sysData'), body: BFReport.table(
            [t('ign.results'), ''],
            [
              ['RPM', on ? Math.round(s.rpm).toLocaleString() : '—'],
              [t('ign.dwell'), on ? s.coilDwellMs.toFixed(2) + ' ' + t('ign.ms') : '—'],
              [t('ign.advance'), on ? s.sparkAdvDeg + ' ' + t('ign.deg') : '—'],
              [t('ign.knock'), on ? (s.knockRetard > 0 ? '−' + s.knockRetard + t('ign.deg') : '0') : '—'],
              [t('ign.misfire'), on ? s.misfireCount + ' ' + t('ign.evts') : '—'],
              ['CKP/CMP', on ? (s.cmpSync ? t('ign.synced') : t('ign.syncBad')) : '—'],
              ['V', s.volt.toFixed(2) + ' V'],
            ]) },
          { icon: '🔌', title: t('ign.perCoil'), body: BFReport.table(
            [t('ign.coil'), t('ign.dwell'), t('ign.secKv'), t('ign.primaryR'), t('ign.secondaryR'), t('ign.gapMeas'), t('ign.coilTemp'), t('ign.electrode') + ' ' + t('ign.wear')],
            Array.from({ length: CYLS }, (_, c) => {
              const gap = GAP + GAP_WEAR[c];
              const wearPct = clamp(Math.abs(gap - GAP) / 0.15 * 100 + 15, 0, 100);
              return [
                'C' + (c + 1) + (isolated.has(c) ? ' ⚠' + t('ign.isolated') : ''),
                on ? dwellOf(c).toFixed(2) + ' ' + t('ign.ms') : '—',
                on ? kvOf(c).toFixed(1) + ' ' + t('ign.kv') : '—',
                PRI_R[c].toFixed(2) + ' ' + t('ign.ohm'),
                (SEC_R[c] / 1000).toFixed(1) + ' k' + t('ign.ohm'),
                gap.toFixed(2) + ' mm',
                coilTemp[c].toFixed(0) + ' °C',
                wearPct.toFixed(0) + '% ' + t(wearPct > 66 ? 'ign.bad' : wearPct > 33 ? 'ign.warn' : 'ign.good'),
              ];
            })) },
          ...(sparkLog.length ? [{ icon: '⚡', title: t('ign.recentSparks'), body: BFReport.table(
            [t('ign.coil'), t('ign.secKv'), t('ign.jitter'), 'Time'],
            sparkLog.map(e => ['C' + (e.c + 1), e.kv.toFixed(0) + ' kV', '±' + e.jit.toFixed(2) + t('ign.deg'), new Date(e.t).toLocaleTimeString()])) }] : []),
          ...(logLines.length ? [{ icon: '🧪', title: t('ign.testLog'), body:
            `<div style="font-family:Consolas,monospace;font-size:11px;line-height:1.7">${logLines.map(l =>
              `<div>[${l.t}] ${l.msg}</div>`).join('')}</div>` }] : []),
        ],
      });
    };

    /* ---------- scene paint (rAF) ---------- */
    const STROKES = ['intake', 'compression', 'power', 'exhaust'];
    function strokeOf(c) { return STROKES[Math.floor(mod(angle + c * 180, 720) / 180) % 4]; }
    function paint(ts) {
      const s = curS || {};
      const on = !!s.engineOn;
      units.forEach(u => {
        const c = u.c;
        /* piston position: power stroke near this cyl's spark */
        const ph = mod(angle - sparkAngle(c) + 720, 720); // 0 at spark (TDC compression→power)
        /* piston y: at spark near top of power stroke (~440-120 range inverted) */
        const travel = ph < 360 ? (1 - ph / 360) : (ph - 360) / 360; // 1 at TDC events
        const top = 350 + travel * 96; // 350 top → 446 bottom approx
        u.piston.setAttribute('y', (440 - (1 - travel) * 0 + (travel * 90)).toFixed(1));
        /* spark arc */
        const d = mod(angle - (s.sparkAdvDeg || 0) - sparkAngle(c) + 720, 720);
        /* spark event journal — edge detect on d crossing 0 */
        const pd = sparkMarks[c];
        if (on && !isolated.has(c) && typeof pd === 'number' && pd < 0 && d >= 0 && d < 120) {
          sparkLog.unshift({
            c, t: Date.now(),
            kv: EST_KV[c] * (0.85 + (s.loadPct || 0) / 400),
            jit: (Math.random() - 0.5) * 0.5,
          });
          if (sparkLog.length > 6) sparkLog.pop();
        }
        sparkMarks[c] = d;
        const near = on && !isolated.has(c) && d >= 0 && d < 1.4;
        u.arc.setAttribute('opacity', near ? '1' : '0');
        if (near) {
          const jag = Math.sin(ts * 0.09 + c * 9) * 3;
          u.arc.setAttribute('d', `M${u.x + 24 + jag} 330 L${u.x + 30} 342 L${u.x + 36 - jag} 330`);
          u.arc.setAttribute('stroke-width', (1.6 + Math.random() * 1.4).toFixed(2));
        }
        /* stroke label */
        const st = strokeOf(c);
        u.stroke.textContent = st.toUpperCase();
        u.stroke.setAttribute('data-stroke', st);
        u.g.classList.toggle('isolated', isolated.has(c));
      });
      /* phase chip */
      const chip = wrap.querySelector('#ignPhaseChip');
      if (on && s.rpm > 0) {
        const rpmTxt = `${Math.round(s.rpm)} rpm`;
        const advTxt = `${s.sparkAdvDeg}° BTDC`;
        chip.textContent = `${rpmTxt} · ${advTxt}`;
        chip.dataset.stroke = s.knockRetard > 2 ? 'power' : 'ok';
      } else {
        chip.textContent = '—'; chip.removeAttribute('data-stroke');
      }
      /* CKP/CMP wheels + sync status */
      ckpWheel.setAttribute('transform', `rotate(${(angle % 360).toFixed(1)} 75 52)`);
      cmpWheel.setAttribute('transform', `rotate(${((angle / 2) % 360).toFixed(1)} 218 50)`);
      const synced = on && s.cmpSync !== false;
      ckpSyncTxt.textContent = on ? (synced ? t('ign.inSync') : t('ign.noSync')) : '—';
      ckpSyncTxt.setAttribute('fill', synced ? '#34d399' : on ? '#ef4444' : '#9fb0ba');
      const ckpRead = wrap.querySelector('#ignCkpRead');
      if (ckpRead) ckpRead.textContent = on
        ? `CKP ${Math.round(s.ckpRpm || s.rpm)} rpm · ${(s.rpm * 0.6).toFixed(0)} Hz ${t('ign.toothHz')} · ${t('ign.reluctor')} 36-2`
        : t('ign.engineOff');
    }

    /* ---------- init ---------- */
    renderSpecs();
    selectCyl(0);
    log(t('ign.hint'), null);

    function tick() {
      if (!root.isConnected) { clearInterval(liveIv); clearInterval(scopeIv); return; }
      curS = BF.sim.snapshot();
      /* coil temperature model — heats per spark, cools toward ambient */
      if (curS.engineOn) {
        const spk = curS.rpm / 120 * 0.17;   // sparks per coil per tick
        for (let c = 0; c < CYLS; c++) {
          coilTemp[c] += spk * 0.32 * (EST_KV[c] / 30) + (curS.knockRetard > 2 ? 0.04 : 0);
          coilTemp[c] -= (coilTemp[c] - 40) * 0.012;
          coilTemp[c] = clamp(coilTemp[c], 35, 150);
        }
      } else {
        for (let c = 0; c < CYLS; c++) coilTemp[c] -= (coilTemp[c] - 30) * 0.008;
      }
      renderLive(curS);
      renderBal(curS);
      renderSel(curS);
      drawScope();
      drawPressure();
    }
    const liveIv = setInterval(tick, 170);
    const scopeIv = setInterval(drawScope, 90);
    if (window.BFApp && BFApp.timers) { BFApp.timers.push(liveIv); BFApp.timers.push(scopeIv); }

    let lastTs2 = performance.now();
    let raf = requestAnimationFrame(function frame(ts) {
      if (!root.isConnected) { cancelAnimationFrame(raf); return; }
      const dt = Math.min(120, Math.max(0, (ts || performance.now()) - lastTs2));
      lastTs2 = ts || performance.now();
      if (curS && curS.engineOn && isFinite(dt)) angle = mod(angle + dt * curS.rpm * 0.006, 720);
      paint(ts);
      raf = requestAnimationFrame(frame);
    });
  }
  window.page_ignition = page_ignition;
})();
