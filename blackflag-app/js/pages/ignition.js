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
          <div class="card mt" id="ignScopeCard">
            <h3 class="ign-h3">📈 <span id="ignScopeTitle">${t('ign.scope')}</span></h3>
            <canvas id="ignScope" width="620" height="132"></canvas>
            <div class="muted ign-scope-read" id="ignScopeRead">—</div>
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

    /* ---------- state ---------- */
    let angle = 0;               // 0..720 crank degrees
    let sel = 0;                 // selected cylinder
    let curS = null;
    let logLines = [];
    const isolated = new Set();

    /* ---------- selection detail card ---------- */
    function selectCyl(c) {
      sel = c;
      svg.querySelectorAll('.ign-unit').forEach(u => u.classList.toggle('sel', +u.dataset.cyl === c));
      wrap.querySelector('#ignScopeTitle').textContent = `${t('ign.scope')} — CYL ${c + 1}`;
      renderSel(curS || { engineOn: false, rpm: 0 });
      drawScope();
    }
    function renderSel(s) {
      const c = sel;
      const dwell = s.engineOn ? s.coilDwellMs + DWELL_DEV[c] : 0;
      const kv = s.engineOn ? EST_KV[c] * (0.9 + s.loadPct / 500) : 0;
      const prim = PRI_R[c], sec = SEC_R[c];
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
            <div><span class="muted">${t('ign.sparkGap')}</span><b>${GAP.toFixed(1)} mm</b></div>
            <div><span class="muted">${t('ign.firing')}</span><b>1 → 3 → 4 → 2</b></div>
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
        `</div>`;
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

    /* ---------- spark voltage scope ---------- */
    const scopeCv = wrap.querySelector('#ignScope');
    const sctx = scopeCv.getContext('2d');
    let sparkHist = [];   // recent spark events {c, t}
    let lastAngle = 0;

    function sparkKv(c, s) {
      /* secondary voltage at crank angle a for cylinder c */
      const pos = sparkAngle(c);
      let d = mod(angle - s.sparkAdvDeg - pos + 720, 720);
      if (d > 360) d -= 720;                    // nearest event
      const dwellDeg = (s.coilDwellMs / 1000) * s.rpm * 6;  // dwell in crank degrees
      if (d < -dwellDeg) return 0;              // before dwell start
      if (d < 0) {                               // dwell ramp
        return 13 * (1 - (-d) / Math.max(1, dwellDeg));
      }
      // spark event — brief high-kV spike
      const kd = d;
      if (kd < 1.2) return EST_KV[c] * (0.85 + s.loadPct / 400) * Math.exp(-kd * 2.2);
      return 0;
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
      sctx.strokeStyle = '#fb7185'; sctx.lineWidth = 1.8; sctx.beginPath();
      const maxKv = 40;
      let liveV = 0;
      for (let x = 0; x < W; x++) {
        /* map x to crank window around this cylinder's next spark */
        const a = angle + (x / W - 0.5) * 40;   // ±20° window
        const pos = sparkAngle(c);
        let d = mod(a - (s ? s.sparkAdvDeg : 0) - pos + 720, 720);
        if (d > 360) d -= 720;
        let v = 0;
        if (s && s.engineOn) {
          const dwellDeg = (s.coilDwellMs / 1000) * s.rpm * 6;
          if (d < 0 && d > -dwellDeg) v = 13 * (1 - (-d) / Math.max(1, dwellDeg));
          else if (d >= 0 && d < 1.2) v = EST_KV[c] * (0.85 + s.loadPct / 400) * Math.exp(-d * 2.2);
          else v = s.volt || 13.8;
        } else v = s ? s.volt || 0 : 0;
        const y = H - 12 - clamp(v / maxKv, 0, 1) * (H - 24);
        x === 0 ? sctx.moveTo(x, y) : sctx.lineTo(x, y);
        if (x === W - 1) liveV = v;
      }
      sctx.stroke();
      /* trigger marker at spark point */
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
        ? `CYL ${c + 1} · ${t('ign.dwell')} ${(s.coilDwellMs + DWELL_DEV[c]).toFixed(2)}${t('ign.ms')} · ${t('ign.advance')} ${s.sparkAdvDeg}${t('ign.deg')} · ${liveV.toFixed(1)} kV`
        : t('ign.engineOff');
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

    /* ---------- scene paint (rAF) ---------- */
    const STROKES = ['intake', 'compression', 'power', 'exhaust'];
    function strokeOf(c) { return STROKES[Math.floor(mod(angle + c * 180, 720) / 180)]; }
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
    }

    /* ---------- init ---------- */
    renderSpecs();
    selectCyl(0);
    log(t('ign.hint'), null);

    function tick() {
      if (!root.isConnected) { clearInterval(liveIv); clearInterval(scopeIv); return; }
      curS = BF.sim.snapshot();
      renderLive(curS);
      renderBal(curS);
      renderSel(curS);
      /* track spark events for stats */
      if (curS.engineOn && !lastAngle) { /* noop */ }
      drawScope();
    }
    const liveIv = setInterval(tick, 170);
    const scopeIv = setInterval(drawScope, 90);
    if (window.BFApp && BFApp.timers) { BFApp.timers.push(liveIv); BFApp.timers.push(scopeIv); }

    let lastTs2 = performance.now();
    let raf = requestAnimationFrame(function frame(ts) {
      if (!root.isConnected) { cancelAnimationFrame(raf); return; }
      const dt = Math.min(120, ts - lastTs2);
      lastTs2 = ts;
      if (curS && curS.engineOn) angle = mod(angle + dt * curS.rpm * 0.006, 720);
      paint(ts);
      raf = requestAnimationFrame(frame);
    });
  }
  window.page_ignition = page_ignition;
})();
