/* ============ Dashboard ============ */
function page_dashboard(root) {
  const hist = getHistory();
  const tunes = BF.store.get('tunes', []);

  // welcome banner
  const banner = el('div', 'card mb');
  banner.style.background = 'linear-gradient(135deg, rgba(255,107,26,.15), rgba(255,179,71,.05))';
  banner.innerHTML = `
    <div class="flex between center wrap gap8">
      <div>
        <div style="font-size:22px;font-weight:700;color:var(--accent)">${t('dash.welcome')}</div>
        <div class="muted mt">${t('dash.subtitle')}</div>
      </div>
      <button class="btn sm no-print" id="dashPrint">🖨 ${t('common.print')}</button>
    </div>`;
  root.appendChild(banner);
  banner.querySelector('#dashPrint').onclick = () => window.print();

  // stats
  const stats = el('div', 'grid cols-4 mb');
  const makes = new Set(VEHICLE_DB.vehicles.map(v => v.make));
  const statData = [
    [VEHICLE_DB.vehicles.length, 'dash.stat.vehicles', '🚗'],
    [makes.size + '+', 'dash.stat.ecuTypes', '🔧'],
    [tunes.length, 'dash.stat.tunes', '🎯'],
    [hist.length, 'dash.stat.scans', '📊'],
  ];
  statData.forEach(([n, k, ico]) => {
    const c = el('div', 'card stat-card hoverable');
    c.innerHTML = `<div style="font-size:20px;margin-bottom:4px">${ico}</div><div class="num">${n}</div><div class="lbl">${t(k)}</div>`;
    stats.appendChild(c);
  });
  root.appendChild(stats);

  /* attention strip — active faults, overdue service & quick links */
  const dtcHist = BF.store.get('dtcHistory', []);
  const activeCodes = dtcHist.length ? (dtcHist[0].codes || []).length : 0;
  const recCount = BF.store.get('recordings', []).length;
  // overdue maintenance count (reuse SERVICE_ITEMS from service.js)
  let overdueN = 0;
  try {
    const odo = +BF.store.get('odometer', BF.sim?.state?.odoKm || 0) || 0;
    const recs = BF.store.get('serviceRecords', {});
    const v = BF.vehicle(); const vk = v ? (v.vin || v.id || (v.make + v.model)) : 'default';
    (typeof SERVICE_ITEMS !== 'undefined' ? SERVICE_ITEMS : []).forEach(it => {
      const rec = recs[vk]?.[it.id];
      if (rec) {
        const kmSince = odo - (rec.km || 0);
        const moSince = rec.date ? (Date.now() - new Date(rec.date).getTime()) / 2629800000 : 0;
        if (kmSince >= it.km || moSince >= it.mo) overdueN++;
      }
    });
  } catch (e) {}
  if (activeCodes || recCount || overdueN) {
    const att = el('div', 'flex gap8 wrap mb');
    if (activeCodes) {
      const b = el('button', 'btn sm', `⚠️ ${activeCodes} ${t('dash.activeFaults')} →`);
      b.style.borderColor = 'var(--red)'; b.style.color = 'var(--red)';
      b.onclick = () => location.hash = '#/faults';
      att.appendChild(b);
    }
    if (overdueN) {
      const b = el('button', 'btn sm', `🔧 ${overdueN} ${t('dash.overdueSvc')} →`);
      b.style.borderColor = 'var(--yellow)'; b.style.color = 'var(--yellow)';
      b.onclick = () => location.hash = '#/service';
      att.appendChild(b);
    }
    if (recCount) {
      const b = el('button', 'btn sm', `📼 ${recCount} ${t('dash.recordings')} →`);
      b.onclick = () => location.hash = '#/logger';
      att.appendChild(b);
    }
    root.appendChild(att);
  }

  // vehicle health score — composite of faults, overdue service, electricals
  try {
    const s = BF.sim?.snapshot ? BF.sim.snapshot() : null;
    let score = 100;
    score -= Math.min(40, activeCodes * 8);
    score -= Math.min(30, overdueN * 6);
    if (s) {
      if (s.volt && s.volt < 12.0) score -= 15;
      if (s.coolantC && s.coolantC > 105) score -= 15;
      if (s.stft1 && Math.abs(s.stft1) > 15) score -= 10;
      if (s.engineOn && s.rpm < 500 && s.speedKmh > 5) score -= 10;
    }
    score = Math.max(0, Math.min(100, Math.round(score)));
    const hc = el('div', 'card mb');
    const col = score >= 85 ? 'var(--green)' : score >= 60 ? 'var(--yellow)' : 'var(--red)';
    hc.innerHTML = `<div class="flex between center">
      <div><b style="font-size:14px">${t('dash.healthScore')}</b>
      <div class="muted" style="font-size:11px">${t('dash.healthHint')}</div></div>
      <div style="font-size:34px;font-weight:800;color:${col}">${score}<span style="font-size:14px">%</span></div></div>
      <div style="height:8px;background:var(--panel2);border-radius:4px;margin-top:10px;overflow:hidden">
      <div style="height:100%;width:${score}%;background:${col};transition:width .5s"></div></div>`;
    root.appendChild(hc);
  } catch (e) {}

  // live simulated vehicle widget — animated cockpit
  if (BF.sim) {
    const simCard = card(t('dash.liveSim'), '📡');

    // --- animated SVG stage: car + speed lines + exhaust ---
    const stage = el('div', 'sim-stage mb');
    stage.innerHTML = `<svg viewBox="0 0 360 150" class="sim-svg">
      <defs>
        <linearGradient id="simBody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#46586e"/><stop offset="1" stop-color="#26313f"/>
        </linearGradient>
        <linearGradient id="simGlass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#9fd4ff" stop-opacity=".55"/><stop offset="1" stop-color="#2c5d86" stop-opacity=".35"/>
        </linearGradient>
      </defs>
      <line x1="8" y1="139" x2="352" y2="139" stroke="var(--border)" stroke-width="2" stroke-linecap="round"/>
      <g id="simSpeedLines" opacity="0">
        <line class="speed-line"    x1="318" y1="30"  x2="352" y2="30"/>
        <line class="speed-line"    x1="330" y1="52"  x2="352" y2="52" style="animation-delay:-.3s"/>
        <line class="speed-line"    x1="322" y1="74"  x2="352" y2="74" style="animation-delay:-.6s"/>
        <line class="speed-line"    x1="334" y1="96"  x2="352" y2="96" style="animation-delay:-.15s"/>
        <line class="speed-line"    x1="326" y1="116" x2="352" y2="116" style="animation-delay:-.45s"/>
      </g>
      <g id="simCar" class="car-bob">
        <g id="simExhaust" opacity="0">
          <circle class="exhaust-puff" cx="46" cy="112" r="4"/>
          <circle class="exhaust-puff" cx="46" cy="112" r="4" style="animation-delay:-.55s"/>
          <circle class="exhaust-puff" cx="46" cy="112" r="4" style="animation-delay:-1.05s"/>
        </g>
        <rect x="47" y="109" width="11" height="7" rx="3" fill="#39434f" stroke="var(--border)"/>
        <path d="M52 92 L52 114 L316 114 L316 96 Q316 90 310 88 L272 74 Q266 72 262 78 L246 92 L120 94 L104 78 Q100 74 94 78 L64 90 Q52 94 52 92 Z"
              fill="url(#simBody)" stroke="var(--border)" stroke-width="1.5"/>
        <path d="M116 90 L128 62 Q130 58 138 57 L212 57 Q224 58 234 66 L258 86 Q262 90 258 90 Z"
              fill="url(#simGlass)" stroke="var(--border)" stroke-width="1"/>
        <line x1="176" y1="58" x2="176" y2="89" stroke="var(--border)" stroke-width="2"/>
        <line x1="52" y1="100" x2="316" y2="100" stroke="rgba(255,255,255,.08)"/>
        <rect x="296" y="92" width="16" height="7" rx="3" fill="#ffe9a8" opacity=".9"/>
        <rect x="50" y="92" width="8" height="6" rx="2" fill="#ff5a4e" opacity=".85"/>
        <rect x="140" y="103" width="18" height="4" rx="2" fill="rgba(255,255,255,.14)"/>
        <g id="simWheelR">
          <circle cx="105" cy="118" r="19" fill="#141a22" stroke="var(--border)" stroke-width="2"/>
          <circle cx="105" cy="118" r="8" fill="#2a3442" stroke="var(--border)"/>
          <g stroke="#8fa3bd" stroke-width="2.4" stroke-linecap="round">
            <line x1="105" y1="102" x2="105" y2="134"/><line x1="89" y1="118" x2="121" y2="118"/>
            <line x1="94" y1="107" x2="116" y2="129"/><line x1="116" y1="107" x2="94" y2="129"/>
          </g><circle cx="105" cy="118" r="3" fill="var(--accent)"/>
        </g>
        <g id="simWheelF">
          <circle cx="275" cy="118" r="19" fill="#141a22" stroke="var(--border)" stroke-width="2"/>
          <circle cx="275" cy="118" r="8" fill="#2a3442" stroke="var(--border)"/>
          <g stroke="#8fa3bd" stroke-width="2.4" stroke-linecap="round">
            <line x1="275" y1="102" x2="275" y2="134"/><line x1="259" y1="118" x2="291" y2="118"/>
            <line x1="264" y1="107" x2="286" y2="129"/><line x1="286" y1="107" x2="264" y2="129"/>
          </g><circle cx="275" cy="118" r="3" fill="var(--accent)"/>
        </g>
        <ellipse id="simGlow" cx="150" cy="86" rx="26" ry="7" fill="var(--accent)" opacity="0"/>
      </g>
    </svg>`;
    simCard.appendChild(stage);

    // --- cockpit row: RPM gauge + stat cells ---
    const cockpit = el('div', 'sim-cockpit');
    const gauge = el('div', 'sim-gauge');
    gauge.innerHTML = `<svg viewBox="0 0 160 96" class="rpm-gauge">
      <path d="M22 82 A58 58 0 0 1 138 82" fill="none" stroke="var(--bg3)" stroke-width="10" stroke-linecap="round"/>
      <path id="simRpmArc" d="M22 82 A58 58 0 0 1 138 82" fill="none" stroke="var(--accent)" stroke-width="10"
            stroke-linecap="round" pathLength="100" stroke-dasharray="0 100"/>
      <g id="simNeedle" style="transform-origin:80px 82px">
        <line x1="80" y1="82" x2="80" y2="32" stroke="#ff5a4e" stroke-width="2.5" stroke-linecap="round"/>
      </g>
      <circle cx="80" cy="82" r="6" fill="var(--bg3)" stroke="var(--border)"/>
      ${[0,1,2,3,4,5,6,7].map(i => {
        const a = (180 + i * 180 / 7) * Math.PI / 180;
        const x1 = 80 + 50 * Math.cos(a), y1 = 82 + 50 * Math.sin(a);
        const x2 = 80 + 44 * Math.cos(a), y2 = 82 + 44 * Math.sin(a);
        return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="var(--muted)" stroke-width="1.5"/>`;
      }).join('')}
      ${[0,2,4,6].map(i => {
        const a = (180 + i * 180 / 7) * Math.PI / 180;
        const x = 80 + 34 * Math.cos(a), y = 82 + 34 * Math.sin(a);
        return `<text x="${x.toFixed(1)}" y="${(y + 3).toFixed(1)}" font-size="8" fill="var(--muted)" text-anchor="middle">${i * 2}k</text>`;
      }).join('')}
      <text x="80" y="94" font-size="8" fill="var(--muted)" text-anchor="middle">RPM</text>
    </svg>`;
    cockpit.appendChild(gauge);
    const simBody = el('div', 'sim-cells'); simBody.id = 'simCells';
    cockpit.appendChild(simBody);
    simCard.appendChild(cockpit);

    const engBtn = el('button', 'btn sm', '🔑');
    engBtn.style.marginTop = '8px';
    engBtn.onclick = () => {
      const on = !BF.sim.get('engineOn');
      BF.sim.engine(on);
      engBtn.textContent = on ? '🛑 ' + t('dash.engineOff') : '🔑 ' + t('dash.engineOn');
      toast(on ? t('dash.engineStarted') : t('dash.engineStopped'));
    };
    engBtn.textContent = BF.sim.get('engineOn') ? '🛑 ' + t('dash.engineOff') : '🔑 ' + t('dash.engineOn');
    const rstBtn = el('button', 'btn sm', '↺ ' + t('dash.simReset'));
    rstBtn.style.marginTop = '8px'; rstBtn.style.marginInlineStart = '6px';
    rstBtn.onclick = () => { BF.sim.reset(); BF.sim.engine(true); toast(t('dash.simResetDone')); };
    simCard.appendChild(engBtn); simCard.appendChild(rstBtn);
    root.appendChild(simCard);

    // animation handles
    const carG = stage.querySelector('#simCar'), wr = stage.querySelector('#simWheelR'),
          wf = stage.querySelector('#simWheelF'), lines = stage.querySelector('#simSpeedLines'),
          exhaust = stage.querySelector('#simExhaust'), glow = stage.querySelector('#simGlow'),
          needle = gauge.querySelector('#simNeedle'), rpmArc = gauge.querySelector('#simRpmArc'),
          puffs = stage.querySelectorAll('.exhaust-puff');
    let wheelA = 0, lastT = performance.now(), prevFuel = null, prevOdo = null, econ = null, tick = 0;

    function updCells(s) {
      const cells = [
        [BF.speedUnit(), BF.speed(s.speedKmh).toString()],
        ['V', s.volt.toFixed(2)],
        [BF.tempUnit(), BF.temp(s.coolantC).toString()],
        [t('svc.odometer').split(' ')[0], Math.round(s.odoKm).toLocaleString()],
        [BF.isImperial() ? 'MPG' : 'L/100km', econ != null ? (BF.isImperial() ? (235.21 / econ).toFixed(1) : econ.toFixed(1)) : '—'],
        ['Thr', s.throttlePct.toFixed(0) + '%'],
        ['Mode', s.mode],
      ];
      simBody.innerHTML = `<div class="grid" style="grid-template-columns:repeat(4,1fr);gap:8px">` +
        cells.map(([k, v]) => `<div style="text-align:center;padding:8px 4px;background:var(--bg3);border:1px solid var(--border);border-radius:8px"><div class="muted" style="font-size:9.5px">${k}</div><b class="mono" style="font-size:14px">${v}</b></div>`).join('') +
        `</div><div class="muted" style="font-size:10px;margin-top:6px;text-align:center">${t('dash.simNote')}</div>`;
    }

    function upd() {
      if (!carG.isConnected) { clearInterval(iv); return; }
      const s = BF.sim.snapshot();
      const now = performance.now(), dt = Math.min(0.25, (now - lastT) / 1000); lastT = now;
      // wheels spin with speed (~2 rev/s at 100 km/h)
      wheelA += s.speedKmh * 7 * dt;
      const rot = `rotate(${wheelA.toFixed(1)} `;
      wr.setAttribute('transform', rot + '105 118)');
      wf.setAttribute('transform', rot + '275 118)');
      // body bob + vibration ∝ rpm
      const vib = s.engineOn ? (1 + (s.rpm / 7000) * 2.2) : 0;
      carG.setAttribute('transform', `translate(0 ${(Math.sin(now / 85) * vib).toFixed(2)})`);
      // speed lines
      lines.setAttribute('opacity', Math.max(0, Math.min(1, (s.speedKmh - 8) / 110)).toFixed(2));
      // exhaust
      exhaust.setAttribute('opacity', s.engineOn ? '1' : '0');
      const rate = 1500 - (s.rpm / 7000) * 900;
      puffs.forEach(p => p.style.animationDuration = rate.toFixed(0) + 'ms');
      // engine glow ∝ load/rpm
      glow.setAttribute('opacity', (s.engineOn ? Math.min(.75, (s.rpm / 7000) * .9 + s.throttlePct / 400) : 0).toFixed(2));
      // RPM gauge
      const pct = Math.max(0, Math.min(1, s.rpm / 7000));
      rpmArc.setAttribute('stroke-dasharray', `${(pct * 100).toFixed(1)} 100`);
      rpmArc.setAttribute('stroke', s.rpm > 6200 ? 'var(--red)' : 'var(--accent)');
      needle.setAttribute('transform', `rotate(${(pct * 180 - 90).toFixed(1)}deg)`);
      // economy + cells @ ~2Hz
      if (++tick % 5 === 0) {
        if (prevFuel != null && s.speedKmh > 5) {
          const dDist = s.odoKm - prevOdo, dFuel = prevFuel - s.fuelLevelPct;
          if (dDist > 0.005 && dFuel > 0) econ = (dFuel / 100 * 55) / dDist * 100;
        }
        prevFuel = s.fuelLevelPct; prevOdo = s.odoKm;
        updCells(s);
      }
    }
    updCells(BF.sim.snapshot());
    const iv = setInterval(upd, 100);
    if (window.BFApp && BFApp.timers) BFApp.timers.push(iv);
  }

  // vehicle health score — computed live from faults, voltage, fuel trims, coolant
  if (BF.sim) {
    const hc = card(t('dash.health'), '❤️');
    const hb = el('div', 'flex gap16 wrap center'); hb.style.alignItems = 'center';
    hc.appendChild(hb);
    root.appendChild(hc);

    const R = 52, CIRC = 2 * Math.PI * R;
    hb.innerHTML = `
      <svg width="130" height="130" viewBox="0 0 130 130" style="flex:0 0 130px">
        <circle cx="65" cy="65" r="${R}" fill="none" stroke="var(--bg3)" stroke-width="11"/>
        <circle id="vhArc" cx="65" cy="65" r="${R}" fill="none" stroke="var(--green)" stroke-width="11"
          stroke-linecap="round" stroke-dasharray="0 ${CIRC}" transform="rotate(-90 65 65)"
          style="transition:stroke-dasharray .6s, stroke .4s"/>
        <text id="vhNum" x="65" y="61" text-anchor="middle" font-size="26" font-weight="700" fill="var(--text)">—</text>
        <text x="65" y="80" text-anchor="middle" font-size="9" fill="var(--muted)">${t('dash.healthScore')}</text>
      </svg>
      <div id="vhBars" style="flex:1;min-width:220px"></div>`;

    function healthTick() {
      const svg = document.getElementById('vhArc');
      if (!svg || !svg.isConnected) { clearInterval(hv); return; }
      const s = BF.sim.snapshot();
      const codes = codeStatsAll();
      const active = codes.filter(c => c.active).length;
      const pending = codes.filter(c => !c.active && c.lastMode === '07 Pending').length;
      // subscores 0-100
      const faultS  = Math.max(0, 100 - active * 30 - pending * 8);
      const voltS   = (s.volt >= 13.5 && s.volt <= 14.7) ? 100 : s.volt >= 12.4 ? 70 : s.volt >= 11.5 ? 40 : 15;
      const ftS     = Math.max(0, 100 - Math.abs(s.stft1) * 3 - Math.abs(s.ltft1) * 2);
      const coolS   = s.coolantC >= 80 && s.coolantC <= 105 ? 100 : s.coolantC > 105 ? 60 : s.coolantC > 60 ? 80 : 50;
      const score   = Math.round(faultS * .4 + voltS * .2 + ftS * .2 + coolS * .2);
      const col = score >= 85 ? 'var(--green)' : score >= 65 ? 'var(--yellow)' : 'var(--red)';
      svg.setAttribute('stroke-dasharray', `${(score / 100 * CIRC).toFixed(1)} ${CIRC}`);
      svg.setAttribute('stroke', col);
      const num = document.getElementById('vhNum');
      if (num) { num.textContent = score; num.setAttribute('fill', col); }
      const bars = document.getElementById('vhBars');
      if (bars) bars.innerHTML = [
        [t('dash.hFaults'), faultS], [t('dash.hVoltage'), voltS],
        [t('dash.hFuelTrim'), ftS], [t('dash.hCoolant'), coolS],
      ].map(([k, v]) => `<div class="flex between" style="font-size:11px;margin:3px 0">
          <span class="muted">${k}</span>
          <span class="flex gap8" style="align-items:center;min-width:120px">
            <span class="progress" style="flex:1;height:6px"><span style="display:block;height:100%;width:${v}%;background:${v>=85?'var(--green)':v>=60?'var(--yellow)':'var(--red)'};border-radius:3px"></span></span>
            <b class="mono" style="width:26px;text-align:end">${v}</b></span></div>`).join('');
    }
    function codeStatsAll() {
      const map = {};
      (BF.store.get('dtcHistory', [])).forEach(snap => (snap.codes || []).forEach(c => {
        (map[c.code] = map[c.code] || { code: c.code, count: 0, lastMode: c.mode, snaps: [] });
        map[c.code].count++; map[c.code].lastMode = c.mode; map[c.code].snaps.push(snap.ts);
      }));
      const latest = (BF.store.get('dtcHistory', [])[0] || {}).ts || 0;
      return Object.values(map).map(e => ({ ...e, active: e.snaps.includes(latest) }));
    }
    healthTick();
    const hv = setInterval(healthTick, 2000);
    if (window.BFApp && BFApp.timers) BFApp.timers.push(hv);
  }

  // quick access + activity
  const wrap = el('div', 'grid cols-2');

  // quick access — personalized: most-used pages first
  const qa = card(t('dash.frequentlyUsed'), '⚡');
  const pageUsage = BF.store.get('pageUsage', {});
  const topUsed = Object.entries(pageUsage).sort((a, b) => b[1] - a[1]).map(([id]) => id);
  let qaPages = topUsed.map(id => PAGES.find(p => p.id === id)).filter(Boolean).slice(0, 8);
  if (qaPages.length < 6) {
    const extra = PAGES.filter(p => p.group === 'main' || (p.group === 'diag' && !qaPages.includes(p)));
    qaPages = [...qaPages, ...extra].slice(0, 12);
  }
  const grid = el('div', 'grid cols-4 gap8');
  qaPages.forEach(p => {
    const b = el('button', 'btn');
    b.style.flexDirection = 'column'; b.style.padding = '12px 8px'; b.style.gap = '6px'; b.style.fontSize = '11.5px';
    b.innerHTML = `<span style="font-size:20px">${p.ico}</span><span data-i18n="${p.key}"></span>`;
    b.onclick = () => location.hash = '#/' + p.id;
    grid.appendChild(b);
  });
  qa.appendChild(grid);
  const allBtn = el('button', 'btn ghost sm mt8', `🧭 ${t('dash.allPages')} →`);
  allBtn.onclick = () => { if (window.BFApp) BFApp.showPalette(); };
  qa.appendChild(allBtn);
  wrap.appendChild(qa);

  // recent activity
  const act = card(t('dash.recentActivity'), '🕘');
  if (!hist.length) {
    act.appendChild(el('div', 'muted', t('dash.noActivity')));
  } else {
    const tb = table(
      [t('common.type'), t('common.time')],
      hist.slice(0, 10).map(h => [
        `<span class="badge blue">${esc(t('hist.' + h.type) || h.type)}</span>`,
        `<span class="badge green">${new Date(h.time).toLocaleString()}</span>`
      ])
    );
    act.appendChild(tb);
  }
  wrap.appendChild(act);
  root.appendChild(wrap);

  // 7-day activity chart
  const act7 = card(t('dash.weekActivity'), '📊');
  const counts = {};
  for (let i = 6; i >= 0; i--) {
    const d = new Date(Date.now() - i * 86400000).toISOString().slice(0, 10);
    counts[d] = 0;
  }
  hist.forEach(h => {
    const d = h.time.slice(0, 10);
    if (counts[d] !== undefined) counts[d]++;
  });
  const labels = Object.keys(counts).map(d => {
    const diff = Math.round((new Date().toISOString().slice(0,10) > d ?
      (new Date(new Date().toISOString().slice(0,10)) - new Date(d)) / 86400000 : 0));
    return diff === 0 ? t('common.today') : diff === 1 ? t('common.yesterday') : d.slice(5);
  });
  const vals = Object.values(counts);
  const cv = el('canvas'); cv.style.width = '100%'; cv.style.height = '160px'; cv.id = 'weekChart';
  act7.appendChild(cv);
  root.appendChild(act7);
  requestAnimationFrame(() => {
    const c = document.getElementById('weekChart');
    if (c) barChart(c, labels, vals, { color: '#ff6b1a', color2: '#ffb347' });
  });

  // page usage stats
  const usage = BF.store.get('pageUsage', {});
  const usageEntries = Object.entries(usage).sort((a, b) => b[1] - a[1]).slice(0, 8);
  if (usageEntries.length) {
    const uc = card(t('dash.topPages'), '📈');
    uc.appendChild(table(
      [t('common.type'), t('dash.visits')],
      usageEntries.map(([pg, n]) => {
        const p = PAGES.find(x => x.id === pg);
        return [`<span>${p ? p.ico : '📄'} ${p ? t(p.key) : esc(pg)}</span>`,
                `<b class="mono">${n}</b>`];
      })
    ));
    root.appendChild(uc);
  }

  // safety recalls widget (cached NHTSA data matching current vehicle)
  const veh0 = BF.vehicle && BF.vehicle();
  if (veh0) {
    const cc = BF.store.get('recallsCache', {});
    const want = [veh0.make, veh0.model, veh0.year || veh0.years].filter(Boolean).map(x => String(x).toLowerCase());
    let rcHit = null;
    for (const k of Object.keys(cc)) {
      const parts = k.split('|');
      if (want.length >= 2 && want.every(w => parts.join('|').includes(w))) { rcHit = cc[k]; break; }
    }
    if (rcHit && rcHit.results && rcHit.results.length) {
      const rc = card(t('dash.recalls'), '🚨');
      rc.style.borderColor = 'var(--red, #e5484d)';
      let inner = `<div style="font-size:13px"><b>${rcHit.results.length} ${esc(t('dash.recallsFound'))}</b>
        <span class="muted"> — ${esc(rcHit.meta || '')}</span></div>`;
      // complaints safety stats for the same vehicle
      const cp = BF.store.get('complaintsCache', {});
      for (const k of Object.keys(cp)) {
        const parts = k.split('|').slice(1);
        if (want.length >= 2 && want.every(w => parts.join('|').includes(w))) {
          const items = cp[k].results || [];
          const fires = items.filter(r => r.fire === true || r.Fire === 'Yes').length;
          const crashes = items.filter(r => r.crash === true || r.Crash === 'Yes').length;
          const injuries = items.reduce((s, r) => s + (+r.numberOfInjuries || +r.Injury || 0), 0);
          const deaths = items.reduce((s, r) => s + (+r.numberOfDeaths || +r.Death || 0), 0);
          inner += `<div class="mt flex gap8 wrap" style="font-size:11.5px">
            <span class="badge ${fires ? 'red' : 'green'}">🔥${fires}</span>
            <span class="badge ${crashes ? 'red' : 'green'}">💥${crashes}</span>
            <span class="badge ${injuries ? 'orange' : 'green'}">🤕${injuries}</span>
            <span class="badge ${deaths ? 'red' : 'green'}">💀${deaths}</span>
            <span class="muted">${items.length} ${t('rc.complaints').toLowerCase()}</span></div>`;
          break;
        }
      }
      inner += `<div class="mt"><a href="#/recalls" style="font-size:12px">${t('dash.recallsOpen')} →</a></div>`;
      rc.innerHTML = inner;
      root.appendChild(rc);
    }
  }

  // safety tip
  const tip = card(t('dash.tip.title'), '🛡️');
  tip.innerHTML += `<div class="muted">${t('dash.tip.body')}</div>`;
  tip.className = 'card mt';
  tip.style.borderColor = 'var(--yellow)';
  root.appendChild(tip);
}
