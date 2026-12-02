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

  /* attention strip — active faults & quick links */
  const dtcHist = BF.store.get('dtcHistory', []);
  const activeCodes = dtcHist.length ? (dtcHist[0].codes || []).length : 0;
  const recCount = BF.store.get('recordings', []).length;
  if (activeCodes || recCount) {
    const att = el('div', 'flex gap8 wrap mb');
    if (activeCodes) {
      const b = el('button', 'btn sm', `⚠️ ${activeCodes} ${t('dash.activeFaults')} →`);
      b.style.borderColor = 'var(--red)'; b.style.color = 'var(--red)';
      b.onclick = () => location.hash = '#/faults';
      att.appendChild(b);
    }
    if (recCount) {
      const b = el('button', 'btn sm', `📼 ${recCount} ${t('dash.recordings')} →`);
      b.onclick = () => location.hash = '#/logger';
      att.appendChild(b);
    }
    root.appendChild(att);
  }

  // live simulated vehicle widget
  if (BF.sim) {
    const simCard = card(t('dash.liveSim'), '📡');
    const simBody = el('div'); simCard.appendChild(simBody);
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
    let prevFuel = null, prevOdo = null, econ = null;
    function upd() {
      const s = BF.sim.snapshot();
      // instantaneous economy from fuel-level & odometer deltas (55L tank)
      if (prevFuel != null && s.speedKmh > 5) {
        const dDist = s.odoKm - prevOdo, dFuel = prevFuel - s.fuelLevelPct;
        if (dDist > 0.005 && dFuel > 0) econ = (dFuel / 100 * 55) / dDist * 100; // L/100km
      }
      prevFuel = s.fuelLevelPct; prevOdo = s.odoKm;
      const cells = [
        [t('live.rpmChart').split('—')[0].trim() || 'RPM', s.rpm + ' rpm'],
        ['km/h', s.speedKmh.toFixed(0)],
        ['V', s.volt.toFixed(2)],
        ['°C', s.coolantC.toFixed(0)],
        [t('svc.odometer').split(' ')[0], Math.round(s.odoKm).toLocaleString()],
        [BF.isImperial() ? 'MPG' : 'L/100km', econ != null ? (BF.isImperial() ? (235.21 / econ).toFixed(1) : econ.toFixed(1)) : '—'],
        ['Mode', s.mode],
      ];
      simBody.innerHTML = `<div class="grid" style="grid-template-columns:repeat(7,1fr);gap:8px">` +
        cells.map(([k, v]) => `<div style="text-align:center;padding:8px 4px;background:var(--bg3);border:1px solid var(--border);border-radius:8px"><div class="muted" style="font-size:9.5px">${k}</div><b class="mono" style="font-size:15px">${v}</b></div>`).join('') +
        `</div><div class="muted" style="font-size:10px;margin-top:6px;text-align:center">${t('dash.simNote')}</div>`;
    }
    upd();
    const iv = setInterval(upd, 1000);
    if (window.BFApp && BFApp.timers) BFApp.timers.push(iv);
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

  // safety tip
  const tip = card(t('dash.tip.title'), '🛡️');
  tip.innerHTML += `<div class="muted">${t('dash.tip.body')}</div>`;
  tip.className = 'card mt';
  tip.style.borderColor = 'var(--yellow)';
  root.appendChild(tip);
}
