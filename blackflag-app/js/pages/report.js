/* ============ Report Studio ============ */
/* Composes vehicle, fault, live and workshop data into a polished,
   print/PDF-ready document using the shared BFReport builder. */

function page_report(root) {
  const studio = el('div', 'report-studio');
  const left = el('div', 'report-pane');
  const right = el('div', 'report-canvas');
  studio.appendChild(left);
  studio.appendChild(right);
  root.appendChild(studio);

  /* ---------------- left: composer ---------------- */
  const composer = card(t('rp.studio'), '🧾');
  composer.appendChild(el('div', 'card-sub', t('rp.studioSub')));
  left.appendChild(composer);

  /* profile */
  const profileTitle = el('div', 'report-section-title', t('rp.profile'));
  composer.appendChild(profileTitle);
  const profile = el('div', 'segmented mb');
  const PROFILES = [
    ['quick', 'rp.tpl.quick', 'rp.tpl.quickHint', ['secVeh', 'secFault']],
    ['standard', 'rp.tpl.standard', 'rp.tpl.standardHint', ['secVeh', 'secFault', 'secLive', 'secHealth', 'secReco', 'secRecalls']],
    ['full', 'rp.tpl.full', 'rp.tpl.fullHint', null],
  ];
  PROFILES.forEach(([id, label, hintKey, ids], i) => {
    const b = el('button', i === 1 ? 'on' : '', t(label));
    b.type = 'button';
    b.dataset.profile = id;
    b.title = t(hintKey);
    b.onclick = () => {
      profile.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
      const all = composer.querySelectorAll('input[type=checkbox]');
      all.forEach(c => { c.checked = ids === null || ids.includes(c.id); });
      syncChecks();
    };
    profile.appendChild(b);
  });
  composer.appendChild(profile);

  /* details */
  composer.appendChild(el('div', 'report-section-title', t('rp.details')));
  const fields = el('div', 'field-grid mb');
  fields.innerHTML = `
    <div><label class="fld">${esc(t('rp.customer'))}</label><input id="rpCust" placeholder="${esc(t('rp.customerPh'))}"></div>
    <div><label class="fld">${esc(t('rp.tech'))}</label><input id="rpTech" placeholder="${esc(t('rp.techPh'))}"></div>
    <div><label class="fld">${esc(t('rp.shop'))}</label><input id="rpShop" placeholder="${esc(t('rp.shopPh'))}"></div>
    <div><label class="fld">${esc(t('rp.reportNo'))}</label><input id="rpNo" placeholder="RPT-0001"></div>
    <div><label class="fld">${esc(t('rp.date'))}</label><input id="rpDate" type="date"></div>`;
  composer.appendChild(fields);

  const storeIds = ['rpCust', 'rpTech', 'rpShop', 'rpNo'];
  storeIds.forEach(id => {
    const inp = fields.querySelector('#' + id);
    inp.value = BF.store.get(id, '') || '';
    inp.oninput = () => BF.store.set(id, inp.value);
  });
  const dateInp = fields.querySelector('#rpDate');
  const today = new Date();
  const localISO = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  dateInp.value = BF.store.get('rpDate', localISO(today));
  dateInp.onchange = () => BF.store.set('rpDate', dateInp.value);

  /* sections */
  const secTitle = el('div', 'report-section-title', t('rp.sections'));
  composer.appendChild(secTitle);
  composer.appendChild(el('div', 'muted mb8', t('rp.sectionsHint')));

  const SECTIONS = [
    { id: 'secVeh', key: 'rp.sec.vehicle', ico: '🚗', group: 'vehicle', def: true },
    { id: 'secFault', key: 'rp.sec.faults', ico: '⚠️', group: 'vehicle', def: true },
    { id: 'secLive', key: 'rp.sec.live', ico: '📡', group: 'live', def: true },
    { id: 'secHealth', key: 'rp.sec.health', ico: '❤️', group: 'live', def: true },
    { id: 'secData', key: 'rp.sec.data', ico: '🗄️', group: 'live', def: false },
    { id: 'secReco', key: 'rp.sec.reco', ico: '💡', group: 'live', def: true },
    { id: 'secService', key: 'rp.sec.service', ico: '🔧', group: 'shop', def: false },
    { id: 'secJobs', key: 'rp.sec.jobs', ico: '📋', group: 'shop', def: false },
    { id: 'secRecalls', key: 'rp.sec.recalls', ico: '🚨', group: 'shop', def: true },
  ];
  const GROUPS = [
    ['vehicle', 'rp.group.vehicle'],
    ['live', 'rp.group.live'],
    ['shop', 'rp.group.shop'],
  ];
  const checkMap = {};
  GROUPS.forEach(([gid, gkey]) => {
    composer.appendChild(el('div', 'report-section-title', t(gkey)));
    const grid = el('div', 'check-grid');
    SECTIONS.filter(s => s.group === gid).forEach(s => {
      const lab = el('label', 'check-card');
      lab.innerHTML = `<input type="checkbox" id="${s.id}" ${s.def ? 'checked' : ''}>
        <span>${s.ico}</span><span>${esc(t(s.key))}</span>`;
      const cb = lab.querySelector('input');
      cb.onchange = syncChecks;
      checkMap[s.id] = cb;
      grid.appendChild(lab);
    });
    composer.appendChild(grid);
  });

  function syncChecks() {
    const boxes = Object.values(checkMap);
    const checked = boxes.filter(b => b.checked).map(b => b.id);
    profile.querySelectorAll('button').forEach(btn => {
      const p = PROFILES.find(x => x[0] === btn.dataset.profile);
      const ids = p ? p[3] : null;
      btn.classList.toggle('on', ids === null ? boxes.every(b => b.checked) : ids.length === checked.length && ids.every(id => checked.includes(id)));
    });
  }

  /* actions */
  const actions = el('div', 'flex gap8 wrap mt');
  const genBtn = el('button', 'btn primary lg', `▶ ${t('rp.generate')}`);
  const prnBtn = el('button', 'btn hidden', `🖨 ${t('rp.printPdf')}`);
  const dlBtn = el('button', 'btn hidden', `⬇ ${t('rp.download')}`);
  const openBtn = el('button', 'btn hidden', `↗ ${t('rp.open')}`);
  [genBtn, prnBtn, dlBtn, openBtn].forEach(b => actions.appendChild(b));
  composer.appendChild(actions);

  const hint = el('div', 'card mt');
  hint.style.padding = '11px 13px';
  hint.innerHTML = `<div class="muted" style="font-size:11px;line-height:1.7">${esc(t('rp.hint'))}</div>`;
  left.appendChild(hint);

  /* ---------------- right: preview ---------------- */
  const preview = el('div', 'card');
  const head = el('div', 'flex between center gap8 wrap');
  head.innerHTML = `<h3 style="margin:0"><span class="ico">🧾</span>${esc(t('rp.preview'))}</h3>
    <span class="badge gray" id="rpState">${esc(t('rp.ready'))}</span>`;
  preview.appendChild(head);

  const toolbar = el('div', 'report-toolbar mt');
  toolbar.innerHTML = `<span class="muted">${esc(t('rp.generateHint'))}</span>`;
  preview.appendChild(toolbar);

  const empty = el('div', 'report-empty');
  empty.innerHTML = `<div class="re-ico">📄</div>
    <div class="re-title">${esc(t('rp.previewEmpty'))}</div>
    <div class="re-sub">${esc(t('rp.previewHint'))}</div>`;
  preview.appendChild(empty);

  const frameWrap = el('div', 'report-frame-wrap hidden');
  const frame = document.createElement('iframe');
  frame.className = 'report-frame';
  frame.id = 'rpFrame';
  frame.title = t('rp.preview');
  frameWrap.appendChild(frame);
  preview.appendChild(frameWrap);
  right.appendChild(preview);

  let lastOpts = null;

  const on = id => !!checkMap[id] && checkMap[id].checked;

  function toneFor(code) {
    const m = String(code || '');
    if (/^P0[0-3]/.test(m)) return 'red';
    if (/^P0[4-9]/.test(m)) return 'amber';
    return 'blue';
  }

  function healthScore() {
    const g = BF.sim && BF.sim.snapshot ? BF.sim.snapshot() : null;
    let score = 100;
    const hist = BF.store.get('dtcHistory', []);
    const active = hist.length ? (hist[0].codes || []).length : 0;
    score -= Math.min(40, active * 8);
    try {
      const svc = BF.store.get('serviceRecords', {});
      const veh = BF.vehicle();
      const vehId = veh ? (veh.id || veh.vin || '') : '';
      const items = (typeof SERVICE_ITEMS !== 'undefined') ? SERVICE_ITEMS : [];
      const overdue = items.filter(it => {
        const r = svc[vehId + ':' + it.id] || svc[it.id];
        if (!r) return false;
        const odo = (g && g.odoKm) || +BF.store.get('odometer', 0) || 0;
        const kmOK = (odo - (r.km || 0)) < (it.km || 99999);
        const moOK = r.ts && (Date.now() - r.ts) < (it.months || 99) * 30 * 864e5;
        return !(kmOK && moOK);
      }).length;
      score -= Math.min(30, overdue * 6);
    } catch (e) {}
    if (g) {
      if (g.volt && g.volt < 12) score -= 15;
      if (g.coolantC && g.coolantC > 105) score -= 15;
    }
    return Math.max(0, Math.min(100, Math.round(score)));
  }

  function buildOpts() {
    const veh = BF.vehicle();
    const cust = fields.querySelector('#rpCust').value.trim();
    const tech = fields.querySelector('#rpTech').value.trim();
    const shop = fields.querySelector('#rpShop').value.trim();
    let rno = fields.querySelector('#rpNo').value.trim();
    if (!rno) {
      const n = (BF.store.get('reportSeq', 0) || 0) + 1;
      BF.store.set('reportSeq', n);
      rno = `RPT-${String(n).padStart(4, '0')}`;
    }
    const date = dateInp.value ? new Date(dateInp.value + 'T12:00:00') : new Date();
    const sections = [];
    const summary = [];

    /* vehicle */
    if (on('secVeh')) {
      if (veh) {
        const ecu = (typeof resolveEcu === 'function') ? resolveEcu(veh) : null;
        const rows = [
          [t('rp.make'), esc(veh.make || '—')],
          [t('rp.model'), esc(veh.model || '—')],
          [t('rp.year'), esc(veh.year || '—')],
          [t('scan.vin'), `<span class="doc-code">${esc(BF.maskVin(veh.vin) || '—')}</span>`],
          [t('scan.ecuName'), esc(veh.ecu || veh.name || '—')],
        ];
        if (ecu) {
          rows.push(['ECU', `<b>${esc(ecu.mfr)} ${esc(ecu.name)}</b>`]);
          rows.push(['Architecture', esc(ecu.arch || '—')]);
          rows.push(['Flash / EEPROM', `${esc(ecu.flash || '—')} / ${esc(ecu.eeprom || '—')}`]);
          rows.push(['Protocols', (ecu.proto || []).map(p => BFReport.badge(p, 'blue')).join(' ')]);
          rows.push(['Security', esc(ecu.sec || '—')]);
          rows.push(['Fuel', esc(ecu.fuel || '—')]);
        }
        sections.push({ title: t('rp.sec.vehicle'), icon: '🚗', body: BFReport.kv(rows), tone: 'blue' });
      } else {
        sections.push({ title: t('rp.sec.vehicle'), icon: '🚗', body: `<div class="doc-note">${esc(t('rp.noVehicle'))}</div>`, tone: 'amber' });
      }
    }

    /* fault scan */
    const hist = BF.store.get('dtcHistory', []);
    const latest = hist[0] || null;
    const codes = latest ? (latest.codes || []) : [];
    if (on('secFault')) {
      if (latest) {
        const rows = codes.map(c => {
          const db = typeof DTC_DB !== 'undefined' ? DTC_DB.find(x => x.code === c.code) : null;
          const status = /07/.test(c.mode) ? BFReport.badge('Pending', 'amber')
            : /0A/.test(c.mode) ? BFReport.badge('Permanent', 'purple') : BFReport.badge('Stored', 'red');
          return [
            `<b class="doc-code">${esc(c.code)}</b>`,
            status,
            esc(c.module || latest.bus || '—'),
            esc(db ? db.desc : '—'),
          ];
        });
        const body = BFReport.table(
          [t('scan.codes'), t('rpt.status'), t('rp.module'), t('common.description')], rows);
        sections.push({ title: t('rp.sec.faults'), icon: '⚠️', body, tone: codes.length ? 'red' : 'green' });
        summary.push({ label: t('rp.activeFaults'), value: codes.length, tone: codes.length ? 'red' : 'green' });

        /* freeze frames */
        const ffHist = BF.store.get('ffHistory', []);
        const ffItems = codes.slice(0, 4).map(c => {
          const f = ffHist.find(x => x.code === c.code);
          if (!f) return '';
          const key = ['Engine RPM', 'Vehicle Speed', 'Coolant Temperature', 'Throttle Position',
            'Long Term Fuel Trim B1', 'Intake Manifold Absolute Pressure', 'Control Module Voltage'];
          const rows2 = f.rows.filter(r => key.includes(r.name)).map(r => {
            const cc = BF.convert(r.v, r.unit);
            return [r.name, `<span class="doc-code">${cc.v} ${esc(cc.u)}</span>`];
          });
          return `<div class="doc-note"><b class="doc-code">${esc(f.code)}</b> ${esc(f.desc || '')}${BFReport.kv(rows2)}</div>`;
        }).join('');
        if (ffItems) sections.push({ title: t('rp.sec.ff'), icon: '❄️', body: ffItems, tone: 'blue' });

        /* cached AI explanations */
        if (typeof aiCacheKey === 'function' && !BF.store.get('aiHidden')) {
          const aiCache = BF.store.get('aiExplainCache', {});
          const aiItems = codes.map(c => {
            const txt = aiCache[aiCacheKey({ code: c.code }, veh)];
            return txt ? `<div class="doc-note"><b class="doc-code">${esc(c.code)}</b><div>🤖 ${esc(txt)}</div></div>` : '';
          }).join('');
          if (aiItems) sections.push({ title: t('rp.sec.ai'), icon: '🤖', body: aiItems, tone: 'violet' });
        }
      } else {
        sections.push({ title: t('rp.sec.faults'), icon: '⚠️', body: `<div class="doc-note">${esc(t('rp.noScans'))}</div>`, tone: 'green' });
        summary.push({ label: t('rp.activeFaults'), value: 0, tone: 'green' });
      }
    }

    /* live snapshot */
    if (on('secLive') && BF.sim) {
      const g = BF.sim.snapshot();
      sections.push({
        title: t('rp.sec.live'), icon: '📡', body: BFReport.kv([
          ['RPM', `<span class="doc-code">${g.rpm.toFixed(0)}</span>`],
          [t('rp.speed'), `${BF.speed(g.speedKmh)} ${BF.speedUnit()}`],
          [t('volt.title'), `${g.volt.toFixed(2)} V`],
          [t('rp.coolant'), `${BF.temp(g.coolantC)} ${BF.tempUnit()}`],
          [t('rp.odometer'), `${Math.round(g.odoKm).toLocaleString()} km`],
          [t('rp.fuel'), `${g.fuelLevelPct.toFixed(0)} %`],
          ['Mode', esc(g.mode || '—')],
          [t('rp.engine'), g.engineOn ? BFReport.badge('ON', 'green') : BFReport.badge('OFF', 'gray')],
        ]), tone: 'blue',
      });
    }

    /* health */
    if (on('secHealth')) {
      const score = healthScore();
      const col = score >= 80 ? 'green' : score >= 50 ? 'amber' : 'red';
      const svc = BF.store.get('serviceRecords', {});
      const items = (typeof SERVICE_ITEMS !== 'undefined') ? SERVICE_ITEMS : [];
      const vehId = veh ? (veh.id || veh.vin || '') : '';
      const done = items.filter(it => svc[vehId + ':' + it.id] || svc[it.id]).length;
      sections.push({
        title: t('rp.sec.health'), icon: '❤️', tone: col,
        body: BFReport.summary([
          { label: t('rp.healthScore'), value: score + '%', tone: col },
          { label: t('rp.activeFaults'), value: codes.length, tone: codes.length ? 'red' : 'green' },
          { label: t('rp.svcDone'), value: items.length ? `${done}/${items.length}` : '—', tone: 'blue' },
        ]),
      });
      summary.push({ label: t('rp.healthScore'), value: score + '%', tone: col });
    }

    /* service */
    if (on('secService')) {
      const svc = BF.store.get('serviceRecords', {});
      const items = (typeof SERVICE_ITEMS !== 'undefined') ? SERVICE_ITEMS : [];
      const vehId = veh ? (veh.id || veh.vin || '') : '';
      const done = items.filter(it => svc[vehId + ':' + it.id] || svc[it.id]).length;
      sections.push({
        title: t('rp.sec.service'), icon: '🔧', body: BFReport.kv([
          [t('rp.svcDone'), `${done} / ${items.length}`],
          [t('rp.svcTotal'), Object.keys(svc).length],
        ]), tone: 'green',
      });
    }

    /* jobs */
    if (on('secJobs')) {
      const jobs = BF.store.get('jobs', []);
      if (jobs.length) {
        const byStatus = {};
        jobs.forEach(j => byStatus[j.status || 'open'] = (byStatus[j.status || 'open'] || 0) + 1);
        const revenue = jobs.reduce((s, j) => s + (+j.total || +j.labor + +j.parts || 0), 0);
        sections.push({
          title: t('rp.sec.jobs'), icon: '📋', body: BFReport.kv([
            [t('rp.jobsTotal'), jobs.length],
            ['Open', byStatus.open || 0], ['In Progress', byStatus.progress || 0],
            ['Done', byStatus.done || 0], ['Invoiced', byStatus.invoiced || 0],
            [t('rp.revenue'), `<b>${BF.currency()}${Math.round(revenue).toLocaleString()}</b>`],
          ]), tone: 'blue',
        });
      }
    }

    /* recommendations */
    if (on('secReco') && codes.length) {
      const fams = [...new Set(codes.map(c => (typeof dtcFamily === 'function' ? dtcFamily(c.code)[0] : 'sensors')))];
      const recMap = {
        sensors: 'proc.s1', fuel: 'proc.f1', misfire: 'proc.mf1', emissions: 'proc.e1',
        idle: 'proc.i1', transmission: 'proc.t1', network: 'proc.n1', computer: 'proc.c1',
        powertrain: 'proc.s1', drivetrain: 'proc.t1', hybrid: 'proc.c1',
        manufacturer: 'proc.s1', chassis: 'proc.n1', body: 'proc.c1',
      };
      const items = fams.slice(0, 6).map(f => {
        const label = (typeof FAMILY_LABEL !== 'undefined' && FAMILY_LABEL[f]) ? t(FAMILY_LABEL[f]) : f;
        return `<li><b>${esc(label)}:</b> ${esc(t(recMap[f] || 'proc.s1'))}</li>`;
      }).join('');
      sections.push({ title: t('rp.sec.reco'), icon: '💡', body: `<ol class="doc-list">${items}</ol>`, tone: 'amber' });
    }

    /* recalls */
    if (on('secRecalls')) {
      let hit = null;
      if (veh) {
        const cc = BF.store.get('recallsCache', {});
        const want = [veh.make, veh.model, veh.year || veh.years].filter(Boolean).map(x => String(x).toLowerCase());
        for (const k of Object.keys(cc)) {
          const parts = k.split('|');
          if (want.length >= 2 && want.every(w => parts.join('|').includes(w))) { hit = cc[k]; break; }
        }
      }
      if (hit && hit.results && hit.results.length) {
        const rows = hit.results.slice(0, 10).map(r => [
          `<b class="doc-code">${esc(r.NHTSACampaignNumber || '—')}</b>`,
          esc(r.Component || '—'),
          esc((r.Summary || '').slice(0, 160)),
          esc((r.ReportReceivedDate || '').slice(0, 10)),
        ]);
        const body = `<div class="doc-note">${esc(hit.meta || '')} — ${hit.results.length} ${esc(t('rp.recalls.found'))}</div>` +
          BFReport.table([t('rp.recalls.campaign'), t('rp.recalls.component'), t('rp.recalls.summary'), t('rp.recalls.date')], rows);
        sections.push({ title: t('rp.sec.recalls'), icon: '🚨', body, tone: 'amber' });
        summary.push({ label: t('rp.sec.recalls'), value: hit.results.length, tone: 'amber' });
      } else {
        sections.push({ title: t('rp.sec.recalls'), icon: '🚨', body: `<div class="doc-note">${esc(t('rp.recalls.none'))}</div>`, tone: 'green' });
        summary.push({ label: t('rp.sec.recalls'), value: 0, tone: 'green' });
      }
    }

    /* workshop data */
    if (on('secData')) {
      const recs = BF.store.get('recordings', []);
      const snaps = BF.store.get('snapshots', []);
      const svc = BF.store.get('serviceRecords', {});
      const at = BF.store.get('activeTune', null);
      sections.push({
        title: t('rp.sec.data'), icon: '🗄️', body: BFReport.kv([
          [t('rp.recordings'), recs.length],
          [t('rp.snapshots'), snaps.length],
          [t('rp.serviceRecs'), Object.keys(svc).length],
          [t('rp.odometer'), `${BF.store.get('odometer', 0)} km`],
          ...(at ? [['Active Tune', `<b>⚡ ${esc(at.name)}</b>`]] : []),
        ]), tone: 'blue',
      });
    }

    if (!summary.length) summary.push({ label: t('rp.sections'), value: sections.length, tone: 'blue' });

    return {
      title: t('rp.title'),
      subtitle: [veh ? `${veh.make || ''} ${veh.model || ''} ${veh.year || ''}`.trim() : '', cust ? `${t('rp.customer')}: ${cust}` : ''].filter(Boolean).join(' · '),
      tag: rno,
      reportNo: rno,
      date: date.toLocaleDateString(),
      shop,
      lang: LANG,
      dir: LANG === 'ar' ? 'rtl' : 'ltr',
      meta: [
        [t('rp.customer'), esc(cust)],
        veh ? [t('rp.vehicle'), `<b>${esc(veh.make)} ${esc(veh.model)} ${esc(veh.year || '')}</b>`] : null,
        [t('rp.tech'), esc(tech)],
        [t('rp.shop'), esc(shop)],
        [t('rp.date'), esc(date.toLocaleDateString())],
      ].filter(x => x && x[1]),
      summary,
      sections,
      signatures: [tech || cust ? [
        { label: t('rpt.techSign'), value: tech || t('rpt.techSign') },
        { label: t('rpt.customerSign'), value: cust || t('rpt.customerSign') },
      ] : []][0],
    };
  }

  function renderReport(print) {
    lastOpts = buildOpts();
    const html = BFReport.doc(lastOpts);
    empty.classList.add('hidden');
    frameWrap.classList.remove('hidden');
    frame.srcdoc = html;
    prnBtn.classList.remove('hidden');
    dlBtn.classList.remove('hidden');
    openBtn.classList.remove('hidden');
    const state = preview.querySelector('#rpState');
    if (state) { state.textContent = t('rp.generated'); state.className = 'badge green'; }
    toolbar.innerHTML = `<span class="muted">${esc(lastOpts.reportNo)} · ${esc(lastOpts.date)}</span>`;
    if (print) setTimeout(() => { try { frame.contentWindow.focus(); frame.contentWindow.print(); } catch (e) {} }, 500);
  }

  genBtn.onclick = () => {
    renderReport(false);
    addHistory('report');
    toast(t('rp.generated'));
  };
  prnBtn.onclick = () => {
    if (!lastOpts) return;
    try { frame.contentWindow.focus(); frame.contentWindow.print(); }
    catch (e) { BFReport.open(lastOpts); }
  };
  dlBtn.onclick = () => {
    if (!lastOpts) return;
    BFReport.download(lastOpts, (lastOpts.reportNo || 'report').replace(/[^\w-]+/g, '_') + '.html');
    toast(t('toast.exported'));
  };
  openBtn.onclick = () => { if (lastOpts) BFReport.open(lastOpts); };

  syncChecks();
}
