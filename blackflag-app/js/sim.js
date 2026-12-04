/* ============ Global simulated vehicle state ============
   One coherent simulated powertrain shared by all pages.
   BF.sim.state holds current sensor values; advances on its own ticker. */
(function () {
  const S = {
    t: 0,
    phase: 0,
    mode: 'idle',           // idle | cruise | accel | decel | wot
    modeT: 0,
    engineOn: true,
    rpm: 850, speedKmh: 0, gear: 1,
    coolantC: 88, intakeC: 32, throttlePct: 12, loadPct: 22,
    stft1: 0, ltft1: 0, o2up: 0.45, o2dn: 0.65, mapKpa: 32,
    volt: 13.9, fuelLevelPct: 62, odoKm: 84500,
    distanceKm: 0,
    // derived actuator / sensor channels (filled by derive())
    mafGs: 0, tpsPct: 12, injPulseMs: 0, injDutyPct: 0, injOn: false,
    fuelFlowLs: 0, fuelPressKpa: 0, coilDwellMs: 0, sparkAdvDeg: 0,
    knockRetard: 0, misfireCount: 0, ckpRpm: 0, cmpSync: false,
    o2SwitchHz: 0, egtC: 40, catTempC: 40, boostKpa: 0, turbineRpm: 0,
    wastegatePct: 0, tcSlipPct: 0, transTempC: 40, brakePct: 0,
    tirePsi: 32, tireTempC: 26, cabinC: 21, fanDutyPct: 0,
    evapLeakPct: 0, readyCount: 0, fuelTrimAvg: 0,
    // chassis / safety / comfort base state
    absEnabled: true, headlightsAuto: true, highBeam: false, doorsLocked: true,
    rideMode: 'comfort', airbagFaults: 0, bcmFaults: 0,
    // derived chassis channels
    absActive: false, absPressureBar: 0, airbagArmed: false, epsTorqueNm: 0,
    steerAngleDeg: 0, lightsOn: false, tpmsPsi: 32, tpmsLow: false,
    rideHeightMm: 130, rideLevel: 0,
  };

  /* ---- derived channels: every live part reads a physically consistent value ---- */
  function derive() {
    const s = S;
    const rpm = s.engineOn ? s.rpm : 0;
    const load = Math.max(0, s.loadPct);

    if (!s.engineOn) {
      s.ckpRpm = 0; s.cmpSync = false; s.tpsPct = 0; s.mafGs = 0;
      s.injPulseMs = 0; s.injDutyPct = 0; s.injOn = false;
      s.fuelFlowLs = 0; s.fuelPressKpa = 0;
      s.coilDwellMs = 0; s.sparkAdvDeg = 0; s.knockRetard = 0;
      s.o2SwitchHz = 0; s.boostKpa = 0; s.turbineRpm = 0; s.wastegatePct = 0;
      s.fanDutyPct = 0; s.tcSlipPct = 0;
      s.egtC = Math.max(35, s.egtC - 3.5);
      s.catTempC = Math.max(35, s.catTempC - 2.2);
      s.transTempC = Math.max(38, s.transTempC - 0.4);
      s.brakePct = 0; s.evapLeakPct = 0; s.readyCount = 0;
      s.absActive = false; s.absPressureBar = 0; s.airbagArmed = false;
      s.epsTorqueNm = 0; s.steerAngleDeg = 0; s.lightsOn = false;
      s.tpmsLow = false;
      s.fuelTrimAvg = +((s.stft1 + s.ltft1) / 2).toFixed(2);
      return;
    }

    /* air path */
    s.mafGs = +Math.min(120, s.mapKpa * (rpm / 60) * 0.0029).toFixed(2);
    s.tpsPct = +s.throttlePct.toFixed(1);

    /* fuel injection — commanded pulse includes a voltage-corrected dead time,
       duty is referenced to the 720° cycle (one sequential pulse per cycle) */
    const deadMs = +(0.8 * Math.pow(13.5 / Math.max(9, s.volt), 2)).toFixed(2);
    const cycleMs = 120000 / Math.max(1, rpm);
    s.injPulseMs = +(0.9 + s.mapKpa * 0.045 + load * 0.012 + deadMs).toFixed(2);
    s.injDutyPct = +(Math.min(96, s.injPulseMs / cycleMs * 100)).toFixed(1);
    s.injOn = rpm > 50;
    s.fuelFlowLs = +(s.mafGs / 13.0 * 3600 / 745).toFixed(2);
    s.fuelPressKpa = Math.round(230 + load * 1.4 + BF.rand(-6, 6));

    /* ignition */
    s.knockRetard = +(s.knockRetard * 0.9 + (load > 62 && Math.random() < 0.05 ? BF.rand(1, 5) : 0)).toFixed(1);
    s.coilDwellMs = +(1.6 + (rpm / 6000) * 2.8).toFixed(2);
    s.sparkAdvDeg = Math.round(Math.max(4, 8 + load * 0.22 + rpm / 1400 - s.knockRetard));
    if (Math.random() < 0.002) s.misfireCount += 1;

    /* sensors */
    s.ckpRpm = Math.round(rpm);
    s.cmpSync = rpm > 300;
    s.o2SwitchHz = +Math.min(14, 1.6 + rpm / 900).toFixed(1);
    s.egtC = Math.round(140 + load * 4.6 + rpm / 110);
    s.catTempC = Math.round(230 + load * 3.4 + rpm / 160);

    /* turbo */
    s.boostKpa = +Math.max(0, s.mapKpa - 99).toFixed(1);
    s.turbineRpm = Math.round(1200 + rpm * 22);
    s.wastegatePct = s.boostKpa > 20 ? 100 : s.boostKpa > 5 ? 60 : 0;

    /* drivetrain + chassis */
    s.tcSlipPct = s.speedKmh < 9 ? Math.round(Math.max(0, 100 - s.speedKmh * 11)) : 0;
    s.transTempC = Math.round(58 + load * 0.6);
    s.brakePct = s.mode === 'decel' ? Math.round(38 + BF.rand(-8, 12)) : Math.round(BF.rand(0, 2));
    s.tirePsi = +(32 + BF.rand(-0.4, 0.4)).toFixed(1);
    s.tireTempC = Math.round(26 + s.speedKmh * 0.28 + load * 0.12);
    s.cabinC = +(s.cabinC + (22 - s.cabinC) * 0.02).toFixed(1);

    /* cooling / emissions */
    s.fanDutyPct = s.coolantC > 94 ? 100 : s.coolantC > 86 ? 45 : 0;
    s.evapLeakPct = +(s.mode === 'wot' ? BF.rand(0, 1.5) : 0).toFixed(1);
    s.readyCount = Math.min(8, Math.round(rpm / 1200));
    s.fuelTrimAvg = +((s.stft1 + s.ltft1) / 2).toFixed(2);

    /* safety & comfort systems */
    s.absActive = s.absEnabled && s.brakePct > 55 && s.speedKmh > 22;
    s.absPressureBar = Math.round(18 + s.brakePct * 9.5);
    s.airbagArmed = true;
    s.epsTorqueNm = +(s.brakePct * 0.42 + s.speedKmh * 0.06).toFixed(1);
    s.steerAngleDeg = +(s.mode === 'accel' || s.mode === 'wot' ? BF.rand(-14, 14) : BF.rand(-3, 3)).toFixed(0);
    s.lightsOn = s.headlightsAuto && (s.speedKmh > 1 || s.mode === 'wot' || s.mode === 'decel');
    s.tpmsPsi = +(s.tirePsi - 0.3 + BF.rand(-0.2, 0.2)).toFixed(1);
    s.tpmsLow = s.tpmsPsi < 30.5;
    s.rideHeightMm = Math.round(132 - s.loadPct * 0.06 - (s.mode === 'wot' ? 4 : 0));
    s.rideLevel = +(s.rideHeightMm - 130).toFixed(1);
  }

  function nextMode() {
    const r = Math.random();
    if (r < 0.42) return 'idle';
    if (r < 0.62) return 'cruise';
    if (r < 0.78) return 'accel';
    if (r < 0.88) return 'decel';
    return 'wot';
  }

  function tick() {
    S.t += 0.4; S.phase += 0.4; S.modeT += 0.4;
    if (!S.holdMode && S.modeT > BF.rand(6, 18)) { S.mode = nextMode(); S.modeT = 0; }
    if (S.hold) {
      // external stream (Live Data) owns dynamics — derive dependents only
      const load = S.rpm / 6000;
      S.volt = 12.6 + load * 1.6 + Math.sin(S.phase * 7) * 0.08 + BF.rand(-0.08, 0.08) + (S.speedKmh > 1 ? 0.15 : 0);
      S.o2up = Math.max(0.05, Math.min(1.2, 0.5 + Math.sin(S.phase * (S.rpm > 1500 ? 6 : 2.5)) * 0.35 + BF.rand(-0.05, 0.05)));
      S.o2dn = Math.max(0.05, Math.min(1.2, 0.62 + BF.rand(-0.05, 0.05) + (S.speedKmh > 30 ? 0.05 : 0)));
      S.gear = S.speedKmh < 1 ? 1 : Math.min(6, Math.floor(S.speedKmh / 35) + 1);
      S.distanceKm += S.speedKmh * 0.4 / 3600; S.odoKm += S.speedKmh * 0.4 / 3600;
      S.fuelLevelPct = Math.max(4, S.fuelLevelPct - S.speedKmh * 0.4 / 3600 * 0.1);
      return;
    }
    if (!S.engineOn) {
      S.rpm += (0 - S.rpm) * 0.2; S.speedKmh *= 0.9;
      S.volt += (12.4 - S.volt) * 0.1;
      return;
    }
    const p = S.phase;
    // targets per mode
    let rpmT, spdT, thrT;
    if (S.mode === 'idle')      { rpmT = 800 + Math.sin(p) * 60;  spdT = 0;    thrT = 11 + Math.sin(p * 2.3) * 3; }
    else if (S.mode === 'cruise') { rpmT = 2100 + Math.sin(p * 0.4) * 200; spdT = 90 + Math.sin(p * 0.2) * 15; thrT = 18; }
    else if (S.mode === 'accel')  { rpmT = 3200 + Math.sin(p * 0.9) * 900; spdT = 60 + p * 8 % 60; thrT = 45 + Math.sin(p) * 20; }
    else if (S.mode === 'decel')  { rpmT = 1400; spdT = Math.max(0, S.speedKmh - 8); thrT = 8; }
    else /* wot */              { rpmT = 5200 + Math.sin(p * 1.7) * 1400; spdT = 110 + Math.sin(p * 0.5) * 30; thrT = 85 + Math.sin(p * 3) * 10; }

    S.rpm += (rpmT - S.rpm) * 0.35 + BF.rand(-15, 15);
    S.speedKmh += (spdT - S.speedKmh) * 0.3 + BF.rand(-1, 1);
    S.speedKmh = Math.max(0, S.speedKmh);
    S.throttlePct += (Math.max(0, Math.min(100, thrT)) - S.throttlePct) * 0.4;
    S.loadPct += ((S.rpm / 60) - S.loadPct) * 0.1;
    S.mapKpa = 28 + S.throttlePct * 1.1 + S.speedKmh * 0.25 + BF.rand(-3, 3);
    // slow drift sensors
    S.coolantC += ((S.mode === 'wot' || S.mode === 'accel' ? 96 : 88) - S.coolantC) * 0.005 + BF.rand(-0.1, 0.1);
    S.intakeC = 25 + S.mapKpa * 0.12 + BF.rand(-0.5, 0.5);
    S.o2up = 0.5 + Math.sin(p * (S.rpm > 1500 ? 6 : 2.5)) * 0.35 + BF.rand(-0.05, 0.05);
    S.o2up = Math.max(0.05, Math.min(1.2, S.o2up));
    S.o2dn = 0.62 + BF.rand(-0.05, 0.05) + (S.mode === 'cruise' ? 0.05 : 0);
    // fuel trims respond to o2 bias
    S.stft1 = Math.sin(p * 0.8) * 4 + BF.rand(-1.5, 1.5);
    S.ltft1 = Math.max(-20, Math.min(20, S.ltft1 + (Math.sin(p * 0.05) * 0.05) + BF.rand(-0.2, 0.2)));
    // alternator voltage follows RPM/load
    const load = S.rpm / 6000;
    S.volt = 12.6 + load * 1.6 + Math.sin(p * 7) * 0.08 + BF.rand(-0.08, 0.08);
    if (S.speedKmh > 1) S.volt += 0.15;
    // odometer accumulates
    S.distanceKm += S.speedKmh * 0.4 / 3600;
    S.odoKm += S.speedKmh * 0.4 / 3600;
    S.fuelLevelPct = Math.max(4, S.fuelLevelPct - S.speedKmh * 0.4 / 3600 * 0.1);
    // gear from speed
    S.gear = S.speedKmh < 1 ? 1 : Math.min(6, Math.floor(S.speedKmh / 35) + 1);
  }

  /* ---- fault rules: every finding is driven by the live values ---- */
  const FAULT_RULES = [
    { id:'eng',   sev:'bad',  code:'P0301', txt: s => `Misfire — ${s.misfireCount} event(s)`, when: s => s.misfireCount > 0 },
    { id:'eng',   sev:'warn', code:'P0217', txt: 'Engine overspeed', when: s => s.rpm > 6400 },
    { id:'ecu',   sev:'warn', code:'P0562', txt: 'System voltage low', when: s => s.engineOn && s.volt < 13.0 },
    { id:'ecu',   sev:'bad',  code:'P0563', txt: 'System voltage high', when: s => s.volt > 15.0 },
    { id:'fuel',  sev:'warn', code:'P0171', txt: 'Fuel trim out of range', when: s => Math.abs(s.fuelTrimAvg) > 10 },
    { id:'fuel',  sev:'warn', code:'P1251', txt: 'Low fuel level', when: s => s.fuelLevelPct < 15 },
    { id:'inj',   sev:'bad',  code:'P0088', txt: 'Injector duty saturation', when: s => s.injDutyPct > 85 },
    { id:'inj',   sev:'warn', code:'P0202', txt: 'Injector circuit — long pulse', when: s => s.injPulseMs > 8.5 },
    { id:'coil',  sev:'bad',  code:'P0328', txt: 'Knock retard active', when: s => s.knockRetard > 2 },
    { id:'coil',  sev:'warn', code:'P0112', txt: 'Base timing off spec', when: s => s.engineOn && s.sparkAdvDeg < 6 },
    { id:'thr',   sev:'warn', code:'P2101', txt: 'TPS / MAP correlation error', when: s => s.engineOn && s.tpsPct > 60 && s.mapKpa < 60 },
    { id:'maf',   sev:'bad',  code:'P0101', txt: 'MAF over expected range', when: s => s.mafGs > 75 },
    { id:'maf',   sev:'warn', code:'P0171', txt: 'MAF dropout', when: s => s.engineOn && s.rpm > 1500 && s.mafGs < 1.2 },
    { id:'exh',   sev:'bad',  code:'P0130', txt: 'O2 sensor no activity', when: s => s.engineOn && s.o2up < 0.12 },
    { id:'exh',   sev:'warn', code:'P0172', txt: 'Mixture too lean', when: s => s.fuelTrimAvg < -10 },
    { id:'ckp',   sev:'bad',  code:'P0335', txt: 'CKP / CMP sync lost', when: s => s.engineOn && !s.cmpSync },
    { id:'map',   sev:'warn', code:'P0108', txt: 'MAP above expected', when: s => s.mapKpa > 145 },
    { id:'map',   sev:'warn', code:'P0107', txt: 'MAP implausible low', when: s => s.engineOn && s.rpm > 1200 && s.mapKpa < 18 },
    { id:'o2',    sev:'warn', code:'P0133', txt: 'O2 sensor slow switching', when: s => s.engineOn && s.o2SwitchHz < 1.2 },
    { id:'egt',   sev:'bad',  code:'P054E', txt: 'EGT over temperature', when: s => s.egtC > 780 },
    { id:'wat',   sev:'bad',  code:'P0217', txt: 'Coolant over temperature', when: s => s.coolantC > 105 },
    { id:'wat',   sev:'warn', code:'P0128', txt: 'Thermostat stuck open', when: s => s.engineOn && s.coolantC < 55 },
    { id:'iat',   sev:'warn', code:'P0113', txt: 'Intake air over heated', when: s => s.intakeC > 55 },
    { id:'batt',  sev:'warn', code:'P0562', txt: 'Battery state of charge low', when: s => s.volt < 12.2 },
    { id:'chg',   sev:'bad',  code:'P0563', txt: 'Alternator overvoltage', when: s => s.volt > 15.4 },
    { id:'cool',  sev:'warn', code:'P0128', txt: 'Cooling fan not commanded', when: s => s.coolantC > 94 && s.fanDutyPct < 50 },
    { id:'evap',  sev:'warn', code:'P0442', txt: 'EVAP small leak detected', when: s => s.evapLeakPct > 1.2 },
    { id:'evap',  sev:'info', code:'P0000', txt: s => `${s.readyCount}/8 monitors ready`, when: s => s.readyCount < 8 },
    { id:'hvac',  sev:'info', code:'',      txt: s => `Cabin ${s.cabinC}°C — IAT ${s.intakeC.toFixed(0)}°C`, when: () => true },
    { id:'brk',   sev:'warn', code:'C0035', txt: 'Brake pressure imbalance', when: s => s.brakePct > 90 },
    { id:'brk',   sev:'warn', code:'',      txt: 'Low tyre pressure', when: s => s.tirePsi < 30.5 },
    { id:'abs',   sev:'bad',  code:'C0040', txt: 'ABS disabled by scan tool', when: s => !s.absEnabled },
    { id:'abs',   sev:'info', code:'',      txt: s => `ABS modulating — ${s.absPressureBar} bar`, when: s => s.absActive },
    { id:'airbag',sev:'bad',  code:'B1318', txt: 'SRS driver circuit fault', when: s => s.airbagFaults > 0 },
    { id:'eps',   sev:'warn', code:'C0055', txt: 'EPS assist high current', when: s => s.epsTorqueNm > 30 },
    { id:'light', sev:'warn', code:'',      txt: 'Headlights off above 30 km/h', when: s => s.speedKmh > 30 && !s.lightsOn },
    { id:'tpms',  sev:'bad',  code:'C2299', txt: 'Low tyre pressure', when: s => s.tpmsLow },
    { id:'bcm',   sev:'bad',  code:'U0140', txt: 'BCM lost communication', when: s => s.bcmFaults > 0 },
    { id:'susp',  sev:'warn', code:'C0135', txt: 'Ride height out of spec', when: s => s.rideHeightMm < 126 },
    { id:'tbo',   sev:'bad',  code:'P0299', txt: 'Turbine overspeed / overboost', when: s => s.boostKpa > 90 },
    { id:'tbo',   sev:'warn', code:'P0298', txt: 'Wastegate stuck', when: s => s.boostKpa > 60 && s.wastegatePct === 0 },
    { id:'cat',   sev:'bad',  code:'P0420', txt: 'Catalyst efficiency low', when: s => s.catTempC > 820 },
    { id:'trn',   sev:'warn', code:'P0715', txt: 'Torque converter slip', when: s => s.speedKmh > 25 && s.tcSlipPct > 40 },
    { id:'trn',   sev:'bad',  code:'P0218', txt: 'Transmission over temperature', when: s => s.transTempC > 118 },
    { id:'drv',   sev:'info', code:'',      txt: s => `Service interval — ${Math.round(s.odoKm).toLocaleString()} km`, when: s => s.odoKm % 10000 < 500 },
    { id:'diag',  sev:'info', code:'',      txt: s => (s.engineOn ? 'OBD ready — no generic DTC' : 'No comms — key off'), when: () => true },
  ];

  function diagnose() {
    const s = BF.sim.snapshot();
    const out = [];
    for (const r of FAULT_RULES) {
      let hit = false;
      try { hit = r.when(s); } catch (e) { hit = false; }
      if (!hit) continue;
      out.push({ id: r.id, sev: r.sev || 'warn', code: r.code, txt: typeof r.txt === 'function' ? r.txt(s) : r.txt });
    }
    /* keep the worst finding per part */
    const rank = { bad: 0, warn: 1, info: 2 };
    const best = new Map();
    for (const f of out) {
      const cur = best.get(f.id);
      if (!cur || rank[f.sev] < rank[cur.sev]) best.set(f.id, f);
    }
    return [...best.values()];
  }

  BF.sim = {
    state: S,
    get(name) { return S[name]; },
    snapshot() {
      derive();
      return { rpm: +S.rpm.toFixed(0), speedKmh: +S.speedKmh.toFixed(1), gear: S.gear,
        coolantC: +S.coolantC.toFixed(1), intakeC: +S.intakeC.toFixed(1),
        throttlePct: +S.throttlePct.toFixed(1), loadPct: +S.loadPct.toFixed(1),
        stft1: +S.stft1.toFixed(2), ltft1: +S.ltft1.toFixed(2),
        o2up: +S.o2up.toFixed(3), o2dn: +S.o2dn.toFixed(3),
        mapKpa: +S.mapKpa.toFixed(1), volt: +S.volt.toFixed(2),
        fuelLevelPct: +S.fuelLevelPct.toFixed(1), odoKm: +S.odoKm.toFixed(1),
        engineOn: S.engineOn, mode: S.mode,
        /* derived channels */
        mafGs: S.mafGs, tpsPct: S.tpsPct,
        injPulseMs: S.injPulseMs, injDutyPct: S.injDutyPct, injOn: S.injOn,
        fuelFlowLs: S.fuelFlowLs, fuelPressKpa: S.fuelPressKpa,
        coilDwellMs: S.coilDwellMs, sparkAdvDeg: S.sparkAdvDeg,
        knockRetard: S.knockRetard, misfireCount: S.misfireCount,
        ckpRpm: S.ckpRpm, cmpSync: S.cmpSync, o2SwitchHz: S.o2SwitchHz,
        egtC: S.egtC, catTempC: S.catTempC,
        boostKpa: S.boostKpa, turbineRpm: S.turbineRpm, wastegatePct: S.wastegatePct,
        tcSlipPct: S.tcSlipPct, transTempC: S.transTempC,
        brakePct: S.brakePct, tirePsi: S.tirePsi, tireTempC: S.tireTempC, cabinC: S.cabinC,
        fanDutyPct: S.fanDutyPct, evapLeakPct: S.evapLeakPct,
        readyCount: S.readyCount, fuelTrimAvg: S.fuelTrimAvg,
        distanceKm: +S.distanceKm.toFixed(2),
        /* safety & comfort */
        absEnabled: S.absEnabled, absActive: S.absActive, absPressureBar: S.absPressureBar,
        airbagArmed: S.airbagArmed, airbagFaults: S.airbagFaults,
        epsTorqueNm: S.epsTorqueNm, steerAngleDeg: S.steerAngleDeg,
        lightsOn: S.lightsOn, highBeam: S.highBeam,
        tpmsPsi: S.tpmsPsi, tpmsLow: S.tpmsLow,
        doorsLocked: S.doorsLocked, bcmFaults: S.bcmFaults,
        rideMode: S.rideMode, rideHeightMm: S.rideHeightMm, rideLevel: S.rideLevel };
    },
    engine(on) { S.engineOn = !!on; },
    diagnose,
    // manual drive mode — 'auto' releases to random cycling
    mode(m) {
      if (!m || m === 'auto') { S.holdMode = false; return S.mode; }
      S.mode = m; S.modeT = 0; S.holdMode = true; return S.mode;
    },
    // external override — e.g. Live Data stream writes its values here
    force(obj) { Object.assign(S, obj); },
    reset() {
      S.odoKm = 84500; S.distanceKm = 0; S.fuelLevelPct = 62; S.holdMode = false;
      S.misfireCount = 0; S.knockRetard = 0; S.egtC = 40; S.catTempC = 40;
      S.transTempC = 40; S.readyCount = 0; S.cabinC = 21; S.tirePsi = 32;
      derive();
    },
  };

  // start ticker lazily (only once)
  if (!BF._simTimer) {
    BF._simTimer = setInterval(tick, 400);
    if (window.BFApp && BFApp.timers) BFApp.timers.push(BF._simTimer);
  }
})();
