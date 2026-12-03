/* ============ Diagnostic Report ============ */
/* Assembles vehicle info, latest fault scan, live snapshot and workshop
   data into a clean printable report (uses the global print stylesheet). */

function page_report(root) {
  const wrap = el('div', 'grid cols-2');
  wrap.style.gridTemplateColumns = 'minmax(280px,1fr) 1.8fr';

  /* ---- left: controls ---- */
  const left = card(t('rp.title'), '📄');
  left.appendChild(el('div', 'muted mb', t('rp.subtitle')));

  /* customer / technician / workshop fields */
  const custF = el('div', 'form-row cols-2 mb');
  custF.innerHTML = `<div><label class="fld">${t('rp.customer')}</label><input id="rpCust" placeholder="${esc(t('rp.customerPh'))}"></div>
    <div><label class="fld">${t('rp.tech')}</label><input id="rpTech" placeholder="${esc(t('rp.techPh'))}"></div>
    <div><label class="fld">${t('rp.shop')}</label><input id="rpShop" placeholder="${esc(t('rp.shopPh'))}"></div>
    <div><label class="fld">${t('rp.reportNo')}</label><input id="rpNo" placeholder="RPT-0001"></div>`;
  left.appendChild(custF);
  // restore last-used values
  ['rpCust','rpTech','rpShop'].forEach(id => {
    const elx = custF.querySelector('#' + id);
    if (elx) { elx.value = BF.store.get(id, ''); elx.oninput = () => BF.store.set(id, elx.value); }
  });

  const opts = el('div', 'mb');
  [['secVeh','rp.sec.vehicle'],['secFault','rp.sec.faults'],['secLive','rp.sec.live'],['secHealth','rp.sec.health'],['secReco','rp.sec.reco'],['secService','rp.sec.service'],['secJobs','rp.sec.jobs'],['secData','rp.sec.data']]
    .forEach(([id, key], i) => {
      const l = el('label', 'flex gap8', `<input type="checkbox" id="${id}" ${i < 3 || id === 'secHealth' ? 'checked' : ''}> ${esc(t(key))}`);
      l.style.cssText = 'font-size:13px;padding:4px 0;cursor:pointer';
      opts.appendChild(l);
    });
  left.appendChild(opts);
  // presets: quick / standard / full
  const presets = el('div', 'flex gap8 mb');
  [['quick', ['secVeh','secFault']], ['standard', ['secVeh','secFault','secLive','secHealth','secReco']], ['full', null]]
    .forEach(([pid, ids]) => {
      const b = el('button', 'btn sm', t('rp.tpl.' + pid));
      b.onclick = () => {
        const all = [...left.querySelectorAll('input[type=checkbox]')].filter(c => c.id.startsWith('sec'));
        all.forEach(c => c.checked = ids === null || ids.includes(c.id));
      };
      presets.appendChild(b);
    });
  left.appendChild(presets);

  const btns = el('div', 'flex gap8');
  const genBtn = el('button', 'btn primary', `▶ ${t('rp.generate')}`);
  const prnBtn = el('button', 'btn hidden', `🖨 ${t('rp.print')}`);
  btns.appendChild(genBtn); btns.appendChild(prnBtn);
  left.appendChild(btns);

  const hint = el('div', 'card', `<div class="muted" style="font-size:11px">${esc(t('rp.hint'))}</div>`);
  hint.style.padding = '10px'; hint.className = 'card mt';
  left.appendChild(hint);
  wrap.appendChild(left);

  /* ---- right: report ---- */
  const right = card(t('rp.report'), '🧾');
  right.id = 'reportBody';
  right.appendChild(el('div', 'muted', t('rp.empty')));
  wrap.appendChild(right);
  root.appendChild(wrap);

  const on = id => document.getElementById(id)?.checked !== false;

  function sec(title, ico, inner) {
    return `<div style="margin-bottom:14px;break-inside:avoid">
      <h4 style="margin:0 0 6px"><span class="ico">${ico}</span>${esc(title)}</h4>
      ${inner}</div>`;
  }

  function kv(rows) {
    return `<table class="table" style="font-size:12px"><tbody>${rows.map(([k, v]) =>
      `<tr><td class="muted" style="width:140px">${esc(k)}</td><td>${v}</td></tr>`).join('')}</tbody></table>`;
  }

  genBtn.onclick = () => {
    const parts = [];
    const veh = BF.vehicle();

    /* header with workshop/customer info */
    const cust = document.getElementById('rpCust')?.value || '';
    const tech = document.getElementById('rpTech')?.value || '';
    const shop = document.getElementById('rpShop')?.value || '';
    const rno = document.getElementById('rpNo')?.value ||
      (() => { const n = (BF.store.get('reportSeq', 0) || 0) + 1; BF.store.set('reportSeq', n); return `RPT-${String(n).padStart(4, '0')}`; })();
    parts.push(`<div style="display:flex;justify-content:space-between;align-items:baseline;border-bottom:2px solid #333;padding-bottom:8px;margin-bottom:12px">
      <div><b style="font-size:18px">Bunyan ECU Suite</b><div class="muted" style="font-size:11px">${esc(t('rp.title'))}</div></div>
      <div class="muted" style="font-size:11px">${new Date().toLocaleString()}${rno ? ` · <b>${esc(rno)}</b>` : ''}</div></div>`);
    if (cust || tech || shop) {
      parts.push(`<div style="display:flex;gap:24px;flex-wrap:wrap;margin-bottom:12px;font-size:12px">
        ${cust ? `<div><span class="muted">${t('rp.customer')}:</span> <b>${esc(cust)}</b></div>` : ''}
        ${veh ? `<div><span class="muted">${t('rp.vehicle')}:</span> <b>${esc(veh.make)} ${esc(veh.model)} ${esc(veh.year || '')}</b></div>` : ''}
        ${tech ? `<div><span class="muted">${t('rp.tech')}:</span> <b>${esc(tech)}</b></div>` : ''}
        ${shop ? `<div><span class="muted">${t('rp.shop')}:</span> <b>${esc(shop)}</b></div>` : ''}
      </div>`);
    }

    /* vehicle */
    if (on('secVeh')) {
      if (veh) {
        const ecu = resolveEcu(veh);
        parts.push(sec(t('rp.sec.vehicle'), '🚗', kv([
          [t('rp.make'), esc(veh.make || '—')], [t('rp.model'), esc(veh.model || '—')],
          [t('rp.year'), esc(veh.year || '—')], [t('scan.vin'), `<span class="mono">${esc(veh.vin || '—')}</span>`],
          [t('scan.ecuName'), esc(veh.ecu || veh.name || '—')],
          ...(ecu ? [
            ['ECU', `<b>${esc(ecu.mfr)} ${esc(ecu.name)}</b>`],
            ['Architecture', esc(ecu.arch || '—')],
            ['Flash / EEPROM', `${esc(ecu.flash || '—')} / ${esc(ecu.eeprom || '—')}`],
            ['Protocols', (ecu.proto || []).map(p => `<span class="badge blue" style="margin:1px">${esc(p)}</span>`).join('')],
            ['Security', esc(ecu.sec || '—')],
            ['Fuel', esc(ecu.fuel || '—')],
          ] : []),
        ])));
      } else {
        parts.push(sec(t('rp.sec.vehicle'), '🚗', `<div class="muted">${esc(t('rp.noVehicle'))}</div>`));
      }
    }

    /* latest fault scan */
    if (on('secFault')) {
      const hist = BF.store.get('dtcHistory', []);
      if (hist.length) {
        const s = hist[0];
        const stBadge = m => /07/.test(m) ? 'yellow' : /0A/.test(m) ? 'purple' : 'red';
        const codes = (s.codes || []).map(c => {
          const badge = `<span class="badge ${stBadge(c.mode)}" style="margin:1px 3px 1px 0">${esc(c.code)}</span>`;
          const db = typeof DTC_DB !== 'undefined' ? DTC_DB.find(x => x.code === c.code) : null;
          return db ? `<div style="font-size:11px;padding:2px 0">${badge} <span class="muted">${esc(db.desc)}</span></div>` : badge;
        }).join('');
        parts.push(sec(t('rp.sec.faults'), '⚠️', kv([
          [t('rp.scanTime'), esc(new Date(s.ts).toLocaleString())],
          [t('rp.module'), esc(s.bus || '—')], [t('rp.codes'), codes || '—'],
          [t('rp.totalScans'), hist.length],
        ])));
        /* freeze frames for the codes in this scan */
        const ffHist = BF.store.get('ffHistory', []);
        const ffRows = (s.codes || []).slice(0, 4).map(c => {
          const f = ffHist.find(x => x.code === c.code);
          if (!f) return '';
          const key = ['Engine RPM','Vehicle Speed','Coolant Temperature','Throttle Position',
            'Long Term Fuel Trim B1','Intake Manifold Absolute Pressure','Control Module Voltage'];
          const items = f.rows.filter(r => key.includes(r.name))
            .map(r => `<div class="flex between" style="font-size:11px;padding:1px 0"><span class="muted">${esc(r.name)}</span><b class="mono">${r.v} ${esc(r.unit)}</b></div>`).join('');
          return `<div style="border:1px solid #ddd;border-radius:6px;padding:8px;margin-top:6px">
            <b class="mono">${esc(f.code)}</b> <span class="muted" style="font-size:10px">${esc(f.desc || '')}</span>
            <div style="margin-top:4px">${items}</div></div>`;
        }).join('');
        if (ffRows) parts.push(`<div style="margin-bottom:14px"><div class="muted" style="font-size:11px;margin-bottom:4px">❄ ${esc(t('rp.sec.ff'))}</div>${ffRows}</div>`);
      } else {
        parts.push(sec(t('rp.sec.faults'), '⚠️', `<div class="muted">${esc(t('rp.noScans'))}</div>`));
      }
    }

    /* live snapshot */
    if (on('secLive') && BF.sim) {
      const g = BF.sim.snapshot();
      parts.push(sec(t('rp.sec.live'), '📡', kv([
        ['RPM', `${g.rpm.toFixed(0)}`], [t('rp.speed'), `${g.speedKmh.toFixed(0)} km/h`],
        [t('volt.title'), `${g.volt.toFixed(2)} V`], [t('rp.coolant'), `${g.coolantC.toFixed(0)} °C`],
        ['Odometer', `${g.odoKm.toFixed(0)} km`], [t('rp.fuel'), `${g.fuelLevelPct.toFixed(0)} %`],
        ['Mode', esc(g.mode || '—')], [t('rp.engine'), g.engineOn ? 'ON' : 'OFF'],
      ])));
    }

    /* vehicle health score */
    if (on('secHealth') && BF.sim) {
      const g = BF.sim.snapshot();
      let score = 100;
      const hist = BF.store.get('dtcHistory', []);
      const active = hist.length ? (hist[0].codes || []).length : 0;
      score -= Math.min(40, active * 8);
      const svc = BF.store.get('serviceRecords', {});
      const vehId = veh ? (veh.id || veh.vin || '') : '';
      const items = (typeof SERVICE_ITEMS !== 'undefined') ? SERVICE_ITEMS : [];
      const overdue = items.filter(it => {
        const r = svc[vehId + ':' + it.id] || svc[it.id];
        if (!r) return false;
        const kmOK = (g.odoKm - (r.km || 0)) < (it.km || 99999);
        const moOK = r.ts && (Date.now() - r.ts) < (it.months || 99) * 30 * 864e5;
        return !(kmOK && moOK);
      }).length;
      score -= Math.min(30, overdue * 6);
      if (g.volt < 12) score -= 15;
      if (g.coolantC > 105) score -= 15;
      score = Math.max(0, Math.round(score));
      const col = score >= 80 ? 'green' : score >= 50 ? 'yellow' : 'red';
      parts.push(sec(t('rp.sec.health'), '❤️', kv([
        [t('rp.healthScore'), `<span class="badge ${col}" style="font-size:14px"><b>${score}%</b></span>`],
        [t('rp.activeFaults'), active], [t('rp.overdueSvc'), overdue],
      ])));
    }

    /* service status */
    if (on('secService')) {
      const svc = BF.store.get('serviceRecords', {});
      const recs = Object.keys(svc).length;
      const vehId = veh ? (veh.id || veh.vin || '') : '';
      const done = (typeof SERVICE_ITEMS !== 'undefined') ? SERVICE_ITEMS.filter(it => svc[vehId + ':' + it.id] || svc[it.id]).length : 0;
      const total = (typeof SERVICE_ITEMS !== 'undefined') ? SERVICE_ITEMS.length : 0;
      parts.push(sec(t('rp.sec.service'), '🔧', kv([
        [t('rp.svcDone'), `${done} / ${total}`], [t('rp.svcTotal'), recs],
      ])));
    }

    /* work orders summary */
    if (on('secJobs')) {
      const jobs = BF.store.get('jobs', []);
      if (jobs.length) {
        const byStatus = {};
        jobs.forEach(j => byStatus[j.status || 'open'] = (byStatus[j.status || 'open'] || 0) + 1);
        const revenue = jobs.reduce((s, j) => s + (+j.total || +j.labor + +j.parts || 0), 0);
        parts.push(sec(t('rp.sec.jobs'), '📋', kv([
          [t('rp.jobsTotal'), jobs.length],
          ['Open', byStatus.open || 0], ['In Progress', byStatus.progress || 0],
          ['Done', byStatus.done || 0], ['Invoiced', byStatus.invoiced || 0],
          [t('rp.revenue'), `<b>${BF.currency()}${Math.round(revenue).toLocaleString()}</b>`],
        ])));
      }
    }

    /* auto-recommendations from active fault families */
    if (on('secReco')) {
      const hist = BF.store.get('dtcHistory', []);
      const codes = hist.length ? (hist[0].codes || []) : [];
      if (codes.length) {
        const fams = [...new Set(codes.map(c => dtcFamily(c.code)[0]))];
        const recMap = {
          sensors: 'proc.s1', fuel: 'proc.f1', misfire: 'proc.mf1', emissions: 'proc.e1',
          idle: 'proc.i1', transmission: 'proc.t1', network: 'proc.n1', computer: 'proc.c1',
          powertrain: 'proc.s1', drivetrain: 'proc.t1', hybrid: 'proc.c1',
          manufacturer: 'proc.s1', chassis: 'proc.n1', body: 'proc.c1',
        };
        const items = fams.slice(0, 6).map(f =>
          `<li style="margin:4px 0"><b>${esc(t(FAMILY_LABEL[f] || f))}:</b> ${esc(t(recMap[f] || 'proc.s1'))}</li>`).join('');
        parts.push(sec(t('rp.sec.reco'), '💡', `<ol style="margin-inline-start:18px;font-size:12px">${items}</ol>`));
      }
    }

    /* workshop data */
    if (on('secData')) {
      const recs = BF.store.get('recordings', []);
      const snaps = BF.store.get('snapshots', []);
      const svc = BF.store.get('serviceRecords', {});
      const at = BF.store.get('activeTune', null);
      parts.push(sec(t('rp.sec.data'), '🗄️', kv([
        [t('rp.recordings'), recs.length], [t('rp.snapshots'), snaps.length],
        [t('rp.serviceRecs'), Object.keys(svc).length],
        [t('rp.odometer'), `${BF.store.get('odometer', 0)} km`],
        ...(at ? [['Active Tune', `<b style="color:var(--accent)">⚡ ${esc(at.name)}</b>`]] : []),
      ])));
    }

    parts.push(`<div class="muted" style="font-size:10px;border-top:1px solid #ccc;padding-top:6px;margin-top:10px">${esc(t('rp.footer'))}</div>`);
    if (tech || cust) {
      parts.push(`<div style="margin-top:24px;display:flex;gap:40px;font-size:11px">
        <div style="flex:1;border-top:1px solid #333;padding-top:4px">${esc(tech || t('rp.tech'))}</div>
        <div style="flex:1;border-top:1px solid #333;padding-top:4px">${esc(cust || t('rp.customer'))}</div>
      </div>`);
    }

    const box = document.getElementById('reportBody');
    box.innerHTML = `<div id="reportDoc">${parts.join('')}</div>`;
    prnBtn.classList.remove('hidden');
    addHistory('report');
    toast(t('rp.generated'));
  };

  prnBtn.onclick = () => window.print();
}
