/* ============ Dashboard ============ */
/* live vehicle parts map — labels (merged into I18N at load) */
Object.assign(I18N.en, {
  'sim.gPow':'Powertrain','sim.gFuel':'Fuel & ignition','sim.gSens':'Sensors','sim.gSys':'Vehicle systems',
  'sim.pEng':'Engine','sim.pEcu':'ECU','sim.pTrn':'Transmission','sim.pTbo':'Turbo / boost',
  'sim.pCat':'Catalyst','sim.pDrv':'Drivetrain',
  'sim.pFuel':'Fuel system','sim.pInj':'Injectors','sim.pCoil':'Ignition coils','sim.pThr':'Throttle body',
  'sim.pMaf':'Air flow / MAF','sim.pExh':'Exhaust gas',
  'sim.pCkp':'CKP / CMP','sim.pMap':'MAP / TPS','sim.pO2':'O2 sensors','sim.pEgt':'EGT sensor',
  'sim.pWat':'Water temp','sim.pIat':'Air temp',
  'sim.pBatt':'Battery','sim.pChg':'Charging','sim.pCool':'Cooling','sim.pEvap':'EVAP / emissions',
  'sim.pHvac':'Climate','sim.pBrk':'Brakes & tyres','sim.pDiag':'Diagnostics',
  'sim.partsHint':'Live vehicle parts — click a part to open its page'});
Object.assign(I18N.ar, {
  'sim.gPow':'مجموعة القوة','sim.gFuel':'الوقود والإشعال','sim.gSens':'الحساسات','sim.gSys':'أنظمة المركبة',
  'sim.pEng':'المحرك','sim.pEcu':'وحدة التحكم','sim.pTrn':'ناقل الحركة','sim.pTbo':'التوربو / ضغط',
  'sim.pCat':'المفسد','sim.pDrv':'منظومة الدفع',
  'sim.pFuel':'نظام الوقود','sim.pInj':'البخاخات','sim.pCoil':'كويلات الإشعال','sim.pThr':'جسم الخانق',
  'sim.pMaf':'تدفق الهواء','sim.pExh':'غاز العادم',
  'sim.pCkp':'CKP / CMP','sim.pMap':'MAP / TPS','sim.pO2':'حساسات O2','sim.pEgt':'حساس EGT',
  'sim.pWat':'حرارة الماء','sim.pIat':'حرارة الهواء',
  'sim.pBatt':'البطارية','sim.pChg':'الشحن','sim.pCool':'التبريد','sim.pEvap':'EVAP / الانبعاثات',
  'sim.pHvac':'التكييف','sim.pBrk':'الفرامل والإطارات','sim.pDiag':'الفحص',
  'sim.partsHint':'أجزاء المركبة الحية — انقر جزءاً لفتح صفحته'});
Object.assign(I18N.es, {
  'sim.gPow':'Grupo motriz','sim.gFuel':'Combustible e encendido','sim.gSens':'Sensores','sim.gSys':'Sistemas del vehículo',
  'sim.pEng':'Motor','sim.pEcu':'ECU','sim.pTrn':'Transmisión','sim.pTbo':'Turbo / presión',
  'sim.pCat':'Catalizador','sim.pDrv':'Tracción',
  'sim.pFuel':'Sistema de combustible','sim.pInj':'Inyectores','sim.pCoil':'Bobinas','sim.pThr':'Cuerpo de aceleración',
  'sim.pMaf':'Flujo de aire','sim.pExh':'Gas de escape',
  'sim.pCkp':'CKP / CMP','sim.pMap':'MAP / TPS','sim.pO2':'Sensores O2','sim.pEgt':'Sensor EGT',
  'sim.pWat':'Temp. agua','sim.pIat':'Temp. aire',
  'sim.pBatt':'Batería','sim.pChg':'Carga','sim.pCool':'Refrigeración','sim.pEvap':'EVAP / emisiones',
  'sim.pHvac':'Climatización','sim.pBrk':'Frenos y neumáticos','sim.pDiag':'Diagnóstico',
  'sim.partsHint':'Piezas del vehículo en vivo — clic en una pieza para abrir su página'});
Object.assign(I18N.fr, {
  'sim.gPow':'Groupe motopropulseur','sim.gFuel':'Carburant et allumage','sim.gSens':'Capteurs','sim.gSys':'Systèmes du véhicule',
  'sim.pEng':'Moteur','sim.pEcu':'ECU','sim.pTrn':'Transmission','sim.pTbo':'Turbo / pression',
  'sim.pCat':'Catalyseur','sim.pDrv':'Transmission motrice',
  'sim.pFuel':'Alimentation','sim.pInj':'Injecteurs','sim.pCoil':'Bobines','sim.pThr':'Papillon des gaz',
  'sim.pMaf':'Débit d\'air','sim.pExh':'Gaz d\'échappement',
  'sim.pCkp':'CKP / CMP','sim.pMap':'MAP / TPS','sim.pO2':'Capteurs O2','sim.pEgt':'Capteur EGT',
  'sim.pWat':'Temp. eau','sim.pIat':'Temp. air',
  'sim.pBatt':'Batterie','sim.pChg':'Charge','sim.pCool':'Refroidissement','sim.pEvap':'EVAP / émissions',
  'sim.pHvac':'Climatisation','sim.pBrk':'Freins et pneus','sim.pDiag':'Diagnostic',
  'sim.partsHint':'Pièces du véhicule en direct — cliquez une pièce pour ouvrir sa page'});

function page_dashboard(root) {
  const hist = getHistory();
  const tunes = BF.store.get('tunes', []);

  // welcome banner
  const banner = el('div', 'card mb');
  banner.style.background = 'linear-gradient(135deg, var(--accent-dim), transparent 72%)';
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

    // --- live vehicle parts map: grouped components with real-time values ---
    const stage = el('div', 'sim-stage mb');

    const PART_GROUPS = [
      { key: 'sim.gPow', accent: 'var(--accent)', parts: [
        { id:'eng', ico:'🔧', key:'sim.pEng', go:'engine' },
        { id:'ecu', ico:'🧠', key:'sim.pEcu', go:'ecus' },
        { id:'trn', ico:'⚙️', key:'sim.pTrn', go:'trip' },
        { id:'tbo', ico:'🌀', key:'sim.pTbo', go:'performance' },
        { id:'cat', ico:'🌡️', key:'sim.pCat', go:'emissions' },
        { id:'drv', ico:'🔗', key:'sim.pDrv', go:'tests' },
      ]},
      { key: 'sim.gFuel', accent: 'var(--yellow)', parts: [
        { id:'fuel', ico:'⛽', key:'sim.pFuel', go:'fueltrim' },
        { id:'inj',  ico:'💉', key:'sim.pInj',  go:'actuators' },
        { id:'coil', ico:'⚡', key:'sim.pCoil', go:'tunes' },
        { id:'thr',  ico:'🎚️', key:'sim.pThr',  go:'live' },
        { id:'maf',  ico:'🌬️', key:'sim.pMaf',  go:'live' },
        { id:'exh',  ico:'🌫️', key:'sim.pExh',  go:'emissions' },
      ]},
      { key: 'sim.gSens', accent: 'var(--blue)', parts: [
        { id:'ckp', ico:'🎯', key:'sim.pCkp', go:'sensors' },
        { id:'map', ico:'📈', key:'sim.pMap', go:'sensors' },
        { id:'o2',  ico:'🧪', key:'sim.pO2',  go:'sensors' },
        { id:'egt', ico:'🔥', key:'sim.pEgt', go:'sensors' },
        { id:'wat', ico:'🌊', key:'sim.pWat', go:'sensors' },
        { id:'iat', ico:'🌱', key:'sim.pIat', go:'sensors' },
      ]},
      { key: 'sim.gSys', accent: 'var(--purple)', parts: [
        { id:'batt', ico:'🔋', key:'sim.pBatt', go:'battery' },
        { id:'chg',  ico:'⚡', key:'sim.pChg',  go:'voltmeter' },
        { id:'cool', ico:'❄️', key:'sim.pCool', go:'sensors' },
        { id:'evap', ico:'🫧', key:'sim.pEvap', go:'readiness' },
        { id:'hvac', ico:'🏠', key:'sim.pHvac', go:'sensors' },
        { id:'brk',  ico:'🛞', key:'sim.pBrk',  go:'tests' },
        { id:'diag', ico:'🩺', key:'sim.pDiag', go:'scanner' },
      ]},
    ];

    const VW = 780, GX = 62, TOP = 16, ROW = 128, TH = 106;
    const isRTL = (document.documentElement.getAttribute('dir') || 'ltr') === 'rtl';
    const grpRot = isRTL ? -90 : 90;
    const rowsSvg = PART_GROUPS.map((grp, gi) => {
      const y = TOP + gi * ROW;
      const k = grp.parts.length;
      const step = (VW - GX - 12) / k;
      const tw = step - 8;
      const tiles = grp.parts.map((p, i) => {
        const x = GX + i * step;
        const cx = (x + tw / 2).toFixed(1);
        return `<g class="sim-part" data-go="${p.go}" style="cursor:pointer">
          <rect class="sim-box" id="spBox_${p.id}" x="${x.toFixed(1)}" y="${y}" width="${tw.toFixed(1)}" height="${TH}" rx="12"
                fill="url(#spBg)" stroke="var(--border-hi)" stroke-width="1.5"/>
          <rect class="sim-box-accent" x="${x.toFixed(1)}" y="${y}" width="${tw.toFixed(1)}" height="3" rx="1.5" fill="${grp.accent}" opacity=".55"/>
          <text x="${cx}" y="${y + 28}" font-size="19" text-anchor="middle">${p.ico}</text>
          <text x="${cx}" y="${y + 46}" font-size="9.5" font-weight="700" text-anchor="middle" fill="var(--text2)">${esc(t(p.key))}</text>
          <text class="sim-val" id="spV1_${p.id}" x="${cx}" y="${y + 70}" font-size="12.5" font-weight="700" text-anchor="middle" fill="var(--text)">—</text>
          <text class="sim-val" id="spV2_${p.id}" x="${cx}" y="${y + 88}" font-size="8.8" text-anchor="middle" fill="var(--muted)">—</text>
          <rect id="spBar_${p.id}" x="${(x + 8).toFixed(1)}" y="${y + 96}" width="${(tw - 16).toFixed(1)}" height="4" rx="2" fill="var(--bg3)"/>
          <rect id="spFill_${p.id}" x="${(x + 8).toFixed(1)}" y="${y + 96}" width="0" height="4" rx="2" fill="var(--accent)"/>
        </g>`;
      }).join('');
      return `<g class="sim-grp">
        <line class="sim-grp-sep" x1="${GX - 14}" y1="${y - 6}" x2="${VW - 10}" y2="${y - 6}"/>
        <rect class="sim-grp-bar" x="40" y="${y + 8}" width="4" height="${TH - 16}" rx="2" fill="${grp.accent}"/>
        <text class="sim-grp-name" transform="translate(28 ${y + TH / 2}) rotate(${grpRot})" text-anchor="middle">${esc(t(grp.key))}</text>
        ${tiles}
      </g>`;
    }).join('');

    stage.innerHTML = `<svg viewBox="0 0 ${VW} ${TOP + PART_GROUPS.length * ROW + 12}" class="sim-svg">
      <defs>
        <linearGradient id="spBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="var(--card-hi)"/><stop offset="1" stop-color="var(--bg3)"/>
        </linearGradient>
      </defs>
      ${rowsSvg}
      <text x="${VW / 2}" y="${TOP + PART_GROUPS.length * ROW + 2}" font-size="9" fill="var(--muted)" text-anchor="middle">${esc(t('sim.partsHint'))}</text>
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
    rstBtn.onclick = () => { BF.sim.reset(); BF.sim.engine(true); BF.sim.mode('auto'); markMode('auto'); toast(t('dash.simResetDone')); };
    simCard.appendChild(engBtn); simCard.appendChild(rstBtn);

    // manual drive-mode selector — hold idle/cruise/accel/wot instead of auto-cycling
    const modeRow = el('div', 'flex gap4 wrap'); modeRow.style.marginTop = '8px';
    const MODES = [['auto','🚗'],['idle','🅿️'],['cruise','🛣️'],['accel','🚀'],['wot','🔥']];
    const modeBtns = {};
    MODES.forEach(([m, ic]) => {
      const b = el('button', 'btn sm', ic);
      b.style.padding = '3px 9px'; b.style.fontSize = '11px';
      b.title = m;
      b.onclick = () => { BF.sim.mode(m); markMode(m); };
      modeBtns[m] = b; modeRow.appendChild(b);
    });
    function markMode(m) {
      Object.entries(modeBtns).forEach(([k, b]) => b.classList.toggle('primary', k === m));
    }
    markMode('auto');
    simCard.appendChild(modeRow);
    root.appendChild(simCard);

    // click a system part → jump to its dedicated page
    stage.querySelectorAll('.sim-part').forEach(g => {
      g.onclick = () => { location.hash = '#/' + g.dataset.go; };
    });

    // animation handles — systems map values
    const needle = gauge.querySelector('#simNeedle'), rpmArc = gauge.querySelector('#simRpmArc');
    const PARTS = {
      /* ── powertrain ── */
      eng:  { off:1, v1: s => s.engineOn ? `${s.rpm.toLocaleString()} rpm` : t('dash.engineOff'),
              v2: s => `${s.throttlePct.toFixed(0)}% thr · ${s.loadPct.toFixed(0)}% load`,
              bar: s => s.rpm / 7000, warn: s => s.rpm > 6200 },
      ecu:  { off:1, v1: s => s.mode.toUpperCase(),
              v2: s => `${s.volt.toFixed(2)} V · ${s.sparkAdvDeg}° adv`,
              bar: s => Math.min(1, (s.volt - 12) / 3.5), warn: s => s.volt < 13 || s.volt > 15 },
      trn:  { v1: s => `G${s.gear}`,
              v2: s => s.tcSlipPct > 2 ? `slip ${s.tcSlipPct}%` : `${s.transTempC}°C oil`,
              bar: s => s.gear / 6, warn: s => s.transTempC > 118 },
      tbo:  { off:1, v1: s => s.boostKpa > 1 ? `${s.boostKpa.toFixed(0)} kPa boost` : 'NA · no boost',
              v2: s => `${(s.turbineRpm / 1000).toFixed(0)}k rpm · WG ${s.wastegatePct}%`,
              bar: s => Math.min(1, s.turbineRpm / 120000), warn: s => s.egtC > 780 },
      cat:  { off:1, v1: s => `${s.catTempC}°C cat`,
              v2: s => `EGT ${s.egtC}°C`,
              bar: s => s.catTempC / 900, warn: s => s.catTempC > 820 },
      drv:  { v1: s => `${Math.round(s.odoKm).toLocaleString()} km`,
              v2: s => `trip ${s.distanceKm.toFixed(1)} km`,
              bar: s => (s.odoKm % 10000) / 10000, warn: () => false },
      /* ── fuel & ignition ── */
      fuel: { off:1, v1: s => `${s.fuelLevelPct.toFixed(0)}%`,
              v2: s => `${s.fuelFlowLs.toFixed(1)} L/h · ${s.fuelPressKpa} kPa`,
              bar: s => s.fuelLevelPct / 100, warn: s => s.fuelLevelPct < 15 },
      inj:  { off:1, v1: s => s.injOn ? `${s.injPulseMs.toFixed(2)} ms` : 'idle',
              v2: s => `duty ${s.injDutyPct.toFixed(0)}% · ${s.injOn ? 'ON' : 'OFF'}`,
              bar: s => s.injDutyPct / 100, warn: s => s.injDutyPct > 88 },
      coil: { off:1, v1: s => `${s.coilDwellMs.toFixed(1)} ms dwell`,
              v2: s => `adv ${s.sparkAdvDeg}°${s.knockRetard > 0.5 ? ' · knock' : ''}`,
              bar: s => s.sparkAdvDeg / 45, warn: s => s.knockRetard > 2 },
      thr:  { off:1, v1: s => `TPS ${s.tpsPct.toFixed(0)}%`,
              v2: s => `MAP ${s.mapKpa.toFixed(0)} kPa`,
              bar: s => s.tpsPct / 100, warn: () => false },
      maf:  { off:1, v1: s => `${s.mafGs.toFixed(1)} g/s`,
              v2: s => `${s.intakeC.toFixed(0)}°C IAT · ${s.loadPct.toFixed(0)}% load`,
              bar: s => s.mafGs / 90, warn: s => s.mafGs > 75 },
      exh:  { off:1, v1: s => `O2 ${s.o2up.toFixed(2)} V`,
              v2: s => `sw ${s.o2SwitchHz.toFixed(1)} Hz · trim ${s.fuelTrimAvg >= 0 ? '+' : ''}${s.fuelTrimAvg.toFixed(1)}%`,
              bar: s => Math.max(0, s.o2up / 0.9), warn: () => false },
      /* ── sensors ── */
      ckp:  { off:1, v1: s => s.cmpSync ? `${s.ckpRpm.toLocaleString()} rpm` : 'no signal',
              v2: s => s.cmpSync ? 'CKP + CMP in sync' : 'CKP stalled',
              bar: s => s.rpm / 7000, warn: s => s.engineOn && !s.cmpSync },
      map:  { off:1, v1: s => `${s.mapKpa.toFixed(0)} kPa`,
              v2: s => `TPS ${s.tpsPct.toFixed(0)}% · ${s.loadPct.toFixed(0)}% load`,
              bar: s => s.mapKpa / 255, warn: s => s.mapKpa > 150 },
      o2:   { off:1, v1: s => `up ${s.o2up.toFixed(2)} V`,
              v2: s => `dn ${s.o2dn.toFixed(2)} V · ${s.o2SwitchHz.toFixed(1)} Hz`,
              bar: s => Math.max(0, s.o2up / 0.9), warn: s => s.o2up < 0.1 },
      egt:  { off:1, v1: s => `${s.egtC}°C`,
              v2: s => `cat ${s.catTempC}°C`,
              bar: s => s.egtC / 900, warn: s => s.egtC > 780 },
      wat:  { off:1, v1: s => `${BF.temp(s.coolantC)}${BF.tempUnit()}`,
              v2: s => `fan ${s.fanDutyPct}% · oil ${s.transTempC}°C`,
              bar: s => s.coolantC / 120, warn: s => s.coolantC > 105 },
      iat:  { off:1, v1: s => `${BF.temp(s.intakeC)}${BF.tempUnit()}`,
              v2: s => `${s.mafGs.toFixed(1)} g/s · IAT ${s.intakeC.toFixed(0)}°C`,
              bar: s => s.intakeC / 80, warn: s => s.intakeC > 60 },
      /* ── vehicle systems ── */
      batt: { v1: s => `${s.volt.toFixed(2)} V`,
              v2: s => s.engineOn ? t('dash.engineOn') : '12V standby',
              bar: s => Math.max(0, Math.min(1, (s.volt - 11.5) / 4.5)), warn: s => s.volt < 12 },
      chg:  { v1: s => `${s.volt.toFixed(2)} V`,
              v2: s => s.volt > 13.8 ? 'CHG ⚡' : 'Idle',
              bar: s => Math.max(0, Math.min(1, (s.volt - 12) / 3.5)), warn: s => s.volt > 15.5 },
      cool: { off:1, v1: s => `${BF.temp(s.coolantC)}${BF.tempUnit()}`,
              v2: s => `fan ${s.fanDutyPct}%`,
              bar: s => s.coolantC / 120, warn: s => s.coolantC > 105 },
      evap: { off:1, v1: s => `${s.readyCount}/8 ready`,
              v2: s => `leak ${s.evapLeakPct.toFixed(1)}% · O2 ${s.o2up.toFixed(2)} V`,
              bar: s => s.readyCount / 8, warn: s => s.evapLeakPct > 1.2 },
      hvac: { v1: s => `${BF.temp(s.cabinC)}${BF.tempUnit()} cabin`,
              v2: s => `heat ${s.coolantC > 95 ? 'ON' : '—'} · IAT ${s.intakeC.toFixed(0)}°C`,
              bar: s => Math.max(0, Math.min(1, (s.cabinC - 15) / 20)), warn: () => false },
      brk:  { v1: s => `${s.brakePct.toFixed(0)}% brake`,
              v2: s => `${s.tirePsi.toFixed(1)} psi · ${s.tireTempC}°C tyre`,
              bar: s => s.brakePct / 100, warn: s => s.tirePsi < 28 },
      diag: { v1: s => s.mode.toUpperCase(),
              v2: s => s.engineOn ? 'OBD READY' : t('dash.engineOff'),
              bar: s => s.engineOn ? 0.85 : 0.35, warn: () => false },
    };
    const refs = {};
    Object.keys(PARTS).forEach(id => {
      refs[id] = {
        v1: stage.querySelector(`#spV1_${id}`), v2: stage.querySelector(`#spV2_${id}`),
        fill: stage.querySelector(`#spFill_${id}`), box: stage.querySelector(`#spBox_${id}`),
      };
    });
    let prevFuel = null, prevOdo = null, econ = null, tick = 0;

    function updParts(s) {
      Object.entries(PARTS).forEach(([id, p]) => {
        const r = refs[id]; if (!r) return;
        r.v1.textContent = p.v1(s);
        r.v2.textContent = p.v2(s);
        const full = Math.max(10, parseFloat(r.box.getAttribute('width')) - 16);
        const b = Math.max(0, Math.min(1, p.bar(s)));
        r.fill.setAttribute('width', (b * full).toFixed(1));
        const bad = p.warn(s);
        r.fill.setAttribute('fill', bad ? 'var(--red)' : 'var(--accent)');
        r.box.setAttribute('stroke', bad ? 'var(--red)' : 'var(--border-hi)');
        /* engine-off: combustion-side parts dim (ECU, battery, drivetrain stay live) */
        const dim = !s.engineOn && !!p.off;
        r.box.parentNode.setAttribute('opacity', dim ? '0.4' : '1');
      });
    }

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
      if (!stage.isConnected) { clearInterval(iv); return; }
      const s = BF.sim.snapshot();
      updParts(s);
      // RPM gauge
      const pct = Math.max(0, Math.min(1, s.rpm / 7000));
      rpmArc.setAttribute('stroke-dasharray', `${(pct * 100).toFixed(1)} 100`);
      rpmArc.setAttribute('stroke', s.rpm > 6200 ? 'var(--red)' : 'var(--accent)');
      needle.setAttribute('transform', `rotate(${(pct * 180 - 90).toFixed(1)} 80 82)`);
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
    if (c) barChart(c, labels, vals);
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
