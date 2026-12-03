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
  };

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

  BF.sim = {
    state: S,
    get(name) { return S[name]; },
    snapshot() {
      return { rpm: +S.rpm.toFixed(0), speedKmh: +S.speedKmh.toFixed(1), gear: S.gear,
        coolantC: +S.coolantC.toFixed(1), intakeC: +S.intakeC.toFixed(1),
        throttlePct: +S.throttlePct.toFixed(1), loadPct: +S.loadPct.toFixed(1),
        stft1: +S.stft1.toFixed(2), ltft1: +S.ltft1.toFixed(2),
        o2up: +S.o2up.toFixed(3), o2dn: +S.o2dn.toFixed(3),
        mapKpa: +S.mapKpa.toFixed(1), volt: +S.volt.toFixed(2),
        fuelLevelPct: +S.fuelLevelPct.toFixed(1), odoKm: +S.odoKm.toFixed(1),
        engineOn: S.engineOn, mode: S.mode };
    },
    engine(on) { S.engineOn = !!on; },
    // manual drive mode — 'auto' releases to random cycling
    mode(m) {
      if (!m || m === 'auto') { S.holdMode = false; return S.mode; }
      S.mode = m; S.modeT = 0; S.holdMode = true; return S.mode;
    },
    // external override — e.g. Live Data stream writes its values here
    force(obj) { Object.assign(S, obj); },
    reset() { S.odoKm = 84500; S.distanceKm = 0; S.fuelLevelPct = 62; S.holdMode = false; },
  };

  // start ticker lazily (only once)
  if (!BF._simTimer) {
    BF._simTimer = setInterval(tick, 400);
    if (window.BFApp && BFApp.timers) BFApp.timers.push(BF._simTimer);
  }
})();
