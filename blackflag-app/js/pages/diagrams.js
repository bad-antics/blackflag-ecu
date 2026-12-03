/* ============ Wiring Diagrams ============ */
/* Diagram definitions: connector visuals + pin tables */

const DIAGRAMS = {
  obd2: {
    name: 'OBD-II / J1962 Connector', cat: 'obd',
    desc: 'Standard 16-pin DLC connector pinout',
    pins: [
      {pin:1, func:'Battery+', color:'Red', voltage:'12V', signal:'Power'},
      {pin:2, func:'J1850 PWM / GMLAN', color:'White', voltage:'—', signal:'Data'},
      {pin:3, func:'K-Line (ISO 9141/14230)', color:'White', voltage:'—', signal:'Data'},
      {pin:4, func:'Chassis Ground', color:'Black', voltage:'0V', signal:'GND'},
      {pin:5, func:'Signal Ground', color:'Black', voltage:'0V', signal:'GND'},
      {pin:6, func:'CAN High (ISO 15765)', color:'Orange', voltage:'2.5V', signal:'CAN-H'},
      {pin:7, func:'K-Line (ISO 9141)', color:'White', voltage:'—', signal:'Data'},
      {pin:8, func:'Star Connector / PWM', color:'White', voltage:'—', signal:'Data'},
      {pin:9, func:'VIN / UART', color:'Purple', voltage:'—', signal:'Data'},
      {pin:10, func:'J1850 VPW', color:'White', voltage:'—', signal:'Data'},
      {pin:11, func:'ECU Enable', color:'White', voltage:'—', signal:'Ctrl'},
      {pin:12, func:'Battery+ (OBD fused)', color:'Red', voltage:'12V', signal:'Power'},
      {pin:13, func:'CAN Low (ISO 15765)', color:'Green', voltage:'2.5V', signal:'CAN-L'},
      {pin:14, func:'CAN Low (ISO 15765-4)', color:'Green', voltage:'2.5V', signal:'CAN-L'},
      {pin:15, func:'L-Line (ISO 15765-4)', color:'Brown', voltage:'—', signal:'Data'},
      {pin:16, func:'Battery+ (OBD fused)', color:'Red', voltage:'12V', signal:'Power'},
    ],
    art: obd2Art(),
  },
  canbus: {
    name: 'CAN Bus Topology', cat: 'protocols',
    desc: 'CAN-H / CAN-L differential bus wiring with termination',
    pins: [
      {pin:'CAN-H', func:'Dominant bit (logic 0)', color:'Orange', voltage:'~3.5V dom / 2.5V recess', signal:'Differential+'},
      {pin:'CAN-L', func:'Recessive reference', color:'Green', voltage:'~1.5V dom / 2.5V recess', signal:'Differential-'},
      {pin:'GND', func:'Shield/drain ground', color:'Bare/Drain', voltage:'0V', signal:'Shield'},
      {pin:'120Ω', func:'Termination resistor each end', color:'—', voltage:'—', signal:'120Ω'},
    ],
    art: canArt(),
  },
  ecu_generic: {
    name: 'Generic ECU Connector (81-pin)', cat: 'ecu',
    desc: 'Typical Bosch EDC17/MED17 connector pinout (partial)',
    pins: [
      {pin:'1', func:'K-Line TX', color:'White/Blue', voltage:'12V', signal:'K-Line'},
      {pin:'2', func:'K-Line RX', color:'White/Green', voltage:'12V', signal:'K-Line'},
      {pin:'3', func:'CAN-H', color:'Orange', voltage:'2.5V', signal:'CAN'},
      {pin:'4', func:'CAN-L', color:'Green', voltage:'2.5V', signal:'CAN'},
      {pin:'5', func:'Sensor 5V Ref', color:'Red', voltage:'5V', signal:'Supply'},
      {pin:'6', func:'Analog GND', color:'Brown', voltage:'0V', signal:'GND'},
      {pin:'7', func:'MAP Sensor Sig', color:'Yellow', voltage:'0.5-4.5V', signal:'Analog'},
      {pin:'8', func:'ECT Sig', color:'Blue', voltage:'0.5-4.5V', signal:'Analog'},
      {pin:'9', func:'TPS Sig', color:'Green', voltage:'0.5-4.5V', signal:'Analog'},
      {pin:'10', func:'MAF Sig', color:'White', voltage:'0.5-4.5V', signal:'Analog'},
      {pin:'11', func:'Injector 1', color:'Gray', voltage:'12V sw', signal:'PWM'},
      {pin:'12', func:'Ignition Coil 1', color:'Black', voltage:'12V sw', signal:'PWM'},
      {pin:'13', func:'Fuel Pump', color:'Pink', voltage:'12V', signal:'Relay'},
      {pin:'14', func:'Main Relay Ctrl', color:'Brown', voltage:'12V', signal:'Ctrl'},
      {pin:'15', func:'MIL/Lamp', color:'Gray', voltage:'12V', signal:'Lamp'},
      {pin:'16', func:'K-Line pull-up', color:'White', voltage:'12V', signal:'Pull-up'},
    ],
    art: ecuArt(),
  },
  bench: {
    name: 'Bench Flash Harness', cat: 'ecu',
    desc: 'Minimum connections for bench ECU programming',
    pins: [
      {pin:'PIN30', func:'Permanent +12V (Memory)', color:'Red', voltage:'12V constant', signal:'Power'},
      {pin:'PIN86', func:'Ignition +12V', color:'Red', voltage:'12V key-on', signal:'Power'},
      {pin:'PIN31', func:'Ground', color:'Brown', voltage:'0V', signal:'GND'},
      {pin:'CAN-H', func:'CAN High to interface', color:'Orange', voltage:'2.5V', signal:'CAN'},
      {pin:'CAN-L', func:'CAN Low to interface', color:'Green', voltage:'2.5V', signal:'CAN'},
      {pin:'K-Line', func:'K-Line to interface', color:'White', voltage:'12V', signal:'K-Line'},
    ],
    art: benchArt(),
  },
  sensors: {
    name: 'Sensor Reference Voltages', cat: 'sensors',
    desc: 'Typical 5V-reference sensor output ranges (KOEO)',
    pins: [
      {pin:'ECT', func:'Coolant Temp Sensor', color:'Blue', voltage:'~4.5V cold / ~0.5V hot', signal:'NTC'},
      {pin:'IAT', func:'Intake Air Temp', color:'Green', voltage:'~4.5V cold / ~0.5V hot', signal:'NTC'},
      {pin:'MAP', func:'Manifold Abs Pressure', color:'Yellow', voltage:'0.5V idle → 4.5V WOT', signal:'Analog'},
      {pin:'TPS', func:'Throttle Position', color:'Green', voltage:'0.5V closed → 4.5V open', signal:'Analog'},
      {pin:'MAF', func:'Mass Air Flow', color:'White', voltage:'0.5-4.5V linear', signal:'Analog'},
      {pin:'O2', func:'Oxygen Sensor', color:'Black', voltage:'0.1-0.9V switching', signal:'Analog'},
      {pin:'CKP', func:'Crank Position', color:'Yellow', voltage:'0-5V square wave', signal:'Hall'},
      {pin:'CMP', func:'Cam Position', color:'Green', voltage:'0-5V', signal:'Hall'},
    ],
    art: sensorArt(),
  },
  kline: {
    name: 'K-Line / ISO 9141', cat: 'protocols',
    desc: 'Single-wire K-Line serial diagnostics (pre-CAN ECUs)',
    pins: [
      {pin:'K-Line', func:'Bidirectional serial data', color:'White', voltage:'12V idle', signal:'ISO 9141'},
      {pin:'L-Line', func:'Clock line (ISO 14230)', color:'Brown', voltage:'12V', signal:'KWP2000'},
      {pin:'Batt+', func:'Power for ECU', color:'Red', voltage:'12V', signal:'Power'},
      {pin:'GND', func:'Ground', color:'Black', voltage:'0V', signal:'GND'},
    ],
    art: klineArt(),
  },
  lin: {
    name: 'LIN Bus', cat: 'protocols',
    desc: 'Local Interconnect Network — low-speed body bus',
    pins: [
      {pin:'LIN', func:'Single-wire data bus', color:'Purple', voltage:'~8-12V pull-up', signal:'LIN'},
      {pin:'Master', func:' typically body control module', color:'—', voltage:'—', signal:'Master'},
      {pin:'Slaves', func:'sensors, switches, actuators', color:'—', voltage:'—', signal:'Slave'},
    ],
    art: linArt(),
  },
  ford_pats: {
    name: 'Ford PATS / Immobilizer', cat: 'oem',
    desc: 'Ford Passive Anti-Theft System wiring',
    pins: [
      {pin:'PATS RX', func:'Key transponder data', color:'Gray', voltage:'12V', signal:'RFID'},
      {pin:'PATS TX', func:'Key programming', color:'Gray', voltage:'12V', signal:'RFID'},
      {pin:'PATS GND', func:'Immobilizer ground', color:'Black', voltage:'0V', signal:'GND'},
      {pin:'RUN/START', func:'Ignition switch signal', color:'Pink', voltage:'12V', signal:'Switch'},
    ],
    art: fordArt(),
  },
  gm_class2: {
    name: 'GM Class 2 Serial', cat: 'oem',
    desc: 'General Motors single-wire Class 2 data bus',
    pins: [
      {pin:'Class 2', func:'UART @ 10.4 kbps', color:'Purple', voltage:'0-7V', signal:'UART'},
      {pin:'Battery+', func:'Power', color:'Orange', voltage:'12V', signal:'Power'},
      {pin:'GND', func:'Ground', color:'Black', voltage:'0V', signal:'GND'},
    ],
    art: gmArt(),
  },
  doip: {
    name: 'DoIP / Ethernet Diagnostics', cat: 'protocols',
    desc: 'Diagnostics over Internet Protocol — Ethernet-based vehicle diagnostics',
    pins: [
      {pin:'ETH-TX', func:'Ethernet transmit pair', color:'Orange/White', voltage:'100BASE-T1', signal:'100 Mbps'},
      {pin:'ETH-RX', func:'Ethernet receive pair', color:'Green/White', voltage:'100BASE-T1', signal:'100 Mbps'},
      {pin:'DoIP Port', func:'TCP/UDP 13400', color:'—', voltage:'—', signal:'ISO 13400'},
      {pin:'Activation', func:'DoIP activation request', color:'—', voltage:'—', signal:'Handshake'},
    ],
    art: `<svg viewBox="0 0 400 150" style="width:100%;max-width:420px">
      <rect x="130" y="35" width="140" height="80" rx="8" fill="#1c2530" stroke="#bc8cff" stroke-width="2"/>
      <text x="200" y="70" text-anchor="middle" fill="#e6edf3" font-size="12">ECU / Gateway</text>
      <text x="200" y="90" text-anchor="middle" fill="#bc8cff" font-size="10">DoIP Entity</text>
      <line x1="40" y1="55" x2="130" y2="55" stroke="${accentColor()}" stroke-width="2"/>
      <line x1="40" y1="85" x2="130" y2="85" stroke="#3fb950" stroke-width="2"/>
      <text x="20" y="50" fill="${accentColor()}" font-size="10">TX+</text>
      <text x="20" y="95" fill="#3fb950" font-size="10">RX+</text>
      <text x="200" y="135" text-anchor="middle" fill="#9aa7b4" font-size="10">100BASE-T1 single-pair Ethernet @ 100 Mbps</text>
    </svg>`,
  },
  flexray: {
    name: 'FlexRay Bus', cat: 'protocols',
    desc: 'High-speed deterministic bus for chassis & safety systems',
    pins: [
      {pin:'BP', func:'Bus Plus', color:'Green', voltage:'~2.5V', signal:'Differential+'},
      {pin:'BM', func:'Bus Minus', color:'Yellow', voltage:'~2.5V', signal:'Differential-'},
      {pin:'Rate', func:'Communication rate', color:'—', voltage:'—', signal:'10 Mbps'},
      {pin:'Topology', func:'Active star / tree', color:'—', voltage:'—', signal:'Deterministic'},
    ],
    art: `<svg viewBox="0 0 400 160" style="width:100%;max-width:420px">
      <rect x="160" y="35" width="80" height="50" rx="6" fill="#1c2530" stroke="#d29922" stroke-width="2"/>
      <text x="200" y="65" text-anchor="middle" fill="#e6edf3" font-size="11">ECU</text>
      <line x1="40" y1="60" x2="160" y2="60" stroke="#3fb950" stroke-width="2"/>
      <line x1="40" y1="90" x2="160" y2="90" stroke="#d29922" stroke-width="2"/>
      <circle cx="60" cy="60" r="6" fill="none" stroke="#3fb950" stroke-width="2"/>
      <circle cx="60" cy="90" r="6" fill="none" stroke="#d29922" stroke-width="2"/>
      <text x="200" y="115" text-anchor="middle" fill="#3fb950" font-size="10">BP (Bus Plus)</text>
      <text x="200" y="135" text-anchor="middle" fill="#d29922" font-size="10">BM (Bus Minus)</text>
      <text x="200" y="155" text-anchor="middle" fill="#9aa7b4" font-size="9">10 Mbps deterministic — airbag, brake-by-wire, steering</text>
    </svg>`,
  },
  canfd: {
    name: 'CAN-FD (Flexible Data-rate)', cat: 'protocols',
    desc: 'CAN with FD — higher bandwidth for modern ECUs and ADAS',
    pins: [
      {pin:'CAN-H', func:'Dominant/recessive', color:'Orange', voltage:'2.5V recess', signal:'CAN-FD'},
      {pin:'CAN-L', func:'Differential pair', color:'Green', voltage:'2.5V recess', signal:'CAN-FD'},
      {pin:'Data Phase', func:'Switches to 2-8 Mbps', color:'—', voltage:'—', signal:'FD phase'},
      {pin:'Payload', func:'Up to 64 bytes', color:'—', voltage:'—', signal:'vs 8 bytes classic'},
    ],
    art: `<svg viewBox="0 0 400 150" style="width:100%;max-width:420px">
      <rect x="140" y="40" width="120" height="70" rx="8" fill="#1c2530" stroke="${accentColor()}" stroke-width="2"/>
      <text x="200" y="70" text-anchor="middle" fill="#e6edf3" font-size="12">ECU</text>
      <text x="200" y="90" text-anchor="middle" fill="${accentColor()}" font-size="10">CAN-FD</text>
      <line x1="50" y1="60" x2="140" y2="60" stroke="${accentColor()}" stroke-width="2"/>
      <line x1="50" y1="90" x2="140" y2="90" stroke="#3fb950" stroke-width="2"/>
      <text x="200" y="135" text-anchor="middle" fill="#9aa7b4" font-size="10">Arbitration 500 kbps → Data 2-8 Mbps | 64-byte payload</text>
    </svg>`,
  },
  chrysler_pci: {
    name: 'Chrysler PCI Bus', cat: 'oem',
    desc: 'Chrysler Peripheral Component Interconnect — pre-CAN diagnostics',
    pins: [
      {pin:'RX', func:'Receive data to scan tool', color:'Gray', voltage:'12V', signal:'UART'},
      {pin:'TX', func:'Transmit data from scan tool', color:'Gray', voltage:'12V', signal:'UART'},
      {pin:'GND', func:'Ground', color:'Black', voltage:'0V', signal:'GND'},
      {pin:'+12V', func:'Power', color:'Red', voltage:'12V', signal:'Power'},
    ],
    art: `<svg viewBox="0 0 400 140" style="width:100%;max-width:420px">
      <rect x="150" y="40" width="100" height="60" rx="8" fill="#1c2530" stroke="#f0a500" stroke-width="2"/>
      <text x="200" y="75" text-anchor="middle" fill="#e6edf3" font-size="12">Chrysler ECU</text>
      <text x="200" y="120" text-anchor="middle" fill="#9aa7b4" font-size="10">PCI bus — UART serial, DRB-III compatible</text>
    </svg>`,
  },
  nissan_consult: {
    name: 'Nissan Consult / Data Link', cat: 'oem',
    desc: 'Nissan Consult diagnostic connector pinout',
    pins: [
      {pin:'TX', func:'Consult TX to ECU', color:'White', voltage:'12V', signal:'UART'},
      {pin:'RX', func:'Consult RX from ECU', color:'Black', voltage:'12V', signal:'UART'},
      {pin:'CH1', func:'Chassis ground', color:'Black', voltage:'0V', signal:'GND'},
      {pin:'+B', func:'Battery power', color:'Red', voltage:'12V', signal:'Power'},
      {pin:'Consult Port', func:'6-pin DLC under dash', color:'—', voltage:'—', signal:'Nissan'},
    ],
    art: `<svg viewBox="0 0 400 140" style="width:100%;max-width:420px">
      <rect x="150" y="40" width="100" height="60" rx="8" fill="#1c2530" stroke="#cc0000" stroke-width="2"/>
      <text x="200" y="75" text-anchor="middle" fill="#e6edf3" font-size="12">Nissan ECU</text>
      <text x="200" y="120" text-anchor="middle" fill="#9aa7b4" font-size="10">Consult-III / Data Link Connector (6-pin)</text>
    </svg>`,
  },
  toyota_techstream: {
    name: 'Toyota Techstream / DLC3', cat: 'oem',
    desc: 'Toyota 17-pin DLC3 diagnostic connector',
    pins: [
      {pin:'TC', func:'CAN TX', color:'Green', voltage:'CAN', signal:'ISO 15765'},
      {pin:'CG', func:'CAN RX', color:'White', voltage:'CAN', signal:'ISO 15765'},
      {pin:'SG', func:'Signal ground', color:'Black', voltage:'0V', signal:'GND'},
      {pin:'Battery+', func:'Power', color:'Red', voltage:'12V', signal:'Power'},
      {pin:'Manufacturer', func:'Toyota-specific pins', color:'—', voltage:'—', signal:'DLC3'},
    ],
    art: `<svg viewBox="0 0 400 140" style="width:100%;max-width:420px">
      <rect x="140" y="40" width="120" height="60" rx="8" fill="#1c2530" stroke="#eb0a1e" stroke-width="2"/>
      <text x="200" y="75" text-anchor="middle" fill="#e6edf3" font-size="12">Toyota ECU</text>
      <text x="200" y="120" text-anchor="middle" fill="#9aa7b4" font-size="10">17-pin DLC3 — Techstream diagnostic</text>
    </svg>`,
  },
  egr: {
    name: 'EGR Valve Circuit', cat: 'actuators',
    desc: 'Exhaust Gas Recirculation valve control wiring',
    pins: [
      {pin:'PWR', func:'12V supply', color:'Red', voltage:'12V', signal:'Power'},
      {pin:'CTRL', func:'PWM control from ECU', color:'Blue', voltage:'12V sw', signal:'PWM 0-100%'},
      {pin:'POS', func:'Position feedback', color:'Yellow', voltage:'0.5-4.5V', signal:'Analog'},
      {pin:'GND', func:'Ground', color:'Black', voltage:'0V', signal:'GND'},
    ],
    art: `<svg viewBox="0 0 400 140" style="width:100%;max-width:420px">
      <rect x="150" y="40" width="100" height="60" rx="8" fill="#1c2530" stroke="${accentColor()}" stroke-width="2"/>
      <text x="200" y="75" text-anchor="middle" fill="#e6edf3" font-size="12">EGR Valve</text>
      <text x="200" y="120" text-anchor="middle" fill="#9aa7b4" font-size="10">PWM duty cycle controls pintle position</text>
    </svg>`,
  },
  turbo: {
    name: 'Turbo Wastegate Control', cat: 'actuators',
    desc: 'Electronic wastegate / boost control solenoid',
    pins: [
      {pin:'SIG', func:'Boost control solenoid signal', color:'Green', voltage:'12V sw', signal:'PWM'},
      {pin:'PWR', func:'12V supply', color:'Red', voltage:'12V', signal:'Power'},
      {pin:'GND', func:'Ground', color:'Black', voltage:'0V', signal:'GND'},
      {pin:'MAP_IN', func:'Boost pressure reference', color:'Yellow', voltage:'0.5-4.5V', signal:'Analog'},
    ],
    art: `<svg viewBox="0 0 400 140" style="width:100%;max-width:420px">
      <circle cx="200" cy="60" r="30" fill="none" stroke="${accentColor()}" stroke-width="3"/>
      <text x="200" y="65" text-anchor="middle" fill="#e6edf3" font-size="11">Turbo</text>
      <rect x="150" y="100" width="100" height="25" rx="5" fill="#1c2530" stroke="#3fb950"/>
      <text x="200" y="117" text-anchor="middle" fill="#3fb950" font-size="10">Wastegate Actuator</text>
    </svg>`,
  },
  injector: {
    name: 'Fuel Injector Circuit', cat: 'actuators',
    desc: 'Sequential fuel injection driver wiring',
    pins: [
      {pin:'PWR', func:'12V supply (switched)', color:'Red', voltage:'12V', signal:'Power'},
      {pin:'DRV', func:'ECU driver output', color:'White', voltage:'12V sw', signal:'Low-side PWM'},
      {pin:'GND', func:'Injector ground', color:'Black', voltage:'0V', signal:'GND'},
    ],
    art: `<svg viewBox="0 0 400 130" style="width:100%;max-width:420px">
      <rect x="160" y="40" width="80" height="50" rx="6" fill="#1c2530" stroke="#d29922" stroke-width="2"/>
      <text x="200" y="70" text-anchor="middle" fill="#e6edf3" font-size="11">Injector</text>
      <text x="200" y="115" text-anchor="middle" fill="#9aa7b4" font-size="10">Pulse width = fuel quantity (1-20ms)</text>
    </svg>`,
  },
  o2: {
    name: 'O2 Sensor Circuit', cat: 'sensors',
    desc: 'Oxygen sensor heater + signal wiring',
    pins: [
      {pin:'SIG', func:'O2 signal to ECU', color:'White', voltage:'0.1-0.9V', signal:'Analog'},
      {pin:'HTR', func:'Heater supply', color:'Red', voltage:'12V', signal:'Heater'},
      {pin:'HTR GND', func:'Heater ground (ECU-switched)', color:'Black', voltage:'0V', signal:'GND'},
      {pin:'GND', func:'Sensor ground', color:'Black', voltage:'0V', signal:'GND'},
    ],
    art: o2Art(),
  },
  maf: {
    name: 'MAF Sensor', cat: 'sensors',
    desc: 'Mass Air Flow meter — 4-wire hot-wire sensor',
    pins: [
      {pin:'VCC', func:'5V reference', color:'Red', voltage:'5V', signal:'Power'},
      {pin:'GND', func:'Sensor ground', color:'Black', voltage:'0V', signal:'GND'},
      {pin:'SIG', func:'Frequency output (Hz ∝ airflow)', color:'Yellow', voltage:'0-5V', signal:'PWM freq'},
      {pin:'INT', func:'Intake air temp (some models)', color:'Blue', voltage:'0.5-4.5V', signal:'Analog'},
    ],
    art: `<svg viewBox="0 0 400 130" style="width:100%;max-width:420px">
      <rect x="140" y="35" width="120" height="55" rx="8" fill="#1c2530" stroke="#58a6ff" stroke-width="2"/>
      <text x="200" y="58" text-anchor="middle" fill="#e6edf3" font-size="12">MAF Meter</text>
      <text x="200" y="75" text-anchor="middle" fill="#9aa7b4" font-size="10">Hot-wire ∝ airflow → freq</text>
      <text x="200" y="118" text-anchor="middle" fill="#58a6ff" font-size="10">Dirty element = false lean codes</text>
    </svg>`,
    dtcs: ['P0100','P0101','P0102','P0103','P0104','P0171','P0172'],
  },
  map: {
    name: 'MAP Sensor', cat: 'sensors',
    desc: 'Manifold Absolute Pressure — 3-wire piezo/resistive',
    pins: [
      {pin:'VCC', func:'5V reference', color:'Red', voltage:'5V', signal:'Power'},
      {pin:'SIG', func:'Pressure signal (kPa → 0.5-4.5V)', color:'Yellow', voltage:'0.5-4.5V', signal:'Analog'},
      {pin:'GND', func:'Sensor ground', color:'Black', voltage:'0V', signal:'GND'},
    ],
    art: `<svg viewBox="0 0 400 130" style="width:100%;max-width:420px">
      <rect x="145" y="35" width="110" height="55" rx="8" fill="#1c2530" stroke="#d29922" stroke-width="2"/>
      <text x="200" y="58" text-anchor="middle" fill="#e6edf3" font-size="12">MAP Sensor</text>
      <text x="200" y="75" text-anchor="middle" fill="#9aa7b4" font-size="10">Low pressure = high voltage</text>
      <text x="200" y="118" text-anchor="middle" fill="#d29922" font-size="10">Vacuum hose crack = wrong readings</text>
    </svg>`,
    dtcs: ['P0105','P0106','P0107','P0108','P0129'],
  },
  iat_ect: {
    name: 'IAT / ECT Sensors', cat: 'sensors',
    desc: 'NTC thermistor temperature sensors — 2-wire',
    pins: [
      {pin:'SIG', func:'Resistance varies with temp', color:'Yellow', voltage:'0.5-4.5V', signal:'Analog'},
      {pin:'GND', func:'Sensor ground', color:'Black', voltage:'0V', signal:'GND'},
    ],
    art: `<svg viewBox="0 0 400 130" style="width:100%;max-width:420px">
      <rect x="140" y="35" width="120" height="55" rx="8" fill="#1c2530" stroke="#3fb950" stroke-width="2"/>
      <text x="200" y="58" text-anchor="middle" fill="#e6edf3" font-size="12">NTC Thermistor</text>
      <text x="200" y="75" text-anchor="middle" fill="#9aa7b4" font-size="10">Cold = high resistance → low V</text>
      <text x="200" y="118" text-anchor="middle" fill="#3fb950" font-size="10">ECT stuck cold = rich fuel + P0128</text>
    </svg>`,
    dtcs: ['P0110','P0111','P0112','P0113','P0115','P0116','P0117','P0118','P0125','P0128'],
  },
  tps: {
    name: 'Throttle Position Sensor', cat: 'sensors',
    desc: 'Dual-track potentiometer — APP/TPS correlation',
    pins: [
      {pin:'VCC', func:'5V reference', color:'Red', voltage:'5V', signal:'Power'},
      {pin:'SIG1', func:'Track A output', color:'Yellow', voltage:'0.5-4.5V', signal:'Analog'},
      {pin:'SIG2', func:'Track B output (inverted)', color:'Green', voltage:'0.5-4.5V', signal:'Analog'},
      {pin:'GND', func:'Sensor ground', color:'Black', voltage:'0V', signal:'GND'},
    ],
    art: `<svg viewBox="0 0 400 130" style="width:100%;max-width:420px">
      <rect x="140" y="35" width="120" height="55" rx="8" fill="#1c2530" stroke="#f85149" stroke-width="2"/>
      <text x="200" y="58" text-anchor="middle" fill="#e6edf3" font-size="12">TPS / APP</text>
      <text x="200" y="75" text-anchor="middle" fill="#9aa7b4" font-size="10">Track A + Track B must correlate</text>
      <text x="200" y="118" text-anchor="middle" fill="#f85149" font-size="10">P2135 = A/B mismatch → limp mode</text>
    </svg>`,
    dtcs: ['P0120','P0121','P0122','P0123','P2135','P2138'],
  },
  crank_cam: {
    name: 'CKP / CMP Sensors', cat: 'sensors',
    desc: 'Reluctor + Hall/inductive position sensors',
    pins: [
      {pin:'SIG', func:'Position pulse to ECU', color:'Yellow', voltage:'0-5V / 12V', signal:'Digital pulse'},
      {pin:'VCC', func:'5V/12V (Hall type only)', color:'Red', voltage:'5-12V', signal:'Power'},
      {pin:'GND', func:'Sensor ground', color:'Black', voltage:'0V', signal:'GND'},
    ],
    art: `<svg viewBox="0 0 400 130" style="width:100%;max-width:420px">
      <circle cx="200" cy="55" r="22" fill="none" stroke="#a371f7" stroke-width="3"/>
      <circle cx="200" cy="55" r="8" fill="#a371f7"/>
      <text x="200" y="95" text-anchor="middle" fill="#e6edf3" font-size="11">Reluctor wheel</text>
      <text x="200" y="118" text-anchor="middle" fill="#a371f7" font-size="10">Gap → pulse → RPM &amp; timing sync</text>
    </svg>`,
    dtcs: ['P0335','P0336','P0340','P0341','P0016','P0017'],
  },
  knock: {
    name: 'Knock Sensor', cat: 'sensors',
    desc: 'Piezo vibration sensor — detonation detection',
    pins: [
      {pin:'SIG', func:'AC voltage spike on knock', color:'White', voltage:'mV', signal:'Analog AC'},
      {pin:'GND', func:'Sensor ground', color:'Black', voltage:'0V', signal:'GND'},
    ],
    art: `<svg viewBox="0 0 400 130" style="width:100%;max-width:420px">
      <rect x="145" y="40" width="110" height="50" rx="8" fill="#1c2530" stroke="#bc8cff" stroke-width="2"/>
      <text x="200" y="62" text-anchor="middle" fill="#e6edf3" font-size="12">Knock Sensor</text>
      <text x="200" y="78" text-anchor="middle" fill="#9aa7b4" font-size="10">Piezo crystal on block</text>
      <text x="200" y="118" text-anchor="middle" fill="#bc8cff" font-size="10">Torque spec critical — loose = false codes</text>
    </svg>`,
    dtcs: ['P0325','P0327','P0330','P0332'],
  },
  fuelpump: {
    name: 'Fuel Pump Relay / Driver', cat: 'actuators',
    desc: 'In-tank pump control — relay or ECU PWM driver',
    pins: [
      {pin:'PWR', func:'12V supply', color:'Red', voltage:'12V', signal:'Power'},
      {pin:'SW', func:'Switched output to pump', color:'Blue', voltage:'12V', signal:'Switched'},
      {pin:'CTRL', func:'ECU control signal', color:'White', voltage:'5-12V', signal:'PWM/GND'},
      {pin:'GND', func:'Ground', color:'Black', voltage:'0V', signal:'GND'},
    ],
    art: `<svg viewBox="0 0 400 130" style="width:100%;max-width:420px">
      <rect x="140" y="35" width="120" height="55" rx="8" fill="#1c2530" stroke="#3fb950" stroke-width="2"/>
      <text x="200" y="58" text-anchor="middle" fill="#e6edf3" font-size="12">Fuel Pump</text>
      <text x="200" y="75" text-anchor="middle" fill="#9aa7b4" font-size="10">Runs 2s prime → pressure 3-5 bar</text>
      <text x="200" y="118" text-anchor="middle" fill="#3fb950" font-size="10">No prime = check relay + inertia switch</text>
    </svg>`,
    dtcs: ['P0230','P0231','P0232','P0234','P0087','P0088'],
  },
  igcoils: {
    name: 'Ignition Coil / COP', cat: 'actuators',
    desc: 'Coil-on-plug or coil pack primary/secondary',
    pins: [
      {pin:'PWR', func:'12V supply (switched)', color:'Red', voltage:'12V', signal:'Power'},
      {pin:'GND', func:'Coil ground', color:'Black', voltage:'0V', signal:'GND'},
      {pin:'SIG', func:'ECU dwell trigger', color:'White', voltage:'12V sw', signal:'Digital'},
      {pin:'OUT', func:'HV to plug (15-30kV)', color:'Orange', voltage:'kV', signal:'HV'},
    ],
    art: `<svg viewBox="0 0 400 130" style="width:100%;max-width:420px">
      <rect x="140" y="35" width="120" height="55" rx="8" fill="#1c2530" stroke="#ff7b72" stroke-width="2"/>
      <text x="200" y="58" text-anchor="middle" fill="#e6edf3" font-size="12">Ignition Coil</text>
      <text x="200" y="75" text-anchor="middle" fill="#9aa7b4" font-size="10">Dwell time controls spark energy</text>
      <text x="200" y="118" text-anchor="middle" fill="#ff7b72" font-size="10">Cracked boot = misfire under load</text>
    </svg>`,
    dtcs: ['P0300','P0301','P0302','P0303','P0304','P0305','P0351','P0352','P0353','P0354'],
  },
  abs: {
    name: 'ABS / ESP Module', cat: 'oem',
    desc: 'Anti-lock brake + stability control — hydraulic modulator',
    pins: [
      {pin:'PWR', func:'12V supply', color:'Red', voltage:'12V', signal:'Power'},
      {pin:'GND', func:'Ground', color:'Black', voltage:'0V', signal:'GND'},
      {pin:'CAN_H', func:'CAN high', color:'White/Green', voltage:'2.5V diff', signal:'CAN'},
      {pin:'CAN_L', func:'CAN low', color:'Green/White', voltage:'2.5V diff', signal:'CAN'},
      {pin:'WSS_F', func:'Wheel speed sensors (4×)', color:'Yellow', voltage:'0-12V AC', signal:'Pulse'},
      {pin:'PUMP', func:'Hydraulic pump motor', color:'Blue', voltage:'12V', signal:'PWM'},
    ],
    art: `<svg viewBox="0 0 400 140" style="width:100%;max-width:420px">
      <rect x="140" y="40" width="120" height="60" rx="8" fill="#1c2530" stroke="#58a6ff" stroke-width="2"/>
      <text x="200" y="65" text-anchor="middle" fill="#e6edf3" font-size="12">ABS Module</text>
      <text x="200" y="82" text-anchor="middle" fill="#9aa7b4" font-size="10">4× WSS → pressure control</text>
      <text x="200" y="125" text-anchor="middle" fill="#58a6ff" font-size="10">Tone ring damage = erratic WSS codes</text>
    </svg>`,
  },
  airbag: {
    name: 'Airbag / SRS Module', cat: 'oem',
    desc: 'Supplemental restraint system — crash sensors + inflators',
    pins: [
      {pin:'PWR', func:'12V supply (always hot)', color:'Red', voltage:'12V', signal:'Power'},
      {pin:'GND', func:'Ground', color:'Black', voltage:'0V', signal:'GND'},
      {pin:'BUS', func:'SRS bus to sensors', color:'Yellow', voltage:'2.1V', signal:'Serial'},
      {pin:'DRIVER', func:'Driver inflator', color:'Orange', voltage:'12V pyrotechnic', signal:'Squib'},
      {pin:'PASS', func:'Passenger inflator', color:'Blue', voltage:'12V pyrotechnic', signal:'Squib'},
    ],
    art: `<svg viewBox="0 0 400 140" style="width:100%;max-width:420px">
      <rect x="140" y="40" width="120" height="60" rx="8" fill="#1c2530" stroke="#f85149" stroke-width="2"/>
      <text x="200" y="65" text-anchor="middle" fill="#e6edf3" font-size="12">SRS Module</text>
      <text x="200" y="82" text-anchor="middle" fill="#9aa7b4" font-size="10">Crash accel → inflator deploy</text>
      <text x="200" y="125" text-anchor="middle" fill="#f85149" font-size="10">⚠ Never probe squib lines live</text>
    </svg>`,
  },
  immo: {
    name: 'Immobilizer Transponder Coil', cat: 'ecu',
    desc: 'Key transponder antenna — PATS / immo 4-5 reader',
    pins: [
      {pin:'SIG', func:'125kHz antenna drive', color:'White', voltage:'AC', signal:'RF'},
      {pin:'VCC', func:'5-12V supply', color:'Red', voltage:'5-12V', signal:'Power'},
      {pin:'GND', func:'Ground', color:'Black', voltage:'0V', signal:'GND'},
    ],
    art: `<svg viewBox="0 0 400 140" style="width:100%;max-width:420px">
      <ellipse cx="200" cy="60" rx="55" ry="30" fill="none" stroke="#bc8cff" stroke-width="3"/>
      <text x="200" y="65" text-anchor="middle" fill="#e6edf3" font-size="12">Immobilizer Coil</text>
      <text x="200" y="125" text-anchor="middle" fill="#bc8cff" font-size="10">125kHz field powers transponder → rolling code</text>
    </svg>`,
  },
  hybrid: {
    name: 'Hybrid / EV Inverter', cat: 'oem',
    desc: 'DC-AC inverter + motor controller — high voltage',
    pins: [
      {pin:'PWR+', func:'HV battery + (200-400V DC)', color:'Orange', voltage:'200-400V', signal:'HV DC'},
      {pin:'PWR-', func:'HV battery −', color:'Black', voltage:'200-400V', signal:'HV DC'},
      {pin:'GND', func:'Chassis ground', color:'Black', voltage:'0V', signal:'GND'},
      {pin:'CAN', func:'Vehicle CAN bus', color:'White/Green', voltage:'2.5V diff', signal:'CAN'},
      {pin:'TEMP', func:'Inverter temp sensor', color:'Yellow', voltage:'0.5-4.5V', signal:'Analog'},
    ],
    art: `<svg viewBox="0 0 400 140" style="width:100%;max-width:420px">
      <rect x="130" y="40" width="140" height="60" rx="8" fill="#1c2530" stroke="#f97316" stroke-width="2"/>
      <text x="200" y="65" text-anchor="middle" fill="#e6edf3" font-size="12">Inverter / MCU</text>
      <text x="200" y="82" text-anchor="middle" fill="#9aa7b4" font-size="10">DC ↔ 3-phase AC motor drive</text>
      <text x="200" y="125" text-anchor="middle" fill="#f97316" font-size="10">⚠ HV — interlock loop must close first</text>
    </svg>`,
  },
  egr2: {
    name: 'MAP / Boost Solenoid', cat: 'actuators',
    desc: 'Pneumatic boost control — wastegate vacuum solenoid',
    pins: [
      {pin:'PWR', func:'12V supply', color:'Red', voltage:'12V', signal:'Power'},
      {pin:'SIG', func:'ECU duty cycle', color:'White', voltage:'12V PWM', signal:'PWM'},
      {pin:'OUT', func:'Vacuum to wastegate', color:'Blue', voltage:'vacuum', signal:'Pneumatic'},
      {pin:'GND', func:'Ground', color:'Black', voltage:'0V', signal:'GND'},
    ],
    art: `<svg viewBox="0 0 400 130" style="width:100%;max-width:420px">
      <rect x="140" y="35" width="120" height="55" rx="8" fill="#1c2530" stroke="#58a6ff" stroke-width="2"/>
      <text x="200" y="58" text-anchor="middle" fill="#e6edf3" font-size="12">Boost Solenoid</text>
      <text x="200" y="75" text-anchor="middle" fill="#9aa7b4" font-size="10">PWM duty = boost target tracking</text>
      <text x="200" y="118" text-anchor="middle" fill="#58a6ff" font-size="10">Stuck open = overboost P0234</text>
    </svg>`,
  },
  starter: {
    name: 'Starter Motor Circuit', cat: 'actuators',
    desc: 'Starter solenoid + motor + ignition switch feed',
    pins: [
      {pin:'B+', func:'Battery positive (fused)', color:'Red', voltage:'12V', signal:'Power'},
      {pin:'S', func:'Ignition switch start signal', color:'White', voltage:'12V', signal:'Switch'},
      {pin:'M', func:'Motor feed from solenoid', color:'Red', voltage:'12V', signal:'Power'},
      {pin:'GND', func:'Engine/chassis ground', color:'Black', voltage:'0V', signal:'GND'},
    ],
    art: `<svg viewBox="0 0 400 130" style="width:100%;max-width:420px">
      <rect x="130" y="30" width="140" height="60" rx="8" fill="#1c2530" stroke="#f0883e" stroke-width="2"/>
      <text x="200" y="55" text-anchor="middle" fill="#e6edf3" font-size="12">Starter + Solenoid</text>
      <text x="200" y="72" text-anchor="middle" fill="#9aa7b4" font-size="10">B+ fused · S from ignition · M to motor</text>
      <text x="200" y="118" text-anchor="middle" fill="#f0883e" font-size="10">Single click = solenoid; crank = motor/brushes</text>
    </svg>`,
    dtcs: [],
  },
  alternator: {
    name: 'Alternator Charging Circuit', cat: 'actuators',
    desc: 'Alternator output, regulator and battery sense',
    pins: [
      {pin:'B+', func:'Battery positive output', color:'Red', voltage:'13.5-14.5V', signal:'Power'},
      {pin:'D+', func:'Battery sense / warning lamp', color:'Green', voltage:'12V', signal:'Sense'},
      {pin:'L', func:'Lamp control (some models)', color:'Brown', voltage:'12V', signal:'Ctrl'},
      {pin:'S', func:'Field excitation', color:'White', voltage:'PWM', signal:'Ctrl'},
      {pin:'GND', func:'Engine/chassis ground', color:'Black', voltage:'0V', signal:'GND'},
    ],
    art: `<svg viewBox="0 0 400 130" style="width:100%;max-width:420px">
      <rect x="130" y="30" width="140" height="60" rx="8" fill="#1c2530" stroke="#3fb950" stroke-width="2"/>
      <text x="200" y="55" text-anchor="middle" fill="#e6edf3" font-size="12">Alternator</text>
      <text x="200" y="72" text-anchor="middle" fill="#9aa7b4" font-size="10">B+ → battery · D+ → dash lamp · S → ECU</text>
      <text x="200" y="118" text-anchor="middle" fill="#3fb950" font-size="10">Under 13.5V = charging fault P0562 family</text>
    </svg>`,
    dtcs: ['P0562','P0622','P0626','P0635','P1637'],
  },
  tpms: {
    name: 'TPMS Sensor Circuit', cat: 'sensors',
    desc: 'Tire Pressure Monitoring — 315/433MHz RF + CAN',
    pins: [
      {pin:'ANT', func:'RF antenna (315/433 MHz)', color:'Grey', voltage:'RF', signal:'Radio'},
      {pin:'BATT', func:'Sensor battery 3V', color:'Silver', voltage:'3V', signal:'Power'},
      {pin:'SIG', func:'Pressure/temperature packet', color:'—', voltage:'RF', signal:'Data'},
      {pin:'GND', func:'Sensor ground', color:'Black', voltage:'0V', signal:'GND'},
    ],
    art: `<svg viewBox="0 0 400 130" style="width:100%;max-width:420px">
      <circle cx="80" cy="70" r="38" fill="none" stroke="#58a6ff" stroke-width="3"/>
      <circle cx="80" cy="70" r="14" fill="none" stroke="#58a6ff" stroke-width="2"/>
      <text x="80" y="74" text-anchor="middle" fill="#e6edf3" font-size="11">TPMS</text>
      <line x1="118" y1="70" x2="220" y2="70" stroke="#f85149" stroke-width="2" stroke-dasharray="5,4"/>
      <rect x="220" y="40" width="110" height="60" rx="8" fill="#1c2530" stroke="#58a6ff" stroke-width="2"/>
      <text x="275" y="65" text-anchor="middle" fill="#e6edf3" font-size="11">TPMS Module</text>
      <text x="275" y="80" text-anchor="middle" fill="#9aa7b4" font-size="9">→ CAN → dash warning</text>
      <text x="200" y="118" text-anchor="middle" fill="#58a6ff" font-size="10">Sensor ID learn required after rotation</text>
    </svg>`,
    dtcs: ['C1234','C1235','B1249','U0121'],
  },
  keyless: {
    name: 'Keyless Entry / Immobilizer Antenna', cat: 'ecu',
    desc: 'LF antenna ring + rolling-code transponder',
    pins: [
      {pin:'ANT', func:'LF antenna coil (~125 kHz)', color:'Brown', voltage:'AC', signal:'RF'},
      {pin:'SIG', func:'Transponder data', color:'White', voltage:'Digital', signal:'Data'},
      {pin:'PWR', func:'Antenna supply', color:'Red', voltage:'12V', signal:'Power'},
      {pin:'GND', func:'Antenna ground', color:'Black', voltage:'0V', signal:'GND'},
    ],
    art: `<svg viewBox="0 0 400 130" style="width:100%;max-width:420px">
      <ellipse cx="200" cy="70" rx="90" ry="45" fill="none" stroke="#d29922" stroke-width="3"/>
      <text x="200" y="40" text-anchor="middle" fill="#e6edf3" font-size="11">Immobilizer Antenna</text>
      <line x1="290" y1="70" x2="350" y2="70" stroke="#58a6ff" stroke-width="2"/>
      <rect x="330" y="45" width="60" height="50" rx="6" fill="#1c2530" stroke="#58a6ff" stroke-width="2"/>
      <text x="360" y="72" text-anchor="middle" fill="#e6edf3" font-size="10">ECU</text>
      <text x="200" y="118" text-anchor="middle" fill="#d29922" font-size="10">No-start = check antenna ring + key battery</text>
    </svg>`,
    dtcs: ['B2799','P1260','P0630','C1090'],
  },
  evcharge: {
    name: 'EV Charging Port (CCS2 / Type 2)', cat: 'actuators',
    desc: 'Combined Charging System — AC + DC fast charge pins',
    pins: [
      {pin:'PE', func:'Protective Earth', color:'Green/Yellow', voltage:'GND', signal:'Safety'},
      {pin:'CP', func:'Control Pilot (PWM duty = current limit)', color:'White', voltage:'±12V PWM', signal:'PWM'},
      {pin:'PP', func:'Proximity Pilot (cable detection)', color:'Brown', voltage:'12V/1kΩ', signal:'Analog'},
      {pin:'N/L1/L2/L3', func:'AC phase lines (7.4-22kW)', color:'Brown/Black/Grey', voltage:'230-400VAC', signal:'AC'},
      {pin:'DC+', func:'DC fast charge positive (~400-800V)', color:'Red', voltage:'400-800VDC', signal:'DC'},
      {pin:'DC-', func:'DC fast charge negative', color:'Blue', voltage:'GND', signal:'DC'},
      {pin:'CAN-H/L', func:'Charge comms (PLC/ISO15118)', color:'Orange/Green', voltage:'CAN', signal:'Data'},
    ],
    art: `<svg viewBox="0 0 400 150" style="width:100%;max-width:420px">
      <ellipse cx="200" cy="65" rx="80" ry="50" fill="#1c2530" stroke="#f0883e" stroke-width="3"/>
      <text x="200" y="55" text-anchor="middle" fill="#e6edf3" font-size="11">CCS2 Inlet</text>
      <text x="200" y="72" text-anchor="middle" fill="#9aa7b4" font-size="9">AC pins top · DC pins bottom</text>
      <line x1="120" y1="115" x2="120" y2="140" stroke="#3fb950" stroke-width="2"/>
      <text x="120" y="118" text-anchor="middle" fill="#3fb950" font-size="9">CP PWM</text>
      <line x1="160" y1="115" x2="160" y2="140" stroke="#f85149" stroke-width="2"/>
      <text x="160" y="118" text-anchor="middle" fill="#f85149" font-size="9">DC+</text>
      <line x1="200" y1="115" x2="200" y2="140" stroke="#58a6ff" stroke-width="2"/>
      <text x="200" y="118" text-anchor="middle" fill="#58a6ff" font-size="9">CAN</text>
      <text x="200" y="132" text-anchor="middle" fill="#9aa7b4" font-size="9">PP detects cable insert · CP duty = max current</text>
    </svg>`,
    dtcs: ['P0A80','P31A0','P31BF','P0AC1','U0293'],
  },
  evbattery: {
    name: 'EV Battery Pack (BMS)', cat: 'ecu',
    desc: 'High-voltage battery management — contactors + isolation + cooling',
    pins: [
      {pin:'HV+', func:'Battery positive bus (~400V)', color:'Orange', voltage:'400VDC', signal:'HV'},
      {pin:'HV-', func:'Battery negative bus', color:'Black', voltage:'GND', signal:'HV'},
      {pin:'KM1/KM2', func:'Main contactors (precharge + main)', color:'Red/White', voltage:'12V coil', signal:'Relay'},
      {pin:'ISOL', func:'Isolation monitor (HV↔LV)', color:'Blue', voltage:'Analog', signal:'Safety'},
      {pin:'NTC×N', func:'Cell/module temperature sensors', color:'Yellow', voltage:'NTC', signal:'Analog'},
      {pin:'CELL V', func:'Cell voltage taps (BMS)', color:'—', voltage:'0-4.2V/cell', signal:'Analog'},
      {pin:'CAN', func:'BMS ↔ VCU/VCU comms', color:'Orange/Green', voltage:'CAN', signal:'Data'},
      {pin:'COOL', func:'Coolant pump/valve control', color:'White', voltage:'PWM', signal:'Ctrl'},
    ],
    art: `<svg viewBox="0 0 400 160" style="width:100%;max-width:420px">
      <rect x="60" y="30" width="280" height="90" rx="10" fill="#1c2530" stroke="#f0883e" stroke-width="3"/>
      <text x="200" y="55" text-anchor="middle" fill="#e6edf3" font-size="12">HV Battery Pack</text>
      <text x="200" y="72" text-anchor="middle" fill="#9aa7b4" font-size="9">Modules + BMS + contactors + cooling</text>
      <text x="200" y="88" text-anchor="middle" fill="#9aa7b4" font-size="9">400V bus → inverter → motor</text>
      <line x1="60" y1="105" x2="30" y2="105" stroke="#f85149" stroke-width="3"/>
      <text x="20" y="108" fill="#f85149" font-size="9">HV+</text>
      <line x1="340" y1="105" x2="370" y2="105" stroke="#f85149" stroke-width="3"/>
      <text x="372" y="108" fill="#f85149" font-size="9">HV-</text>
      <text x="200" y="150" text-anchor="middle" fill="#f0883e" font-size="10">Precharge → main contactor sequence is critical</text>
    </svg>`,
    dtcs: ['P0A80','P0AA6','P3100','P1B00','P1BAD','P2BFF','P309D','U0293'],
  },
};

/* SVG art generators */
function obd2Art() {
  return `<svg viewBox="0 0 400 220" style="width:100%;max-width:420px">
    <rect x="120" y="40" width="160" height="140" rx="10" fill="#1c2530" stroke="${accentColor()}" stroke-width="2"/>
    <text x="200" y="30" text-anchor="middle" fill="#9aa7b4" font-size="12">J1962 / OBD-II DLC</text>
    ${[1,3,5,7,9,11,13,15].map((p,i)=>`<circle cx="${140+i*20}" cy="60" r="6" fill="#0d1117" stroke="#58a6ff"/><text x="${140+i*20}" y="80" text-anchor="middle" fill="#9aa7b4" font-size="9">${p}</text>`).join('')}
    ${[2,4,6,8,10,12,14,16].map((p,i)=>`<circle cx="${140+i*20}" cy="170" r="6" fill="#0d1117" stroke="#58a6ff"/><text x="${140+i*20}" y="190" text-anchor="middle" fill="#9aa7b4" font-size="9">${p}</text>`).join('')}
    <text x="60" y="100" fill="#3fb950" font-size="10">OBD port</text>
    <text x="300" y="100" fill="#3fb950" font-size="10">Vehicle</text>
  </svg>`;
}
function canArt() {
  return `<svg viewBox="0 0 400 160" style="width:100%;max-width:420px">
    <line x1="40" y1="60" x2="360" y2="60" stroke="${accentColor()}" stroke-width="3"/>
    <line x1="40" y1="100" x2="360" y2="100" stroke="#3fb950" stroke-width="3"/>
    ${[80,200,320].map(x=>`<rect x="${x-25}" y="30" width="50" height="100" rx="6" fill="#1c2530" stroke="#2a3542"/><text x="${x}" y="80" text-anchor="middle" fill="#e6edf3" font-size="10">ECU</text>`).join('')}
    <text x="200" y="45" text-anchor="middle" fill="${accentColor()}" font-size="11">CAN-H</text>
    <text x="200" y="125" text-anchor="middle" fill="#3fb950" font-size="11">CAN-L (Green)</text>
    <text x="200" y="150" text-anchor="middle" fill="#9aa7b4" font-size="10">120Ω termination at each end of bus</text>
  </svg>`;
}
function ecuArt() {
  return `<svg viewBox="0 0 400 180" style="width:100%;max-width:420px">
    <rect x="140" y="30" width="120" height="120" rx="8" fill="#1c2530" stroke="${accentColor()}" stroke-width="2"/>
    <text x="200" y="95" text-anchor="middle" fill="#e6edf3" font-size="13">ECU</text>
    ${Array.from({length:8},(_,i)=>`<rect x="${148+i*14}" y="20" width="8" height="12" fill="#58a6ff"/>`).join('')}
    ${Array.from({length:8},(_,i)=>`<rect x="${148+i*14}" y="148" width="8" height="12" fill="#58a6ff"/>`).join('')}
    <text x="200" y="170" text-anchor="middle" fill="#9aa7b4" font-size="10">81-pin connector (shown: 16 key pins)</text>
  </svg>`;
}
function benchArt() {
  return `<svg viewBox="0 0 400 180" style="width:100%;max-width:420px">
    <rect x="150" y="40" width="100" height="90" rx="8" fill="#1c2530" stroke="${accentColor()}" stroke-width="2"/>
    <text x="200" y="90" text-anchor="middle" fill="#e6edf3" font-size="12">ECU on bench</text>
    <line x1="60" y1="60" x2="150" y2="60" stroke="#f85149" stroke-width="2"/><text x="50" y="55" fill="#f85149" font-size="10">+12V const</text>
    <line x1="60" y1="120" x2="150" y2="120" stroke="#8b949e" stroke-width="2"/><text x="45" y="125" fill="#8b949e" font-size="10">GND</text>
    <line x1="340" y1="60" x2="250" y2="60" stroke="${accentColor()}" stroke-width="2"/><text x="310" y="55" fill="${accentColor()}" font-size="10">CAN</text>
    <line x1="340" y1="120" x2="250" y2="120" stroke="#3fb950" stroke-width="2"/><text x="315" y="125" fill="#3fb950" font-size="10">K-Line</text>
    <text x="200" y="160" text-anchor="middle" fill="#d29922" font-size="10">⚠ Never interrupt power during flash</text>
  </svg>`;
}
function sensorArt() {
  return `<svg viewBox="0 0 400 200" style="width:100%;max-width:420px">
    <rect x="150" y="40" width="100" height="80" rx="8" fill="#1c2530" stroke="#58a6ff" stroke-width="2"/>
    <text x="200" y="85" text-anchor="middle" fill="#e6edf3" font-size="12">ECU</text>
    ${['ECT','IAT','MAP','TPS','MAF'].map((s,i)=>{
      const y=55+i*22;
      return `<line x1="40" y1="${y}" x2="150" y2="${80}" stroke="#58a6ff" stroke-width="1.5" opacity=".6"/>
        <text x="15" y="${y+4}" fill="#9aa7b4" font-size="10">${s}</text>`;
    }).join('')}
    <text x="200" y="150" text-anchor="middle" fill="#9aa7b4" font-size="10">5V reference sensors → 0.5–4.5V analog signals</text>
    <text x="200" y="170" text-anchor="middle" fill="#9aa7b4" font-size="10">Measure with KOEO (key on, engine off)</text>
  </svg>`;
}
function klineArt() {
  return `<svg viewBox="0 0 400 140" style="width:100%;max-width:420px">
    <line x1="40" y1="50" x2="360" y2="50" stroke="#d29922" stroke-width="3"/>
    <text x="200" y="40" text-anchor="middle" fill="#d29922" font-size="11">K-Line (single wire, 10.4 kbps)</text>
    <rect x="160" y="60" width="80" height="50" rx="6" fill="#1c2530" stroke="#d29922"/>
    <text x="200" y="90" text-anchor="middle" fill="#e6edf3" font-size="11">ECU</text>
    <text x="200" y="125" text-anchor="middle" fill="#9aa7b4" font-size="10">ISO 9141 / KWP2000 — pre-CAN vehicles</text>
  </svg>`;
}
function linArt() {
  return `<svg viewBox="0 0 400 140" style="width:100%;max-width:420px">
    <line x1="40" y1="50" x2="360" y2="50" stroke="#bc8cff" stroke-width="3"/>
    <circle cx="90" cy="50" r="10" fill="#1c2530" stroke="#bc8cff"/><text x="90" y="90" text-anchor="middle" fill="#9aa7b4" font-size="9">Master</text>
    <circle cx="200" cy="50" r="8" fill="#1c2530" stroke="#bc8cff"/><text x="200" y="90" text-anchor="middle" fill="#9aa7b4" font-size="9">Slave</text>
    <circle cx="310" cy="50" r="8" fill="#1c2530" stroke="#bc8cff"/><text x="310" y="90" text-anchor="middle" fill="#9aa7b4" font-size="9">Slave</text>
    <text x="200" y="125" text-anchor="middle" fill="#9aa7b4" font-size="10">LIN: single-wire, 19.2 kbps, body electronics</text>
  </svg>`;
}
function fordArt() {
  return `<svg viewBox="0 0 400 150" style="width:100%;max-width:420px">
    <rect x="150" y="30" width="100" height="80" rx="8" fill="#1c2530" stroke="#1f6feb" stroke-width="2"/>
    <text x="200" y="75" text-anchor="middle" fill="#e6edf3" font-size="12">PATS Module</text>
    <circle cx="80" cy="70" r="18" fill="none" stroke="#1f6feb" stroke-width="2" stroke-dasharray="4"/>
    <text x="80" y="110" text-anchor="middle" fill="#9aa7b4" font-size="10">Key transponder</text>
    <line x1="100" y1="70" x2="150" y2="70" stroke="#1f6feb" stroke-width="2"/>
    <text x="200" y="135" text-anchor="middle" fill="#9aa7b4" font-size="10">RFID immobilizer — requires 2 keys or dealer tool</text>
  </svg>`;
}
function gmArt() {
  return `<svg viewBox="0 0 400 130" style="width:100%;max-width:420px">
    <line x1="40" y1="50" x2="360" y2="50" stroke="#8b949e" stroke-width="3"/>
    <rect x="160" y="60" width="80" height="45" rx="6" fill="#1c2530" stroke="#8b949e"/>
    <text x="200" y="86" text-anchor="middle" fill="#e6edf3" font-size="11">Class 2</text>
    <text x="200" y="115" text-anchor="middle" fill="#9aa7b4" font-size="10">GM single-wire UART @ 10.4 kbps</text>
  </svg>`;
}
function o2Art() {
  return `<svg viewBox="0 0 400 160" style="width:100%;max-width:420px">
    <rect x="150" y="30" width="100" height="60" rx="8" fill="#1c2530" stroke="#3fb950" stroke-width="2"/>
    <text x="200" y="65" text-anchor="middle" fill="#e6edf3" font-size="12">O2 Sensor</text>
    <line x1="160" y1="50" x2="80" y2="50" stroke="#e6edf3" stroke-width="1.5"/><text x="40" y="45" fill="#9aa7b4" font-size="9">SIG</text>
    <line x1="160" y1="70" x2="80" y2="70" stroke="#f85149" stroke-width="1.5"/><text x="40" y="75" fill="#9aa7b4" font-size="9">HTR</text>
    <line x1="240" y1="50" x2="320" y2="50" stroke="#8b949e" stroke-width="1.5"/><text x="280" y="45" fill="#9aa7b4" font-size="9">GND</text>
    <line x1="240" y1="70" x2="320" y2="70" stroke="#8b949e" stroke-width="1.5"/><text x="280" y="75" fill="#9aa7b4" font-size="9">HTR GND</text>
    <text x="200" y="140" text-anchor="middle" fill="#9aa7b4" font-size="10">Signal: 0.1V lean → 0.9V rich (switching)</text>
  </svg>`;
}

// ISO 6722 standard automotive wire colors
const WIRE_COLORS = [
  { name: 'Red',        hex: '#e5484d', code: 'RD'  },
  { name: 'Brown',      hex: '#8b5a2b', code: 'BN'  },
  { name: 'Black',      hex: '#3a3f4b', code: 'BK'  },
  { name: 'White',      hex: '#e8ecf4', code: 'WH'  },
  { name: 'Grey',       hex: '#9aa3b2', code: 'GY'  },
  { name: 'Pink',       hex: '#f472b6', code: 'PK'  },
  { name: 'Orange',     hex: '#f97316', code: 'OG'  },
  { name: 'Violet',     hex: '#a78bfa', code: 'VT'  },
  { name: 'Blue',       hex: '#3b82f6', code: 'BU'  },
  { name: 'Green',      hex: '#22c55e', code: 'GN'  },
  { name: 'Yellow',     hex: '#eab308', code: 'YE'  },
  { name: 'Brown/White',hex: '#b08968', code: 'BN/WH' },
];

function page_diagrams(root) {
  const wrap = el('div');
  wrap.style.display = 'grid';
  wrap.style.gridTemplateColumns = '240px 1fr';
  wrap.style.gap = '14px';

  // sidebar: categories + diagram list
  const side = el('div', 'card');
  side.style.alignSelf = 'start';
  const search = document.createElement('input');
  search.placeholder = t('diag.search'); search.className = 'mb';
  side.appendChild(search);
  const catSel = document.createElement('select'); catSel.className = 'mb';
  const cats = [
    ['all', t('common.all')], ['obd', t('diag.cats.obd')], ['protocols', t('diag.cats.protocols')],
    ['ecu', t('diag.cats.ecu')], ['sensors', t('diag.cats.sensors')],
    ['actuators', t('diag.cats.actuators')], ['oem', t('diag.cats.oem')],
  ];
  cats.forEach(([v, l]) => { const o = document.createElement('option'); o.value = v; o.textContent = l; catSel.appendChild(o); });
  side.appendChild(catSel);
  const list = el('div'); list.id = 'diagList';
  side.appendChild(list);
  // wire color legend — always visible reference
  const leg = el('div', 'card mt');
  leg.innerHTML = `<div class="muted" style="font-size:11px;font-weight:700;margin-bottom:6px">${t('diag.wireLegend')}</div>` +
    WIRE_COLORS.map(c => `<div class="flex between" style="font-size:11px;padding:1.5px 0"><span style="color:${c.hex}">■</span><span>${c.name}</span><span class="muted mono">${c.code}</span></div>`).join('');
  side.appendChild(leg);
  wrap.appendChild(side);

  // main: diagram view
  const main = el('div'); main.id = 'diagMain';
  main.style.display = 'grid'; main.style.gap = '14px'; main.style.alignContent = 'start';
  wrap.appendChild(main);
  root.appendChild(wrap);

  let current = null, zoom = 1;

  function renderList() {
    const q = search.value.toLowerCase();
    const cat = catSel.value;
    list.innerHTML = '';
    Object.entries(DIAGRAMS).forEach(([id, d]) => {
      if (cat !== 'all' && d.cat !== cat) return;
      if (q && !d.name.toLowerCase().includes(q) && !d.desc.toLowerCase().includes(q)) return;
      const item = el('div', 'nav-item' + (current === id ? ' active' : ''));
      item.innerHTML = `<span class="ico">${d.cat === 'oem' ? '🏭' : d.cat === 'sensors' ? '📡' : d.cat === 'protocols' ? '🔗' : '🗺️'}</span><span>${esc(d.name)}</span>`;
      item.onclick = () => { current = id; zoom = 1; renderList(); renderMain(); };
      list.appendChild(item);
    });
  }
  search.oninput = renderList;
  catSel.onchange = renderList;

  function renderMain() {
    const m = document.getElementById('diagMain');
    m.innerHTML = '';
    if (!current) {
      m.innerHTML = `<div class="card"><div class="muted">${t('diag.subtitle')}</div></div>`;
      return;
    }
    const d = DIAGRAMS[current];
    // header card with zoom controls
    const head = card(d.name, '🗺️');
    head.innerHTML += `<div class="muted mb">${esc(d.desc)}</div>`;
    if (current === 'ecu_generic' && _ecu) {
      head.innerHTML += `<div class="mb"><span class="badge blue">${esc(_ecu.mfr)} ${esc(_ecu.name)}</span> <span class="badge yellow">${esc(_ecu.arch || '')}</span></div>`;
    }
    const ctrl = el('div', 'flex gap8 wrap mb');
    [['in','diag.zoomIn','＋'],['out','diag.zoomOut','－'],['reset','diag.reset','↺'],['copy','diag.copy','📋'],['print','diag.print','🖨']].forEach(([a,k,ic]) => {
      const b = el('button', 'btn sm', ic + ' ' + t(k));
      b.onclick = () => {
        if (a === 'in') zoom = Math.min(2, zoom + 0.25);
        if (a === 'out') zoom = Math.max(0.5, zoom - 0.25);
        if (a === 'reset') zoom = 1;
        if (a === 'copy') {
          const txt = d.pins.map(p => `${p.pin}: ${p.func} (${p.color})`).join('\n');
          navigator.clipboard?.writeText(txt); toast(t('common.copied'));
        }
        if (a === 'print') {
          const w = window.open('', '_blank', 'width=800,height=900');
          if (w) {
            w.document.write(`<!DOCTYPE html><html><head><title>${esc(d.name)}</title><style>
              body{font-family:system-ui;background:#fff;color:#111;padding:24px}
              h1{font-size:20px} .muted{color:#555;font-size:13px}
              table{border-collapse:collapse;width:100%;margin-top:12px;font-size:13px}
              td,th{border:1px solid #ccc;padding:6px 10px;text-align:left}
              th{background:#f0f0f0} svg{max-width:100%;margin:12px 0}
              @media print{button{display:none}}
            </style></head><body>
            <h1>${esc(d.name)}</h1><div class="muted">${esc(d.desc)}</div>
            ${d.art}
            <table><tr><th>Pin</th><th>Function</th><th>Wire Color</th><th>Voltage</th><th>Signal</th></tr>
            ${d.pins.map(p => `<tr><td><b>${esc(p.pin)}</b></td><td>${esc(p.func)}</td><td>${esc(p.color)}</td><td>${esc(p.voltage)}</td><td>${esc(p.signal)}</td></tr>`).join('')}
            </table><script>window.onload=()=>window.print()<\/script></body></html>`);
            w.document.close();
          }
        }
        renderMain();
      };
      ctrl.appendChild(b);
    });
    head.appendChild(ctrl);
    const artWrap = el('div');
    artWrap.style.overflow = 'auto';
    artWrap.innerHTML = `<div style="transform:scale(${zoom});transform-origin:top left;transition:transform .15s">${d.art}</div>`;
    head.appendChild(artWrap);
    m.appendChild(head);

    // pin table
    const tbl = card(t('diag.pins') + ` (${d.pins.length})`, '📌');
    tbl.appendChild(table(
      [t('diag.pin'), t('diag.function'), t('diag.color'), t('diag.voltage'), t('diag.signal')],
      d.pins.map(p => [
        `<b class="mono">${esc(p.pin)}</b>`, esc(p.func),
        `<span style="color:var(--accent)">${esc(p.color)}</span>`,
        `<span class="mono">${esc(p.voltage)}</span>`,
        `<span class="badge blue">${esc(p.signal)}</span>`
      ])
    ));
    m.appendChild(tbl);

    // related DTC codes for this circuit
    if (d.dtcs && d.dtcs.length) {
      const dc = card(`${t('dtc.title')} — ${d.name}`, '⚠️');
      dc.innerHTML = `<div class="muted mb" style="font-size:12px">${t('dtc.related')}:</div><div class="flex gap8 wrap">` +
        d.dtcs.map(code => `<a href="#/dtcs" class="badge red mono" style="text-decoration:none" data-dtc="${code}">${code}</a>`).join(' ') + `</div>`;
      m.appendChild(dc);
    }
  }

  // auto-open the ECU connector diagram when a vehicle ECU is matched
  const _veh = BF.vehicle() || {};
  const _ecu = resolveEcu(_veh);
  if (_ecu && DIAGRAMS.ecu_generic) { current = 'ecu_generic'; }

  renderList();
  renderMain();
}
