/* ============ Transmission — 6AT cutaway workbench (live sim) ============
   Longitudinal section of a 6-speed automatic transmission:
   torque converter (pump / turbine / stator / lock-up), two planetary
   gear sets, four clutch packs, two servo bands, hydraulic valve body
   with solenoid block, oil pump, filter, cooler and the TCM.

     • every component is a live hotspot with its own state
     • a fault is localised on the drawing: marker + path + confirming test
     • cutaway, hydraulic circuit, gear table and test suite are driven by
       one model, so the page never contradicts itself
   ================================================================ */
(function () {
  'use strict';

  /* ========================= 1 · i18n chrome ========================= */
  const TX_I18N = {
    en: {
      'tx.title': 'Transmission',
      'tx.subtitle': '6-speed automatic — cutaway, hydraulics and fault localisation',
      'tx.tab.cutaway': 'Cutaway',
      'tx.tab.hydraulic': 'Hydraulic circuit',
      'tx.tab.faultmap': 'Fault map',
      'tx.tab.tests': 'Tests',
      'tx.live': 'Live data',
      'tx.inspect': 'Component inspector',
      'tx.specs': 'Specifications',
      'tx.log': 'Activity log',
      'tx.scope': 'Scope',
      'tx.ch.line': 'Line pressure',
      'tx.ch.clutch': 'Clutch pressure',
      'tx.ch.tcc': 'TCC current',
      'tx.ch.temp': 'Fluid temperature',
      'tx.k.gear': 'Gear',
      'tx.k.linep': 'Line pressure',
      'tx.k.temp': 'Fluid temp',
      'tx.k.slip': 'Converter slip',
      'tx.k.turbine': 'Turbine speed',
      'tx.k.outrpm': 'Output speed',
      'tx.k.speed': 'Road speed',
      'tx.k.torque': 'Output torque',
      'tx.k.cond': 'Oil condition',
      'tx.k.cooler': 'Cooler ΔT',
      'tx.k.wear': 'Friction wear',
      'tx.k.ratio': 'Actual ratio',
      'tx.st.ok': 'OK', 'tx.st.warn': 'Warning', 'tx.st.bad': 'Fault', 'tx.st.off': 'Off', 'tx.st.na': '—',
      'tx.faultLoc': 'Fault location',
      'tx.noFault': 'No active faults',
      'tx.findings': 'findings',
      'tx.inject': 'Inject fault',
      'tx.clear': 'Clear fault',
      'tx.isolate': 'Isolate',
      'tx.restore': 'Restore',
      'tx.isolated': 'Isolated',
      'tx.hint': 'Click any component to inspect it',
      'tx.focus': 'Focused component',
      'tx.engineOff': 'Start the engine to view live transmission data',
      'tx.legend.oil': 'Gear oil',
      'tx.legend.press': 'Pressurised oil',
      'tx.legend.electric': 'Control / electric',
      'tx.legend.friction': 'Friction material',
      'tx.legend.cut': 'Cut surface',
      'tx.col.part': 'Component',
      'tx.col.group': 'System',
      'tx.col.state': 'State',
      'tx.col.code': 'DTC',
      'tx.col.symptom': 'Typical symptom',
      'tx.col.test': 'Confirming test',
      'tx.role': 'Function',
      'tx.sym': 'Symptoms',
      'tx.spec': 'Specification',
      'tx.dtc': 'Related DTC',
      'tx.testOf': 'Confirming test',
      'tx.selected': 'Selected component',
      'tx.gears': 'Gear engagement',
      'tx.gc.gear': 'Gear', 'tx.gc.ratio': 'Ratio', 'tx.gc.clutch': 'Applied elements',
      'tx.gc.out': 'Output', 'tx.gc.mode': 'Mode',
      'tx.tests': 'Test suite',
      'tx.run': 'Run',
      'tx.pass': 'PASS', 'tx.fail': 'FAIL',
      'tx.reading': 'Reading', 'tx.spec2': 'Specification', 'tx.verdict': 'Verdict',
      'tx.injectPart': 'Fault injection',
      'tx.injectPick': 'Component to fault',
      'tx.coolIn': 'Cooler inlet', 'tx.coolOut': 'Cooler outlet',
      'tx.shifts': 'Shift events',
      'tx.shiftMs': 'Shift time',
      'tx.shiftQ': 'Shift quality',
      'tx.primary': 'Primary finding',
      'tx.path': 'Location path',
      'tx.noShift': 'No shift recorded yet',
      'tx.apply': 'Applied',
      'tx.release': 'Released',
      'tx.runTest': 'Run test',
      'tx.testResult': 'Test result',
      'tx.report': 'Copy report',
      'tx.copied': 'Report copied to clipboard',
      'tx.m.conv': 'Converter clutch does not hold — {slip} % slip above 35 km/h',
      'tx.m.lp': 'Line pressure {p} bar below the regulated band',
      'tx.m.temp': 'Transmission fluid {t} °C — over temperature',
      'tx.m.supply': 'Control module supply {v} V — outside specification',
      'tx.m.ratio': 'Ratio error {e} % — {c} slipping',
      'tx.m.cond': 'Fluid condition {c} % — service the filter and fluid',
      'tx.m.clutchIso': '{c} isolated — the clutch cannot hold the ratio',
      'tx.m.solIso': 'Shift solenoid {s} isolated — {c} never applies',
      'tx.m.tccIso': 'TCC solenoid isolated — the converter cannot lock',
      'tx.m.nosol': 'No solenoid energised — no gear applied',
      'tx.m.stallNote': 'Converter must reach stall speed with the throttle open',
      'tx.m.noclutch': 'No clutch applied in this gear',
    },
    ar: {
      'tx.title': 'ناقل الحركة',
      'tx.subtitle': 'أوتوماتيك 6 سرعات — قطعة مقطعية، هيدروليكي وتحديد مكان العطل',
      'tx.tab.cutaway': 'القطعة المقطعية',
      'tx.tab.hydraulic': 'الدائرة الهيدروليكية',
      'tx.tab.faultmap': 'خريطة الأعطال',
      'tx.tab.tests': 'الفحوصات',
      'tx.live': 'البيانات الحية',
      'tx.inspect': 'فاحص المكون',
      'tx.specs': 'المواصفات',
      'tx.log': 'سجل النشاط',
      'tx.scope': 'الراسم',
      'tx.ch.line': 'ضغط الخط',
      'tx.ch.clutch': 'ضغط المشد',
      'tx.ch.tcc': 'تيار TCC',
      'tx.ch.temp': 'حرارة الزيت',
      'tx.k.gear': 'الغيار',
      'tx.k.linep': 'ضغط الخط',
      'tx.k.temp': 'حرارة الزيت',
      'tx.k.slip': 'انزلاق المحول',
      'tx.k.turbine': 'دوران التوربين',
      'tx.k.outrpm': 'سرعة الإخراج',
      'tx.k.speed': 'سرعة الطريق',
      'tx.k.torque': 'عزم الإخراج',
      'tx.k.cond': 'حالة الزيت',
      'tx.k.cooler': 'فرق حرارة المبرد',
      'tx.k.wear': 'تآكل الاحتكاك',
      'tx.k.ratio': 'النسبة الفعلية',
      'tx.st.ok': 'سليم', 'tx.st.warn': 'تحذير', 'tx.st.bad': 'عطل', 'tx.st.off': 'متوقف', 'tx.st.na': '—',
      'tx.faultLoc': 'موقع العطل',
      'tx.noFault': 'لا توجد أعطال نشطة',
      'tx.findings': 'عطل مكتشف',
      'tx.inject': 'حقن عطل',
      'tx.clear': 'إزالة العطل',
      'tx.isolate': 'عزل',
      'tx.restore': 'إعادة',
      'tx.isolated': 'معزول',
      'tx.hint': 'انقر أي مكون لفحصه',
      'tx.focus': 'تم التركيز على المكوّن',
      'tx.engineOff': 'شغّل المحرك لعرض بيانات الناقل الحية',
      'tx.legend.oil': 'زيت الناقل',
      'tx.legend.press': 'زيت مضغوط',
      'tx.legend.electric': 'تحكم / كهرباء',
      'tx.legend.friction': 'مادة الاحتكاك',
      'tx.legend.cut': 'سطح مقطوع',
      'tx.col.part': 'المكون',
      'tx.col.group': 'المنظومة',
      'tx.col.state': 'الحالة',
      'tx.col.code': 'كود العطل',
      'tx.col.symptom': 'العَرَض المعتاد',
      'tx.col.test': 'الفحص المؤكِّد',
      'tx.role': 'الوظيفة',
      'tx.sym': 'الأعراض',
      'tx.spec': 'المواصفة',
      'tx.dtc': 'أكواد العطل المرتبطة',
      'tx.testOf': 'الفحص المؤكِّد',
      'tx.selected': 'المكون المحدد',
      'tx.gears': 'جدول التعشيق',
      'tx.gc.gear': 'الغيار', 'tx.gc.ratio': 'النسبة', 'tx.gc.clutch': 'العناصر المشدودة',
      'tx.gc.out': 'الإخراج', 'tx.gc.mode': 'الوضع',
      'tx.tests': 'مجموعة الفحوصات',
      'tx.run': 'تشغيل',
      'tx.pass': 'ناجح', 'tx.fail': 'راسب',
      'tx.reading': 'القراءة', 'tx.spec2': 'المواصفة', 'tx.verdict': 'النتيجة',
      'tx.injectPart': 'حقن عطل',
      'tx.injectPick': 'المكون المراد إتلافه',
      'tx.coolIn': 'مدخل المبرد', 'tx.coolOut': 'مخرج المبرد',
      'tx.shifts': 'أحداث التبديل',
      'tx.shiftMs': 'زمن التبديل',
      'tx.shiftQ': 'جودة التبديل',
      'tx.primary': 'العطل الأساسي',
      'tx.path': 'مسار الموقع',
      'tx.noShift': 'لم يُسجَّل أي تبديل بعد',
      'tx.apply': 'مشدود',
      'tx.release': 'محرَّر',
      'tx.runTest': 'تشغيل الفحص',
      'tx.testResult': 'نتيجة الفحص',
      'tx.report': 'نسخ التقرير',
      'tx.copied': 'تم نسخ التقرير',
      'tx.m.conv': 'مشد المحول لا يمسك — انزلاق {slip}٪ فوق 35 كم/س',
      'tx.m.lp': 'ضغط الخط {p} بار أقل من النطاق المنظَّم',
      'tx.m.temp': 'زيت الناقل {t} °م — ارتفاع في الحرارة',
      'tx.m.supply': 'جهد تغذية وحدة التحكم {v} فولت — خارج المواصفة',
      'tx.m.ratio': 'خطأ في النسبة {e}٪ — {c} ينزلق',
      'tx.m.cond': 'حالة الزيت {c}٪ — يجب صيانة الفلتر وتغيير الزيت',
      'tx.m.clutchIso': '{c} معزول — المشد لا يستطيع حفظ النسبة',
      'tx.m.solIso': 'سولونويد التبديل {s} معزول — {c} لا تُشغَّل أبداً',
      'tx.m.tccIso': 'سولونويد القفل معزول — المحول لا يستطيع القفل',
      'tx.m.nosol': 'لا يوجد سولونويد مُغذّى — لا يُشغَّل أي غيار',
      'tx.m.stallNote': 'يجب أن يصل المحول لسرعة الانفلات والخانق مفتوح',
      'tx.m.noclutch': 'لا يوجد مشد مطبَّق في هذا الغيار',
    },
    es: {
      'tx.title': 'Transmisión',
      'tx.subtitle': 'Automático de 6 velocidades — corte, hidráulica y localización de fallos',
      'tx.tab.cutaway': 'Corte',
      'tx.tab.hydraulic': 'Circuito hidráulico',
      'tx.tab.faultmap': 'Mapa de fallos',
      'tx.tab.tests': 'Pruebas',
      'tx.live': 'Datos en vivo',
      'tx.inspect': 'Inspector de componente',
      'tx.specs': 'Especificaciones',
      'tx.log': 'Registro de actividad',
      'tx.scope': 'Osciloscopio',
      'tx.ch.line': 'Presión de línea',
      'tx.ch.clutch': 'Presión de embrague',
      'tx.ch.tcc': 'Corriente TCC',
      'tx.ch.temp': 'Temp. del fluido',
      'tx.k.gear': 'Marcha',
      'tx.k.linep': 'Presión de línea',
      'tx.k.temp': 'Temp. fluido',
      'tx.k.slip': 'Patina del convertidor',
      'tx.k.turbine': 'Vel. turbina',
      'tx.k.outrpm': 'Vel. salida',
      'tx.k.speed': 'Vel. vía',
      'tx.k.torque': 'Par de salida',
      'tx.k.cond': 'Estado del aceite',
      'tx.k.cooler': 'ΔT refrigerador',
      'tx.k.wear': 'Desgaste de fricción',
      'tx.k.ratio': 'Relación real',
      'tx.st.ok': 'OK', 'tx.st.warn': 'AVISO', 'tx.st.bad': 'FALLO', 'tx.st.off': 'OFF', 'tx.st.na': '—',
      'tx.faultLoc': 'Ubicación del fallo',
      'tx.noFault': 'Sin fallos activos',
      'tx.findings': 'hallazgos',
      'tx.inject': 'Inyectar fallo',
      'tx.clear': 'Quitar fallo',
      'tx.isolate': 'Aislar',
      'tx.restore': 'Restaurar',
      'tx.isolated': 'AISLADO',
      'tx.hint': 'Haz clic en un componente para inspeccionarlo',
      'tx.focus': 'Componente enfocado',
      'tx.engineOff': 'Arranca el motor para ver la transmisión en vivo',
      'tx.legend.oil': 'Aceite de caja',
      'tx.legend.press': 'Aceite presurizado',
      'tx.legend.electric': 'Control / eléctrico',
      'tx.legend.friction': 'Material de fricción',
      'tx.legend.cut': 'Superficie cortada',
      'tx.col.part': 'Componente',
      'tx.col.group': 'Sistema',
      'tx.col.state': 'Estado',
      'tx.col.code': 'DTC',
      'tx.col.symptom': 'Síntoma típico',
      'tx.col.test': 'Prueba confirmatoria',
      'tx.role': 'Función',
      'tx.sym': 'Síntomas',
      'tx.spec': 'Especificación',
      'tx.dtc': 'DTC relacionados',
      'tx.testOf': 'Prueba confirmatoria',
      'tx.selected': 'Componente seleccionado',
      'tx.gears': 'Engagement de marchas',
      'tx.gc.gear': 'Marcha', 'tx.gc.ratio': 'Relación', 'tx.gc.clutch': 'Elementos aplicados',
      'tx.gc.out': 'Salida', 'tx.gc.mode': 'Modo',
      'tx.tests': 'Batería de pruebas',
      'tx.run': 'Ejecutar',
      'tx.pass': 'PASA', 'tx.fail': 'FALLA',
      'tx.reading': 'Lectura', 'tx.spec2': 'Especificación', 'tx.verdict': 'Veredicto',
      'tx.injectPart': 'Inyección de fallo',
      'tx.injectPick': 'Componente a fallar',
      'tx.coolIn': 'Entrada refrigerador', 'tx.coolOut': 'Salida refrigerador',
      'tx.shifts': 'Eventos de cambio',
      'tx.shiftMs': 'Tiempo de cambio',
      'tx.shiftQ': 'Calidad de cambio',
      'tx.primary': 'Hallazgo principal',
      'tx.path': 'Ruta de ubicación',
      'tx.noShift': 'Aún no hay cambios registrados',
      'tx.apply': 'Aplicado',
      'tx.release': 'Liberado',
      'tx.runTest': 'Ejecutar prueba',
      'tx.testResult': 'Resultado de la prueba',
      'tx.report': 'Copiar informe',
      'tx.copied': 'Informe copiado',
      'tx.m.conv': 'El embrague de bloqueo no agarra — {slip} % de patina sobre 35 km/h',
      'tx.m.lp': 'Presión de línea {p} bar por debajo de la banda regulada',
      'tx.m.temp': 'Fluido de transmisión {t} °C — sobrecalentado',
      'tx.m.supply': 'Alimentación del módulo {v} V — fuera de especificación',
      'tx.m.ratio': 'Error de relación {e} % — {c} patina',
      'tx.m.cond': 'Estado del fluido {c} % — revisar filtro y aceite',
      'tx.m.clutchIso': '{c} aislado — el embrague no puede mantener la relación',
      'tx.m.solIso': 'Solenoide de cambio {s} aislado — {c} nunca se aplica',
      'tx.m.tccIso': 'Solenoide de bloqueo aislado — la caja no puede bloquear',
      'tx.m.nosol': 'Ningún solenoide alimentado — ninguna marcha aplicada',
      'tx.m.stallNote': 'La caja debe alcanzar la velocidad de calado con acelerador a fondo',
      'tx.m.noclutch': 'Ningún embrague aplicado en esta marcha',
    },
    fr: {
      'tx.title': 'Transmission',
      'tx.subtitle': 'Automatique 6 rapports — coupe, hydraulique et localisation des pannes',
      'tx.tab.cutaway': 'Coupe',
      'tx.tab.hydraulic': 'Circuit hydraulique',
      'tx.tab.faultmap': 'Carte des pannes',
      'tx.tab.tests': 'Tests',
      'tx.live': 'Données en direct',
      'tx.inspect': 'Inspecteur de composant',
      'tx.specs': 'Spécifications',
      'tx.log': "Journal d'activité",
      'tx.scope': 'Oscilloscope',
      'tx.ch.line': 'Pression de ligne',
      'tx.ch.clutch': "Pression d'embrayage",
      'tx.ch.tcc': 'Courant TCC',
      'tx.ch.temp': 'Température fluide',
      'tx.k.gear': 'Rapport',
      'tx.k.linep': 'Pression de ligne',
      'tx.k.temp': 'Temp. fluide',
      'tx.k.slip': 'Patine du coupleur',
      'tx.k.turbine': 'Vit. turbine',
      'tx.k.outrpm': 'Vit. sortie',
      'tx.k.speed': 'Vit. route',
      'tx.k.torque': 'Couple de sortie',
      'tx.k.cond': 'État de l’huile',
      'tx.k.cooler': 'ΔT refroidisseur',
      'tx.k.wear': 'Usure friction',
      'tx.k.ratio': 'Rapport réel',
      'tx.st.ok': 'OK', 'tx.st.warn': 'ALERTE', 'tx.st.bad': 'PANNE', 'tx.st.off': 'ARRÊT', 'tx.st.na': '—',
      'tx.faultLoc': 'Localisation de la panne',
      'tx.noFault': 'Aucune panne active',
      'tx.findings': 'constats',
      'tx.inject': 'Injecter une panne',
      'tx.clear': 'Supprimer la panne',
      'tx.isolate': 'Isoler',
      'tx.restore': 'Restaurer',
      'tx.isolated': 'ISOLÉ',
      'tx.hint': 'Cliquez un composant pour l’inspecter',
      'tx.focus': 'Composant ciblé',
      'tx.engineOff': 'Démarrez le moteur pour voir la transmission en direct',
      'tx.legend.oil': 'Huile de boîte',
      'tx.legend.press': 'Huile sous pression',
      'tx.legend.electric': 'Contrôle / électrique',
      'tx.legend.friction': 'Matière de friction',
      'tx.legend.cut': 'Surface coupée',
      'tx.col.part': 'Composant',
      'tx.col.group': 'Système',
      'tx.col.state': 'État',
      'tx.col.code': 'DTC',
      'tx.col.symptom': 'Symptôme typique',
      'tx.col.test': 'Test confirmatif',
      'tx.role': 'Fonction',
      'tx.sym': 'Symptômes',
      'tx.spec': 'Spécification',
      'tx.dtc': 'DTC associés',
      'tx.testOf': 'Test confirmatif',
      'tx.selected': 'Composant sélectionné',
      'tx.gears': 'Engagement des rapports',
      'tx.gc.gear': 'Rapport', 'tx.gc.ratio': 'Rapport', 'tx.gc.clutch': 'Éléments appliqués',
      'tx.gc.out': 'Sortie', 'tx.gc.mode': 'Mode',
      'tx.tests': 'Batterie de tests',
      'tx.run': 'Lancer',
      'tx.pass': 'OK', 'tx.fail': 'ÉCHEC',
      'tx.reading': 'Mesure', 'tx.spec2': 'Spécification', 'tx.verdict': 'Verdict',
      'tx.injectPart': 'Injection de panne',
      'tx.injectPick': 'Composant à panne',
      'tx.coolIn': 'Entrée refroidisseur', 'tx.coolOut': 'Sortie refroidisseur',
      'tx.shifts': 'Événements de passage',
      'tx.shiftMs': 'Temps de passage',
      'tx.shiftQ': 'Qualité de passage',
      'tx.primary': 'Constat principal',
      'tx.path': 'Chemin de localisation',
      'tx.noShift': 'Aucun passage enregistré',
      'tx.apply': 'Appliqué',
      'tx.release': 'Libéré',
      'tx.runTest': 'Lancer le test',
      'tx.testResult': 'Résultat du test',
      'tx.report': 'Copier le rapport',
      'tx.copied': 'Rapport copié',
      'tx.m.conv': "L'embrayage de verrouillage ne tient pas — {slip} % de patine au-delà de 35 km/h",
      'tx.m.lp': 'Pression de ligne {p} bar sous la bande régulée',
      'tx.m.temp': 'Fluide de boîte {t} °C — surchauffe',
      'tx.m.supply': 'Alimentation du calculateur {v} V — hors spécification',
      'tx.m.ratio': 'Erreur de rapport {e} % — {c} patine',
      'tx.m.cond': 'État du fluide {c} % — réviser le filtre et l’huile',
      'tx.m.clutchIso': '{c} isolé — l’embrayage ne peut pas tenir le rapport',
      'tx.m.solIso': 'Solénoïde de passage {s} isolé — {c} ne s’applique jamais',
      'tx.m.tccIso': 'Solénoïde de verrouillage isolé — le coupleur ne peut pas bloquer',
      'tx.m.nosol': 'Aucun solénoïde alimenté — aucun rapport appliqué',
      'tx.m.stallNote': 'Le coupleur doit atteindre le calage, accélérer ouvert',
      'tx.m.noclutch': 'Aucun embrayage appliqué dans ce rapport',
    },
  };
  Object.keys(TX_I18N).forEach(l => Object.assign(I18N[l] || (I18N[l] = {}), TX_I18N[l]));

  /* ========================= 2 · helpers ========================= */
  const curLang = () => (typeof LANG !== 'undefined' && LANG) ? LANG : (localStorage.getItem('bf_lang') || 'ar');
  const LT = o => { if (!o) return ''; const l = curLang(); return o[l] || o.en || ''; };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const mod = (a, n) => ((a % n) + n) % n;
  const f1 = v => (+v).toFixed(1);
  const f2 = v => (+v).toFixed(2);
  const sevRank = s => (s === 'bad' ? 0 : s === 'warn' ? 1 : 2);
  const fmt = (key, vars) => {
    let s = t(key);
    Object.keys(vars || {}).forEach(k => { s = s.split('{' + k + '}').join(vars[k]); });
    return s;
  };

  /* shared vocabulary — translated once, reused by every component */
  const SP = {
    press: { en: 'Pressure', ar: 'الضغط', es: 'Presión', fr: 'Pression' },
    torque: { en: 'Torque', ar: 'العزم', es: 'Par', fr: 'Couple' },
    speed: { en: 'Speed', ar: 'السرعة', es: 'Velocidad', fr: 'Vitesse' },
    curr: { en: 'Current', ar: 'التيار', es: 'Corriente', fr: 'Courant' },
    temp: { en: 'Temperature', ar: 'الحرارة', es: 'Temperatura', fr: 'Température' },
    gap: { en: 'Clearance', ar: 'الخلوص', es: 'Holgura', fr: 'Jeu' },
    oil: { en: 'Fluid', ar: 'الزيت', es: 'Aceite', fr: 'Huile' },
    ratio: { en: 'Ratio', ar: 'النسبة', es: 'Relación', fr: 'Rapport' },
    resist: { en: 'Resistance', ar: 'المقاومة', es: 'Resistencia', fr: 'Résistance' },
    cap: { en: 'Capacity', ar: 'السعة', es: 'Capacidad', fr: 'Capacité' },
    teeth: { en: 'Teeth', ar: 'الأسنان', es: 'Dientes', fr: 'Dents' },
    travel: { en: 'Stroke', ar: 'الشوط', es: 'Recorrido', fr: 'Course' },
    duty: { en: 'Duty', ar: 'نسبة العمل', es: 'Ciclo', fr: 'Service' },
    conv: { en: 'Stall speed', ar: 'سرعة الانفلات', es: 'Velocidad de calado', fr: 'Vitesse de calage' },
    wear: { en: 'Wear limit', ar: 'حد التآكل', es: 'Límite de desgaste', fr: "Limite d'usure" },
  };
  const SYM = {
    shudder: { en: 'Shudder at launch', ar: 'اهتزاز عند الانطلاق', es: 'Tirón al arrancar', fr: 'À-coup au démarrage' },
    slip: { en: 'Slips — drive lost', ar: 'انزلاق — فقدان الدفع', es: 'Patina — tracción perdida', fr: 'Patine — traction perdue' },
    harsh: { en: 'Harsh shift', ar: 'تبديل عنيف', es: 'Cambio brusco', fr: 'Passage brutal' },
    flare: { en: 'Shift flare', ar: 'تذبذب أثناء التبديل', es: 'Sensible en el cambio', fr: 'À-coup au passage' },
    noeng: { en: 'Gear will not engage', ar: 'الغيار لا يُشغَّل', es: 'La marcha no engrana', fr: "Le rapport ne s'engage pas" },
    late: { en: 'Delayed engagement', ar: 'تأخر التعشيق', es: 'Engrane tardío', fr: 'Engagement tardif' },
    hot: { en: 'Fluid overheating', ar: 'ارتفاع حرارة الزيت', es: 'Fluido sobrecalentado', fr: 'Surchauffe du fluide' },
    noise: { en: 'Grinding / bearing noise', ar: 'صوت احتكاك أو محامل', es: 'Ruido de rodamiento', fr: 'Grincement de roulement' },
    leak: { en: 'Fluid leak', ar: 'تسريب زيت', es: 'Fuga de fluido', fr: "Fuite d'huile" },
    erratic: { en: 'Erratic shifts', ar: 'تبديلات غير منتظمة', es: 'Cambios erráticos', fr: 'Passages irréguliers' },
    norev: { en: 'No reverse', ar: 'لا يوجد رجوع', es: 'Sin marcha atrás', fr: 'Pas de marche arrière' },
    judder: { en: 'Judder on shift', ar: 'ارتجاف عند التبديل', es: 'Sacudida al cambiar', fr: 'À-coups au passage' },
    code: { en: 'Sets a DTC', ar: 'يُسجّل كود عطل', es: 'Fija un DTC', fr: 'Pose un DTC' },
    mil: { en: 'MIL / limp mode', ar: 'لمبة العطل / وضع الأمان', es: 'MIL / modo degradado', fr: 'MIL / mode dégradé' },
  };

  /* ========================= 3 · geometry ========================= */
  const GEO = {
    W: 1500, H: 640, axis: 250,
    flex: { cx: 130, cy: 250, r: 84 },
    tc: { cx: 285, cy: 250, r: 82 },
    tcLock: { cx: 205, cy: 250, r: 26 },
    input: { x: 366, y: 250, w: 44, h: 18 },
    c1: { x: 412, y: 250, w: 76, h: 108 },
    pg1: { cx: 556, cy: 250, r: 58 },
    c2: { x: 622, y: 250, w: 76, h: 106 },
    b1: { x: 704, y: 250, w: 68, h: 116 },
    pg2: { cx: 830, cy: 250, r: 54 },
    c3: { x: 892, y: 250, w: 72, h: 102 },
    b2: { x: 968, y: 250, w: 62, h: 110 },
    c4: { x: 1034, y: 250, w: 72, h: 100 },
    out: { x: 1110, y: 250, w: 158, h: 24 },
    oss: { cx: 1196, cy: 250, r: 17 },
    axle: { x: 1268, y: 250, w: 176, h: 28 },
    pump: { x: 196, y: 404, w: 122, h: 76 },
    filter: { x: 334, y: 410, w: 98, h: 64 },
    vb: { x: 452, y: 372, w: 396, h: 94 },
    accum: { cx: 892, cy: 414, r: 31 },
    pcv: { cx: 524, cy: 398, r: 17 },
    sol: { x: 466, y: 494, w: 376, h: 64 },
    cooler: { x: 958, y: 378, w: 194, h: 86 },
    tcm: { x: 1290, y: 42, w: 176, h: 78 },
  };
  const AXIS = GEO.axis;

  /* ========================= 4 · component catalogue ========================= */
  const GROUPS = [
    { id: 'conv', ico: '🔄', n: { en: 'Torque converter', ar: 'محول العزم', es: 'Caja de torsión', fr: 'Coupleur' } },
    { id: 'gear', ico: '⚙️', n: { en: 'Gear train & clutches', ar: 'مجموعة التروس والمشُدات', es: 'Tren y embragues', fr: 'Train et embrayages' } },
    { id: 'hyd', ico: '🛢️', n: { en: 'Hydraulic control', ar: 'التحكم الهيدروليكي', es: 'Control hidráulico', fr: 'Commande hydraulique' } },
    { id: 'elec', ico: '🔌', n: { en: 'Electronics', ar: 'الإلكترونيات', es: 'Electrónica', fr: 'Électronique' } },
    { id: 'out', ico: '🔗', n: { en: 'Output & driveline', ar: 'الإخراج وخط الدفع', es: 'Salida y tren motriz', fr: 'Sortie et transmission' } },
    { id: 'fluid', ico: '🌡️', n: { en: 'Fluid & cooling', ar: 'الزيت والتبريد', es: 'Fluido y refrigeración', fr: 'Huile et refroidissement' } },
  ];
  const GROUP_BY_ID = {};
  GROUPS.forEach(g => { GROUP_BY_ID[g.id] = g; });

  const PARTS = [
    { id: 'flex', g: 'conv', n: { en: 'Flexplate / crank hub', ar: 'قرص الاهتزاز ومحور الكرنك', es: 'Placa flexible / cubo', fr: 'Plaque flexible / moyeu' },
      d: { en: 'Bolts the converter to the crank and carries engine torque into the fluid.',
           ar: 'يربط المحول بالكرنك وينقل عزم المحرك إلى الزيت.',
           es: 'Fija la caja al cigüeñal y transmite el par al fluido.',
           fr: 'Fixe le coupleur au vilebrequin et transmet le couple au fluide.' },
      sp: [['teeth', '6 × M12'], ['press', '40–55 Nm']], sym: ['shudder', 'noise'], dtc: [], test: 'runout',
      at: [130, 250], hit: { x: 46, y: 166, w: 168, h: 168 } },
    { id: 'tcPump', g: 'conv', n: { en: 'Converter pump (impeller)', ar: 'مضخة المحول (المروحة الدافعة)', es: 'Bomba de la caja', fr: 'Pompe du coupleur' },
      d: { en: 'Drives the oil around the converter and multiplies engine torque.',
           ar: 'تدفع الزيت داخل المحول وتضاعف عزم المحرك.',
           es: 'Impulsa el aceite y multiplica el par del motor.',
           fr: "Pousse l'huile et multiplie le couple moteur." },
      sp: [['torque', '1.8–2.0 : 1'], ['press', '1.2–4.5 bar']], sym: ['shudder', 'mil'], dtc: ['P0748'], test: 'stall',
      at: [285, 196], hit: { cx: 285, cy: 250, r: 84 } },
    { id: 'tcTurbine', g: 'conv', n: { en: 'Turbine', ar: 'التوربين', es: 'Turbina', fr: 'Turbine' },
      d: { en: 'Extracts the fluid energy and drives the input shaft.',
           ar: 'يستخلص طاقة الزيت ويدير عمود الإدخال.',
           es: 'Extrae la energía del fluido y gira el eje de entrada.',
           fr: "Extrait l'énergie du fluide et entraîne l'arbre d'entrée." },
      sp: [['speed', '0–6 000 rpm'], ['teeth', '24 blades']], sym: ['slip', 'shudder'], dtc: ['P0741'], test: 'stall',
      at: [285, 250], hit: { cx: 285, cy: 250, r: 60 } },
    { id: 'tcStator', g: 'conv', n: { en: 'Stator & one-way clutch', ar: 'البوابة والقفل أحادي الاتجاه', es: 'Estator y embrague unidireccional', fr: 'Stator et embrage unidirectionnel' },
      d: { en: 'Holds the pump at stall speed to multiply torque, then freewheels.',
           ar: 'يثبّت المضخة عند سرعة الانفلات لمضاعفة العزم ثم يحررها.',
           es: 'Bloquea la bomba en calado y luego se libera.',
           fr: 'Bloque la pompe au calage puis se libère.' },
      sp: [['torque', '320 Nm'], ['speed', 'freewheels > 1 500 rpm']], sym: ['slip', 'shudder', 'erratic'], dtc: ['P0741'], test: 'stall',
      at: [285, 312], hit: { cx: 285, cy: 250, r: 46 } },
    { id: 'tcLockup', g: 'conv', n: { en: 'Converter clutch (lock-up)', ar: 'مشد القفل (Lock-up)', es: 'Embrague de bloqueo', fr: 'Embrayage de verrouillage' },
      d: { en: 'Clutches the converter to the engine above 40 km/h to cut slip.',
           ar: 'يوصل المحول بالمحرك فوق 40 كم/س لوقف الانزلاق.',
           es: 'Acopla la caja al motor sobre 40 km/h.',
           fr: 'Accouple le coupleur au moteur au-delà de 40 km/h.' },
      sp: [['torque', '450 Nm'], ['duty', 'PWM 0–95 %']], sym: ['slip', 'shudder', 'mil'], dtc: ['P0740', 'P0741'], test: 'lockup',
      at: [205, 250], hit: { cx: 205, cy: 250, r: 30 } },
    { id: 'inputShaft', g: 'conv', n: { en: 'Input / torque shaft', ar: 'عمود الإدخال / العزم', es: 'Eje de entrada / par', fr: 'Arbre d’entrée / couple' },
      d: { en: 'Carries turbine torque into the clutch packs.',
           ar: 'ينقل عزم التوربين إلى حزم المشدات.',
           es: 'Lleva el par de la turbina a los kits de embrague.',
           fr: 'Transmet le couple de turbine aux packs.' },
      sp: [['teeth', '27 spline'], ['speed', '0–7 000 rpm']], sym: ['noise', 'noeng'], dtc: ['P0742'], test: 'noise',
      at: [388, 250], hit: { x: 364, y: 236, w: 48, h: 28 } },
    { id: 'c1', g: 'gear', n: { en: 'Forward clutch pack (C1)', ar: 'حزمة مشد الأمام (C1)', es: 'Kit embrague adelante (C1)', fr: 'Pack embrayage avant (C1)' },
      d: { en: 'Connects the input shaft to the first planetary carrier.',
           ar: 'يوصل عمود الإدخال بحامل المجموعة الكوكبية الأولى.',
           es: 'Une el eje de entrada al primer portaplátanos.',
           fr: "Relie l'arbre d'entrée au premier porte-satellites." },
      sp: [['cap', '4 plates / 3 steel'], ['press', '2.0–5.5 bar']], sym: ['harsh', 'noeng', 'flare'], dtc: ['P0730'], test: 'pressure',
      at: [450, 250], hit: { x: 408, y: 194, w: 84, h: 112 } },
    { id: 'pg1', g: 'gear', n: { en: 'Planetary set 1 (simple)', ar: 'المجموعة الكوكبية الأولى', es: 'Tren planetario 1', fr: 'Train planétaire 1' },
      d: { en: 'Sun, three planets and ring — gives 1st and 2nd gear.',
           ar: 'شمس وثلاث كواكب وحلقة — تعطي الغيارين الأول والثاني.',
           es: 'Sol, tres planetas y anillo — da 1ª y 2ª.',
           fr: 'Soleil, trois planètes et anneau — 1er et 2e.' },
      sp: [['teeth', '30 / 22 / 72'], ['ratio', '1.46 / 2.40']], sym: ['noise', 'erratic', 'noeng'], dtc: ['P0730'], test: 'ratio',
      at: [556, 250], hit: { cx: 556, cy: 250, r: 60 } },
    { id: 'c2', g: 'gear', n: { en: 'Direct clutch pack (C2)', ar: 'حزمة المشد المباشر (C2)', es: 'Kit embrague directo (C2)', fr: 'Pack embrayage direct (C2)' },
      d: { en: 'Locks the input to the output for 3rd gear (direct drive).',
           ar: 'يقفل الإدخال على الإخراج للغيار الثالث (نقل مباشر).',
           es: 'Bloquea entrada y salida en 3ª (toma directa).',
           fr: 'Bloque entrée/sortie en 3e (prise directe).' },
      sp: [['cap', '5 plates / 4 steel'], ['press', '2.0–5.5 bar']], sym: ['harsh', 'flare', 'noeng'], dtc: ['P0731'], test: 'pressure',
      at: [660, 250], hit: { x: 618, y: 196, w: 84, h: 108 } },
    { id: 'b1', g: 'gear', n: { en: 'Servo & band B1 (2nd)', ar: 'السيرفو والحزام B1 (الغيار الثاني)', es: 'Servo y cinta B1 (2ª)', fr: 'Servo et bande B1 (2e)' },
      d: { en: 'Holds the sun gear so the ring drives 2nd gear.',
           ar: 'يثبّت شمس الترس لتدفع الحلقة الغيار الثاني.',
           es: 'Fija el sol para que el anillo dé la 2ª.',
           fr: "Bloque le soleil pour que l'anneau donne la 2e." },
      sp: [['travel', '2.2 mm'], ['press', '2.5–5.0 bar']], sym: ['slip', 'erratic', 'judder'], dtc: ['P0746'], test: 'band',
      at: [738, 250], hit: { x: 700, y: 192, w: 76, h: 132 } },
    { id: 'pg2', g: 'gear', n: { en: 'Planetary set 2 (compound)', ar: 'المجموعة الكوكبية الثانية', es: 'Tren planetario 2', fr: 'Train planétaire 2' },
      d: { en: 'Compound set that overdrives the output in 4th–6th.',
           ar: 'مجموعة مركّبة تعطي الأوفردرايف في الغيارات 4–6.',
           es: 'Tren compuesto que sobremultiplica en 4ª–6ª.',
           fr: 'Train composé en surmultipliée en 4e–6e.' },
      sp: [['teeth', '26 / 20 / 58'], ['ratio', '1.30 / 3.85']], sym: ['noise', 'erratic'], dtc: ['P0734'], test: 'ratio',
      at: [830, 250], hit: { cx: 830, cy: 250, r: 56 } },
    { id: 'c3', g: 'gear', n: { en: 'Intermediate clutch pack (C3)', ar: 'حزمة المشد الوسيط (C3)', es: 'Kit embrague intermedio (C3)', fr: 'Pack embrayage intermédiaire (C3)' },
      d: { en: 'Engages the compound set in 1st and 5th–6th.',
           ar: 'يشغّل المجموعة المركبة في الغيار الأول و5–6.',
           es: 'Engana el tren compuesto en 1ª y 5ª–6ª.',
           fr: 'Engage le train composé en 1er et 5e–6e.' },
      sp: [['cap', '5 plates / 5 steel'], ['press', '2.0–5.0 bar']], sym: ['harsh', 'noeng', 'flare'], dtc: ['P0732'], test: 'pressure',
      at: [928, 250], hit: { x: 888, y: 198, w: 80, h: 104 } },
    { id: 'b2', g: 'gear', n: { en: 'Servo & band B2 (overdrive)', ar: 'السيرفو والحزام B2 (الأوفردرايف)', es: 'Servo y cinta B2 (sobremarcha)', fr: 'Servo et bande B2 (surmultipliée)' },
      d: { en: 'Holds the first ring gear for 1st and 6th.',
           ar: 'يثبّت حلقة المجموعة الأولى في الغيار الأول والسادس.',
           es: 'Fija el primer anillo en 1ª y 6ª.',
           fr: 'Bloque le premier anneau en 1er et 6e.' },
      sp: [['travel', '2.0 mm'], ['press', '2.5–5.0 bar']], sym: ['slip', 'erratic'], dtc: ['P0746'], test: 'band',
      at: [999, 250], hit: { x: 964, y: 194, w: 70, h: 124 } },
    { id: 'c4', g: 'gear', n: { en: 'Overdrive clutch pack (C4)', ar: 'حزمة مشد الأوفردرايف (C4)', es: 'Kit embrague sobremarcha (C4)', fr: 'Pack embrayage surmultipliée (C4)' },
      d: { en: 'Clutches the input to the overdrive section for 4th–6th.',
           ar: 'يوصل الإدخال بقسم الأوفردرايف في الغيارات 4–6.',
           es: 'Acopla entrada a la sobremarcha en 4ª–6ª.',
           fr: "Couple l'entrée à la surmultipliée en 4e–6e." },
      sp: [['cap', '4 plates / 4 steel'], ['press', '1.8–4.5 bar']], sym: ['harsh', 'flare'], dtc: ['P0733'], test: 'pressure',
      at: [1070, 250], hit: { x: 1030, y: 198, w: 80, h: 104 } },
    { id: 'outShaft', g: 'out', n: { en: 'Output shaft', ar: 'عمود الإخراج', es: 'Eje de salida', fr: 'Arbre de sortie' },
      d: { en: 'Delivers drive torque to the axle shafts.',
           ar: 'ينقل عزم الدفع إلى أعمدة المحور.',
           es: 'Entrega el par a los cardanes.',
           fr: 'Transmet le couple aux arbres de pont.' },
      sp: [['torque', '620 Nm'], ['speed', '0–9 000 rpm']], sym: ['noise', 'leak'], dtc: ['P0700'], test: 'noise',
      at: [1160, 250], hit: { x: 1108, y: 232, w: 160, h: 36 } },
    { id: 'oss', g: 'elec', n: { en: 'Output speed sensor (OSS)', ar: 'حساس سرعة الإخراج (OSS)', es: 'Sensor de velocidad de salida', fr: 'Capteur de vitesse de sortie' },
      d: { en: 'Measures output shaft speed — the TCM uses it to judge ratios.',
           ar: 'يقيس سرعة عمود الإخراج ويستخدمه TCM للحكم على النسب.',
           es: 'Mide la velocidad de salida para validar ratios.',
           fr: 'Mesure la vitesse de sortie pour valider les rapports.' },
      sp: [['speed', '0–12 000 rpm'], ['resist', '1–2 kΩ']], sym: ['erratic', 'code', 'mil'], dtc: ['P0720', 'P0721'], test: 'oss',
      at: [1196, 250], hit: { cx: 1196, cy: 250, r: 22 } },
    { id: 'axle', g: 'out', n: { en: 'Axle shafts & CV joints', ar: 'أعمدة المحور والوصلات', es: 'Cardanes y juntas homocinéticas', fr: 'Arbres de pont et joints homocinétiques' },
      d: { en: 'Deliver wheel torque through constant velocity joints.',
           ar: 'تنقل عزم العجلة عبر وصلات السرعة الثابتة.',
           es: 'Transmiten el par con juntas homocinéticas.',
           fr: 'Transmettent le couple par joints homocinétiques.' },
      sp: [['torque', '1 400 Nm'], ['speed', '0–5 000 rpm']], sym: ['noise', 'shudder'], dtc: [], test: 'noise',
      at: [1350, 250], hit: { x: 1264, y: 230, w: 180, h: 40 } },
    { id: 'pump', g: 'fluid', n: { en: 'Oil pump (vane)', ar: 'مضخة الزيت (ريشية)', es: 'Bomba de aceite (paletas)', fr: 'Pompe à huile (palette)' },
      d: { en: 'Driven by the converter housing — supplies the whole circuit.',
           ar: 'تدار بغلاف المحول وتموّن الدائرة بالكامل.',
           es: 'Accionada por la carcasa y alimenta todo el circuito.',
           fr: 'Entraînée par la carcasa, alimente tout le circuit.' },
      sp: [['press', '1.4–6.5 bar'], ['cap', '4–22 L/min']], sym: ['flare', 'harsh', 'slip'], dtc: ['P0748'], test: 'pressure',
      at: [256, 404], hit: { x: 192, y: 362, w: 130, h: 84 } },
    { id: 'filter', g: 'fluid', n: { en: 'Filter, pickup & oil pan', ar: 'الفلتر والماص وحوض الزيت', es: 'Filtro, cazoleta y cárter', fr: 'Filtre, crépine et carter' },
      d: { en: 'The pickup feeds the pump and the filter traps wear debris.',
           ar: 'الماص يغذّي المضخة والفلتر يحجز الشوائب.',
           es: 'La cazoleta alimenta la bomba y el filtro retiene restos.',
           fr: 'La crépine alimente la pompe, le filtre retient les débris.' },
      sp: [['oil', '6.0 L ATF'], ['gap', '0.4–0.6 mm']], sym: ['leak', 'flare', 'hot'], dtc: ['P0700'], test: 'level',
      at: [383, 442], hit: { x: 330, y: 376, w: 104, h: 104 } },
    { id: 'vb', g: 'hyd', n: { en: 'Valve body & separator plate', ar: 'مخ الأوامر ولوح الفاصل', es: 'Cuerpo de válvulas y separador', fr: 'Corps de soupapes et séparateur' },
      d: { en: 'Distributes pressurised oil to every clutch circuit.',
           ar: 'يوزّع الزيت المضغوط على كل دوائر المشدات.',
           es: 'Distribuye aceite presurizado a cada circuito.',
           fr: "Distribue l'huile sous pression à chaque circuit." },
      sp: [['press', '1.4–6.5 bar'], ['oil', '18 channels']], sym: ['harsh', 'flare', 'erratic'], dtc: ['P0748'], test: 'pressure',
      at: [650, 372], hit: { x: 448, y: 368, w: 404, h: 102 } },
    { id: 'accum', g: 'hyd', n: { en: 'Accumulator', ar: 'المخزّن (Accumulator)', es: 'Acumulador', fr: 'Accumulateur' },
      d: { en: 'Softens the pressure step so clutches fill without flare.',
           ar: 'يلطّخ حدة الضغط ليمتلئ المشد دون تذبذب.',
           es: 'Suaviza el escalón de presión para evitar tirones.',
           fr: 'Adoucit le palier de pression pour éviter les à-coups.' },
      sp: [['press', '2.5–4.0 bar'], ['travel', '4 mm']], sym: ['flare', 'harsh', 'erratic'], dtc: ['P0700'], test: 'band',
      at: [892, 414], hit: { cx: 892, cy: 414, r: 34 } },
    { id: 'pcv', g: 'hyd', n: { en: 'Pressure control valve', ar: 'صمام التحكم بالضغط', es: 'Válvula de control de presión', fr: 'Soupape de régulation de pression' },
      d: { en: 'Modulates line pressure with load, temperature and throttle.',
           ar: 'ينظّم ضغط الخط حسب الحمل والحرارة والخانق.',
           es: 'Modula la presión con carga, temperatura y acelerador.',
           fr: 'Module la pression selon charge, température et accélérateur.' },
      sp: [['press', '1.4–6.5 bar'], ['duty', 'PWM 15–85 %']], sym: ['slip', 'flare', 'harsh'], dtc: ['P0748', 'P0796'], test: 'pressure',
      at: [524, 398], hit: { cx: 524, cy: 398, r: 22 } },
    { id: 'solTCC', g: 'elec', n: { en: 'Lock-up solenoid (TCC)', ar: 'سولونويد القفل (TCC)', es: 'Solenoide de bloqueo (TCC)', fr: 'Solénoïde de verrouillage (TCC)' },
      d: { en: 'PWM valve that commands the lock-up clutch apply pressure.',
           ar: 'صمام PWM يتحكم بضغط مشد القفل.',
           es: 'Válvula PWM que comanda el embrague de bloqueo.',
           fr: 'Électrovanne PWM commandant le blocage.' },
      sp: [['curr', '0.35–1.4 A'], ['resist', '3–7 Ω']], sym: ['shudder', 'slip', 'code'], dtc: ['P0740'], test: 'solenoid',
      at: [500, 494], hit: { x: 466, y: 490, w: 60, h: 72 } },
    { id: 'solA', g: 'elec', n: { en: 'Shift solenoid A (C1)', ar: 'سولونويد التبديل A (C1)', es: 'Solenoide de cambio A (C1)', fr: 'Solénoïde de passage A (C1)' },
      d: { en: 'Energises the forward clutch circuit for 1st gear.',
           ar: 'يفعّل دائرة مشد الأمام في الغيار الأول.',
           es: 'Activa el circuito del embrague de 1ª.',
           fr: "Active le circuit de l'embrayage avant." },
      sp: [['curr', '0.30–1.2 A'], ['resist', '3–7 Ω']], sym: ['noeng', 'erratic', 'code'], dtc: ['P0750'], test: 'solenoid',
      at: [562, 494], hit: { x: 528, y: 490, w: 60, h: 72 } },
    { id: 'solB', g: 'elec', n: { en: 'Shift solenoid B (C2)', ar: 'سولونويد التبديل B (C2)', es: 'Solenoide de cambio B (C2)', fr: 'Solénoïde de passage B (C2)' },
      d: { en: 'Energises the direct clutch circuit for 3rd gear.',
           ar: 'يفعّل دائرة المشد المباشر في الغيار الثالث.',
           es: 'Activa el circuito directo para 3ª.',
           fr: 'Active le circuit direct pour la 3e.' },
      sp: [['curr', '0.30–1.2 A'], ['resist', '3–7 Ω']], sym: ['harsh', 'erratic', 'code'], dtc: ['P0751'], test: 'solenoid',
      at: [624, 494], hit: { x: 592, y: 490, w: 60, h: 72 } },
    { id: 'solC', g: 'elec', n: { en: 'Shift solenoid C (C3)', ar: 'سولونويد التبديل C (C3)', es: 'Solenoide de cambio C (C3)', fr: 'Solénoïde de passage C (C3)' },
      d: { en: 'Feeds the intermediate clutch circuit for 1st and 5th–6th.',
           ar: 'يغذّي دائرة المشد الوسيط في الغيار الأول و5–6.',
           es: 'Alimenta el circuito intermedio en 1ª y 5ª–6ª.',
           fr: 'Alimente le circuit intermédiaire.' },
      sp: [['curr', '0.30–1.2 A'], ['resist', '3–7 Ω']], sym: ['flare', 'erratic', 'code'], dtc: ['P0754'], test: 'solenoid',
      at: [686, 494], hit: { x: 654, y: 490, w: 60, h: 72 } },
    { id: 'solD', g: 'elec', n: { en: 'Shift solenoid D (C4)', ar: 'سولونويد التبديل D (C4)', es: 'Solenoide de cambio D (C4)', fr: 'Solénoïde de passage D (C4)' },
      d: { en: 'Commands the overdrive clutch for 4th–6th.',
           ar: 'يأمر بمشد الأوفردرايف في الغيارات 4–6.',
           es: 'Ordena el embrague de sobremarcha 4ª–6ª.',
           fr: "Commande l'embrayage surmultipliée 4e–6e." },
      sp: [['curr', '0.30–1.2 A'], ['resist', '3–7 Ω']], sym: ['erratic', 'harsh', 'code'], dtc: ['P0755'], test: 'solenoid',
      at: [748, 494], hit: { x: 716, y: 490, w: 60, h: 72 } },
    { id: 'cooler', g: 'fluid', n: { en: 'Oil cooler / heat exchanger', ar: 'مبرد الزيت / المبادل الحراري', es: 'Radiador de aceite / intercambiador', fr: 'Refroidisseur d’huile / échangeur' },
      d: { en: 'Drops fluid temperature by dumping heat into engine coolant.',
           ar: 'يخفض حرارة الزيت بتبادلها مع سائل التبريد.',
           es: 'Baja la temperatura del aceite con el refrigerante.',
           fr: 'Abaissent la température par le liquide de refroidissement.' },
      sp: [['temp', '≤ 105 °C'], ['cap', '6–12 L/min']], sym: ['hot', 'flare', 'mil'], dtc: ['P0218'], test: 'cooler',
      at: [1055, 378], hit: { x: 954, y: 374, w: 202, h: 94 } },
    { id: 'tcm', g: 'elec', n: { en: 'Transmission control module', ar: 'وحدة التحكم بالناقل (TCM)', es: 'Módulo de control de transmisión', fr: 'Calculateur de boîte' },
      d: { en: 'Runs the shift strategy, pressure map and fault memory.',
           ar: 'يدير استراتيجية التبديل وخريطة الضغط وذاكرة الأعطال.',
           es: 'Gestiona estrategia de cambio, mapa de presión y memoria.',
           fr: 'Gère la stratégie de passage, la carte de pression et la mémoire.' },
      sp: [['curr', '0.6–1.2 A'], ['press', 'CAN / K-line']], sym: ['code', 'mil', 'erratic'], dtc: ['P0718', 'P0700'], test: 'circuit',
      at: [1378, 42], hit: { x: 1286, y: 38, w: 184, h: 86 } },
  ];
  const PART_BY_ID = {};
  PARTS.forEach(p => { PART_BY_ID[p.id] = p; });

  /* ========================= 5 · gear strategy ========================= */
  const RATIO = [3.60, 2.20, 1.54, 1.00, 0.85, 0.68];
  const FINAL_DRIVE = 3.73;
  const GEAR_CFG = {
    1: { cl: ['C1', 'C3'], band: 'B2', sol: ['A', 'C'], mode: 'forward',   desc: 'C1 + C3 applied · B2 holds the first ring gear' },
    2: { cl: ['C1', 'C2'], band: 'B1', sol: ['A', 'B'], mode: 'forward',   desc: 'C1 + C2 applied · B1 holds the sun gear' },
    3: { cl: ['C2', 'C3'], band: 'B1', sol: ['B', 'C'], mode: 'direct',    desc: 'C2 + C3 applied · direct drive from the input' },
    4: { cl: ['C2', 'C4'], band: 'B1', sol: ['B', 'D'], mode: 'overdrive', desc: 'C2 + C4 applied · overdrive clutch engaged' },
    5: { cl: ['C3', 'C4'], band: 'B1', sol: ['C', 'D'], mode: 'overdrive', desc: 'C3 + C4 applied · intermediate + overdrive' },
    6: { cl: ['C3', 'C4'], band: 'B2', sol: ['C', 'D'], mode: 'overdrive', desc: 'C3 + C4 applied · B2 for the lowest overdrive' },
  };
  const SOL_TO_CLUTCH = { A: 'C1', B: 'C2', C: 'C3', D: 'C4' };

  /* ========================= 6 · fault catalogue ========================= */
  const INJECT = {
    flex: { code: '—', sev: 'warn', txt: { en: 'Cracked flexplate — driveline shudder under load', ar: 'قرص اهتزاز متشقق — اهتزاز عند الحمل', es: 'Placa flexible agrietada — vibración con carga', fr: 'Plaque fissurée — vibration en charge' } },
    tcPump: { code: 'P0748', sev: 'bad', txt: { en: 'Converter pump worn — no torque multiplication', ar: 'مضخة المحول متآكلة — لا مضاعفة للعزم', es: 'Bomba de la caja desgastada — sin multiplicar par', fr: 'Pompe usée — plus de multiplication de couple' } },
    tcTurbine: { code: 'P0741', sev: 'bad', txt: { en: 'Turbine blade damage — slip under load', ar: 'تلف شفرات التوربين — انزلاق عند الحمل', es: 'Palas de turbina dañadas — patina en carga', fr: 'Aubes de turbine endommagées — patine en charge' } },
    tcStator: { code: 'P0741', sev: 'bad', txt: { en: 'One-way clutch freewheels — converter never multiplies torque', ar: 'القفل أحادي الاتجاه يحرر — لا مضاعفة للعزم أبداً', es: 'Embrague unidireccional libre — la caja no multiplica', fr: 'Embrage unidirectionnel libre — jamais de multiplication' } },
    tcLockup: { code: 'P0741', sev: 'bad', txt: { en: 'Lock-up clutch slips — converter never locks', ar: 'مشد القفل ينزلق — المحول لا يقفل أبداً', es: 'Embrague de bloqueo patina — la caja nunca bloquea', fr: 'Embrayage de verrouillage patine — jamais bloqué' } },
    inputShaft: { code: 'P0742', sev: 'warn', txt: { en: 'Input shaft spline / bearing wear', ar: 'تآكل أسنان عمود الإدخال أو محمله', es: 'Estría o rodamiento del eje de entrada gastados', fr: "Splines ou palier d'entrée usés" } },
    c1: { code: 'P0730', sev: 'bad', txt: { en: 'Forward clutch slip — wrong ratio in 1st/2nd', ar: 'مشد الأمام ينزلق — نسبة خاطئة في الغيار 1–2', es: 'Embrague adelante patina — relación errónea en 1ª/2ª', fr: 'Embrayage avant patine — mauvais rapport en 1er/2e' } },
    pg1: { code: 'P0730', sev: 'bad', txt: { en: 'Planetary set 1 tooth wear — ratio error', ar: 'تآكل أسنان المجموعة الكوكبية الأولى — خطأ في النسبة', es: 'Dientes del tren 1 gastados — error de relación', fr: 'Dents du train 1 usées — erreur de rapport' } },
    c2: { code: 'P0731', sev: 'bad', txt: { en: 'Direct clutch slip — wrong ratio in 3rd', ar: 'مشد المباشر ينزلق — نسبة خاطئة في الغيار الثالث', es: 'Embrague directo patina — relación errónea en 3ª', fr: 'Embrayage direct patine — mauvais rapport en 3e' } },
    b1: { code: 'P0746', sev: 'bad', txt: { en: 'Band B1 will not hold — band slip in 2nd', ar: 'حزام B1 لا يمسك — انزلاق الحزام في الغيار الثاني', es: 'Cinta B1 no agarra — patina en 2ª', fr: 'Bande B1 ne tient pas — patine en 2e' } },
    pg2: { code: 'P0734', sev: 'bad', txt: { en: 'Planetary set 2 wear — ratio error in 4th–6th', ar: 'تآكل المجموعة الكوكبية الثانية — خطأ في الغيارات 4–6', es: 'Tren planetario 2 gastado — error en 4ª–6ª', fr: 'Train planétaire 2 usé — erreur en 4e–6e' } },
    c3: { code: 'P0732', sev: 'bad', txt: { en: 'Intermediate clutch slip — wrong ratio in 1st/5th/6th', ar: 'مشد الوسيط ينزلق — نسبة خاطئة في 1 و5–6', es: 'Embrague intermedio patina — relación en 1ª/5ª/6ª', fr: 'Embrayage intermédiaire patine — rapport en 1er/5e/6e' } },
    b2: { code: 'P0746', sev: 'bad', txt: { en: 'Band B2 slips — 1st/6th engagement affected', ar: 'انزلاق حزام B2 — تأثر التعشيق في 1 و6', es: 'Cinta B2 patina — afecta 1ª/6ª', fr: 'Bande B2 patine — affecte 1er/6e' } },
    c4: { code: 'P0733', sev: 'bad', txt: { en: 'Overdrive clutch slip — ratio error in 4th–6th', ar: 'مشد الأوفردرايف ينزلق — خطأ في النسبة 4–6', es: 'Embrague sobremarcha patina — error en 4ª–6ª', fr: 'Embrayage surmultipliée patine — erreur en 4e–6e' } },
    outShaft: { code: 'P0700', sev: 'warn', txt: { en: 'Output shaft bushing wear — noise under load', ar: 'تآكل جلبة عمود الإخراج — صوت عند الحمل', es: 'Casquillo del eje de salida gastado — ruido en carga', fr: 'Douilles d’arbre de sortie usées — bruit en charge' } },
    oss: { code: 'P0720', sev: 'bad', txt: { en: 'Output speed sensor circuit open', ar: 'دائرة حساس سرعة الإخراج مفتوحة', es: 'Circuito del sensor de velocidad abierto', fr: 'Circuit du capteur de vitesse ouvert' } },
    axle: { code: '—', sev: 'warn', txt: { en: 'CV joint wear — click on turn / shudder in drive', ar: 'تآكل وصلة المحور — طقطقة عند الالتفاف', es: 'Junta homocinética gastada — clic al girar', fr: 'Joint homocinétique usé — clic en virage' } },
    pump: { code: 'P0748', sev: 'bad', txt: { en: 'Oil pump flow below specification — starvation', ar: 'تدفق مضخة الزيت أقل من المواصفة — نقص تغذية', es: 'Flujo de bomba bajo especificación — falta de aceite', fr: 'Débit de pompe insuffisant — sous-alimentation' } },
    filter: { code: 'P0700', sev: 'warn', txt: { en: 'Filter restriction / low fluid level', ar: 'انسداد الفلتر أو نقص مستوى الزيت', es: 'Filtro tapado / nivel de aceite bajo', fr: 'Filtre encrassé / niveau d’huile bas' } },
    vb: { code: 'P0748', sev: 'bad', txt: { en: 'Valve body channel blocked — pressure to C2 missing', ar: 'انسداد قناة في مخ الأوامر — لا يوجد ضغط لدائرة C2', es: 'Canal bloqueado en el cuerpo de válvulas — falta presión a C2', fr: 'Canal bouché dans le corps de soupapes — pression C2 absente' } },
    accum: { code: 'P0700', sev: 'warn', txt: { en: 'Accumulator piston stuck — clutch fill ramp invalid', ar: 'مكبس المخزن متوقف — منحنى ملء المشد غير صحيح', es: 'Pistón del acumulador atascado — rampa de llenado inválida', fr: 'Piston d’accumulateur bloqué — rampe de remplissage invalide' } },
    pcv: { code: 'P0796', sev: 'bad', txt: { en: 'Pressure control valve not regulating — line pressure fixed', ar: 'صمام التحكم بالضغط لا ينظّم — ضغط الخط ثابت', es: 'La válvula de presión no regula — presión fija', fr: 'Soupape de pression non régulée — pression figée' } },
    solTCC: { code: 'P0740', sev: 'bad', txt: { en: 'Lock-up solenoid circuit open — no apply pressure', ar: 'دائرة سولونويد القفل مفتوحة — لا يوجد ضغط تطبيق', es: 'Circuito de solenoide de bloqueo abierto', fr: 'Circuit du solénoïde de verrouillage ouvert' } },
    solA: { code: 'P0750', sev: 'bad', txt: { en: 'Shift solenoid A not switching — 1st gear unavailable', ar: 'سولونويد التبديل A لا يعمل — الغيار الأول غير متاح', es: 'Solenoide A no conmuta — 1ª no disponible', fr: 'Solénoïde A ne commute pas — 1er indisponible' } },
    solB: { code: 'P0751', sev: 'bad', txt: { en: 'Shift solenoid B not switching — 3rd gear unavailable', ar: 'سولونويد التبديل B لا يعمل — الغيار الثالث غير متاح', es: 'Solenoide B no conmuta — 3ª no disponible', fr: 'Solénoïde B ne commute pas — 3e indisponible' } },
    solC: { code: 'P0754', sev: 'bad', txt: { en: 'Shift solenoid C not switching — 5th/6th unavailable', ar: 'سولونويد التبديل C لا يعمل — الغيار 5–6 غير متاح', es: 'Solenoide C no conmuta — 5ª/6ª no disponibles', fr: 'Solénoïde C ne commute pas — 5e/6e indisponibles' } },
    solD: { code: 'P0755', sev: 'bad', txt: { en: 'Shift solenoid D not switching — overdrive unavailable', ar: 'سولونويد التبديل D لا يعمل — الأوفردرايف غير متاح', es: 'Solenoide D no conmuta — sobremarcha no disponible', fr: 'Solénoïde D ne commute pas — surmultipliée indisponible' } },
    cooler: { code: 'P0218', sev: 'bad', txt: { en: 'Cooler flow restricted — fluid over temperature', ar: 'تقييد تدفق المبرد — ارتفاع حرارة الزيت', es: 'Flujo del refrigerador restringido — fluido caliente', fr: 'Débit du refroidisseur restreint — fluide surchauffé' } },
    tcm: { code: 'P0718', sev: 'bad', txt: { en: 'TCM power / ground circuit fault', ar: 'عطل في دائرة تغذية TCM أو أرضه', es: 'Fallo de alimentación o masa del TCM', fr: 'Défaut d’alimentation ou de masse du calculateur' } },
  };
  /* localising path per component — built from the translated group and
     part names so the banner never mixes languages */
  function pathFor(id) {
    const p = PART_BY_ID[id];
    if (!p) return [];
    return [LT(GROUP_BY_ID[p.g].n), LT(p.n)];
  }

  /* ========================= 7 · live model ========================= */
  /* one model feeds the drawing, the hydraulic map, the fault map and the
     tests — the page can never show two different truths. */
  function buildModel(s, ctx) {
    const inj = ctx.inject || {};
    const iso = ctx.isolated || {};
    const on = s.engineOn;
    const rpm = on ? s.rpm : 0;
    const load = clamp(s.loadPct || 0, 0, 100);
    const gear = clamp(s.gear || 1, 1, 6);
    const cfg = GEAR_CFG[gear];
    const ratio = RATIO[gear - 1];

    /* fluid temperature — a restricted cooler adds heat */
    let temp = s.transTempC || 40;
    if (inj.cooler) temp += 26;
    if (inj.filter) temp += 8;

    /* line pressure — load and temperature, degraded by pump / PCV faults */
    let lineP = 1.5 + load * 0.046 + (temp > 100 ? -0.35 : 0);
    if (inj.pump) lineP *= 0.42;
    if (inj.pcv) lineP = 1.15;
    if (inj.vb) lineP *= 0.82;
    lineP = clamp(lineP, 0, 6.6);

    /* converter — torque multiplication while unlocked */
    const lockedUp = !!(on && load < 78 && (s.mode === 'cruise' || s.mode === 'accel' || s.mode === 'wot')
      && !inj.tcLockup && !inj.solTCC && !inj.tcStator);
    let mult = 1 + clamp(1 - rpm / 2600, 0, 1) * 0.95;
    if (inj.tcStator || inj.tcPump) mult = 1;
    const turbineRpm = on ? rpm / mult : 0;
    const slipPct = on ? clamp((rpm - turbineRpm) / Math.max(1, rpm) * 100, 0, 100) : 0;
    const outRpm = turbineRpm / ratio;
    const speedKmh = outRpm / FINAL_DRIVE * 0.1206;
    const tqEngine = on ? 55 + load * 3.1 : 0;
    const tqOut = on ? tqEngine * mult * ratio * 0.92 : 0;

    /* clutch + band pressures for the current gear */
    const cl = {};
    ['C1', 'C2', 'C3', 'C4'].forEach(k => {
      const applied = cfg.cl.indexOf(k) >= 0;
      let p = applied ? lineP * 0.96 : 0;
      const pid = k.toLowerCase();
      if (inj[pid]) p *= 0.34;
      if (iso[pid]) p = 0;
      cl[k] = { applied, p: clamp(p, 0, 6.6) };
    });
    const bandApplied = cfg.band === 'B1' || cfg.band === 'B2';
    let bandP = bandApplied ? lineP * 0.88 : 0;
    if (inj[cfg.band.toLowerCase()]) bandP *= 0.3;
    const bands = {
      B1: { applied: cfg.band === 'B1', p: cfg.band === 'B1' ? bandP : 0 },
      B2: { applied: cfg.band === 'B2', p: cfg.band === 'B2' ? bandP : 0 },
    };

    /* ratio error — a slipping clutch or band changes the real ratio */
    let realRatio = ratio;
    const slipping = [];
    ['C1', 'C2', 'C3', 'C4'].forEach(k => {
      if (cl[k].applied && cl[k].p < lineP * 0.55) { realRatio = ratio * 1.22; slipping.push(k); }
    });
    if (bandApplied && bandP < lineP * 0.55) { realRatio = ratio * 1.18; slipping.push(cfg.band); }

    /* solenoids */
    const sol = {
      TCC: { on: lockedUp, duty: lockedUp ? clamp(35 + load * 0.4, 0, 95) : 0, curr: lockedUp ? 0.55 + load * 0.006 : 0 },
      A: { on: false, duty: 0, curr: 0 }, B: { on: false, duty: 0, curr: 0 },
      C: { on: false, duty: 0, curr: 0 }, D: { on: false, duty: 0, curr: 0 },
    };
    cfg.sol.forEach(k => { sol[k].on = true; });
    ['A', 'B', 'C', 'D', 'TCC'].forEach(k => {
      if (inj['sol' + k]) sol[k].on = false;
      if (iso['sol' + k]) sol[k].on = false;
    });
    Object.keys(sol).forEach(k => {
      if (!sol[k].on) { sol[k].curr = 0; sol[k].duty = 0; }
      else if (!sol[k].duty) sol[k].curr = 0.72;
    });
    /* a dead shift solenoid means its clutch never applies */
    Object.keys(SOL_TO_CLUTCH).forEach(sk => {
      const clutchKey = SOL_TO_CLUTCH[sk];
      if (!sol[sk].on && cl[clutchKey].applied) cl[clutchKey].p = 0;
    });

    /* oil condition — wear from mileage and heat */
    const wear = clamp((s.odoKm || 0) / 2600 + (temp > 100 ? 12 : 0) + (inj.filter ? 18 : 0), 0, 100);
    const condition = clamp(100 - wear, 0, 100);

    /* cooler performance */
    const coolerIn = temp;
    const coolerOut = clamp(temp - (inj.cooler ? 3 : 11), 20, 140);

    /* TCM state */
    let tcmState = 'ok';
    if (inj.tcm) tcmState = 'bad';
    else if (!on) tcmState = 'off';
    else if ((s.volt || 0) < 12.3) tcmState = 'bad';
    else if ((s.volt || 0) < 13.0) tcmState = 'warn';

    return {
      on, rpm, load, gear, cfg, ratio, realRatio, lineP, temp, mult, turbineRpm, slipPct,
      outRpm, speedKmh, tqEngine, tqOut, cl, bands, bandApplied, sol, wear, condition,
      coolerIn, coolerOut, tcmState, lockedUp, slipping, inj, iso, mode: s.mode || 'idle',
      volt: s.volt || 0, speedSim: s.speedKmh || 0, odo: s.odoKm || 0,
    };
  }

  /* evaluate the model — every active finding, worst first */
  function evaluate(m) {
    const out = [];
    const add = (part, code, sev, txt) => { if (part && PART_BY_ID[part]) out.push({ part, code, sev, txt }); };

    Object.keys(m.inj).forEach(id => {
      const inj = INJECT[id];
      if (inj) add(id, inj.code, inj.sev, LT(inj.txt));
    });

    if (m.on) {
      if (m.slipPct > 18 && m.speedKmh > 35 && !m.inj.tcLockup && !m.inj.tcStator)
        add('tcLockup', 'P0715', m.slipPct > 30 ? 'bad' : 'warn',
          fmt('tx.m.conv', { slip: m.slipPct.toFixed(0) }));
      if (m.lineP < 2.1 && m.load > 25 && !m.inj.pump && !m.inj.pcv && !m.inj.vb)
        add('pcv', 'P0748', 'warn', fmt('tx.m.lp', { p: m.lineP.toFixed(2) }));
      if (m.temp > 112)
        add('cooler', 'P0218', m.temp > 120 ? 'bad' : 'warn', fmt('tx.m.temp', { t: m.temp.toFixed(0) }));
      if (m.volt < 12.3)
        add('tcm', 'P0718', 'bad', fmt('tx.m.supply', { v: m.volt.toFixed(1) }));
      if (m.slipping.length && Math.abs(m.realRatio / m.ratio - 1) > 0.08) {
        const first = m.slipping[0];
        add(first.toLowerCase(), (first === 'B1' || first === 'B2') ? 'P0746' : 'P0730', 'bad',
          fmt('tx.m.ratio', { e: ((m.realRatio / m.ratio - 1) * 100).toFixed(0), c: first }));
      }
      if (m.condition < 45)
        add('filter', 'P0700', 'warn', fmt('tx.m.cond', { c: m.condition.toFixed(0) }));

      /* isolated components — the operator took them out of the circuit */
      ['C1', 'C2', 'C3', 'C4'].forEach(k => {
        const pid = k.toLowerCase();
        if (m.iso[pid]) add(pid, k === 'C1' ? 'P0730' : k === 'C2' ? 'P0731' : k === 'C3' ? 'P0732' : 'P0733', 'bad', fmt('tx.m.clutchIso', { c: k }));
      });
      Object.keys(SOL_TO_CLUTCH).forEach(sk => {
        if (m.iso['sol' + sk]) add('sol' + sk, sk === 'A' ? 'P0750' : sk === 'B' ? 'P0751' : sk === 'C' ? 'P0754' : 'P0755', 'bad', fmt('tx.m.solIso', { s: sk, c: SOL_TO_CLUTCH[sk] }));
      });
      if (m.iso.solTCC) add('solTCC', 'P0740', 'warn', fmt('tx.m.tccIso', {}));
    }
    out.sort((a, b) => sevRank(a.sev) - sevRank(b.sev));
    return out;
  }

  /* ========================= 8 · artwork ========================= */
  /* geometry helpers — every rotating element is drawn from real numbers
     (tooth counts, clearances, plate stacks) so the drawing reads like a
     workshop manual rather than a wire-frame. */
  function polar(cx, cy, r, deg) {
    const a = deg * Math.PI / 180;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  }
  function gearOutline(cx, cy, rOut, rIn, teeth, duty) {
    const d0 = duty == null ? 0.42 : duty;
    const step = 360 / teeth;
    const pts = [];
    for (let i = 0; i < teeth; i++) {
      const a = i * step;
      pts.push([a, rIn]);
      pts.push([a + step * (0.5 - d0 / 2), rOut]);
      pts.push([a + step * (0.5 + d0 / 2), rOut]);
      pts.push([a + step, rIn]);
    }
    let d = '';
    for (let i = 0; i < pts.length; i++) {
      const p = polar(cx, cy, pts[i][1], pts[i][0]);
      d += (i === 0 ? 'M' : 'L') + p[0].toFixed(2) + ' ' + p[1].toFixed(2);
    }
    return d + 'Z';
  }
  function circlePath(cx, cy, r) {
    return 'M' + (cx - r).toFixed(2) + ' ' + cy.toFixed(2) +
      ' A' + r.toFixed(2) + ' ' + r.toFixed(2) + ' 0 1 0 ' + (cx + r).toFixed(2) + ' ' + cy.toFixed(2) +
      ' A' + r.toFixed(2) + ' ' + r.toFixed(2) + ' 0 1 0 ' + (cx - r).toFixed(2) + ' ' + cy.toFixed(2) + 'Z';
  }
  function bolts(cx, cy, r, n, size) {
    let s = '';
    for (let i = 0; i < n; i++) {
      const p = polar(cx, cy, r, i * (360 / n));
      s += `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${size}" fill="#5c6870" stroke="#20282d" stroke-width=".8"/>`;
      s += `<circle cx="${p[0].toFixed(1)}" cy="${(p[1] - size * 0.35).toFixed(1)}" r="${(size * 0.45).toFixed(1)}" fill="#98a5ad" opacity=".7"/>`;
    }
    return s;
  }
  function spline(x, y, w, h, n) {
    let s = '';
    for (let i = 0; i < n; i++) {
      const px = x + (i + 0.5) * (w / n);
      s += `<rect x="${px.toFixed(1)}" y="${y}" width="1.6" height="${h}" fill="#2b343a"/>`;
    }
    return s;
  }
  function spring(x, y, w, h, coils) {
    let d = `M${x} ${y + h}`;
    const step = h / coils;
    for (let i = 0; i < coils; i++) {
      d += ` L${(x + w).toFixed(1)} ${(y + h - step * (i + 0.5)).toFixed(1)}`;
      d += ` L${x.toFixed(1)} ${(y + h - step * (i + 1)).toFixed(1)}`;
    }
    return `<path d="${d}" fill="none" stroke="#8f9ba3" stroke-width="1.6" stroke-linejoin="round"/>`;
  }
  function hatchRect(x, y, w, h, rx) {
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx || 0}" fill="url(#txHatch)" stroke="#2c363d" stroke-width="1"/>`;
  }

  /* ========================= 9 · hydraulic circuit drawing ========================= */
  function hydSvg() {
    const s = [];
    const clutchNode = (id, x, label) => `
      <g class="tx-hyd-clutch" data-part="${id}">
        <rect x="${x - 52}" y="54" width="104" height="74" rx="9" fill="url(#txSteel)" stroke="#48535a" stroke-width="1.2"/>
        <rect x="${x - 44}" y="62" width="88" height="12" rx="3" fill="#8a5a36" stroke="#10171c" stroke-width=".7"/>
        <rect x="${x - 44}" y="78" width="88" height="12" rx="3" fill="#a7b6bf" stroke="#10171c" stroke-width=".7"/>
        <rect x="${x - 44}" y="94" width="88" height="12" rx="3" fill="#8a5a36" stroke="#10171c" stroke-width=".7"/>
        <rect x="${x - 58}" y="128" width="10" height="34" rx="3" fill="url(#txPiston)" stroke="#3d474e" stroke-width="1"/>
        <text x="${x}" y="150" class="tx-tiny tx-ctr">${label}</text>
        <text id="txHydP_${id}" class="tx-hyd-val tx-ctr" x="${x}" y="44">—</text>
      </g>`;
    s.push(`<g class="tx-case">
      <rect x="40" y="300" width="1420" height="180" rx="12" fill="none" stroke="#3d4a53" stroke-width="1.4" stroke-dasharray="7 6"/>
      <text x="52" y="468" class="tx-note">SUMP / RESERVOIR</text>
    </g>`);
    s.push(`<g class="tx-hyd-nodes">
      <g data-part="pump">
        <circle cx="150" cy="360" r="42" fill="url(#txCast)" stroke="#3d474e" stroke-width="1.3"/>
        <circle cx="150" cy="360" r="32" fill="#12181d" stroke="#39434a"/>
        <circle cx="150" cy="360" r="13" fill="url(#txSteel)" stroke="#48535a" stroke-width="1"/>
        ${(() => { let v = ''; for (let i = 0; i < 6; i++) { const a = i * 60 * Math.PI / 180; const px = 150 + 26 * Math.cos(a), py = 360 + 26 * Math.sin(a); v += `<rect x="${(px - 9).toFixed(1)}" y="${(py - 3.5).toFixed(1)}" width="18" height="7" rx="2.5" fill="#9aa8b0" stroke="#39434a" stroke-width=".7"/>`; } return v; })()}
        <text x="150" y="418" class="tx-tiny tx-ctr">OIL PUMP</text>
        <text id="txHydP_pump" class="tx-hyd-val tx-ctr" x="150" y="292">—</text>
      </g>
      <g data-part="filter">
        <rect x="240" y="318" width="86" height="84" rx="10" fill="url(#txSteel)" stroke="#48535a" stroke-width="1.2"/>
        <rect x="248" y="326" width="70" height="68" fill="#5d6a72" opacity=".55"/>
        <text x="283" y="418" class="tx-tiny tx-ctr">FILTER</text>
      </g>
      <g data-part="vb">
        <rect x="470" y="250" width="420" height="150" rx="12" fill="url(#txHatch)" stroke="#2c363d" stroke-width="1.2"/>
        <rect x="482" y="262" width="396" height="126" rx="8" fill="#141b20" opacity=".8"/>
        <line x1="482" y1="322" x2="878" y2="322" stroke="#8d9aa2" stroke-width="1.6" stroke-dasharray="6 4"/>
        ${(() => {
          let v = '';
          for (let i = 0; i < 6; i++) {
            const x = 510 + i * 60;
            v += `<rect x="${x}" y="272" width="26" height="34" rx="4" fill="#1c242a" stroke="#5b666d" stroke-width="1"/>`;
            v += `<rect x="${x + 6}" y="276" width="14" height="10" rx="2" fill="#8d9aa2"/>`;
            v += `<path d="M${x + 8} 302 h10 l-5 8Z" fill="#7d8b93"/>`;
          }
          return v;
        })()}
        ${(() => { let v = ''; for (let i = 0; i < 11; i++) v += `<circle cx="${(492 + i * 36).toFixed(0)}" cy="322" r="4.5" fill="#0d1317" stroke="#6b7780" stroke-width="1"/>`; return v; })()}
        <text x="680" y="424" class="tx-tiny tx-ctr">VALVE BODY / SEPARATOR PLATE</text>
        <text id="txHydP_vb" class="tx-hyd-val tx-ctr" x="680" y="238">—</text>
      </g>
      <g data-part="accum">
        <circle cx="980" cy="300" r="34" fill="url(#txCast)" stroke="#3d474e" stroke-width="1.2"/>
        <circle cx="980" cy="300" r="24" fill="#12181d" stroke="#39434a"/>
        <text x="980" y="352" class="tx-tiny tx-ctr">ACCUMULATOR</text>
        <text id="txHydP_accum" class="tx-hyd-val tx-ctr" x="980" y="252">—</text>
      </g>
      <g data-part="pcv">
        <circle cx="1090" cy="300" r="26" fill="#141b20" stroke="#5b666d" stroke-width="1.2"/>
        <rect x="1078" y="288" width="24" height="12" rx="3" fill="#9aa8b0"/>
        <text x="1090" y="348" class="tx-tiny tx-ctr">PCV</text>
        <text id="txHydP_pcv" class="tx-hyd-val tx-ctr" x="1090" y="258">—</text>
      </g>
      <g data-part="cooler">
        <rect x="1200" y="258" width="180" height="96" rx="10" fill="url(#txHatch)" stroke="#2c363d" stroke-width="1.2"/>
        ${(() => { let v = ''; for (let i = 0; i < 7; i++) v += `<rect x="1210" y="${(266 + i * 12).toFixed(0)}" width="160" height="6" rx="3" fill="#8d9aa2" opacity=".85"/>`; return v; })()}
        <text x="1290" y="376" class="tx-tiny tx-ctr">OIL COOLER</text>
        <text id="txHydP_cooler" class="tx-hyd-val tx-ctr" x="1290" y="244">—</text>
      </g>
    </g>`);
    s.push(`<g class="tx-hyd-flows">
      <path id="txHydF_suction" class="tx-flow tx-f-pick" d="M150 402 L150 430 L283 430 L283 402"/>
      <path id="txHydF_pump" class="tx-flow tx-f-press" d="M192 360 L240 360"/>
      <path id="txHydF_main" class="tx-flow tx-f-press" d="M326 360 L470 360 L470 325 L520 325"/>
      <path id="txHydF_c1" class="tx-flow tx-f-clutch" d="M540 250 L540 200 L400 200 L400 128"/>
      <path id="txHydF_c2" class="tx-flow tx-f-clutch" d="M630 250 L630 200 L660 200 L660 128"/>
      <path id="txHydF_c3" class="tx-flow tx-f-clutch" d="M720 250 L720 200 L920 200 L920 128"/>
      <path id="txHydF_c4" class="tx-flow tx-f-clutch" d="M810 250 L810 200 L1180 200 L1180 128"/>
      <path id="txHydF_accum" class="tx-flow tx-f-clutch" d="M890 325 L946 325 L980 325 L980 334"/>
      <path id="txHydF_pcv" class="tx-flow tx-f-press" d="M1116 300 L1140 300 L1140 440 L150 440 L150 402"/>
      <path id="txHydF_cooler" class="tx-flow tx-f-cool" d="M890 375 L1160 375 L1160 420 L1200 420"/>
      <path id="txHydF_cooler2" class="tx-flow tx-f-cool" d="M1380 306 L1420 306 L1420 180 L900 180 L900 250"/>
    </g>`);
    s.push(clutchNode('c1', 400, 'C1 FORWARD'));
    s.push(clutchNode('c2', 660, 'C2 DIRECT'));
    s.push(clutchNode('c3', 920, 'C3 INTERMEDIATE'));
    s.push(clutchNode('c4', 1180, 'C4 OVERDRIVE'));
    s.push(`<g class="tx-hyd-legend">
      <text x="60" y="268" class="tx-cap">CLUTCH FEED CIRCUITS — LIVE PRESSURE</text>
    </g>`);
    return s.join('\n');
  }

  /* ========================= 10 · test suite ========================= */
  const stallRpm = m => {
    let r = 2320 + (m.mult - 1) * 420;
    if (m.inj.tcPump) r -= 700;
    if (m.inj.tcStator) r -= 850;
    if (m.inj.tcTurbine) r -= 250;
    if (m.inj.pump) r -= 180;
    return Math.max(0, Math.round(r));
  };
  const TESTS = [
    { id: 'stall', part: 'tcPump',
      n: { en: 'Stall speed test', ar: 'فحص سرعة الانفلات', es: 'Prueba de velocidad de calado', fr: 'Test de vitesse de calage' },
      spec: { en: '2 200–2 700 rpm', ar: '2200–2700 دور/د', es: '2 200–2 700 rpm', fr: '2 200–2 700 tr/min' },
      run: m => { const r = stallRpm(m); return { reading: r + ' rpm', pass: r >= 2200 && r <= 2700, note: t('tx.m.stallNote') }; } },
    { id: 'shift', part: 'vb',
      n: { en: 'Shift quality / timing', ar: 'جودة وزمن التبديل', es: 'Calidad y tiempo de cambio', fr: 'Qualité et temps de passage' },
      spec: { en: '≤ 450 ms', ar: '≤ 450 مللي ثانية', es: '≤ 450 ms', fr: '≤ 450 ms' },
      run: (m, ctx2) => {
        const last = ctx2.shifts.length ? ctx2.shifts[ctx2.shifts.length - 1] : null;
        if (!last) return { reading: '—', pass: null, note: t('tx.noShift') };
        return { reading: last.ms + ' ms', pass: last.ms <= 450 && last.quality > 70, note: last.quality.toFixed(0) + ' % ' + t('tx.shiftQ') };
      } },
    { id: 'solenoid', part: 'solA',
      n: { en: 'Shift solenoid circuit', ar: 'دائرة سولونويد التبديل', es: 'Circuito de solenoide de cambio', fr: 'Circuit des solénoïdes de passage' },
      spec: { en: '0.30–1.20 A / 3–7 Ω', ar: '0.30–1.20 أمبير / 3–7 أوم', es: '0,30–1,20 A / 3–7 Ω', fr: '0,30–1,20 A / 3–7 Ω' },
      run: m => {
        const on = Object.keys(m.sol).filter(k => m.sol[k].on);
        if (!on.length) return { reading: '0.00 A', pass: false, note: t('tx.m.nosol') };
        const cur = on.reduce((a, k) => a + m.sol[k].curr, 0) / on.length;
        return { reading: cur.toFixed(2) + ' A (' + on.join('/') + ')', pass: cur >= 0.30 && cur <= 1.20 };
      } },
    { id: 'pressure', part: 'pcv',
      n: { en: 'Line pressure test', ar: 'فحص ضغط الخط', es: 'Prueba de presión de línea', fr: 'Test de pression de ligne' },
      spec: { en: '1.4–6.5 bar', ar: '1.4–6.5 بار', es: '1,4–6,5 bar', fr: '1,4–6,5 bar' },
      run: m => ({ reading: m.lineP.toFixed(2) + ' bar', pass: m.lineP >= 1.4 && m.lineP <= 6.5 }) },
    { id: 'band', part: 'b1',
      n: { en: 'Band / servo clearance', ar: 'خلوص الحزام والسيرفو', es: 'Holgura de cinta y servo', fr: 'Jeu de bande et servo' },
      spec: { en: '2.0–2.4 mm', ar: '2.0–2.4 مم', es: '2,0–2,4 mm', fr: '2,0–2,4 mm' },
      run: m => {
        const wear = (m.inj.b1 || m.inj.b2) ? 0.9 : 0.12;
        const clr = 2.05 + wear + (m.temp > 100 ? 0.1 : 0);
        return { reading: clr.toFixed(2) + ' mm', pass: clr >= 2.0 && clr <= 2.4 };
      } },
    { id: 'cooler', part: 'cooler',
      n: { en: 'Cooler flow / ΔT', ar: 'تدفق المبرد وفرق الحرارة', es: 'Flujo del refrigerador / ΔT', fr: 'Débit du refroidisseur / ΔT' },
      spec: { en: '6–14 °C drop', ar: 'انخفاض 6–14 °م', es: 'Bajada de 6–14 °C', fr: 'Chute de 6–14 °C' },
      run: m => {
        const d = m.coolerIn - m.coolerOut;
        return { reading: m.coolerIn.toFixed(0) + ' → ' + m.coolerOut.toFixed(0) + ' °C (Δ' + d.toFixed(0) + ')', pass: d >= 6 && d <= 14 };
      } },
    { id: 'oss', part: 'oss',
      n: { en: 'Output speed sensor', ar: 'حساس سرعة الإخراج', es: 'Sensor de velocidad de salida', fr: 'Capteur de vitesse de sortie' },
      spec: { en: '± 3 % of calculated', ar: '± 3٪ من المحسوب', es: '± 3 % del calculado', fr: '± 3 % du calculé' },
      run: m => {
        const meas = m.outRpm * (m.inj.oss ? 0.78 : 1);
        const err = m.outRpm > 20 ? Math.abs(meas - m.outRpm) / m.outRpm * 100 : 0;
        return { reading: meas.toFixed(0) + ' rpm (Δ' + err.toFixed(1) + ' %)', pass: err <= 3 };
      } },
    { id: 'clutch', part: 'c1',
      n: { en: 'Clutch pressure balance', ar: 'توازن ضغط المشدات', es: 'Balance de presión de embragues', fr: 'Équilibre des pressions d’embrayage' },
      spec: { en: '≥ 2.0 bar applied', ar: '≥ 2.0 بار مشدود', es: '≥ 2,0 bar aplicado', fr: '≥ 2,0 bar appliqués' },
      run: m => {
        const applied = Object.keys(m.cl).filter(k => m.cl[k].applied);
        if (!applied.length) return { reading: '—', pass: null, note: t('tx.m.noclutch') };
        const min = Math.min(...applied.map(k => m.cl[k].p));
        return { reading: applied.map(k => k + ' ' + m.cl[k].p.toFixed(2) + ' bar').join(' · '), pass: min >= 2.0 };
      } },
    { id: 'fluid', part: 'filter',
      n: { en: 'Fluid condition & filter', ar: 'حالة الزيت والفلتر', es: 'Estado del fluido y filtro', fr: 'État du fluide et filtre' },
      spec: { en: '≥ 45 % condition', ar: '≥ 45٪ من الحالة', es: '≥ 45 % de estado', fr: '≥ 45 % d’état' },
      run: m => ({ reading: m.condition.toFixed(0) + ' %', pass: m.condition >= 45 }) },
    { id: 'runout', part: 'flex',
      n: { en: 'Flexplate runout', ar: 'اهتزاز/عدم استقامة القرص', es: 'Deseje de la placa flexible', fr: 'Faux-rond de la plaque flexible' },
      spec: { en: '≤ 0.2 mm TIR', ar: '≤ 0.2 مم', es: '≤ 0,2 mm TIR', fr: '≤ 0,2 mm F' },
      run: m => {
        const t = m.inj.flex ? 0.9 : 0.08;
        return { reading: t.toFixed(2) + ' mm', pass: t <= 0.2 };
      } },
    { id: 'noise', part: 'inputShaft',
      n: { en: 'Shaft / bearing play', ar: 'خلوص العمود والمحامل', es: 'Holgura de eje y rodamiento', fr: 'Jeu d’arbre et de palier' },
      spec: { en: '≤ 0.15 mm radial', ar: '≤ 0.15 مم شعاعي', es: '≤ 0,15 mm radial', fr: '≤ 0,15 mm radial' },
      run: m => {
        const p = (m.inj.inputShaft || m.inj.outShaft || m.inj.axle) ? 0.42 : 0.07;
        return { reading: p.toFixed(2) + ' mm', pass: p <= 0.15 };
      } },
    { id: 'ratio', part: 'pg1',
      n: { en: 'Gear ratio verification', ar: 'التحقق من نسب التروس', es: 'Verificación de relación', fr: 'Vérification des rapports' },
      spec: { en: '± 4 % of nominal', ar: '± 4٪ من الاسمي', es: '± 4 % del nominal', fr: '± 4 % du nominal' },
      run: m => {
        const err = Math.abs(m.realRatio / m.ratio - 1) * 100;
        return { reading: m.realRatio.toFixed(2) + ' (' + err.toFixed(1) + ' %)', pass: err <= 4 };
      } },
    { id: 'level', part: 'filter',
      n: { en: 'Fluid level & level sensor', ar: 'مستوى الزيت وحساس المستوى', es: 'Nivel de fluido y sensor', fr: 'Niveau d’huile et capteur' },
      spec: { en: '18–24 mm above pan', ar: '18–24 مم فوق الحوض', es: '18–24 mm sobre el cárter', fr: '18–24 mm au-dessus du carter' },
      run: m => {
        const lvl = m.inj.filter ? 9 : 21;
        return { reading: lvl + ' mm', pass: lvl >= 18 && lvl <= 24 };
      } },
    { id: 'circuit', part: 'tcm',
      n: { en: 'TCM power & ground', ar: 'تغذية TCM والأرض', es: 'Alimentación y masa del TCM', fr: 'Alimentation et masse du calculateur' },
      spec: { en: '11.4–14.5 V · < 0.1 Ω', ar: '11.4–14.5 فولت · < 0.1 أوم', es: '11,4–14,5 V · < 0,1 Ω', fr: '11,4–14,5 V · < 0,1 Ω' },
      run: m => ({ reading: m.volt.toFixed(2) + ' V', pass: m.volt >= 11.4 && m.volt <= 14.5 && !m.inj.tcm }) },
    { id: 'lockup', part: 'tcLockup',
      n: { en: 'Lock-up clutch slip', ar: 'انزلاق مشد القفل', es: 'Patina del embrague de bloqueo', fr: 'Patine de l’embrayage de verrouillage' },
      spec: { en: '≤ 6 % above 40 km/h', ar: '≤ 6٪ فوق 40 كم/س', es: '≤ 6 % sobre 40 km/h', fr: '≤ 6 % au-delà de 40 km/h' },
      run: m => {
        const s = m.speedKmh > 40 ? m.slipPct : 0;
        return { reading: s.toFixed(0) + ' % @ ' + m.speedKmh.toFixed(0) + ' km/h', pass: s <= 6 };
      } },
  ];

  /* ========================= 11 · page ========================= */
  function page_transmission(root) {
    const wrap = el('div');
    wrap.className = 'tx-page';
    wrap.innerHTML = `
      <div class="tx-head">
        <div>
          <h2 class="tx-title"><span class="ico">⚙️</span> ${t('tx.title')}</h2>
          <div class="muted tx-sub">${t('tx.subtitle')}</div>
        </div>
        <div class="tx-tools">
          <button type="button" class="btn sm" id="txTestsBtn">🧪 ${t('tx.tests')}</button>
          <button type="button" class="btn sm ghost" id="txClearBtn">✕ ${t('tx.clear')}</button>
          <button type="button" class="btn sm" id="txReportBtn">🖨 ${t('tx.report')}</button>
        </div>
      </div>

      <div class="tabs tx-tabs" id="txTabs">
        <span class="tab active" data-tab="cutaway">🔧 ${t('tx.tab.cutaway')}</span>
        <span class="tab" data-tab="hydraulic">💧 ${t('tx.tab.hydraulic')}</span>
        <span class="tab" data-tab="faultmap">🗺️ ${t('tx.tab.faultmap')}</span>
        <span class="tab" data-tab="tests">🧪 ${t('tx.tab.tests')}</span>
      </div>

      <div class="tx-stage-wrap">
        <div class="card tx-stage" data-stage="cutaway">
          <div class="tx-stage-top">
            <div class="tx-legend">
              <span><i style="background:#f5b942"></i>${t('tx.legend.oil')}</span>
              <span><i style="background:#fb7185"></i>${t('tx.legend.press')}</span>
              <span><i style="background:#7dd3fc"></i>${t('tx.legend.electric')}</span>
              <span><i style="background:#8a5a36"></i>${t('tx.legend.friction')}</span>
              <span><i style="background:#6c7a82"></i>${t('tx.legend.cut')}</span>
            </div>
            <div class="tx-chip" id="txPhaseChip">—</div>
          </div>
          <div class="tx-fault-banner" id="txBanner"></div>
          <div class="tx-canvas"><svg id="txSvg" viewBox="0 0 1280 640" role="img" aria-label="${esc(t('tx.title'))}"></svg></div>
          <div class="tx-hint muted">${t('tx.hint')}</div>
        </div>

        <div class="card tx-stage" data-stage="hydraulic" hidden>
          <div class="tx-stage-top">
            <div class="tx-legend">
              <span><i style="background:#f5b942"></i>${t('tx.legend.oil')}</span>
              <span><i style="background:#fb7185"></i>${t('tx.legend.press')}</span>
              <span><i style="background:#38bdf8"></i>${t('tx.legend.electric')}</span>
            </div>
            <div class="tx-chip" id="txHydChip">—</div>
          </div>
          <div class="tx-canvas"><svg id="txHydSvg" viewBox="0 0 1500 500" role="img" aria-label="${esc(t('tx.tab.hydraulic'))}"></svg></div>
        </div>

        <div class="card tx-stage" data-stage="faultmap" hidden>
          <div id="txFaultMap"></div>
        </div>

        <div class="card tx-stage" data-stage="tests" hidden>
          <div id="txTestsPanel"></div>
        </div>
      </div>

      <div class="tx-grid">
        <div class="tx-main">
          <div class="card tx-detail" id="txInspector"></div>
          <div class="card mt" id="txGearCard"></div>
          <div class="card mt" id="txSpecs"></div>
        </div>

        <div class="tx-side">
          <div class="card" id="txLive"></div>
          <div class="card mt" id="txScopeCard">
            <h3 class="tx-h3">📈 <span id="txScopeTitle">${t('tx.scope')}</span></h3>
            <div class="tx-scope-modes" id="txScopeModes"></div>
            <canvas id="txScope" width="620" height="150"></canvas>
            <div class="muted tx-scope-read" id="txScopeRead">—</div>
          </div>
          <div class="card mt" id="txLogCard">
            <h3 class="tx-h3">🧪 ${t('tx.log')}</h3>
            <div id="txLog" class="mono tx-log">—</div>
          </div>
        </div>
      </div>`;
    root.appendChild(wrap);

    const svg = document.getElementById('txSvg');
    const hydSvgEl = document.getElementById('txHydSvg');
    const bannerEl = document.getElementById('txBanner');
    const liveEl = document.getElementById('txLive');
    const inspEl = document.getElementById('txInspector');
    const phaseChip = document.getElementById('txPhaseChip');
    const hydChip = document.getElementById('txHydChip');
    const gearCard = document.getElementById('txGearCard');
    const specsEl = document.getElementById('txSpecs');
    const logEl = document.getElementById('txLog');
    const faultMapEl = document.getElementById('txFaultMap');
    const testsPanel = document.getElementById('txTestsPanel');
    const scopeCv = document.getElementById('txScope');
    const scopeCtx = scopeCv.getContext('2d');
    const scopeRead = document.getElementById('txScopeRead');
    const scopeTitle = document.getElementById('txScopeTitle');
    const scopeModes = document.getElementById('txScopeModes');

    /* isometric 3D cutaway — labels follow the catalogue order */
    const isoNames = {}, isoNumbers = {};
    PARTS.forEach((p, i) => { isoNames[p.id] = LT(p.n); isoNumbers[p.id] = i + 1; });
    const art = BFTransArt.build({ names: isoNames, numbers: isoNumbers, width: 1280, height: 640, rtl: curLang() === 'ar' });
    svg.innerHTML = art.markup;
    hydSvgEl.innerHTML = hydSvg();
    const artAnchors = art.anchors;

    /* ---------- state ---------- */
    const ctx = { inject: {}, isolated: {}, shifts: [], results: {} };
    let tab = 'cutaway';
    let selected = 'tcStator';
    let model = null;
    let findings = [];
    let curS = BF.sim.snapshot();
    let lastGear = curS.gear || 1;
    let scopeMode = 'line';
    let samples = [];
    let faultSig = '';
    const angles = { eng: 0, turb: 0, stat: 0, oss: 0, p1c: 0, p1s: 0, p1r: 0, p2c: 0, p2s: 0, p2r: 0, pump: 0 };

    const byId = id => document.getElementById(id);
    const partState = id => {
      const f = findings.find(x => x.part === id);
      return f ? f.sev : (model && !model.on ? 'off' : 'ok');
    };

    /* ---------- logging ---------- */
    function log(msg) {
      if (logEl.textContent.trim() === '—') logEl.innerHTML = '';
      const d = document.createElement('div');
      d.className = 'tx-log-row';
      d.innerHTML = `<span class="muted">[${new Date().toLocaleTimeString()}]</span> ${esc(msg)}`;
      logEl.prepend(d);
      while (logEl.children.length > 40) logEl.lastChild.remove();
    }

    /* ---------- tabs ---------- */
    byId('txTabs').addEventListener('click', e => {
      const b = e.target.closest('.tab');
      if (!b) return;
      tab = b.dataset.tab;
      byId('txTabs').querySelectorAll('.tab').forEach(x => x.classList.toggle('active', x === b));
      wrap.querySelectorAll('[data-stage]').forEach(s => { s.hidden = s.dataset.stage !== tab; });
      if (tab === 'faultmap') renderFaultMap(true);
      if (tab === 'tests') renderTests();
    });
    byId('txTestsBtn').onclick = () => {
      tab = 'tests';
      byId('txTabs').querySelectorAll('.tab').forEach(x => x.classList.toggle('active', x.dataset.tab === 'tests'));
      wrap.querySelectorAll('[data-stage]').forEach(s => { s.hidden = s.dataset.stage !== 'tests'; });
      renderTests();
    };
    byId('txClearBtn').onclick = () => {
      Object.keys(ctx.inject).forEach(k => delete ctx.inject[k]);
      Object.keys(ctx.isolated).forEach(k => delete ctx.isolated[k]);
      log(t('tx.clear') + ': ' + Object.keys(PART_BY_ID).length + ' → 0');
      renderLive(curS); renderInspector(); renderFaultMap(true);
    };
    byId('txReportBtn').onclick = () => {
      const rows = PARTS.map(p => {
        const f = findings.find(x => x.part === p.id);
        return [esc(LT(p.n)), esc(LT(GROUP_BY_ID[p.g].n)), f ? esc(f.code) : '—',
          f ? esc(f.txt) : '—', esc((p.sym || []).map(s => LT(SYM[s])).join(', ') || '—')];
      });
      BFReport.open({
        title: t('tx.title') + ' — ' + t('tx.tab.faultmap'),
        subtitle: t('tx.subtitle'),
        summary: [
          { value: findings.length, label: t('tx.findings'), tone: findings.length ? 'red' : 'green' },
          { value: model ? model.gear : '—', label: t('tx.k.gear'), tone: 'blue' },
          { value: model ? model.lineP.toFixed(2) + ' bar' : '—', label: t('tx.k.linep') },
          { value: model ? model.temp.toFixed(0) + ' °C' : '—', label: t('tx.k.temp') },
        ],
        sections: [
          { icon: '⚠️', title: t('tx.primary'), body: findings.length ? BFReport.table([t('tx.col.part'), t('tx.col.code'), t('tx.col.symptom')], findings.map(f => [esc(LT(PART_BY_ID[f.part].n)), esc(f.code), esc(f.txt)])) : '' },
          { icon: '🔧', title: t('tx.col.part'), body: BFReport.table([t('tx.col.part'), t('tx.col.group'), t('tx.col.code'), t('tx.col.symptom'), t('tx.col.test')], rows) },
        ],
        signatures: [{ label: t('tx.reading'), value: new Date().toLocaleString() }],
      });
    };

    /* ---------- part selection ---------- */
    function select(id, jumpTab) {
      if (!PART_BY_ID[id]) return;
      selected = id;
      if (jumpTab) {
        tab = 'cutaway';
        byId('txTabs').querySelectorAll('.tab').forEach(x => x.classList.toggle('active', x.dataset.tab === 'cutaway'));
        wrap.querySelectorAll('[data-stage]').forEach(s => { s.hidden = s.dataset.stage !== 'cutaway'; });
      }
      svg.querySelectorAll('.tx-iso-part').forEach(g => g.classList.toggle('sel', g.dataset.part === id));
      renderInspector();
    }
    svg.addEventListener('click', e => {
      const g = e.target.closest('.tx-iso-part, .tx-iso-label');
      if (g) select(g.dataset.part);
    });
    svg.addEventListener('keydown', e => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const g = e.target.closest('.tx-iso-part, .tx-iso-label');
      if (g) { e.preventDefault(); select(g.dataset.part); }
    });
    hydSvgEl.addEventListener('click', e => {
      const g = e.target.closest('[data-part]');
      if (g) select(g.dataset.part, true);
    });

    /* ---------- live panel ---------- */
    function renderLive(s) {
      const m = model;
      const kpi = (lab, val, cls) => `<div class="tx-kpi${cls ? ' ' + cls : ''}"><small>${esc(lab)}</small><b class="mono">${val}</b></div>`;
      const st = m.tcmState;
      liveEl.innerHTML = `<h3 class="tx-h3">📊 ${t('tx.live')}</h3>
        <div class="tx-kpis">
          ${kpi(t('tx.k.gear'), `${m.gear} <small>(${m.ratio.toFixed(2)})</small>`)}
          ${kpi(t('tx.k.linep'), m.lineP.toFixed(2) + ' bar')}
          ${kpi(t('tx.k.temp'), m.temp.toFixed(0) + ' °C', m.temp > 110 ? 'bad' : m.temp > 95 ? 'warn' : '')}
          ${kpi(t('tx.k.slip'), m.slipPct.toFixed(0) + ' %', m.slipPct > 18 ? 'warn' : '')}
          ${kpi(t('tx.k.turbine'), m.turbineRpm.toFixed(0) + ' rpm')}
          ${kpi(t('tx.k.speed'), m.speedKmh.toFixed(0) + ' km/h')}
          ${kpi(t('tx.k.outrpm'), m.outRpm.toFixed(0) + ' rpm')}
          ${kpi(t('tx.k.torque'), m.tqOut.toFixed(0) + ' Nm')}
          ${kpi(t('tx.k.ratio'), m.realRatio.toFixed(2), Math.abs(m.realRatio / m.ratio - 1) > 0.05 ? 'bad' : '')}
          ${kpi(t('tx.k.cond'), m.condition.toFixed(0) + ' %', m.condition < 45 ? 'warn' : '')}
          ${kpi(t('tx.k.cooler'), (m.coolerIn - m.coolerOut).toFixed(0) + ' °C')}
          ${kpi(t('tx.tcm'), `<span class="tx-state ${st}">${t('tx.st.' + st)}</span>`)}
        </div>
        ${!m.on ? `<div class="tx-off-note">${t('tx.engineOff')}</div>` : ''}`;
      phaseChip.textContent = `GEAR ${m.gear} · ${m.cfg.mode.toUpperCase()} · ${m.lockedUp ? 'TCC LOCKED' : 'TCC OPEN'}`;
      phaseChip.className = 'tx-chip ' + (m.lockedUp ? 'on' : '');
      hydChip.textContent = `${m.lineP.toFixed(2)} bar · ${m.temp.toFixed(0)} °C · ${m.speedKmh.toFixed(0)} km/h`;
    }

    /* ---------- inspector ---------- */
    function partReadings(m, id) {
      const out = [];
      const add = (k, v) => out.push([k, v]);
      switch (id) {
        case 'tcPump': add(t('tx.k.torque'), (m.mult).toFixed(2) + ' : 1'); add(t('tx.k.slip'), m.slipPct.toFixed(0) + ' %'); break;
        case 'tcTurbine': add(t('tx.k.turbine'), m.turbineRpm.toFixed(0) + ' rpm'); add(t('tx.k.torque'), m.tqEngine.toFixed(0) + ' Nm'); break;
        case 'tcStator': add(t('tx.k.ratio'), (m.mult).toFixed(2) + ' : 1'); add(t('tx.k.slip'), m.slipPct.toFixed(0) + ' %'); break;
        case 'tcLockup': add('TCC', m.sol.TCC.on ? 'ON ' + m.sol.TCC.duty.toFixed(0) + ' %' : 'OFF'); add(t('tx.k.slip'), m.slipPct.toFixed(0) + ' %'); break;
        case 'inputShaft': add(t('tx.k.turbine'), m.turbineRpm.toFixed(0) + ' rpm'); add(t('tx.k.outrpm'), m.outRpm.toFixed(0) + ' rpm'); break;
        case 'c1': case 'c2': case 'c3': case 'c4': {
          const k = id.toUpperCase();
          add(t('tx.apply'), m.cl[k].applied ? t('tx.apply') : t('tx.release'));
          add(t('tx.k.linep'), m.cl[k].p.toFixed(2) + ' bar');
          break;
        }
        case 'b1': case 'b2': add(t('tx.apply'), m.bands[id.toUpperCase()].applied ? t('tx.apply') : t('tx.release')); add(t('tx.k.linep'), m.bands[id.toUpperCase()].p.toFixed(2) + ' bar'); break;
        case 'pg1': case 'pg2': add(t('tx.k.ratio'), m.realRatio.toFixed(2)); add(t('tx.k.outrpm'), m.outRpm.toFixed(0) + ' rpm'); break;
        case 'outShaft': add(t('tx.k.outrpm'), m.outRpm.toFixed(0) + ' rpm'); add(t('tx.k.torque'), m.tqOut.toFixed(0) + ' Nm'); break;
        case 'oss': add('OSS', m.outRpm.toFixed(0) + ' rpm'); add(t('tx.k.outrpm'), m.outRpm.toFixed(0) + ' rpm'); break;
        case 'axle': add(t('tx.k.speed'), m.speedKmh.toFixed(0) + ' km/h'); add(t('tx.k.torque'), m.tqOut.toFixed(0) + ' Nm'); break;
        case 'pump': add(t('tx.k.linep'), m.lineP.toFixed(2) + ' bar'); add(t('tx.k.speed'), m.speedKmh.toFixed(0) + ' km/h'); break;
        case 'filter': add(t('tx.k.cond'), m.condition.toFixed(0) + ' %'); add(t('tx.k.temp'), m.temp.toFixed(0) + ' °C'); break;
        case 'vb': add(t('tx.k.linep'), m.lineP.toFixed(2) + ' bar'); add(t('tx.gears'), 'GEAR ' + m.gear); break;
        case 'accum': add(t('tx.k.linep'), m.bands.B1.p.toFixed(2) + ' bar'); add(t('tx.gears'), 'GEAR ' + m.gear); break;
        case 'pcv': add(t('tx.k.linep'), m.lineP.toFixed(2) + ' bar'); add(t('tx.k.temp'), m.temp.toFixed(0) + ' °C'); break;
        case 'solTCC': case 'solA': case 'solB': case 'solC': case 'solD': {
          const k = id === 'solTCC' ? 'TCC' : id.slice(3).toUpperCase();
          add('SOL ' + k, m.sol[k].on ? 'ON' : 'OFF');
          add(t('tx.k.curr'), m.sol[k].curr.toFixed(2) + ' A');
          break;
        }
        case 'cooler': add(t('tx.coolIn'), m.coolerIn.toFixed(0) + ' °C'); add(t('tx.coolOut'), m.coolerOut.toFixed(0) + ' °C'); break;
        case 'tcm': add(t('tx.k.speed'), m.speedKmh.toFixed(0) + ' km/h'); add(t('tx.k.gear'), 'GEAR ' + m.gear); break;
        default: add(t('tx.k.gear'), 'GEAR ' + m.gear);
      }
      return out;
    }

    function renderInspector() {
      const p = PART_BY_ID[selected];
      if (!p || !model) return;
      const m = model;
      const f = findings.find(x => x.part === selected);
      const st = f ? f.sev : 'ok';
      const path = pathFor(selected);
      const test = TESTS.find(x => x.id === p.test);
      const isSol = /^sol/.test(selected);
      const isolated = !!ctx.isolated[selected];
      const injected = !!ctx.inject[selected];
      inspEl.innerHTML = `<div class="tx-insp">
        <div class="tx-insp-head">
          <div>
            <div class="tx-insp-eyebrow">${GROUP_BY_ID[p.g].ico} ${esc(LT(GROUP_BY_ID[p.g].n))}</div>
            <div class="tx-insp-name">${esc(LT(p.n))}</div>
            <div class="tx-insp-state"><span class="tx-state ${st}">${t('tx.st.' + st)}</span>${f ? `<span class="mono tx-code">${esc(f.code)}</span>` : ''}</div>
          </div>
          <div class="tx-insp-readings">
            ${partReadings(m, selected).map(r => `<div class="tx-kpi"><small>${esc(r[0])}</small><b class="mono">${esc(r[1])}</b></div>`).join('')}
          </div>
        </div>
        <div class="tx-insp-desc">${esc(LT(p.d))}</div>
        <div class="tx-insp-cols">
          <div class="tx-insp-col">
            <div class="tx-insp-h">${t('tx.spec')}</div>
            ${(p.sp || []).map(r => `<div class="tx-spec-row"><span class="muted">${esc(LT(SP[r[0]]))}</span><b class="mono">${esc(r[1])}</b></div>`).join('')}
            <div class="tx-insp-h" style="margin-top:10px">${t('tx.dtc')}</div>
            <div class="tx-dtc-list">${(p.dtc || []).length ? (p.dtc || []).map(c => `<span class="tx-dtc">${esc(c)}</span>`).join('') : '<span class="muted">—</span>'}</div>
          </div>
          <div class="tx-insp-col">
            <div class="tx-insp-h">${t('tx.sym')}</div>
            <div class="tx-sym-list">${(p.sym || []).map(s => `<span class="tx-sym">${esc(LT(SYM[s]))}</span>`).join('')}</div>
            <div class="tx-insp-h" style="margin-top:10px">${t('tx.testOf')}</div>
            ${test ? `<div class="tx-test-line"><span>${esc(LT(test.n))}</span><button type="button" class="btn sm ghost" data-run="${test.id}">${t('tx.run')}</button></div>` : '<span class="muted">—</span>'}
          </div>
        </div>
        ${f ? `<div class="tx-insp-fault"><b>${t('tx.faultLoc')}:</b> ${esc(path.join(' › '))} — ${esc(f.code)} — ${esc(f.txt)}</div>` : ''}
        <div class="tx-insp-actions">
          ${isSol ? `<button type="button" class="btn sm ghost" id="txIso">${isolated ? t('tx.restore') : t('tx.isolate')}</button>` : ''}
          <button type="button" class="btn sm ${injected ? 'danger' : 'ghost'}" id="txInject">${injected ? t('tx.clear') : t('tx.inject')}</button>
          ${isolated ? `<span class="tx-badge-warn">${t('tx.isolated')}</span>` : ''}
          <span class="muted">${t('tx.hint')}</span>
        </div>
      </div>`;

      const isoBtn = byId('txIso');
      if (isoBtn) isoBtn.onclick = () => {
        if (ctx.isolated[selected]) delete ctx.isolated[selected]; else ctx.isolated[selected] = true;
        log(t('tx.isolate') + ': ' + LT(p.n) + ' → ' + (ctx.isolated[selected] ? 'ISOLATED' : 'OK'));
        renderInspector(); renderLive(curS);
      };
      byId('txInject').onclick = () => {
        if (ctx.inject[selected]) { delete ctx.inject[selected]; log(t('tx.clear') + ': ' + LT(p.n)); }
        else { ctx.inject[selected] = true; log(t('tx.inject') + ': ' + LT(p.n) + ' (' + INJECT[selected].code + ')'); }
        renderInspector(); renderLive(curS); renderFaultMap(true);
      };
      const runBtn = inspEl.querySelector('[data-run]');
      if (runBtn) runBtn.onclick = () => { runTest(runBtn.dataset.run); };
    }

    /* ---------- gear engagement table ---------- */
    function renderGearTable() {
      const m = model;
      const rows = [1, 2, 3, 4, 5, 6].map(g => {
        const cfg = GEAR_CFG[g];
        const on = g === m.gear;
        const elems = cfg.cl.join(' + ') + ' / ' + cfg.band;
        const out = Math.round(m.turbineRpm / RATIO[g - 1]);
        return `<tr class="tx-gear-row${on ? ' on' : ''}" data-gear="${g}">
          <td><b>${g}</b></td>
          <td class="mono">${RATIO[g - 1].toFixed(2)}</td>
          <td class="tx-gear-el">${elems}</td>
          <td class="mono">${out}</td>
          <td><span class="tx-state ${on ? 'ok' : ''}">${on ? '●' : '○'}</span></td>
        </tr>`;
      }).join('');
      gearCard.innerHTML = `<h3 class="tx-h3">⚙ ${t('tx.gears')}</h3>
        <div class="tx-table-wrap"><table class="tx-table">
          <thead><tr><th>${t('tx.gc.gear')}</th><th>${t('tx.gc.ratio')}</th><th>${t('tx.gc.clutch')}</th><th>${t('tx.gc.out')}</th><th>${t('tx.gc.mode')}</th></tr></thead>
          <tbody>${rows}</tbody>
        </table></div>
        <div class="muted tx-gear-note">${esc(m.cfg.desc)}</div>`;
      gearCard.querySelectorAll('.tx-gear-row').forEach(tr => {
        tr.onclick = () => {
          const g = +tr.dataset.gear;
          log('GEAR ' + g + ' → ' + GEAR_CFG[g].desc);
        };
      });
    }

    /* ---------- specifications ---------- */
    function renderSpecs() {
      specsEl.innerHTML = `<h3 class="tx-h3">📋 ${t('tx.specs')}</h3>
        <div class="tx-spec-row"><span class="muted">Gearbox</span><b>6-speed automatic</b></div>
        <div class="tx-spec-row"><span class="muted">Final drive</span><b>${FINAL_DRIVE.toFixed(2)} : 1</b></div>
        <div class="tx-spec-row"><span class="muted">Converter ratio</span><b>1.8–2.0 : 1</b></div>
        <div class="tx-spec-row"><span class="muted">Line pressure</span><b>1.4–6.5 bar</b></div>
        <div class="tx-spec-row"><span class="muted">Fluid</span><b>ATF Dexron VI / 75W-90</b></div>
        <div class="tx-spec-row"><span class="muted">Capacity</span><b>6.0 L</b></div>
        <div class="tx-spec-row"><span class="muted">Oil temp limit</span><b>≤ 105 °C</b></div>`;
    }

    /* ---------- fault map ---------- */
    function renderFaultMap(force) {
      const sig = findings.map(f => f.part + f.code + f.sev).join('|') + '#' + Object.keys(ctx.inject).join(',');
      if (!force && sig === faultSig) return;
      faultSig = sig;
      const groups = GROUPS.map(g => {
        const rows = PARTS.filter(p => p.g === g.id).map(p => {
          const f = findings.find(x => x.part === p.id);
          const st = f ? f.sev : 'ok';
          const sym = (p.sym || []).map(s => LT(SYM[s])).join(' · ');
          const test = TESTS.find(x => x.id === p.test);
          return `<tr class="tx-fm-row${selected === p.id ? ' sel' : ''}" data-part="${p.id}">
            <td><b>${esc(LT(p.n))}</b></td>
            <td><span class="tx-state ${st}">${t('tx.st.' + st)}</span></td>
            <td class="mono">${f ? esc(f.code) : '—'}</td>
            <td class="tx-fm-sym">${esc(f ? f.txt : sym)}</td>
            <td>${test ? esc(LT(test.n)) : '—'}</td>
          </tr>`;
        }).join('');
        return `<div class="tx-fm-group">
          <div class="tx-fm-group-h">${g.ico} ${esc(LT(g.n))}<span class="muted">${PARTS.filter(p => p.g === g.id).length}</span></div>
          <div class="tx-table-wrap"><table class="tx-table">
            <thead><tr><th>${t('tx.col.part')}</th><th>${t('tx.col.state')}</th><th>${t('tx.col.code')}</th><th>${t('tx.col.symptom')}</th><th>${t('tx.col.test')}</th></tr></thead>
            <tbody>${rows}</tbody>
          </table></div>
        </div>`;
      }).join('');
      const bad = findings.filter(f => f.sev === 'bad').length;
      faultMapEl.innerHTML = `<div class="tx-fm-head">
          <h3 class="tx-h3">🗺️ ${t('tx.tab.faultmap')}</h3>
          <div class="tx-fm-summary">
            <span class="tx-state ${bad ? 'bad' : 'ok'}">${findings.length} ${t('tx.findings')}</span>
            ${findings.length ? `<span class="muted">${esc(t('tx.primary') + ': ' + LT(PART_BY_ID[findings[0].part].n) + ' — ' + findings[0].code)}</span>` : `<span class="muted">${t('tx.noFault')}</span>`}
          </div>
        </div>${groups}`;
      faultMapEl.querySelectorAll('.tx-fm-row').forEach(tr => {
        tr.onclick = () => select(tr.dataset.part, true);
      });
    }

    /* ---------- tests ---------- */
    function runTest(id) {
      const test = TESTS.find(x => x.id === id);
      if (!test) return;
      const res = test.run(model, ctx);
      ctx.results[id] = { at: Date.now(), res };
      const verdict = res.pass === null ? '—' : (res.pass ? t('tx.pass') : t('tx.fail'));
      log(`🧪 ${LT(test.n)} → ${res.reading} · ${verdict}`);
      if (tab === 'tests') renderTests();
      renderInspector();
    }

    function renderTests() {
      const rows = TESTS.map(test => {
        const r = ctx.results[test.id];
        const v = r ? (r.res.pass === null ? '—' : (r.res.pass ? t('tx.pass') : t('tx.fail'))) : '';
        const vc = r ? (r.res.pass === null ? '' : (r.res.pass ? 'ok' : 'bad')) : '';
        return `<tr>
          <td><b>${esc(LT(test.n))}</b><div class="muted tx-test-spec">${esc(LT(test.spec))}</div></td>
          <td class="mono">${r ? esc(r.res.reading) : '—'}</td>
          <td><span class="tx-state ${vc}">${v}</span></td>
          <td><button type="button" class="btn sm ghost" data-test="${test.id}">${t('tx.run')}</button></td>
        </tr>`;
      }).join('');
      const injOpts = PARTS.map(p => `<option value="${p.id}">${esc(LT(p.n))}</option>`).join('');
      testsPanel.innerHTML = `
        <div class="tx-inject">
          <h3 class="tx-h3">🧨 ${t('tx.injectPart')}</h3>
          <div class="tx-inject-row">
            <select id="txInjectSel" class="tx-select">${injOpts}</select>
            <button type="button" class="btn sm" id="txInjectGo">${t('tx.inject')}</button>
            <button type="button" class="btn sm ghost" id="txInjectClear">${t('tx.clear')}</button>
          </div>
          <div class="muted tx-inject-note">${esc(t('tx.hint'))} — ${esc(t('tx.faultLoc'))}</div>
        </div>
        <div class="tx-tests">
          <h3 class="tx-h3">🧪 ${t('tx.tests')}</h3>
          <div class="tx-table-wrap"><table class="tx-table">
            <thead><tr><th>${t('tx.col.test')}</th><th>${t('tx.reading')}</th><th>${t('tx.verdict')}</th><th></th></tr></thead>
            <tbody>${rows}</tbody>
          </table></div>
        </div>`;
      byId('txInjectGo').onclick = () => {
        const id = byId('txInjectSel').value;
        ctx.inject[id] = true;
        log('🧨 ' + t('tx.inject') + ': ' + LT(PART_BY_ID[id].n) + ' (' + INJECT[id].code + ')');
        select(id, true);
        renderLive(curS); renderFaultMap(true);
      };
      byId('txInjectClear').onclick = () => {
        Object.keys(ctx.inject).forEach(k => delete ctx.inject[k]);
        log('🧨 ' + t('tx.clear'));
        renderLive(curS); renderFaultMap(true);
      };
      testsPanel.querySelectorAll('[data-test]').forEach(b => { b.onclick = () => runTest(b.dataset.test); });
    }

    /* ---------- scope ---------- */
    const SCOPE_MODES = [
      { id: 'line', key: 'tx.ch.line', unit: 'bar', max: 7 },
      { id: 'clutch', key: 'tx.ch.clutch', unit: 'bar', max: 7 },
      { id: 'tcc', key: 'tx.ch.tcc', unit: 'A', max: 1.5 },
      { id: 'temp', key: 'tx.ch.temp', unit: '°C', max: 140 },
    ];
    scopeModes.innerHTML = SCOPE_MODES.map(m => `<button type="button" class="tx-mode-btn${m.id === scopeMode ? ' on' : ''}" data-mode="${m.id}">${esc(t(m.key))}</button>`).join('');
    scopeModes.addEventListener('click', e => {
      const b = e.target.closest('[data-mode]');
      if (!b) return;
      scopeMode = b.dataset.mode;
      scopeModes.querySelectorAll('.tx-mode-btn').forEach(x => x.classList.toggle('on', x === b));
      scopeTitle.textContent = t('tx.scope') + ' — ' + t(SCOPE_MODES.find(m => m.id === scopeMode).key);
    });

    function palette() {
      const cs = getComputedStyle(document.documentElement);
      return {
        accent: cs.getPropertyValue('--accent').trim() || '#2dd4bf',
        border: cs.getPropertyValue('--border').trim() || '#1f2b3a',
        text: cs.getPropertyValue('--text3').trim() || '#5f7186',
        green: cs.getPropertyValue('--green').trim() || '#34d399',
        yellow: cs.getPropertyValue('--yellow').trim() || '#fbbf24',
        red: cs.getPropertyValue('--red').trim() || '#fb7185',
      };
    }
    function drawScope() {
      const W = scopeCv.width, H = scopeCv.height, p = palette();
      const padL = 34, padR = 10, padT = 10, padB = 20;
      scopeCtx.clearRect(0, 0, W, H);
      scopeCtx.lineWidth = 1;
      scopeCtx.strokeStyle = p.border;
      scopeCtx.fillStyle = p.text;
      scopeCtx.font = '9px monospace';
      for (let gx = 0; gx <= 8; gx++) {
        const x = padL + (gx / 8) * (W - padL - padR);
        scopeCtx.beginPath(); scopeCtx.moveTo(x, padT); scopeCtx.lineTo(x, H - padB); scopeCtx.stroke();
      }
      for (let gy = 0; gy <= 4; gy++) {
        const y = padT + (gy / 4) * (H - padT - padB);
        scopeCtx.beginPath(); scopeCtx.moveTo(padL, y); scopeCtx.lineTo(W - padR, y); scopeCtx.stroke();
      }
      const mode = SCOPE_MODES.find(x => x.id === scopeMode);
      for (let v = 0; v <= 4; v++) {
        const val = mode.max * v / 4;
        const y = H - padB - (v / 4) * (H - padT - padB);
        scopeCtx.fillText(val.toFixed(mode.max < 10 ? 1 : 0), 2, y + 3);
      }
      if (!samples.length) { scopeRead.textContent = '—'; return; }
      const series = [];
      if (scopeMode === 'line') series.push({ c: p.accent, get: s => s.line });
      else if (scopeMode === 'clutch') {
        series.push({ c: p.green, get: s => s.c1 });
        series.push({ c: p.yellow, get: s => s.c3 });
      } else if (scopeMode === 'tcc') series.push({ c: '#7dd3fc', get: s => s.tcc });
      else series.push({ c: p.red, get: s => s.temp });
      const n = samples.length;
      series.forEach(sr => {
        scopeCtx.strokeStyle = sr.c;
        scopeCtx.lineWidth = 1.7;
        scopeCtx.beginPath();
        for (let i = 0; i < n; i++) {
          const x = padL + (i / Math.max(1, n - 1)) * (W - padL - padR);
          const v = clamp(sr.get(samples[i]), 0, mode.max);
          const y = H - padB - (v / mode.max) * (H - padT - padB);
          if (i === 0) scopeCtx.moveTo(x, y); else scopeCtx.lineTo(x, y);
        }
        scopeCtx.stroke();
      });
      const last = samples[n - 1];
      scopeRead.innerHTML = scopeMode === 'clutch'
        ? `C1 <b>${last.c1.toFixed(2)}</b> · C3 <b>${last.c3.toFixed(2)}</b> bar`
        : scopeMode === 'tcc'
          ? `TCC <b>${last.tcc.toFixed(2)}</b> A`
          : scopeMode === 'temp'
            ? `${t('tx.k.temp')} <b>${last.temp.toFixed(0)}</b> °C`
            : `${t('tx.k.linep')} <b>${last.line.toFixed(2)}</b> bar`;
    }

    /* ---------- banner ---------- */
    function renderBanner() {
      const f = findings[0];
      if (!f) {
        bannerEl.className = 'tx-fault-banner ok';
        bannerEl.innerHTML = `<span>✅ <b>${t('tx.noFault')}</b></span>`;
        return;
      }
      const p = PART_BY_ID[f.part];
      const path = pathFor(f.part).join(' › ');
      bannerEl.className = 'tx-fault-banner ' + f.sev;
      bannerEl.innerHTML = `<span>⚠ <b>${t('tx.faultLoc')}:</b> ${esc(LT(p.n))}
        <span class="muted">(${esc(path)})</span> — <b class="mono">${esc(f.code)}</b> — ${esc(f.txt)}
        ${findings.length > 1 ? `<span class="muted">+${findings.length - 1}</span>` : ''}</span>`;
    }

    /* ---------- animation ---------- */
    function paint(ts) {
      const m = model;
      if (!m) return;
      const dt = Math.min(120, Math.max(0, (ts || performance.now()) - (paint.last || ts || performance.now())));
      paint.last = ts || performance.now();
      const spin = dt * 0.006;

      angles.eng = mod(angles.eng + m.rpm * spin, 360);
      angles.turb = mod(angles.turb + m.turbineRpm * spin, 360);
      angles.stat = mod(angles.stat + (m.mult > 1.05 ? m.rpm * spin : m.rpm * spin * 0.08), 360);
      angles.oss = mod(angles.oss + m.outRpm * spin, 360);
      angles.pump = mod(angles.pump + m.rpm * spin * 1.6, 360);

      /* planetary kinematics per gear */
      const t = m.turbineRpm;
      let car1, sun1, ring1;
      if (m.gear === 1) { car1 = t; sun1 = t * 1.46; ring1 = 0; }
      else if (m.gear === 2) { car1 = t; sun1 = 0; ring1 = t * 2.40; }
      else { car1 = sun1 = ring1 = t; }
      angles.p1c = mod(angles.p1c + car1 * spin, 360);
      angles.p1s = mod(angles.p1s + sun1 * spin, 360);
      angles.p1r = mod(angles.p1r + ring1 * spin, 360);
      angles.p2c = mod(angles.p2c + t * spin, 360);
      angles.p2s = mod(angles.p2s + t * 1.3 * spin, 360);
      angles.p2r = mod(angles.p2r + m.outRpm * 3.85 * spin, 360);

      /* ---- isometric live drawing ---- */
      const f0 = findings[0];
      BFTransArt.paint(svg, m, {
        ang: { p1: angles.p1c, p2: angles.p2c },
        finding: f0 || null,
        name: f0 ? LT(PART_BY_ID[f0.part].n) : '',
        anchor: f0 && artAnchors[f0.part] ? artAnchors[f0.part] : null,
        width: 1280,
      });
      svg.querySelectorAll('.tx-iso-part').forEach(g => {
        const id = g.dataset.part;
        g.classList.toggle('fault', findings.some(x => x.part === id && x.sev === 'bad'));
        g.classList.toggle('warn', findings.some(x => x.part === id && x.sev === 'warn'));
        g.classList.toggle('iso', !!ctx.isolated[id]);
        g.classList.toggle('sel', id === selected);
      });
      svg.querySelectorAll('.tx-iso-label').forEach(g => {
        const id = g.dataset.part;
        g.classList.toggle('fault', findings.some(x => x.part === id && x.sev === 'bad'));
        g.classList.toggle('warn', findings.some(x => x.part === id && x.sev === 'warn'));
        g.classList.toggle('sel', id === selected);
      });
      ['TCC', 'A', 'B', 'C', 'D'].forEach(k => {
        const e = byId('txIsoSol_' + k);
        if (e) e.setAttribute('opacity', m.sol[k].on ? '1' : '.5');
      });

      /* hydraulic drawing */
      const press = clamp(m.lineP / 6.5, 0, 1);
      const col = press > 0.66 ? '#fb7185' : press > 0.33 ? '#f5b942' : '#7dd3fc';
      const hv = (id, txt) => { const e = byId(id); if (e) e.textContent = txt; };
      hv('txHydP_pump', m.lineP.toFixed(2) + ' bar');
      hv('txHydP_vb', m.lineP.toFixed(2) + ' bar');
      hv('txHydP_accum', m.bands.B1.p.toFixed(2) + ' bar');
      hv('txHydP_pcv', m.lineP.toFixed(2) + ' bar');
      hv('txHydP_cooler', (m.coolerIn - m.coolerOut).toFixed(0) + ' °C');
      ['c1', 'c2', 'c3', 'c4'].forEach(k => {
        const e = byId('txHydP_' + k);
        const st = m.cl[k.toUpperCase()];
        if (e && st) {
          e.textContent = st.applied ? st.p.toFixed(2) + ' bar' : '—';
          e.setAttribute('fill', st.applied ? '#2dd4bf' : '#5f7186');
        }
      });
      hydSvgEl.querySelectorAll('.tx-f-press').forEach(p => {
        p.setAttribute('stroke', col);
        p.setAttribute('stroke-width', (2.5 + press * 4).toFixed(1));
      });
      hydSvgEl.querySelectorAll('.tx-f-clutch').forEach(p => {
        const id = (p.id || '').replace('txHydF_', '').toLowerCase();
        const applied = m.cl[id.toUpperCase()] && m.cl[id.toUpperCase()].applied;
        p.setAttribute('stroke', applied ? '#2dd4bf' : '#3c4a53');
        p.setAttribute('stroke-width', applied ? '5' : '2.5');
        p.setAttribute('opacity', applied ? '.95' : '.5');
      });
    }

    /* ---------- live loop ---------- */
    function tick() {
      curS = BF.sim.snapshot();
      model = buildModel(curS, ctx);
      findings = evaluate(model);

      /* shift event detection */
      const g = model.gear;
      if (g !== lastGear) {
        const expected = 180 + model.temp * 1.1 + (model.lineP < 3 ? 160 : 0) + (findings.length ? 220 : 0);
        const quality = clamp(100 - (expected - 180) / 3.2 - (model.slipping.length ? 30 : 0), 25, 100);
        ctx.shifts.push({ from: lastGear, to: g, ms: Math.round(expected), quality: Math.round(quality), at: Date.now() });
        while (ctx.shifts.length > 12) ctx.shifts.shift();
        log(`⇅ ${lastGear}→${g} · ${Math.round(expected)} ms · Q${Math.round(quality)} %`);
        lastGear = g;
      }

      samples.push({
        line: model.lineP, c1: model.cl.C1.p, c2: model.cl.C2.p, c3: model.cl.C3.p, c4: model.cl.C4.p,
        tcc: model.sol.TCC.curr, temp: model.temp, t: Date.now(),
      });
      while (samples.length > 110) samples.shift();

      renderLive(curS);
      renderBanner();
      renderInspector();
      renderGearTable();
      renderFaultMap(false);
      drawScope();
    }

    /* ---------- boot ---------- */
    renderSpecs();
    tick();
    /* deep link from the explorer — open straight on the requested component */
    const focusId = BF.store.get('txFocus');
    if (focusId && PART_BY_ID[focusId]) {
      try { localStorage.removeItem('bf_txFocus'); } catch { /* storage blocked — the key is harmless */ }
      select(focusId);
      log(t('tx.focus') + ': ' + LT(PART_BY_ID[focusId].n));
    } else {
      select('tcStator');
    }
    log(t('tx.title') + ' — ' + t('tx.subtitle'));

    const liveIv = setInterval(tick, 200);
    const scopeIv = setInterval(drawScope, 110);
    if (window.BFApp && BFApp.timers) { BFApp.timers.push(liveIv); BFApp.timers.push(scopeIv); }
    const rootRef = root;
    let lastTs = performance.now();
    let raf = requestAnimationFrame(function frame(ts) {
      if (!rootRef.isConnected) { cancelAnimationFrame(raf); clearInterval(liveIv); clearInterval(scopeIv); return; }
      paint(ts);
      lastTs = ts;
      raf = requestAnimationFrame(frame);
    });
  }
  /* ========================= 12 · public API ========================= */
  /* other pages (the explorer) read the very same catalogue — one source of
     truth for the 29 components, their drawing numbers and fault paths. */
  window.BFTransAPI = {
    lang: curLang,
    LT,
    pathFor,
    groups: () => GROUPS.map(g => ({ id: g.id, ico: g.ico, name: LT(g.n) })),
    parts: () => PARTS.map((p, i) => {
      const test = p.test ? TESTS.find(x => x.id === p.test) : null;
      const inj = INJECT[p.id];
      return {
        id: p.id, num: i + 1, group: p.g,
        groupName: LT(GROUP_BY_ID[p.g].n), groupIco: GROUP_BY_ID[p.g].ico,
        name: LT(p.n), desc: LT(p.d),
        specs: (p.sp || []).map(r => [LT(SP[r[0]]), r[1]]),
        symptoms: (p.sym || []).map(s => LT(SYM[s])),
        dtc: (p.dtc || []).slice(),
        test: test ? { id: test.id, name: LT(test.n) } : null,
        fault: inj ? { code: inj.code, sev: inj.sev, txt: LT(inj.txt) } : null,
        path: pathFor(p.id),
      };
    }),
  };
  window.page_transmission = page_transmission;
})();
