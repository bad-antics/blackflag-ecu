/* ============ Diagnostic Report ============ */
/* Assembles vehicle info, latest fault scan, live snapshot and workshop
   data into a clean printable report (uses the global print stylesheet). */

function page_report(root) {
  const wrap = el('div', 'grid cols-2');
  wrap.style.gridTemplateColumns = 'minmax(280px,1fr) 1.8fr';

  /* ---- left: controls ---- */
  const left = card(t('rp.title'), '📄');
  left.appendChild(el('div', 'muted mb', t('rp.subtitle')));

  const opts = el('div', 'mb');
  [['secVeh','rp.sec.vehicle'],['secFault','rp.sec.faults'],['secLive','rp.sec.live'],['secData','rp.sec.data']]
    .forEach(([id, key], i) => {
      const l = el('label', 'flex gap8', `<input type="checkbox" id="${id}" ${i < 3 ? 'checked' : ''}> ${esc(t(key))}`);
      l.style.cssText = 'font-size:13px;padding:4px 0;cursor:pointer';
      opts.appendChild(l);
    });
  left.appendChild(opts);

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

    /* header */
    parts.push(`<div style="display:flex;justify-content:space-between;align-items:baseline;border-bottom:2px solid #333;padding-bottom:8px;margin-bottom:12px">
      <div><b style="font-size:18px">Bunyan ECU Suite</b><div class="muted" style="font-size:11px">${esc(t('rp.title'))}</div></div>
      <div class="muted" style="font-size:11px">${new Date().toLocaleString()}</div></div>`);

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
        const codes = (s.codes || []).map(c =>
          `<span class="badge ${stBadge(c.mode)}" style="margin:1px 3px 1px 0">${esc(c.code)}</span>`).join('');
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

    const box = document.getElementById('reportBody');
    box.innerHTML = `<div id="reportDoc">${parts.join('')}</div>`;
    prnBtn.classList.remove('hidden');
    addHistory('report');
    toast(t('rp.generated'));
  };

  prnBtn.onclick = () => window.print();
}
