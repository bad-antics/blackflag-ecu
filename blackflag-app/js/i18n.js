/* ============ i18n: Arabic / English ============ */
const I18N = {
en: {
  // app
  'app.title':'BlackFlag ECU','app.subtitle':'Professional ECU Suite','app.theme':'Theme',
  'nav.dashboard':'Dashboard','nav.vindecoder':'VIN Decoder','nav.scanner':'ECU Scanner',
  'nav.voltmeter':'Voltage Meter','nav.unlock':'ECU Unlock','nav.cloning':'ECU Cloning',
  'nav.tunes':'Tune Manager','nav.emissions':'Emissions Delete','nav.j2534':'J2534 Interface',
  'nav.performance':'Performance','nav.diagrams':'Wiring Diagrams',
  'nav.dtcs':'DTC Library','nav.protocols':'Protocols & PIDs','nav.settings':'Settings',
  'nav.engine':'Engine Calculator',
  'nav.group.main':'Main','nav.group.ecu':'ECU Operations','nav.group.info':'Info & Diagrams',

  // common
  'common.save':'Save','common.load':'Load','common.cancel':'Cancel','common.close':'Close',
  'common.start':'Start','common.stop':'Stop','common.scan':'Scan','common.connect':'Connect',
  'common.disconnect':'Disconnect','common.read':'Read','common.write':'Write','common.clear':'Clear',
  'common.refresh':'Refresh','common.new':'New','common.import':'Import','common.delete':'Delete',
  'common.status':'Status','common.actions':'Actions','common.name':'Name','common.type':'Type',
  'common.description':'Description','common.notes':'Notes','common.yes':'Yes','common.no':'No',
  'common.simulated':'Simulated','common.online':'Online','common.offline':'Offline',
  'common.select':'Select...','common.all':'All','common.search':'Search...',
  'common.copied':'Copied to clipboard','common.done':'Done','common.error':'Error',
  'common.warning':'Warning','common.vehicle':'Vehicle','common.ecu':'ECU',
  'common.power':'Power','common.torque':'Torque','common.year':'Year',
  'toast.saved':'Saved successfully','toast.loaded':'Loaded successfully','toast.tuneFlashed':'Tune flashed successfully',
  'toast.connected':'Connected successfully','toast.disconnected':'Disconnected',
  'toast.cleared':'Cleared','toast.exported':'Exported successfully','common.export':'Export','common.time':'Time',

  // history page
  'hist.title':'Operations History','hist.subtitle':'Full log of all ECU operations performed',
  'hist.from':'From','hist.to':'To','hist.entries':'entries',
  'hist.emissions':'Emissions Delete','hist.j2534':'J2534 Session','nav.history':'History',

  // dashboard
  'dash.welcome':'Welcome to BlackFlag ECU',
  'dash.subtitle':'Advanced ECU diagnostics, tuning & performance optimization suite',
  'dash.quickAccess':'Quick Access',
  'dash.recentActivity':'Recent Activity',
  'dash.noActivity':'No recent activity',
  'dash.stat.vehicles':'Vehicles in DB','dash.stat.ecuTypes':'Supported ECUs',
  'dash.stat.tunes':'Saved Tunes','dash.stat.scans':'Total Scans',
  'dash.tip.title':'Safety First',
  'dash.tip.body':'Incorrect procedures can brick your ECU. Always backup before flashing and maintain stable 12-14V power.',

  // vin decoder
  'vin.title':'VIN Decoder',
  'vin.subtitle':'Enter a 17-character VIN to decode vehicle information',
  'vin.placeholder':'e.g. 1FTEW1EP5JKD12345',
  'vin.decode':'Decode VIN',
  'vin.result':'Decode Result',
  'vin.invalid':'Invalid VIN — must be 17 characters (A-Z, 0-9, no I/O/Q)',
  'vin.checkdig':'Check Digit','vin.wmi':'World Manufacturer ID','vin.vds':'Vehicle Descriptor',
  'vin.vis':'Vehicle Identifier','vin.modelYear':'Model Year','vin.plant':'Plant Code',
  'vin.serial':'Serial Number','vin.make':'Make','vin.model':'Model',
  'vin.years':'Years','vin.ecu':'ECU Type','vin.protocols':'Protocols',
  'vin.engine':'Engine','vin.transmission':'Transmission','vin.drivetrain':'Drivetrain',
  'vin.fuel':'Fuel Type','vin.notFound':'No exact match in database — showing decoded fields only',
  'vin.history':'Decode History',

  // scanner
  'scan.title':'ECU Scanner',
  'scan.subtitle':'Scan vehicle network for ECUs and read diagnostic trouble codes',
  'scan.start':'Start Scan','scan.stop':'Stop Scan','scan.scanning':'Scanning...',
  'scan.detected':'Detected Modules','scan.noModules':'No modules detected. Start a scan to find ECUs.',
  'scan.module':'Module','scan.address':'Address','scan.protocol':'Protocol',
  'scan.codes':'DTCs','scan.readCodes':'Read Codes','scan.clearCodes':'Clear Codes','scan.report':'Full Report',
  'scan.freezeFrame':'Freeze Frame','scan.vehicleInfo':'Vehicle Info (Mode 09)','scan.vin':'VIN',
  'scan.emailReport':'Email Report',
  'scan.cvn':'CVN','scan.calid':'Calibration ID','scan.ecuName':'ECU Name',
  'scan.bus':'Bus',

  // voltmeter
  'volt.title':'Voltage Meter',
  'volt.subtitle':'Real-time system voltage monitoring (simulated)',
  'volt.start':'Start Monitoring','volt.stop':'Stop Monitoring',
  'volt.system':'System Voltage','volt.min':'Min','volt.max':'Max','volt.avg':'Average',
  'volt.chart':'Voltage History',
  'volt.warn.low':'Voltage below 11.5V — check battery/alternator',
  'volt.warn.high':'Voltage above 15.5V — check regulator',

  // unlock
  'unlock.title':'ECU Processor Unlock',
  'unlock.subtitle':'Bypass write-protection on supported processors',
  'unlock.vendor':'ECU Vendor','unlock.model':'ECU Model','unlock.processor':'Processor',
  'unlock.securityAccess':'Security Access Method','unlock.seed':'Seed','unlock.key':'Key',
  'unlock.readEcu':'Read ECU','unlock.unlock':'Unlock Processor','unlock.disconnect':'Disconnect',
  'unlock.log':'Activity Log','unlock.clearLog':'Clear Log',
  'unlock.step1':'Select vendor and model','unlock.step2':'Connect to ECU',
  'unlock.step3':'Read ECU identification','unlock.step4':'Request security access',
  'unlock.step5':'Send calculated key','unlock.step6':'Verify unlock',
  'unlock.irreversible':'WARNING: Processor unlock is IRREVERSIBLE!',
  'unlock.simNote':'Demo mode — seed/key values are simulated',
  'unlock.unlocked':'Security access granted! Flash access: UNRESTRICTED',
  'unlock.cancelled':'Unlock cancelled by user',
  'unlock.vendors.bosch':'Bosch','unlock.vendors.denso':'Denso','unlock.vendors.continental':'Continental',
  'unlock.vendors.delphi':'Delphi','unlock.vendors.magneti':'Magneti Marelli',
  'unlock.vendors.hitachi':'Hitachi','unlock.vendors.siemens':'Siemens',
  'unlock.processors.tricore':'Infineon Tricore','unlock.processors.mpc5xx':'NXP/Freescale MPC5xx',
  'unlock.processors.sh7xxx':'Renesas SH7xxx','unlock.processors.st10':'STMicroelectronics ST10',
  'unlock.models.edc17':'EDC17','unlock.models.med17':'MED17','unlock.models.me17':'ME17',
  'unlock.models.md1':'MD1','unlock.models.mpc5xxx':'MPC5xxx','unlock.models.sh7xxx':'SH7xxx',

  // cloning
  'clone.title':'ECU Cloning',
  'clone.subtitle':'Backup and restore complete ECU configurations',
  'clone.read':'Read ECU','clone.write':'Write ECU','clone.clone':'Clone ECU',
  'clone.source':'Source ECU','clone.target':'Target ECU',
  'clone.file':'Backup File','clone.progress':'Operation Progress',
  'clone.done':'Operation complete','clone.verify':'Verify checksum',
  'clone.brick':'WARNING: Writing incorrect data can brick the ECU!',
  'clone.readStart':'Starting ECU backup read...','clone.writeStart':'Starting ECU write...',
  'clone.cloneStart':'Starting ECU clone operation...',
  'clone.backupSaved':'ECU backup saved','clone.verifyOk':'Checksum verified OK',
  'clone.simNote':'Demo mode — file contents are simulated',

  // tunes
  'tunes.title':'Tune Manager',
  'tunes.subtitle':'Create, edit and manage ECU tunes',
  'tunes.new':'New Tune','tunes.import':'Import Tune','tunes.refresh':'Refresh',
  'tunes.empty':'No tunes yet. Create or import one.','tunes.stock':'Stock',
  'tunes.custom':'Custom','tunes.powerGain':'Power Gain','tunes.size':'Size',
  'tunes.created':'Created','tunes.params':'Parameters',
  'tunes.param.boost':'Boost Pressure','tunes.param.fuel':'Fuel Delivery',
  'tunes.param.timing':'Ignition Timing','tunes.param.revlimit':'Rev Limiter',
  'tunes.param.limiter':'Speed Limiter','tunes.param.fan':'Fan Settings',
  'tunes.flash':'Flash Tune','tunes.deleteConfirm':'Delete this tune?',
  'tunes.fileName':'File name','tunes.vehicle':'Vehicle ID',

  // emissions
  'emis.title':'Emissions Delete',
  'emis.subtitle':'Generate emissions-related delete configurations (off-road use only)',
  'emis.dpf':'DPF Delete','emis.egr':'EGR Delete','emis.cat':'Catalytic Converter Delete',
  'emis.adblue':'AdBlue/DEF Delete','emis.secondaryAir':'Secondary Air Injection Delete',
  'emis.generate':'Generate Delete Tune','emis.save':'Save Configuration',
  'emis.legal':'LEGAL NOTICE: Removing emissions equipment violates laws in many jurisdictions (EPA, CARB). Off-road/competition use only.',
  'emis.preview':'Preview','emis.configName':'Configuration name',

  // j2534
  'j2534.title':'J2534 PassThru Interface',
  'j2534.subtitle':'SAE J2534 compliant device communication for ECU reprogramming',
  'j2534.scan':'Scan Devices','j2534.device':'Device','j2534.fw':'Firmware',
  'j2534.connect':'Connect','j2534.disconnect':'Disconnect','j2534.deviceInfo':'Device Info',
  'j2534.readId':'Read ECU ID','j2534.readFlash':'Read Flash','j2534.writeFlash':'Write Flash',
  'j2534.recovery':'Recovery Mode','j2534.clearDtcs':'Clear DTCs','j2534.liveData':'Live Data',
  'j2534.noDevice':'No J2534 devices found. Install PassThruSupport drivers first.',
  'j2534.protocols':'Supported Protocols','j2534.demo':'Demo mode — simulated device',
  'j2534.demoDevice':'DemoPassThru J2534',

  // performance
  'perf.title':'Performance Tuning',
  'perf.subtitle':'Adjust fuel, timing, boost and limiter parameters',
  'perf.fuel':'Fuel','perf.timing':'Timing','perf.boost':'Boost','perf.limits':'Limiters',
  'perf.targetAFR':'Target AFR','perf.wotTiming':'WOT Timing',
  'perf.boostPressure':'Boost Pressure','perf.gearLim':'Gear Limiter',
  'perf.revLimit':'Rev Limit','perf.speedLimit':'Speed Limit',
  'perf.apply':'Apply','perf.reset':'Reset to Stock',
  'perf.dyno':'Dyno Simulation','perf.hp':'HP','perf.tq':'Torque',

  // diagrams
  'diag.title':'Wiring Diagrams',
  'diag.subtitle':'Interactive pinouts and wiring references',
  'diag.category':'Category','diag.diagram':'Diagram','diag.pins':'Pins',
  'diag.pin':'Pin','diag.function':'Function','diag.color':'Wire Color',
  'diag.voltage':'Voltage','diag.signal':'Signal','diag.notes':'Notes',
  'diag.zoomIn':'Zoom In','diag.zoomOut':'Zoom Out','diag.reset':'Reset',
  'diag.copy':'Copy Diagram','diag.search':'Filter diagrams...',
  'diag.cats.obd':'OBD-II & Connectors','diag.cats.protocols':'Protocols',
  'diag.cats.ecu':'ECU & Bench','diag.cats.sensors':'Sensors',
  'diag.cats.actuators':'Actuators & Systems',
  'diag.cats.oem':'OEM-Specific',

  // history / status strings
  'hist.scan':'ECU Scan','hist.vindecode':'VIN Decode','hist.tune':'Tune Flash',
  'hist.unlock':'ECU Unlock','hist.clone':'ECU Clone',

  // dtc library
  'dtc.title':'DTC Library','dtc.subtitle':'Searchable OBD-II diagnostic trouble code database',
  'dtc.search':'Search code or description...','dtc.system':'System','dtc.all':'All Systems',
  'dtc.count':'codes','dtc.found':'results','dtc.noResults':'No codes found',
  'dtc.systems.P':'Powertrain','dtc.systems.C':'Chassis','dtc.systems.B':'Body',
  'dtc.systems.U':'Network','dtc.severity.high':'Critical','dtc.severity.med':'Moderate',
  'dtc.severity.low':'Minor','dtc.causes':'Possible Causes','dtc.freeze':'Freeze Frame',
  'dtc.pending':'Pending','dtc.permanent':'Permanent',

  // protocols
  'proto.title':'Protocols & PIDs Reference','proto.subtitle':'OBD-II communication protocols and Mode 01 PID reference',
  'proto.protocols':'Communication Protocols','proto.pids':'Mode 01 PIDs',
  'proto.pid':'PID','proto.name':'Parameter','proto.unit':'Unit','proto.range':'Range',
  'proto.modes':'Diagnostic Modes','proto.mode':'Mode','proto.desc':'Description',
  'proto.speed':'Speed','proto.baud':'Baud Rate','proto.evolution':'Evolution',
  'proto.year':'Year','proto.use':'Typical Use',
  'proto.obd1':'OBD-I (1988-1995)','proto.obd2':'OBD-II (1996+)','proto.eobd':'EOBD (Europe)',
  'proto.jobd':'JOBD (Japan)','proto.canfd':'CAN-FD (2010s+)',
  'proto.obd1desc':'Pre-OBD-II manufacturer-specific protocols (1981-1995)',

  // settings
  'set.title':'Settings','set.subtitle':'Application preferences and data management',
  'set.language':'Language','set.theme':'Theme','set.units':'Units',
  'set.units.metric':'Metric (km/h, °C)','set.units.imperial':'Imperial (mph, °F)',
  'set.data':'Data Management','set.export':'Export All Data','set.import':'Import Data',
  'set.clear':'Clear All Data','set.clearConfirm':'Delete ALL local data (history, tunes, settings)? This cannot be undone.',
  'set.about':'About','set.version':'Version 1.0.0 — clean-room rebuild of BlackFlag ECU concept',
  'set.simNote':'All hardware features are simulated. No real vehicle communication.',
  'set.storage':'Local Storage Usage','set.keys':'Stored Keys',
  'set.exported':'Data exported','set.imported':'Data imported','set.cleared':'All data cleared',

  // engine calculator
  'eng.title':'Engine Calculator','eng.subtitle':'Estimate displacement, power and fuel flow',
  'eng.results':'Results','eng.displacement':'Displacement','eng.compression':'Compression Ratio',
  'eng.airmass':'Air Mass Flow','eng.hp':'Est. Horsepower','eng.tq':'Est. Torque',
  'eng.fuelflow':'Fuel Flow','eng.afr':'Target AFR','eng.powerband':'Power Band',
  'eng.preset.2l':'2.0L I4','eng.preset.35l':'3.5L V6','eng.preset.5l':'5.0L V8','eng.preset.2lt':'2.0L Turbo',
  'tunes.report':'Export Report','tunes.compare':'Compare','tunes.compareTitle':'Tune Comparison',
  'tunes.selectTwo':'Select two tunes to compare','tunes.vs':'vs',
  'tunes.flashStart':'Starting flash write...','tunes.flashSector':'Writing sector',
  'tunes.flashVerify':'Verifying checksum...','tunes.flashDone':'Flash complete — tune active',
  'tunes.flashAbort':'Flash aborted','common.print':'Print',
  'dash.weekActivity':'Activity — Last 7 Days','tunes.backup':'Backup All','tunes.restore':'Restore',
  'vin.searchVehicle':'Search vehicle database...','common.today':'Today','common.yesterday':'Yesterday',

  // live data
  'live.title':'Live Data','live.subtitle':'Simulated real-time PID streaming from ECU',
  'live.pids':'PIDs to monitor','live.freeze':'Freeze Frame','live.snapshot':'Snapshot',
  'live.record':'Record','live.stopRec':'Stop & Save','live.recording':'Recording',
  'live.saved':'Recording saved','live.rpmChart':'RPM — Live',
  'live.connecting':'Connecting to ECU...','live.connected':'Streaming — live data',
  'live.disconnected':'Disconnected','nav.live':'Live Data',

  // ecu database
  'ecu.title':'ECU Database','ecu.subtitle':'Supported engine control units — processors, flash, protocols',
  'ecu.search':'Search ECU name, maker or vehicle...','ecu.found':'ECUs',
  'ecu.architecture':'Architecture','nav.ecus':'ECU Database',
  'live.profiles':'Drive Profile','live.prof.idle':'Idle','live.prof.cruise':'Cruise',
  'live.prof.accel':'Acceleration','live.prof.wot':'Wide Open',
  'live.adapter':'Adapter','live.adpType':'Adapter Type','live.adpPort':'Port / Address',
  'live.testConn':'Test Connection','live.connOk':'Adapter OK — vehicle responded',
  'live.thresholds':'Threshold Alerts','live.thrDesc':'Min/max per gauge — red outline when exceeded',
  'live.thrAlert':'threshold violations','live.playback':'Playback','live.downloadRec':'Download',
  'live.playing':'Playing recording...','live.noRec':'No recording data',
  'live.addPid':'Add','live.customPid':'Custom PID',

  // readiness (I/M)
  'readiness.title':'I/M Readiness','readiness.subtitle':'Emissions readiness monitors — OBD-II Mode $06',
  'readiness.vehicle':'Vehicle (e.g. Ford F-150 3.5L)','readiness.run':'Run Monitor Check',
  'readiness.reset':'Reset','readiness.overall':'Overall Readiness',
  'readiness.driveCycle':'Drive Cycle Required',
  'readiness.note':'Non-continuous monitors need a complete drive cycle to report Ready.',
  'readiness.monitors':'Monitor Status','readiness.monitor':'Monitor',
  'readiness.continuous':'Continuous Monitors','readiness.noncontinuous':'Non-Continuous Monitors',
  'readiness.ready':'Ready','readiness.notready':'Not Ready','readiness.unsupported':'N/A',
  'readiness.complete':'complete','readiness.querying':'Querying ECU Mode $06...',
  'readiness.mode06':'Mode $06 — Monitor status','readiness.done':'Readiness check complete',
  'nav.readiness':'I/M Readiness',

  // system tests (Mode 05-08)
  'nav.tests':'System Tests',
  'test.o2':'O2 Sensor Monitor','test.o2desc':'Oxygen sensor waveform & cross-counts — OBD-II Mode 05',
  'test.evap':'EVAP System Test','test.evapdesc':'Evaporative emissions system leak & valve check — Mode 08',
  'test.cat':'Catalyst Monitor','test.catdesc':'Catalyst efficiency & O2 sensor delta — Mode 06',
  'test.egr':'EGR Flow Test','test.egrdesc':'Exhaust gas recirculation flow verification — Mode 06',
  'test.pending':'Pending','test.pass':'Pass','test.warn':'Warn','test.fail':'Fail',
  'test.run':'Run Test','test.running':'Running...','test.complete':'Complete',
  'test.egrFlow':'EGR Flow Rate','test.sensors':'Sensors',

  // trip computer
  'nav.trip':'Trip Computer',
  'trip.title':'Trip Computer','trip.reset':'Reset Trip',
  'trip.dist':'Distance','trip.fuel':'Fuel Used','trip.avgEcon':'Avg Economy',
  'trip.odo':'Odometer','trip.econHist':'Economy History',
  'trip.tripA':'Trip A','trip.tripB':'Trip B','trip.tripBFuel':'Trip B Fuel','trip.tripBEcon':'Trip B Economy',
  'trip.duration':'Duration','trip.speed':'Speed','trip.hist':'Recent Readings',

  // vehicle profiles
  'prof.empty':'No saved vehicles yet — decode a VIN or pick from the vehicle DB.','prof.set':'Set Active','prof.setOk':'Vehicle set',

  // bench testing
  'bench.title':'Bench Testing','bench.power':'Bench Power Supply','bench.voltage':'Voltage',
  'bench.current':'Current','bench.loadLow':'Load: minimal','bench.pinout':'ECU Pinout',
  'bench.pins':'16-pin connector','bench.pinsPower':'Power & Ground','bench.pinsData':'Data & Sensors',
  'bench.tests':'Test Procedures','bench.run':'Run','bench.running':'Running...',
  'bench.pending':'Pending','bench.passed':'Passed','bench.log':'Test Log',
  'bench.t.power':'Power Supply Test','bench.t.powerD':'Verify B+, ignition, grounds',
  'bench.t.can':'CAN Bus Test','bench.t.canD':'Verify CAN-H/L and UDS response',
  'bench.t.kline':'K-Line Test','bench.t.klineD':'Legacy KWP2000 initialization',
  'bench.t.sensors':'Sensor Supply Test','bench.t.sensorsD':'5V refs and analog inputs',
  'bench.t.actuators':'Actuator Test','bench.t.actuatorsD':'Relays, solenoids, throttle',
  'bench.t.immobilizer':'Immobilizer Test','bench.t.immobilizerD':'Transponder & seed-key',
  'bench.t.flash':'Flash Memory Test','bench.t.flashD':'Read/verify/write test',
  'bench.t.eeprom':'EEPROM Test','bench.t.eepromD':'Data retention check',
  'nav.bench':'Bench Testing',

  // can monitor
  'can.title':'CAN Bus Monitor','can.subtitle':'Live raw frame stream — simulated',
  'can.start':'Start Monitor','can.stop':'Stop','can.frames':'frames','can.id':'ID',
  'can.data':'Data','can.dir':'Dir','can.tx':'TX','can.rx':'RX','can.filter':'Filter',
  'nav.can':'CAN Monitor',

  // tune presets
  'tunes.stage1':'Stage 1 — Bolt-on','tunes.stage2':'Stage 2 — Intake+Exhaust',
  'tunes.stage3':'Stage 3 — Forced Induction','tunes.applyPreset':'Apply preset',
  'dash.topPages':'Most Visited Pages','dash.visits':'Visits',
  'set.demo':'Load Demo Data','set.demoConfirm':'Load demo data (history, tunes, VINs)? This adds sample entries.',
  'set.demoLoaded':'Demo data loaded',
  'perf.compare':'A/B Compare','perf.baseline':'Set Baseline','perf.baselineSet':'Baseline saved',
  'set.presenter':'Presentation Mode',
  'help.title':'Keyboard Shortcuts','help.this':'Show this help','help.about':'About dialog',
  'help.features':'Features','help.aboutBody':'Bilingual (AR/EN) automotive ECU diagnostics & tuning suite — all hardware features simulated for demo/education. Built as a clean-room rebuild.',
  'pal.placeholder':'Type a command or page...','pal.empty':'No results',
  'veh.cleared':'Vehicle cleared','veh.clear':'Clear vehicle'
},

es: {
  // app
  'app.title':'BlackFlag ECU','app.subtitle':'Suite profesional de ECU','app.theme':'Tema',
  'nav.dashboard':'Panel','nav.vindecoder':'Decodificador VIN','nav.scanner':'Escáner ECU',
  'nav.voltmeter':'Voltímetro','nav.unlock':'Desbloqueo ECU','nav.cloning':'Clonación ECU',
  'nav.tunes':'Gestor de Tunes','nav.emissions':'Borrado Emisiones','nav.j2534':'Interfaz J2534',
  'nav.performance':'Rendimiento','nav.diagrams':'Diagramas Cableado',
  'nav.dtcs':'Biblioteca DTC','nav.protocols':'Protocolos y PIDs','nav.settings':'Ajustes',
  'nav.engine':'Calculadora Motor',
  'nav.group.main':'Principal','nav.group.ecu':'Operaciones ECU','nav.group.info':'Info y Diagramas',

  // common
  'common.save':'Guardar','common.load':'Cargar','common.cancel':'Cancelar','common.close':'Cerrar',
  'common.start':'Iniciar','common.stop':'Detener','common.scan':'Escanear','common.connect':'Conectar',
  'common.disconnect':'Desconectar','common.read':'Leer','common.write':'Escribir','common.clear':'Borrar',
  'common.refresh':'Actualizar','common.new':'Nuevo','common.import':'Importar','common.delete':'Eliminar',
  'common.status':'Estado','common.actions':'Acciones','common.name':'Nombre','common.type':'Tipo',
  'common.description':'Descripción','common.notes':'Notas','common.yes':'Sí','common.no':'No',
  'common.simulated':'Simulado','common.online':'En línea','common.offline':'Sin conexión',
  'common.select':'Seleccionar...','common.all':'Todos','common.search':'Buscar...',
  'common.copied':'Copiado al portapapeles','common.done':'Hecho','common.error':'Error',
  'common.warning':'Advertencia','common.vehicle':'Vehículo','common.ecu':'ECU',
  'common.power':'Potencia','common.torque':'Par','common.year':'Año',
  'toast.saved':'Guardado correctamente','toast.loaded':'Cargado correctamente','toast.tuneFlashed':'Tune grabado correctamente',
  'toast.connected':'Conectado correctamente','toast.disconnected':'Desconectado',
  'toast.cleared':'Borrado','toast.exported':'Exportado correctamente','common.export':'Exportar','common.time':'Hora',

  // history page
  'hist.title':'Historial de Operaciones','hist.subtitle':'Registro completo de todas las operaciones ECU',
  'hist.from':'Desde','hist.to':'Hasta','hist.entries':'entradas',
  'hist.emissions':'Borrado Emisiones','hist.j2534':'Sesión J2534','nav.history':'Historial',

  // dashboard
  'dash.welcome':'Bienvenido a BlackFlag ECU',
  'dash.subtitle':'Suite avanzada de diagnóstico, tuning y optimización de rendimiento ECU',
  'dash.quickAccess':'Acceso Rápido',
  'dash.recentActivity':'Actividad Reciente',
  'dash.noActivity':'Sin actividad reciente',
  'dash.stat.vehicles':'Vehículos en BD','dash.stat.ecuTypes':'ECUs soportados',
  'dash.stat.tunes':'Tunes guardados','dash.stat.scans':'Escaneos totales',
  'dash.tip.title':'Seguridad Primero',
  'dash.tip.body':'Los procedimientos incorrectos pueden dañar tu ECU. Haz siempre backup antes de flashear y mantén alimentación estable de 12-14V.',

  // vin decoder
  'vin.title':'Decodificador VIN',
  'vin.subtitle':'Introduce un VIN de 17 caracteres para decodificar la información del vehículo',
  'vin.placeholder':'ej. 1FTEW1EP5JKD12345',
  'vin.decode':'Decodificar VIN',
  'vin.result':'Resultado',
  'vin.invalid':'VIN no válido — debe tener 17 caracteres (A-Z, 0-9, sin I/O/Q)',
  'vin.checkdig':'Dígito Verificador','vin.wmi':'ID Fabricante Mundial','vin.vds':'Descriptor Vehículo',
  'vin.vis':'Identificador Vehículo','vin.modelYear':'Año Modelo','vin.plant':'Código Planta',
  'vin.serial':'Número Serie','vin.make':'Marca','vin.model':'Modelo',
  'vin.years':'Años','vin.ecu':'Tipo ECU','vin.protocols':'Protocolos',
  'vin.engine':'Motor','vin.transmission':'Transmisión','vin.drivetrain':'Tracción',
  'vin.fuel':'Combustible','vin.notFound':'Sin coincidencia exacta en BD — mostrando solo campos decodificados',
  'vin.history':'Historial de Decodificación',

  // scanner
  'scan.title':'Escáner ECU',
  'scan.subtitle':'Escanea la red del vehículo para encontrar ECUs y leer códigos de diagnóstico',
  'scan.start':'Iniciar Escaneo','scan.stop':'Detener','scan.scanning':'Escaneando...',
  'scan.detected':'Módulos Detectados','scan.noModules':'No se detectaron módulos. Inicia un escaneo.',
  'scan.module':'Módulo','scan.address':'Dirección','scan.protocol':'Protocolo',
  'scan.codes':'DTCs','scan.readCodes':'Leer Códigos','scan.clearCodes':'Borrar Códigos','scan.report':'Informe Completo',
  'scan.freezeFrame':'Freeze Frame','scan.vehicleInfo':'Info Vehículo (Mode 09)','scan.vin':'VIN',
  'scan.emailReport':'Enviar por Email',
  'scan.cvn':'CVN','scan.calid':'ID Calibración','scan.ecuName':'Nombre ECU',
  'scan.bus':'Bus',

  // voltmeter
  'volt.title':'Voltímetro',
  'volt.subtitle':'Monitorización de tensión del sistema en tiempo real (simulado)',
  'volt.start':'Iniciar Monitorización','volt.stop':'Detener',
  'volt.system':'Tensión Sistema','volt.min':'Mín','volt.max':'Máx','volt.avg':'Media',
  'volt.chart':'Historial Tensión',
  'volt.warn.low':'Tensión bajo 11.5V — revisa batería/alternador',
  'volt.warn.high':'Tensión sobre 15.5V — revisa regulador',

  // unlock
  'unlock.title':'Desbloqueo de Procesador ECU',
  'unlock.subtitle':'Elimina la protección de escritura en procesadores soportados',
  'unlock.vendor':'Fabricante ECU','unlock.model':'Modelo ECU','unlock.processor':'Procesador',
  'unlock.securityAccess':'Método Acceso Seguridad','unlock.seed':'Semilla','unlock.key':'Clave',
  'unlock.readEcu':'Leer ECU','unlock.unlock':'Desbloquear Procesador','unlock.disconnect':'Desconectar',
  'unlock.log':'Registro','unlock.clearLog':'Borrar Registro',
  'unlock.step1':'Selecciona fabricante y modelo','unlock.step2':'Conecta al ECU',
  'unlock.step3':'Lee identificación ECU','unlock.step4':'Solicita acceso seguridad',
  'unlock.step5':'Envía clave calculada','unlock.step6':'Verifica desbloqueo',
  'unlock.irreversible':'¡ADVERTENCIA: El desbloqueo es IRREVERSIBLE!',
  'unlock.simNote':'Modo demo — valores seed/key simulados',
  'unlock.unlocked':'¡Acceso concedido! Flash: SIN RESTRICCIONES',
  'unlock.cancelled':'Desbloqueo cancelado por el usuario',
  'unlock.vendors.bosch':'Bosch','unlock.vendors.denso':'Denso','unlock.vendors.continental':'Continental',
  'unlock.vendors.delphi':'Delphi','unlock.vendors.magneti':'Magneti Marelli',
  'unlock.vendors.hitachi':'Hitachi','unlock.vendors.siemens':'Siemens',
  'unlock.processors.tricore':'Infineon Tricore','unlock.processors.mpc5xx':'NXP/Freescale MPC5xx',
  'unlock.processors.sh7xxx':'Renesas SH7xxx','unlock.processors.st10':'STMicroelectronics ST10',
  'unlock.models.edc17':'EDC17','unlock.models.med17':'MED17','unlock.models.me17':'ME17',
  'unlock.models.md1':'MD1','unlock.models.mpc5xxx':'MPC5xxx','unlock.models.sh7xxx':'SH7xxx',

  // cloning
  'clone.title':'Clonación ECU',
  'clone.subtitle':'Copia y restaura configuraciones completas de ECU',
  'clone.read':'Leer ECU','clone.write':'Escribir ECU','clone.clone':'Clonar ECU',
  'clone.source':'ECU Origen','clone.target':'ECU Destino',
  'clone.file':'Archivo Backup','clone.progress':'Progreso',
  'clone.done':'Operación completa','clone.verify':'Verificar checksum',
  'clone.brick':'¡ADVERTENCIA: Escribir datos incorrectos puede dañar el ECU!',
  'clone.readStart':'Iniciando lectura backup ECU...','clone.writeStart':'Iniciando escritura ECU...',
  'clone.cloneStart':'Iniciando clonación ECU...',
  'clone.backupSaved':'Backup ECU guardado','clone.verifyOk':'Checksum verificado OK',
  'clone.simNote':'Modo demo — contenido de archivo simulado',

  // tunes
  'tunes.title':'Gestor de Tunes',
  'tunes.subtitle':'Crea, edita y gestiona tunes de ECU',
  'tunes.new':'Nuevo Tune','tunes.import':'Importar Tune','tunes.refresh':'Actualizar',
  'tunes.empty':'Sin tunes. Crea o importa uno.','tunes.stock':'Original',
  'tunes.custom':'Personalizado','tunes.powerGain':'Ganancia Potencia','tunes.size':'Tamaño',
  'tunes.created':'Creado','tunes.params':'Parámetros',
  'tunes.param.boost':'Presión Boost','tunes.param.fuel':'Entrega Combustible',
  'tunes.param.timing':'Avance Encendido','tunes.param.revlimit':'Corte de Revoluciones',
  'tunes.param.limiter':'Limitador Velocidad','tunes.param.fan':'Ajustes Ventilador',
  'tunes.flash':'Flashear Tune','tunes.deleteConfirm':'¿Eliminar este tune?',
  'tunes.fileName':'Nombre archivo','tunes.vehicle':'ID Vehículo',

  // emissions
  'emis.title':'Borrado de Emisiones',
  'emis.subtitle':'Genera configuraciones de borrado de emisiones (solo uso off-road)',
  'emis.dpf':'Borrado DPF','emis.egr':'Borrado EGR','emis.cat':'Borrado Catalizador',
  'emis.adblue':'Borrado AdBlue/DEF','emis.secondaryAir':'Borrado Aire Secundario',
  'emis.generate':'Generar Tune Borrado','emis.save':'Guardar Configuración',
  'emis.legal':'AVISO LEGAL: Eliminar equipos de emisiones viola leyes en muchas jurisdicciones (EPA, CARB). Solo uso off-road/competición.',
  'emis.preview':'Vista Previa','emis.configName':'Nombre configuración',

  // j2534
  'j2534.title':'Interfaz PassThru J2534',
  'j2534.subtitle':'Comunicación con dispositivos J2534 para reprogramación ECU',
  'j2534.scan':'Escanear Dispositivos','j2534.device':'Dispositivo','j2534.fw':'Firmware',
  'j2534.connect':'Conectar','j2534.disconnect':'Desconectar','j2534.deviceInfo':'Info Dispositivo',
  'j2534.readId':'Leer ID ECU','j2534.readFlash':'Leer Flash','j2534.writeFlash':'Escribir Flash',
  'j2534.recovery':'Modo Recuperación','j2534.clearDtcs':'Borrar DTCs','j2534.liveData':'Datos en Vivo',
  'j2534.noDevice':'No se encontraron dispositivos J2534. Instala primero los drivers PassThruSupport.',
  'j2534.protocols':'Protocolos Soportados','j2534.demo':'Modo demo — dispositivo simulado',
  'j2534.demoDevice':'DemoPassThru J2534',

  // performance
  'perf.title':'Tuning de Rendimiento',
  'perf.subtitle':'Ajusta combustible, avance, boost y limitadores',
  'perf.fuel':'Combustible','perf.timing':'Avance','perf.boost':'Boost','perf.limits':'Limitadores',
  'perf.targetAFR':'AFR Objetivo','perf.wotTiming':'Avance WOT',
  'perf.boostPressure':'Presión Boost','perf.gearLim':'Limitador Marchas',
  'perf.revLimit':'Corte RPM','perf.speedLimit':'Limitador Velocidad',
  'perf.apply':'Aplicar','perf.reset':'Restaurar Original',
  'perf.dyno':'Simulación Dinamómetro','perf.hp':'CV','perf.tq':'Par',

  // diagrams
  'diag.title':'Diagramas de Cableado',
  'diag.subtitle':'Pinouts interactivos y referencias de cableado',
  'diag.category':'Categoría','diag.diagram':'Diagrama','diag.pins':'Pines',
  'diag.pin':'Pin','diag.function':'Función','diag.color':'Color Cable',
  'diag.voltage':'Voltaje','diag.signal':'Señal','diag.notes':'Notas',
  'diag.zoomIn':'Acercar','diag.zoomOut':'Alejar','diag.reset':'Restablecer',
  'diag.copy':'Copiar Diagrama','diag.search':'Filtrar diagramas...',
  'diag.cats.obd':'OBD-II y Conectores','diag.cats.protocols':'Protocolos',
  'diag.cats.ecu':'ECU y Banco','diag.cats.sensors':'Sensores',
  'diag.cats.actuators':'Actuadores y Sistemas',
  'diag.cats.oem':'Específico Fabricante',

  // history / status strings
  'hist.scan':'Escaneo ECU','hist.vindecode':'Decodificación VIN','hist.tune':'Flasheo Tune',
  'hist.unlock':'Desbloqueo ECU','hist.clone':'Clonación ECU',

  // dtc library
  'dtc.title':'Biblioteca DTC','dtc.subtitle':'Base de datos buscable de códigos de diagnóstico OBD-II',
  'dtc.search':'Buscar código o descripción...','dtc.system':'Sistema','dtc.all':'Todos los Sistemas',
  'dtc.count':'códigos','dtc.found':'resultados','dtc.noResults':'Sin resultados',
  'dtc.systems.P':'Motor','dtc.systems.C':'Chasis','dtc.systems.B':'Carrocería',
  'dtc.systems.U':'Red','dtc.severity.high':'Crítico','dtc.severity.med':'Moderado',
  'dtc.severity.low':'Menor','dtc.causes':'Causas Posibles','dtc.freeze':'Freeze Frame',
  'dtc.pending':'Pendiente','dtc.permanent':'Permanente',

  // protocols
  'proto.title':'Referencia Protocolos y PIDs','proto.subtitle':'Protocolos de comunicación OBD-II y referencia PID Mode 01',
  'proto.protocols':'Protocolos de Comunicación','proto.pids':'PIDs Mode 01',
  'proto.pid':'PID','proto.name':'Parámetro','proto.unit':'Unidad','proto.range':'Rango',
  'proto.modes':'Modos de Diagnóstico','proto.mode':'Modo','proto.desc':'Descripción',
  'proto.speed':'Velocidad','proto.baud':'Baudios','proto.evolution':'Evolución',
  'proto.year':'Año','proto.use':'Uso Típico',
  'proto.obd1':'OBD-I (1988-1995)','proto.obd2':'OBD-II (1996+)','proto.eobd':'EOBD (Europa)',
  'proto.jobd':'JOBD (Japón)','proto.canfd':'CAN-FD (2010s+)',
  'proto.obd1desc':'Protocolos específicos de fabricante pre-OBD-II (1981-1995)',

  // settings
  'set.title':'Ajustes','set.subtitle':'Preferencias de aplicación y gestión de datos',
  'set.language':'Idioma','set.theme':'Tema','set.units':'Unidades',
  'set.units.metric':'Métrico (km/h, °C)','set.units.imperial':'Imperial (mph, °F)',
  'set.data':'Gestión de Datos','set.export':'Exportar Todos los Datos','set.import':'Importar Datos',
  'set.clear':'Borrar Todos los Datos','set.clearConfirm':'¿Eliminar TODOS los datos locales (historial, tunes, ajustes)? No se puede deshacer.',
  'set.about':'Acerca de','set.version':'Versión 1.0.0 — reconstrucción limpia del concepto BlackFlag ECU',
  'set.simNote':'Todas las funciones de hardware son simuladas. Sin comunicación real con vehículos.',
  'set.storage':'Uso de Almacenamiento Local','set.keys':'Claves Almacenadas',
  'set.exported':'Datos exportados','set.imported':'Datos importados','set.cleared':'Todos los datos borrados',

  // engine calculator
  'eng.title':'Calculadora de Motor','eng.subtitle':'Estima cilindrada, potencia y flujo de combustible',
  'eng.results':'Resultados','eng.displacement':'Cilindrada','eng.compression':'Relación Compresión',
  'eng.airmass':'Flujo Masa Aire','eng.hp':'CV Estimados','eng.tq':'Par Estimado',
  'eng.fuelflow':'Flujo Combustible','eng.afr':'AFR Objetivo','eng.powerband':'Banda de Potencia',
  'eng.preset.2l':'2.0L I4','eng.preset.35l':'3.5L V6','eng.preset.5l':'5.0L V8','eng.preset.2lt':'2.0L Turbo',
  'tunes.report':'Exportar Informe','tunes.compare':'Comparar','tunes.compareTitle':'Comparación de Tunes',
  'tunes.selectTwo':'Selecciona dos tunes para comparar','tunes.vs':'vs',
  'tunes.flashStart':'Iniciando escritura flash...','tunes.flashSector':'Escribiendo sector',
  'tunes.flashVerify':'Verificando checksum...','tunes.flashDone':'Flash completo — tune activo',
  'tunes.flashAbort':'Flasheo abortado','common.print':'Imprimir',
  'dash.weekActivity':'Actividad — Últimos 7 Días','tunes.backup':'Backup Total','tunes.restore':'Restaurar',
  'vin.searchVehicle':'Buscar vehículo en BD...','common.today':'Hoy','common.yesterday':'Ayer',

  // live data
  'live.title':'Datos en Vivo','live.subtitle':'Streaming simulado de PIDs en tiempo real desde ECU',
  'live.pids':'PIDs a monitorizar','live.freeze':'Freeze Frame','live.snapshot':'Instantánea',
  'live.record':'Grabar','live.stopRec':'Detener y Guardar','live.recording':'Grabando',
  'live.saved':'Grabación guardada','live.rpmChart':'RPM — En Vivo',
  'live.connecting':'Conectando al ECU...','live.connected':'Transmitiendo — datos en vivo',
  'live.disconnected':'Desconectado','nav.live':'Datos en Vivo',

  // ecu database
  'ecu.title':'Base de Datos ECU','ecu.subtitle':'Unidades de control soportadas — procesadores, flash, protocolos',
  'ecu.search':'Buscar nombre ECU, fabricante o vehículo...','ecu.found':'ECUs',
  'ecu.architecture':'Arquitectura','nav.ecus':'Base de Datos ECU',
  'live.profiles':'Perfil de Conducción','live.prof.idle':'Ralentí','live.prof.cruise':'Crucero',
  'live.prof.accel':'Aceleración','live.prof.wot':'Acelerador a Fondo',
  'live.adapter':'Adaptador','live.adpType':'Tipo Adaptador','live.adpPort':'Puerto / Dirección',
  'live.testConn':'Probar Conexión','live.connOk':'Adaptador OK — vehículo respondió',
  'live.thresholds':'Alertas de Umbral','live.thrDesc':'Mín/máx por medidor — borde rojo al exceder',
  'live.thrAlert':'violaciones de umbral','live.playback':'Reproducir','live.downloadRec':'Descargar',
  'live.playing':'Reproduciendo grabación...','live.noRec':'Sin datos de grabación',
  'live.addPid':'Añadir','live.customPid':'PID Personalizado',

  // readiness (I/M)
  'readiness.title':'Preparación I/M','readiness.subtitle':'Monitores de preparación de emisiones — OBD-II Mode $06',
  'readiness.vehicle':'Vehículo (ej. Ford F-150 3.5L)','readiness.run':'Ejecutar Chequeo Monitor',
  'readiness.reset':'Restablecer','readiness.overall':'Preparación General',
  'readiness.driveCycle':'Ciclo de Conducción Requerido',
  'readiness.note':'Los monitores no continuos necesitan un ciclo de conducción completo para reportar Listo.',
  'readiness.monitors':'Estado Monitores','readiness.monitor':'Monitor',
  'readiness.continuous':'Monitores Continuos','readiness.noncontinuous':'Monitores No Continuos',
  'readiness.ready':'Listo','readiness.notready':'No Listo','readiness.unsupported':'N/D',
  'readiness.complete':'completo','readiness.querying':'Consultando ECU Mode $06...',
  'readiness.mode06':'Mode $06 — Estado monitor','readiness.done':'Chequeo de preparación completo',
  'nav.readiness':'Preparación I/M',

  // system tests (Mode 05-08)
  'nav.tests':'Pruebas de Sistema',
  'test.o2':'Monitor Sensor O2','test.o2desc':'Forma de onda y conteos de cruce del sensor de oxígeno — Mode 05',
  'test.evap':'Prueba Sistema EVAP','test.evapdesc':'Comprobación de fugas y válvulas del sistema de evaporación — Mode 08',
  'test.cat':'Monitor Catalizador','test.catdesc':'Eficiencia del catalizador y delta sensor O2 — Mode 06',
  'test.egr':'Prueba Flujo EGR','test.egrdesc':'Verificación del flujo de recirculación de gases — Mode 06',
  'test.pending':'Pendiente','test.pass':'OK','test.warn':'Aviso','test.fail':'Fallo',
  'test.run':'Ejecutar Prueba','test.running':'Ejecutando...','test.complete':'Completo',
  'test.egrFlow':'Tasa de Flujo EGR','test.sensors':'Sensores',

  // trip computer
  'nav.trip':'Ordenador de Viaje',
  'trip.title':'Ordenador de Viaje','trip.reset':'Restablecer Viaje',
  'trip.dist':'Distancia','trip.fuel':'Combustible Usado','trip.avgEcon':'Consumo Medio',
  'trip.odo':'Odómetro','trip.econHist':'Historial Consumo',
  'trip.tripA':'Viaje A','trip.tripB':'Viaje B','trip.tripBFuel':'Combustible Viaje B','trip.tripBEcon':'Consumo Viaje B',
  'trip.duration':'Duración','trip.speed':'Velocidad','trip.hist':'Lecturas Recientes',

  // vehicle profiles
  'prof.empty':'Sin vehículos guardados — decodifica un VIN o elige de la BD.','prof.set':'Activar','prof.setOk':'Vehículo activado',

  // bench testing
  'bench.title':'Pruebas en Banco','bench.power':'Fuente de Banco','bench.voltage':'Voltaje',
  'bench.current':'Corriente','bench.loadLow':'Carga: mínima','bench.pinout':'Pinout ECU',
  'bench.pins':'Conector 16 pines','bench.pinsPower':'Alimentación y Masa','bench.pinsData':'Datos y Sensores',
  'bench.tests':'Procedimientos de Prueba','bench.run':'Ejecutar','bench.running':'Ejecutando...',
  'bench.pending':'Pendiente','bench.passed':'Superado','bench.log':'Registro de Pruebas',
  'bench.t.power':'Prueba Alimentación','bench.t.powerD':'Verificar B+, encendido, masas',
  'bench.t.can':'Prueba Bus CAN','bench.t.canD':'Verificar CAN-H/L y respuesta UDS',
  'bench.t.kline':'Prueba Línea K','bench.t.klineD':'Inicialización KWP2000 antigua',
  'bench.t.sensors':'Prueba Alimentación Sensores','bench.t.sensorsD':'Referencias 5V y entradas analógicas',
  'bench.t.actuators':'Prueba Actuadores','bench.t.actuatorsD':'Relés, solenoides, acelerador',
  'bench.t.immobilizer':'Prueba Inmovilizador','bench.t.immobilizerD':'Transpondedor y seed-key',
  'bench.t.flash':'Prueba Memoria Flash','bench.t.flashD':'Prueba lectura/verificación/escritura',
  'bench.t.eeprom':'Prueba EEPROM','bench.t.eepromD':'Verificación retención datos',
  'nav.bench':'Pruebas en Banco',

  // can monitor
  'can.title':'Monitor Bus CAN','can.subtitle':'Flujo de tramas raw en vivo — simulado',
  'can.start':'Iniciar Monitor','can.stop':'Detener','can.frames':'tramas','can.id':'ID',
  'can.data':'Datos','can.dir':'Dir','can.tx':'TX','can.rx':'RX','can.filter':'Filtro',
  'nav.can':'Monitor CAN',

  // tune presets
  'tunes.stage1':'Stage 1 — Bolt-on','tunes.stage2':'Stage 2 — Admisión+Escape',
  'tunes.stage3':'Stage 3 — Inducción Forzada','tunes.applyPreset':'Aplicar preset',
  'dash.topPages':'Páginas Más Visitadas','dash.visits':'Visitas',
  'set.demo':'Cargar Datos Demo','set.demoConfirm':'¿Cargar datos demo (historial, tunes, VINs)? Añade entradas de muestra.',
  'set.demoLoaded':'Datos demo cargados',
  'perf.compare':'Comparar A/B','perf.baseline':'Fijar Línea Base','perf.baselineSet':'Línea base guardada',
  'set.presenter':'Modo Presentación',
  'help.title':'Atajos de Teclado','help.this':'Mostrar esta ayuda','help.about':'Diálogo Acerca de',
  'help.features':'Funciones','help.aboutBody':'Suite de diagnóstico y tuning ECU bilingüe (AR/EN/ES) — todas las funciones de hardware simuladas para demo/educación. Reconstrucción limpia.',
  'pal.placeholder':'Escribe un comando o página...','pal.empty':'Sin resultados',
  'veh.cleared':'Vehículo borrado','veh.clear':'Borrar vehículo'
},

ar: {
  'app.title':'BlackFlag ECU','app.subtitle':'حزمة تشخيص ومعايرة ECU الاحترافية','app.theme':'السمة',
  'nav.dashboard':'لوحة التحكم','nav.vindecoder':'فك VIN','nav.scanner':'ماسح ECU',
  'nav.voltmeter':'مقياس الجهد','nav.unlock':'فتح ECU','nav.cloning':'استنساخ ECU',
  'nav.tunes':'مدير الت tunes','nav.emissions':'حذف الانبعاثات','nav.j2534':'واجهة J2534',
  'nav.performance':'الأداء','nav.diagrams':'الرسومات الكهربائية',
  'nav.dtcs':'مكتبة الأكواد','nav.protocols':'البروتوكولات وPIDs','nav.settings':'الإعدادات',
  'nav.engine':'حاسبة المحرك',
  'nav.group.main':'الرئيسية','nav.group.ecu':'عمليات ECU','nav.group.info':'معلومات ورسومات',

  'common.save':'حفظ','common.load':'تحميل','common.cancel':'إلغاء','common.close':'إغلاق',
  'common.start':'بدء','common.stop':'إيقاف','common.scan':'مسح','common.connect':'اتصال',
  'common.disconnect':'قطع الاتصال','common.read':'قراءة','common.write':'كتابة','common.clear':'مسح',
  'common.refresh':'تحديث','common.new':'جديد','common.import':'استيراد','common.delete':'حذف',
  'common.status':'الحالة','common.actions':'إجراءات','common.name':'الاسم','common.type':'النوع',
  'common.description':'الوصف','common.notes':'ملاحظات','common.yes':'نعم','common.no':'لا',
  'common.simulated':'محاكاة','common.online':'متصل','common.offline':'غير متصل',
  'common.select':'اختر...','common.all':'الكل','common.search':'بحث...',
  'common.copied':'تم النسخ','common.done':'تم','common.error':'خطأ',
  'common.warning':'تحذير','common.vehicle':'المركبة','common.ecu':'ECU',
  'common.power':'القدرة','common.torque':'العزم','common.year':'السنة',
  'toast.saved':'تم الحفظ بنجاح','toast.loaded':'تم التحميل بنجاح','toast.tuneFlashed':'تم فلاش الـ tune بنجاح',
  'toast.connected':'تم الاتصال بنجاح','toast.disconnected':'تم قطع الاتصال',
  'toast.cleared':'تم المسح','toast.exported':'تم التصدير بنجاح','common.export':'تصدير','common.time':'الوقت',

  'hist.title':'سجل العمليات','hist.subtitle':'سجل كامل لجميع عمليات ECU المنفذة',
  'hist.from':'من','hist.to':'إلى','hist.entries':'عملية',
  'hist.emissions':'حذف الانبعاثات','hist.j2534':'جلسة J2534','nav.history':'السجل',

  'dash.welcome':'مرحباً بك في BlackFlag ECU',
  'dash.subtitle':'حزمة متقدمة لتشخيص ECU والمعايرة وتحسين الأداء',
  'dash.quickAccess':'وصول سريع','dash.recentActivity':'النشاط الأخير',
  'dash.noActivity':'لا يوجد نشاط حديث','dash.stat.vehicles':'مركبات في القاعدة',
  'dash.stat.ecuTypes':'ECU مدعومة','dash.stat.tunes':'Tunes محفوظة','dash.stat.scans':'إجمالي المسحات',
  'dash.tip.title':'السلامة أولاً',
  'dash.tip.body':'الإجراءات الخاطئة قد تتلف ECU نهائياً. دائماً خذ نسخة احتياطية قبل الفلاش وحافظ على جهد 12-14V مستقر.',

  'vin.title':'فك ترميز VIN','vin.subtitle':'أدخل VIN من 17 حرفاً لفك معلومات المركبة',
  'vin.placeholder':'مثال: 1FTEW1EP5JKD12345','vin.decode':'فك الترميز',
  'vin.result':'نتيجة الفك','vin.invalid':'VIN غير صالح — يجب 17 حرفاً (A-Z, 0-9 بدون I/O/Q)',
  'vin.checkdig':'رقم التحقق','vin.wmi':'معرف الشركة المصنعة','vin.vds':'واصف المركبة',
  'vin.vis':'معرف المركبة','vin.modelYear':'سنة الموديل','vin.plant':'كود المصنع',
  'vin.serial':'الرقم التسلسلي','vin.make':'الشركة','vin.model':'الموديل',
  'vin.years':'السنوات','vin.ecu':'نوع ECU','vin.protocols':'البروتوكولات',
  'vin.engine':'المحرك','vin.transmission':'ناقل الحركة','vin.drivetrain':'نظام الدفع',
  'vin.fuel':'نوع الوقود','vin.notFound':'لا تطابق في قاعدة البيانات — يتم عرض الحقول المفكوكة فقط',
  'vin.history':'سجل الفك',

  'scan.title':'ماسح ECU','scan.subtitle':'مسح شبكة المركبة للعثور على ECU وقراءة أكواد الأعطال',
  'scan.start':'بدء المسح','scan.stop':'إيقاف المسح','scan.scanning':'جاري المسح...',
  'scan.detected':'الوحدات المكتشفة','scan.noModules':'لا توجد وحدات. ابدأ مسحاً للعثور على ECU.',
  'scan.module':'الوحدة','scan.address':'العنوان','scan.protocol':'البروتوكول',
  'scan.codes':'أكواد الأعطال','scan.readCodes':'قراءة الأكواد','scan.clearCodes':'مسح الأكواد','scan.report':'تقرير كامل',
  'scan.freezeFrame':'اللقطة المجمّدة','scan.vehicleInfo':'معلومات المركبة (Mode 09)','scan.vin':'رقم الهيكل',
  'scan.emailReport':'إرسال بالبريد',
  'scan.cvn':'رقم المعايرة','scan.calid':'معرف المعايرة','scan.ecuName':'اسم ECU',
  'scan.bus':'الناقل',

  'volt.title':'مقياس الجهد','volt.subtitle':'مراقبة جهد النظام لحظياً (محاكاة)',
  'volt.start':'بدء المراقبة','volt.stop':'إيقاف المراقبة','volt.system':'جهد النظام',
  'volt.min':'الأدنى','volt.max':'الأقصى','volt.avg':'المتوسط','volt.chart':'تاريخ الجهد',
  'volt.warn.low':'الجهد أقل من 11.5V — افحص البطارية/الدينامو',
  'volt.warn.high':'الجهد أعلى من 15.5V — افحص المنظم',

  'unlock.title':'فتح معالج ECU','unlock.subtitle':'تجاوز حماية الكتابة على المعالجات المدعومة',
  'unlock.vendor':'مصنع ECU','unlock.model':'موديل ECU','unlock.processor':'المعالج',
  'unlock.securityAccess':'طريقة الوصول الأمني','unlock.seed':'البذرة (Seed)',
  'unlock.key':'المفتاح (Key)','unlock.readEcu':'قراءة ECU','unlock.unlock':'فتح المعالج',
  'unlock.disconnect':'قطع الاتصال','unlock.log':'سجل النشاط','unlock.clearLog':'مسح السجل',
  'unlock.step1':'اختر المصنع والموديل','unlock.step2':'اتصل بـ ECU',
  'unlock.step3':'اقرأ تعريف ECU','unlock.step4':'اطلب الوصول الأمني',
  'unlock.step5':'أرسل المفتاح المحسوب','unlock.step6':'تحقق من الفتح',
  'unlock.irreversible':'تحذير: فتح المعالج لا يمكن التراجع عنه!',
  'unlock.simNote':'وضع تجريبي — قيم البذرة/المفتاح محاكاة',
  'unlock.unlocked':'تم منح الوصول الأمني! وصول الفلاش: غير مقيد',
  'unlock.cancelled':'تم إلغاء الفتح من قبل المستخدم',
  'unlock.vendors.bosch':'Bosch','unlock.vendors.denso':'Denso','unlock.vendors.continental':'Continental',
  'unlock.vendors.delphi':'Delphi','unlock.vendors.magneti':'Magneti Marelli',
  'unlock.vendors.hitachi':'Hitachi','unlock.vendors.siemens':'Siemens',
  'unlock.processors.tricore':'Infineon Tricore','unlock.processors.mpc5xx':'NXP/Freescale MPC5xx',
  'unlock.processors.sh7xxx':'Renesas SH7xxx','unlock.processors.st10':'STMicroelectronics ST10',
  'unlock.models.edc17':'EDC17','unlock.models.med17':'MED17','unlock.models.me17':'ME17',
  'unlock.models.md1':'MD1','unlock.models.mpc5xxx':'MPC5xxx','unlock.models.sh7xxx':'SH7xxx',

  'clone.title':'استنساخ ECU','clone.subtitle':'نسخ احتياطي واستعادة إعدادات ECU كاملة',
  'clone.read':'قراءة ECU','clone.write':'كتابة ECU','clone.clone':'استنساخ ECU',
  'clone.source':'ECU المصدر','clone.target':'ECU الهدف','clone.file':'ملف النسخة الاحتياطية',
  'clone.progress':'تقدم العملية','clone.done':'اكتملت العملية','clone.verify':'التحقق من المجموع',
  'clone.brick':'تحذير: كتابة بيانات خاطئة قد تتلف ECU!',
  'clone.readStart':'بدء قراءة نسخة ECU الاحتياطية...','clone.writeStart':'بدء كتابة ECU...',
  'clone.cloneStart':'بدء عملية استنساخ ECU...','clone.backupSaved':'تم حفظ نسخة ECU الاحتياطية',
  'clone.verifyOk':'تم التحقق من المجموع بنجاح','clone.simNote':'وضع تجريبي — محتوى الملف محاكاة',

  'tunes.title':'مدير الـ Tunes','tunes.subtitle':'إنشاء وتعديل وإدارة tunes الخاصة بـ ECU',
  'tunes.new':'Tune جديد','tunes.import':'استيراد Tune','tunes.refresh':'تحديث',
  'tunes.empty':'لا توجد tunes بعد. أنشئ أو استورد واحداً.','tunes.stock':'أصلي',
  'tunes.custom':'مخصص','tunes.powerGain':'زيادة القدرة','tunes.size':'الحجم',
  'tunes.created':'تاريخ الإنشاء','tunes.params':'المعاملات',
  'tunes.param.boost':'ضغط التيربو','tunes.param.fuel':'تغذية الوقود',
  'tunes.param.timing':'توقيت الإشعال','tunes.param.revlimit':'محدد الدورات',
  'tunes.param.limiter':'محدد السرعة','tunes.param.fan':'إعدادات المروحة',
  'tunes.flash':'فلاش Tune','tunes.deleteConfirm':'حذف هذا الـ tune؟',
  'tunes.fileName':'اسم الملف','tunes.vehicle':'معرف المركبة',

  'emis.title':'حذف الانبعاثات','emis.subtitle':'إنشاء إعدادات حذف أنظمة الانبعاثات (للاستخدام خارج الطرق فقط)',
  'emis.dpf':'حذف DPF','emis.egr':'حذف EGR','emis.cat':'حذف المحول الحفاز',
  'emis.adblue':'حذف AdBlue/DEF','emis.secondaryAir':'حذف الهواء الثانوي',
  'emis.generate':'إنشاء Tune الحذف','emis.save':'حفظ الإعداد',
  'emis.legal':'إشعار قانوني: إزالة معدات الانبعاثات مخالف للقانون في معظم الدول (EPA, CARB). للاستخدام الرياضي/التنافسي فقط.',
  'emis.preview':'معاينة','emis.configName':'اسم الإعداد',

  'j2534.title':'واجهة J2534 PassThru','j2534.subtitle':'اتصال أجهزة متوافقة مع SAE J2534 لإعادة برمجة ECU',
  'j2534.scan':'فحص الأجهزة','j2534.device':'الجهاز','j2534.fw':'البرنامج الثابت',
  'j2534.connect':'اتصال','j2534.disconnect':'قطع','j2534.deviceInfo':'معلومات الجهاز',
  'j2534.readId':'قراءة معرف ECU','j2534.readFlash':'قراءة الفلاش','j2534.writeFlash':'كتابة الفلاش',
  'j2534.recovery':'وضع الاسترداد','j2534.clearDtcs':'مسح الأكواد','j2534.liveData':'بيانات حية',
  'j2534.noDevice':'لا توجد أجهزة J2534. ثبت تعريفات PassThruSupport أولاً.',
  'j2534.protocols':'البروتوكولات المدعومة','j2534.demo':'وضع تجريبي — جهاز محاكى',
  'j2534.demoDevice':'DemoPassThru J2534',

  'perf.title':'معايرة الأداء','perf.subtitle':'تعديل معاملات الوقود والتوقيت والتيربو والمحددات',
  'perf.fuel':'الوقود','perf.timing':'التوقيت','perf.boost':'التيربو','perf.limits':'المحددات',
  'perf.targetAFR':'AFR المستهدف','perf.wotTiming':'توقيت الحمل الكامل',
  'perf.boostPressure':'ضغط التيربو','perf.gearLim':'محدد الغيار','perf.revLimit':'محدد الدورات',
  'perf.speedLimit':'محدد السرعة','perf.apply':'تطبيق','perf.reset':'إعادة للأصلي',
  'perf.dyno':'محاكاة الدينو','perf.hp':'حصان','perf.tq':'عزم',

  'diag.title':'الرسومات الكهربائية','diag.subtitle':'مخططات الأطراف والتوصيلات التفاعلية',
  'diag.category':'الفئة','diag.diagram':'الرسم','diag.pins':'الأطراف',
  'diag.pin':'الطرف','diag.function':'الوظيفة','diag.color':'لون السلك',
  'diag.voltage':'الجهد','diag.signal':'الإشارة','diag.notes':'ملاحظات',
  'diag.zoomIn':'تكبير','diag.zoomOut':'تصغير','diag.reset':'إعادة','diag.copy':'نسخ الرسم',
  'diag.search':'تصفية الرسومات...',
  'diag.cats.obd':'OBD-II والتوصيلات','diag.cats.protocols':'البروتوكولات',
  'diag.cats.ecu':'ECU والـ Bench','diag.cats.sensors':'الحساسات',
  'diag.cats.actuators':'المشغلات والأنظمة','diag.cats.oem':'خاص بالشركات',

  'hist.scan':'مسح ECU','hist.vindecode':'فك VIN','hist.tune':'فلاش Tune',
  'hist.unlock':'فتح ECU','hist.clone':'استنساخ ECU',

  // dtc library
  'dtc.title':'مكتبة أكواد الأعطال','dtc.subtitle':'قاعدة بيانات قابلة للبحث لأكواد OBD-II',
  'dtc.search':'ابحث عن كود أو وصف...','dtc.system':'النظام','dtc.all':'كل الأنظمة',
  'dtc.count':'كود','dtc.found':'نتيجة','dtc.noResults':'لا توجد أكواد',
  'dtc.systems.P':'مجموعة القوة','dtc.systems.C':'الشاسيه','dtc.systems.B':'الهيكل',
  'dtc.systems.U':'الشبكة','dtc.severity.high':'حرج','dtc.severity.med':'متوسط',
  'dtc.severity.low':'بسيط','dtc.causes':'الأسباب المحتملة','dtc.freeze':'البيانات المجمّدة',
  'dtc.pending':'معلق','dtc.permanent':'دائم',

  // protocols
  'proto.title':'البروتوكولات وPIDs','proto.subtitle':'بروتوكولات اتصال OBD-II ومرجع Mode 01 PIDs',
  'proto.protocols':'بروتوكولات الاتصال','proto.pids':'وضع 01 PIDs',
  'proto.pid':'PID','proto.name':'المعامل','proto.unit':'الوحدة','proto.range':'المدى',
  'proto.modes':'أوضاع التشخيص','proto.mode':'الوضع','proto.desc':'الوصف',
  'proto.speed':'السرعة','proto.baud':'معدل الباود','proto.evolution':'التطور',
  'proto.year':'السنة','proto.use':'الاستخدام النموذجي',
  'proto.obd1':'OBD-I (1988-1995)','proto.obd2':'OBD-II (1996+)','proto.eobd':'EOBD (أوروبا)',
  'proto.jobd':'JOBD (اليابان)','proto.canfd':'CAN-FD (2010s+)',
  'proto.obd1desc':'بروتوكولات خاصة بالشركات قبل OBD-II (1981-1995)',

  // settings
  'set.title':'الإعدادات','set.subtitle':'تفضيلات التطبيق وإدارة البيانات',
  'set.language':'اللغة','set.theme':'السمة','set.units':'الوحدات',
  'set.units.metric':'متري (كم/س، °م)','set.units.imperial':'إمبراطوري (ميل/س، °ف)',
  'set.data':'إدارة البيانات','set.export':'تصدير كل البيانات','set.import':'استيراد البيانات',
  'set.clear':'مسح كل البيانات','set.clearConfirm':'حذف كل البيانات المحلية (السجل، tunes، الإعدادات)؟ لا يمكن التراجع.',
  'set.about':'حول','set.version':'الإصدار 1.0.0 — إعادة بناء من concept BlackFlag ECU',
  'set.simNote':'جميع ميزات العتاد محاكاة. لا اتصال حقيقي بالمركبات.',
  'set.storage':'استخدام التخزين المحلي','set.keys':'المفاتيح المخزنة',
  'set.exported':'تم تصدير البيانات','set.imported':'تم استيراد البيانات','set.cleared':'تم مسح كل البيانات',

  // engine calculator
  'eng.title':'حاسبة المحرك','eng.subtitle':'تقدير السعة والقدرة وتدفق الوقود',
  'eng.results':'النتائج','eng.displacement':'السعة','eng.compression':'نسبة الانضغاط',
  'eng.airmass':'تدفق الهواء','eng.hp':'القدرة التقديرية','eng.tq':'العزم التقديري',
  'eng.fuelflow':'تدفق الوقود','eng.afr':'AFR المستهدف','eng.powerband':'نطاق القدرة',
  'eng.preset.2l':'2.0L I4','eng.preset.35l':'3.5L V6','eng.preset.5l':'5.0L V8','eng.preset.2lt':'2.0L Turbo',
  'tunes.report':'تصدير تقرير','tunes.compare':'مقارنة','tunes.compareTitle':'مقارنة الـ Tunes',
  'tunes.selectTwo':'اختر tune اثنين للمقارنة','tunes.vs':'ضد',
  'tunes.flashStart':'بدء كتابة الفلاش...','tunes.flashSector':'كتابة القطاع',
  'tunes.flashVerify':'التحقق من المجموع...','tunes.flashDone':'اكتمل الفلاش — الـ tune نشط',
  'tunes.flashAbort':'تم إلغاء الفلاش','common.print':'طباعة',
  'dash.weekActivity':'النشاط — آخر 7 أيام','tunes.backup':'نسخ احتياطي','tunes.restore':'استعادة',
  'vin.searchVehicle':'ابحث في قاعدة المركبات...','common.today':'اليوم','common.yesterday':'أمس',

  'live.title':'البيانات الحية','live.subtitle':'محاكاة بث فوري لبيانات PID من ECU',
  'live.pids':'معرّفات PID للمراقبة','live.freeze':'لقطة مجمّدة','live.snapshot':'اللقطة',
  'live.record':'تسجيل','live.stopRec':'إيقاف وحفظ','live.recording':'جارٍ التسجيل',
  'live.saved':'تم حفظ التسجيل','live.rpmChart':'RPM — مباشر',
  'live.connecting':'جارٍ الاتصال بـ ECU...','live.connected':'بث مباشر — بيانات حية',
  'live.disconnected':'غير متصل','nav.live':'البيانات الحية',

  'ecu.title':'قاعدة ECU','ecu.subtitle':'وحدات التحكم المدعومة — المعالجات والفلاش والبروتوكولات',
  'ecu.search':'ابحث باسم ECU أو الشركة أو المركبة...','ecu.found':'ECU',
  'ecu.architecture':'المعمارية','nav.ecus':'قاعدة ECU',
  'live.profiles':'ملف القيادة','live.prof.idle':'خمول','live.prof.cruise':'سير',
  'live.prof.accel':'تسارع','live.prof.wot':'فتحة كاملة',
  'live.adapter':'المحول','live.adpType':'نوع المحول','live.adpPort':'المنفذ / العنوان',
  'live.testConn':'اختبار الاتصال','live.connOk':'المحول OK — المركبة استجابت',
  'live.thresholds':'تنبيهات العتبات','live.thrDesc':'حد أدنى/أقصى لكل عداد — إطار أحمر عند التجاوز',
  'live.thrAlert':'تجاوزات عتبة','live.playback':'تشغيل','live.downloadRec':'تنزيل',
  'live.playing':'تشغيل التسجيل...','live.noRec':'لا توجد بيانات تسجيل',
  'live.addPid':'إضافة','live.customPid':'PID مخصص',

  'readiness.title':'جاهزية I/M','readiness.subtitle':'شاشات جاهزية الانبعاثات — OBD-II Mode $06',
  'readiness.vehicle':'المركبة (مثال: Ford F-150 3.5L)','readiness.run':'تشغيل فحص الشاشات',
  'readiness.reset':'إعادة','readiness.overall':'الجاهزية الإجمالية',
  'readiness.driveCycle':'دورة القيادة المطلوبة',
  'readiness.note':'الشاشات غير المستمرة تحتاج دورة قيادة كاملة لتصبح Ready.',
  'readiness.monitors':'حالة الشاشات','readiness.monitor':'الشاشة',
  'readiness.continuous':'شاشات مستمرة','readiness.noncontinuous':'شاشات غير مستمرة',
  'readiness.ready':'جاهز','readiness.notready':'غير جاهز','readiness.unsupported':'غير مدعوم',
  'readiness.complete':'مكتمل','readiness.querying':'جارٍ استعلام ECU Mode $06...',
  'readiness.mode06':'Mode $06 — حالة الشاشات','readiness.done':'اكتمل فحص الجاهزية',
  'nav.readiness':'جاهزية I/M',

  // system tests (Mode 05-08)
  'nav.tests':'اختبارات الأنظمة',
  'test.o2':'مراقبة حساس الأكسجين','test.o2desc':'موجة حساس O2 وعدد التقاطعات — Mode 05',
  'test.evap':'اختبار نظام EVAP','test.evapdesc':'فحص تسربات وصمامات نظام التبخر — Mode 08',
  'test.cat':'مراقبة المحول الحفاز','test.catdesc':'كفاءة المحول وفرق حساس O2 — Mode 06',
  'test.egr':'اختبار تدفق EGR','test.egrdesc':'التحقق من تدفق غاز العادم المعاد — Mode 06',
  'test.pending':'معلق','test.pass':'ناجح','test.warn':'تحذير','test.fail':'فشل',
  'test.run':'تشغيل الاختبار','test.running':'جارٍ...','test.complete':'اكتمل',
  'test.egrFlow':'معدل تدفق EGR','test.sensors':'الحساسات',

  // trip computer
  'nav.trip':'حاسبة الرحلة',
  'trip.title':'حاسبة الرحلة','trip.reset':'إعادة تعيين الرحلة',
  'trip.dist':'المسافة','trip.fuel':'الوقود المستخدم','trip.avgEcon':'متوسط الاستهلاك',
  'trip.odo':'عداد الكيلومترات','trip.econHist':'تاريخ الاستهلاك',
  'trip.tripA':'رحلة A','trip.tripB':'رحلة B','trip.tripBFuel':'وقود رحلة B','trip.tripBEcon':'استهلاك رحلة B',
  'trip.duration':'المدة','trip.speed':'السرعة','trip.hist':'القراءات الأخيرة',

  // vehicle profiles
  'prof.empty':'لا توجد مركبات محفوظة — فكك VIN أو اختر من قاعدة المركبات.','prof.set':'تعيين نشط','prof.setOk':'تم تعيين المركبة',

  'bench.title':'فحص على الطاولة','bench.power':'مزود طاولة العمل','bench.voltage':'الجهد',
  'bench.current':'التيار','bench.loadLow':'الحمل: منخفض','bench.pinout':'دبابيس ECU',
  'bench.pins':'موصل 16 دبوس','bench.pinsPower':'طاقة وأرضي','bench.pinsData':'بيانات وحساسات',
  'bench.tests':'إجراءات الفحص','bench.run':'تشغيل','bench.running':'جارٍ...',
  'bench.pending':'معلق','bench.passed':'ناجح','bench.log':'سجل الفحص',
  'bench.t.power':'فحص مزود الطاقة','bench.t.powerD':'التحقق من B+ والإشعال والأرضي',
  'bench.t.can':'فحص ناقل CAN','bench.t.canD':'التحقق من CAN-H/L واستجابة UDS',
  'bench.t.kline':'فحص خط K','bench.t.klineD':'تهيئة KWP2000 القديمة',
  'bench.t.sensors':'فحص تغذية الحساسات','bench.t.sensorsD':'مراجع 5V ومداخل تماثلية',
  'bench.t.actuators':'فحص المشغلات','bench.t.actuatorsD':'ريليهات وصمامات ودواسة',
  'bench.t.immobilizer':'فحص القفل','bench.t.immobilizerD':'ترانسبوندر وseed-key',
  'bench.t.flash':'فحص ذاكرة الفلاش','bench.t.flashD':'اختبار قراءة/تحقق/كتابة',
  'bench.t.eeprom':'فحص EEPROM','bench.t.eepromD':'التحقق من حفظ البيانات',
  'nav.bench':'فحص الطاولة',

  'can.title':'مراقب ناقل CAN','can.subtitle':'بث إطارات خام مباشرة — محاكاة',
  'can.start':'بدء المراقبة','can.stop':'إيقاف','can.frames':'إطار',
  'can.id':'المعرف','can.data':'البيانات','can.dir':'الاتجاه','can.tx':'إرسال',
  'can.rx':'استقبال','can.filter':'تصفية','nav.can':'مراقب CAN',

  'tunes.stage1':'المرحلة 1 — تحسينات خارجية','tunes.stage2':'المرحلة 2 — سحب وعادم',
  'tunes.stage3':'المرحلة 3 — شحن قسري','tunes.applyPreset':'تطبيق القالب',
  'dash.topPages':'الصفحات الأكثر زيارة','dash.visits':'زيارة',
  'set.demo':'تحميل بيانات تجريبية','set.demoConfirm':'تحميل بيانات تجريبية (سجل، tunes، VINs)؟ سيضيف إدخالات تجريبية.',
  'set.demoLoaded':'تم تحميل البيانات التجريبية',
  'perf.compare':'مقارنة A/B','perf.baseline':'تعيين خط أساس','perf.baselineSet':'تم حفظ خط الأساس',
  'set.presenter':'وضع العرض التقديمي',
  'help.title':'اختصارات لوحة المفاتيح','help.this':'إظهار هذه المساعدة','help.about':'نافذة حول التطبيق',
  'help.features':'الميزات','help.aboutBody':'حزمة تشخيص ومعايرة ECU للسيارات ثنائية اللغة (عربي/إنجليزي) — كل ميزات العتاد محاكاة لأغراض العرض والتعليم. مبنية كإعادة بناء نظيفة.',
  'pal.placeholder':'اكتب أمر أو صفحة...','pal.empty':'لا نتائج',
  'veh.cleared':'تم مسح المركبة','veh.clear':'مسح المركبة'
}
};

/* ============ i18n engine ============ */
let LANG = localStorage.getItem('bf_lang') || 'en';

function t(key) {
  const d = (I18N[LANG] && I18N[LANG][key]) || (I18N.en[key]) || key;
  return d;
}

function applyI18n(root) {
  (root || document).querySelectorAll('[data-i18n]').forEach(el => {
    el.textContent = t(el.dataset.i18n);
  });
  (root || document).querySelectorAll('[data-i18n-ph]').forEach(el => {
    el.placeholder = t(el.dataset.i18nPh);
  });
  document.documentElement.lang = LANG;
  document.documentElement.dir = LANG === 'ar' ? 'rtl' : 'ltr';
}

function setLang(l) {
  LANG = l;
  localStorage.setItem('bf_lang', l);
  document.querySelectorAll('.lang-btn').forEach(b =>
    b.classList.toggle('active', b.dataset.lang === l));
  applyI18n(document);
  document.title = t('app.title') + ' — ' + t('app.subtitle');
  if (typeof BF !== 'undefined' && BF.rerender) BF.rerender();
}
