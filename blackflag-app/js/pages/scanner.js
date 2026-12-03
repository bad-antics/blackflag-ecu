/* ============ ECU Scanner ============ */
const SCAN_MODULES = [
  { name: 'ECM/PCM', addr: '0x7E0', proto: 'CAN 500k', bus: 'Powertrain' },
  { name: 'TCM', addr: '0x7E1', proto: 'CAN 500k', bus: 'Powertrain' },
  { name: 'ABS/ESP', addr: '0x7E4', proto: 'CAN 500k', bus: 'Chassis' },
  { name: 'Airbag', addr: '0x7E2', proto: 'CAN 500k', bus: 'Body' },
  { name: 'Instrument Cluster', addr: '0x7E3', proto: 'CAN 500k', bus: 'Body' },
  { name: 'BCM', addr: '0x7B0', proto: 'KWP2000', bus: 'Body' },
  { name: 'Gateway', addr: '0x7E0', proto: 'DoIP', bus: 'Diagnostics' },
];
const DTC_POOL = [
  ['P0300', 'Random/Multiple Cylinder Misfire Detected'],
  ['P0171', 'System Too Lean (Bank 1)'],
  ['P0420', 'Catalyst System Efficiency Below Threshold'],
  ['U0100', 'Lost Communication with ECM/PCM'],
  ['C0035', 'Left Front Wheel Speed Sensor Circuit'],
  ['B1000', 'ECU Malfunction'],
  ['P0128', 'Coolant Thermostat Below Regulating Temp'],
  ['P0442', 'EVAP System Small Leak Detected'],
];

/* description lookup: sim pool → full 12k DTC library */
function dtcDesc(code) {
  const p = DTC_POOL.find(x => x[0] === code);
  if (p) return p[1];
  const d = (typeof DTC_DB !== 'undefined') ? DTC_DB.find(x => x.code === code) : null;
  return d ? d.desc : 'Unknown fault';
}

function page_scanner(root) {
  const wrap = el('div', 'grid');
  wrap.style.gridTemplateColumns = '320px 1fr';
  wrap.style.gap = '14px';

  // left: controls
  const left = card(t('scan.title'), '📡');
  left.appendChild(el('div', 'muted mb', t('scan.subtitle')));
  const cv = BF.vehicle();
  if (cv) {
    const vb = el('div', 'badge blue mb');
    vb.textContent = `🚗 ${cv.make} ${cv.model}${cv.ecu ? ' — ' + cv.ecu : ''}`;
    left.appendChild(vb);
  }
  const busLbl = el('label', 'fld', t('scan.bus') || 'Bus');
  left.appendChild(busLbl);
  const busSel = document.createElement('select');
  busSel.innerHTML = `<option>CAN 500k</option><option>CAN 250k</option><option>K-Line 10.4k</option><option>J1850 PWM</option><option>DoIP</option>`;
  const busRow = el('div', 'form-row'); busRow.appendChild(busSel);
  left.appendChild(busRow);
  const prog = progressBar(0); prog.className = 'progress mb'; prog.id = 'scanProg';
  left.appendChild(prog);
  const status = el('div', 'flex between center'); status.id = 'scanStatusWrap';
  status.innerHTML = `<span class="muted" id="scanStatus"></span><span class="muted mono" id="scanMeta" style="font-size:11px"></span>`;
  left.appendChild(status);
  const btns = el('div', 'flex gap8 wrap');
  const startBtn = el('button', 'btn primary', `▶ ${t('scan.start')}`);
  const stopBtn = el('button', 'btn danger hidden', `■ ${t('scan.stop')}`);
  btns.appendChild(startBtn); btns.appendChild(stopBtn);
  left.appendChild(btns);
  wrap.appendChild(left);

  // right: results
  const right = el('div'); right.style.display = 'grid'; right.style.gap = '14px'; right.style.alignContent = 'start';

  const modsCard = card(t('scan.detected'), '🔌');
  modsCard.id = 'modsCard';
  modsCard.innerHTML = `<div class="muted">${t('scan.noModules')}</div>`;
  right.appendChild(modsCard);

  const dtcCard = card(t('scan.codes'), '⚠️');
  dtcCard.id = 'dtcCard';
  dtcCard.innerHTML = `<div class="muted">—</div>`;
  right.appendChild(dtcCard);

  const infoCard = card(t('scan.vehicleInfo'), '🚗');
  infoCard.id = 'info09Card';
  infoCard.innerHTML = `<div class="muted">—</div>`;
  right.appendChild(infoCard);

  const expCard = card(t('scan.report'), '📄');
  expCard.id = 'expCard';
  const expBtn = el('button', 'btn sm hidden', `📥 ${t('common.export')}`);
  expBtn.id = 'scanExport';
  const repBtn = el('button', 'btn sm hidden ml8', `📄 ${t('scan.report')}`);
  repBtn.id = 'scanReport';
  const txtBtn = el('button', 'btn sm hidden ml8', `📃 ${t('scan.txtReport')}`);
  txtBtn.id = 'scanTxt';
  const mailBtn = el('button', 'btn sm hidden ml8', `✉ ${t('scan.emailReport')}`);
  mailBtn.id = 'scanMail';
  const btnRow = el('div', 'flex gap8'); btnRow.appendChild(expBtn); btnRow.appendChild(repBtn); btnRow.appendChild(txtBtn); btnRow.appendChild(mailBtn);
  expCard.appendChild(btnRow);
  right.appendChild(expCard);

  wrap.appendChild(right);
  root.appendChild(wrap);

  let scanning = false, timer = null, found = [];

  let scanT0 = 0;
  function setProg(p, txt) {
    const bar = document.getElementById('scanProg');
    if (!bar) return;
    bar.firstElementChild.style.width = p + '%';
    const st = document.getElementById('scanStatus');
    if (st) st.textContent = txt || '';
    const meta = document.getElementById('scanMeta');
    if (meta && scanning) {
      const el2 = Math.floor((Date.now() - scanT0) / 1000);
      meta.textContent = `${found.length}/${SCAN_MODULES.length} · ${el2}s`;
    } else if (meta) meta.textContent = '';
  }

  function logFound(mod) {
    found.push(mod);
    renderMods();
  }

  function renderMods() {
    const c = document.getElementById('modsCard');
    if (!found.length) { c.innerHTML = `<div class="muted">${t('scan.noModules')}</div>`; return; }
    const totalCodes = found.reduce((s, m) => s + m.codes.length, 0);
    const summary = el('div', 'flex gap8 wrap mb8');
    summary.innerHTML =
      `<span class="badge blue">${found.length} ${esc(t('scan.detected'))}</span>` +
      `<span class="badge ${totalCodes ? 'red' : 'green'}">${totalCodes} DTC</span>`;
    if (totalCodes) {
      const jb = el('button', 'btn sm', `🧾 ${t('job.new')}`);
      jb.onclick = () => {
        const allCodes = [...new Set(found.flatMap(m => m.codes))];
        const v = BF.vehicle && BF.vehicle();
        BF.store.set('jobDraft', { codes: allCodes, vehicle: v ? (v.make + ' ' + (v.model || '')) : '', complaint: allCodes.join(', ') });
        location.hash = '#/jobs';
      };
      summary.appendChild(jb);
    }
    c.innerHTML = '';
    c.appendChild(el('h3', '', `<span class="ico">🔌</span>${t('scan.detected')} (${found.length})`));
    c.appendChild(summary);
    c.appendChild(table(
      [t('scan.module'), t('scan.address'), t('scan.protocol'), t('common.status'), t('scan.codes'), ''],
      found.map((m, i) => [
        `<b>${esc(m.name)}</b>`,
        `<span class="mono">${m.addr}</span>`,
        `<span class="badge blue">${m.proto}</span>`,
        `<span class="badge green">${t('common.online')}</span>`,
        m.codes.length ? m.codes.map(c => `<span class="badge red mono">${c}</span>`).join(' ') : '—',
        `<button class="btn sm" data-dtc="${i}">${t('scan.readCodes')}</button>`
      ])
    ));
    c.querySelectorAll('[data-dtc]').forEach(b => {
      b.onclick = () => showDtcs(+b.dataset.dtc);
    });
  }

  function renderMode09() {
    const c = document.getElementById('info09Card');
    if (!c) return;
    const veh = BF.vehicle() || {};
    const rows = [
      [t('scan.vin'), `<span class="mono">${esc(BF.maskVin(veh.vin) || '1HGCM82633A004352')}</span>`],
      [t('scan.cvn'), `<span class="badge orange mono">${m9Value('03', veh)}</span>`],
      [t('scan.calid'), `<span class="mono">${m9Value('02', veh)}</span>`],
      [t('scan.ecuName'), `<span class="badge blue">${esc(m9Value('06', veh))}</span>`],
    ];
    c.innerHTML = `<h3><span class="ico">🚗</span>${t('scan.vehicleInfo')}</h3>
      <div class="grid cols-2 gap8">${rows.map(([k,v]) =>
        `<div><div class="muted" style="font-size:11px">${k}</div><div style="margin-top:2px">${v}</div></div>`).join('')}</div>
      <div class="muted" style="font-size:11px;margin-top:8px">Mode 09 — VIN, CVN, CALID, ECU name</div>`;
  }

  function showDtcs(i) {
    const m = found[i];
    const c = document.getElementById('dtcCard');
    c.innerHTML = `<h3><span class="ico">⚠️</span>${m.name} — ${t('scan.codes')}</h3>`;
    if (!m.codes.length) { c.appendChild(emptyState('✅', t('scan.noModules'), '')); return; }
    c.appendChild(table(
      ['DTC', t('common.description'), t('common.status'), 'Mode'],
      m.codes.map(code => {
        const d = [code, dtcDesc(code)];
        const mode = BF.pick(['03 Stored','07 Pending','0A Permanent']);
        const badgeCls = mode === '03 Stored' ? 'red' : mode === '07 Pending' ? 'yellow' : 'purple';
        return [`<span class="mono badge red">${d[0]}</span>`, esc(d[1]),
          `<span class="badge ${mode === '0A Permanent' ? 'purple' : 'yellow'}">${mode === '0A Permanent' ? t('dtc.permanent') : t('dtc.pending')}</span>`,
          `<span class="mono muted">${mode.split(' ')[0]}</span>`];
      })
    ));
    const btnRow = el('div', 'flex gap8 mt');
    const clr = el('button', 'btn danger sm', `🗑 ${t('scan.clearCodes')}`);
    const ff = el('button', 'btn sm', `❄ ${t('scan.freezeFrame')}`);
    btnRow.appendChild(clr); btnRow.appendChild(ff);
    c.appendChild(btnRow);
    const ffBox = el('div', 'mt hidden'); ffBox.id = 'ffBox';
    c.appendChild(ffBox);
    ff.onclick = () => {
      const box = document.getElementById('ffBox');
      if (!box) return;
      if (!box.classList.contains('hidden')) { box.classList.add('hidden'); return; }
      // freeze frame shows the real simulated snapshot at fault time
      const S = BF.sim.snapshot();
      const FF = { '010C': ['RPM', S.rpm + ' rpm'], '010D': ['Speed', S.speedKmh + ' km/h'],
        '0105': ['Coolant', S.coolantC + ' °C'], '010F': ['Intake', S.intakeC + ' °C'],
        '0111': ['Throttle', S.throttlePct + ' %'], '0104': ['Load', S.loadPct + ' %'],
        '0106': ['STFT', S.stft1 + ' %'], '0107': ['LTFT', S.ltft1 + ' %'] };
      const PIDS = Object.keys(FF);
      const rows = PIDS.map(pid => {
        const [n, v] = FF[pid];
        return `<tr><td class="mono muted">${pid}</td><td>${n}</td><td class="mono"><b>${v}</b></td></tr>`;
      }).join('');
      box.classList.remove('hidden');
      box.innerHTML = `<div class="card" style="border-color:var(--blue)">
        <h3 style="font-size:13px"><span class="ico">❄</span>${t('scan.freezeFrame')} — ${esc(m.name)}</h3>
        <div class="muted" style="font-size:11px">${new Date().toLocaleString()}</div>
        <table class="table mt"><tbody>${rows}</tbody></table>
        <div class="muted" style="font-size:11px">Mode 02 — Freeze Frame Data</div></div>`;
    };
  }

  function startScan() {
    if (scanning) return;
    scanning = true; found = [];
    scanT0 = Date.now();
    startBtn.classList.add('hidden'); stopBtn.classList.remove('hidden');
    document.getElementById('dtcCard').innerHTML = '<div class="muted">—</div>';
    setProg(0, t('scan.scanning'));
    let pct = 0, idx = 0;
    timer = setInterval(() => {
      pct += BF.rand(4, 12);
      if (idx < SCAN_MODULES.length && pct > idx * 12 + 5) {
        const base = SCAN_MODULES[idx];
        const hasCodes = Math.random() < 0.45;
        const codes = hasCodes ? Array.from({length: BF.ri(1,3)}, () => BF.pick(DTC_POOL)[0]) : [];
        logFound({ ...base, codes });
        idx++;
      }
      if (pct >= 100 || idx >= SCAN_MODULES.length) {
        pct = 100;
        setTimeout(() => {
          scanning = false; clearInterval(timer);
          startBtn.classList.remove('hidden'); stopBtn.classList.add('hidden');
          setProg(100, t('common.done'));
          document.getElementById('scanExport').classList.remove('hidden');
          document.getElementById('scanReport').classList.remove('hidden');
          document.getElementById('scanTxt').classList.remove('hidden');
          document.getElementById('scanMail').classList.remove('hidden');
          renderMode09();
          addHistory('scan');
          // save fault snapshot for the Fault Tracker
          const snap = {
            ts: Date.now(),
            vehicle: BF.vehicle() ? `${BF.vehicle().make || ''} ${BF.vehicle().model || ''}`.trim() : null,
            bus: busSel.value,
            codes: []
          };
          found.forEach(m => m.codes.forEach(c =>
            snap.codes.push({ code: c, module: m.name, mode: BF.pick(['03 Stored', '07 Pending', '0A Permanent']) })));
          if (snap.codes.length) {
            const hist = BF.store.get('dtcHistory', []);
            hist.unshift(snap);
            BF.store.set('dtcHistory', hist.slice(0, 50));
          }
          toast(t('common.done'));
        }, 400);
      }
      setProg(Math.min(100, pct));
    }, 350);
    BFApp.timers.push(timer);
  }

  function stopScan() {
    scanning = false; clearInterval(timer);
    startBtn.classList.remove('hidden'); stopBtn.classList.add('hidden');
    setProg(0, '');
  }

  startBtn.onclick = startScan;
  stopBtn.onclick = stopScan;

  document.getElementById('scanExport').onclick = () => {
    const rows = [];
    found.forEach(m => {
      if (m.codes.length) {
        m.codes.forEach(c => rows.push([m.name, m.addr, m.proto, c]));
      } else {
        rows.push([m.name, m.addr, m.proto, '']);
      }
    });
    downloadCSV('scan_results.csv',
      ['Module','Address','Protocol','DTC'], rows);
    toast(t('toast.exported'));
  };

  document.getElementById('scanReport').onclick = () => {
    let html = `<!DOCTYPE html><html dir="${LANG === 'ar' ? 'rtl' : 'ltr'}"><head><meta charset="utf-8">
      <title>Bunyan Scan Report</title>
      <style>body{font-family:Segoe UI,Tahoma,sans-serif;max-width:800px;margin:30px auto;color:#222}
      h1{color:#ff6b1a;border-bottom:2px solid #ff6b1a;padding-bottom:8px}
      h2{color:#444;margin-top:20px}table{width:100%;border-collapse:collapse;margin:10px 0}
      td,th{border:1px solid #ccc;padding:7px;text-align:start;font-size:13px}
      .meta{color:#666;font-size:12px}.ok{color:green}.warn{color:#b8860b;font-weight:bold}</style></head><body>
      <h1>🏴 Bunyan ECU — ${t('scan.report')}</h1>
      <div class="meta">${new Date().toLocaleString()} | Bus: ${busSel.value} | ${t('set.simNote')}</div>
      <h2>${t('scan.detected')} (${found.length})</h2><table>
      <tr><th>${t('scan.module')}</th><th>${t('scan.address')}</th><th>${t('scan.protocol')}</th><th>${t('scan.codes')}</th></tr>`;
    found.forEach(m => {
      html += `<tr><td><b>${esc(m.name)}</b></td><td class="mono">${m.addr}</td><td>${m.proto}</td>
        <td>${m.codes.length ? m.codes.map(c => `<span style="color:#c00">${c}</span>`).join(', ') : '—'}</td></tr>`;
    });
    html += `</table><h2>${t('scan.codes')}</h2>`;
    const allCodes = [];
    found.forEach(m => m.codes.forEach(c => {
      const d = [c, dtcDesc(c)];
      allCodes.push({ code: c, desc: d[1], module: m.name });
    }));
    if (!allCodes.length) html += `<div class="meta">—</div>`;
    else {
      html += `<table><tr><th>DTC</th><th>${t('common.description')}</th><th>${t('scan.module')}</th></tr>`;
      allCodes.forEach(c => { html += `<tr><td class="mono" style="color:#c00"><b>${c.code}</b></td><td>${esc(c.desc)}</td><td>${esc(c.module)}</td></tr>`; });
      html += `</table>`;
    }
    html += `<div class="warn">${t('clone.brick')}</div>
      <div style="margin-top:24px"><button onclick="window.print()" style="padding:10px 24px;background:#ff6b1a;color:#fff;border:none;border-radius:8px;font-size:14px;cursor:pointer">🖨 Print / Save as PDF</button></div>
      </body></html>`;
    const blob = new Blob([html], { type: 'text/html' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'scan_report_' + Date.now() + '.html';
    a.click();
    toast(t('toast.exported'));
  };

  /* obdium-style plain-text report: grouped by status, freeze frame + AI notes */
  document.getElementById('scanTxt').onclick = () => {
    const veh = BF.vehicle && BF.vehicle();
    const lines = [];
    const rule = title => lines.push('', title, '-'.repeat(title.length));
    const wrap = (text, indent, marker = '') => {
      const words = String(text).split(/\s+/).filter(Boolean);
      let prefix = indent + marker, line = '';
      for (const w of words) {
        if (line && (prefix + line + ' ' + w).length > 76) { lines.push(prefix + line); prefix = indent + ' '.repeat(marker.length); line = w; }
        else line = line ? line + ' ' + w : w;
      }
      if (line) lines.push(prefix + line);
    };
    lines.push('Bunyan ECU trouble code report');
    if (veh && (veh.make || veh.model)) lines.push(`Vehicle: ${[veh.year, veh.make, veh.model].filter(Boolean).join(' ')}`);
    lines.push(`Scanned: ${new Date().toLocaleString()}`);
    const all = [];
    found.forEach(m => m.codes.forEach(c => all.push({ code: c, module: m.name })));
    lines.push(`Codes: ${all.length || 'none'}`);
    const ffHist = BF.store.get('ffHistory', []);
    const aiCache = BF.store.get('aiExplainCache', {});
    const statusOf = c => {
      const snap = (BF.store.get('dtcHistory', [])[0] || {}).codes || [];
      const hit = snap.find(x => x.code === c.code);
      return hit ? hit.mode : '03 Stored';
    };
    const order = { '03 Stored': 0, '0A Permanent': 1, '07 Pending': 2 };
    const sorted = [...all].sort((a, b) => (order[statusOf(a)] ?? 3) - (order[statusOf(b)] ?? 3) || a.code.localeCompare(b.code));
    const groups = [['03 Stored', 'STORED CODES'], ['07 Pending', 'PENDING CODES'], ['0A Permanent', 'PERMANENT CODES']];
    for (const [mode, title] of groups) {
      const grp = sorted.filter(c => statusOf(c) === mode);
      if (!grp.length) continue;
      rule(title);
      for (const c of grp) {
        lines.push('', `${c.code}  ${dtcDesc(c.code) || 'No description available'}`);
        const ex = typeof dtcOfflineExplain === 'function' ? dtcOfflineExplain(c.code) : null;
        if (ex) lines.push(`        ${ex.system}${ex.area ? ', ' + ex.area : ''}${ex.generic === false ? ' (manufacturer-specific code)' : ''}`);
        const ff = ffHist.find(x => x.code === c.code);
        if (ff && ff.rows && ff.rows.length) {
          lines.push('        When this code was set:');
          const width = Math.max(...ff.rows.map(r => (r.name || '').length));
          ff.rows.slice(0, 12).forEach(r => { const c = BF.convert(r.v, r.unit); lines.push(`          ${(r.name || '').padEnd(width)}  ${c.v} ${c.u || ''}`.trimEnd()); });
        }
        const ai = typeof aiCacheKey === 'function' ? aiCache[aiCacheKey({ code: c.code }, veh)] : null;
        if (ai) { lines.push('        Explanation (AI):'); wrap(ai, '          '); }
      }
    }
    lines.push('', 'Made with Bunyan ECU Suite.');
    const blob = new Blob([lines.join('\n') + '\n'], { type: 'text/plain;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'trouble_codes_' + Date.now() + '.txt';
    a.click();
    toast(t('toast.exported'));
  };

  document.getElementById('scanMail').onclick = () => {
    const totalCodes = found.reduce((s, m) => s + m.codes.length, 0);
    const veh = BF.vehicle();
    const vehLine = veh ? `Vehicle: ${veh.make || ''} ${veh.model || ''} ${veh.year || ''}\n` : '';
    let body = `Bunyan ECU Scan Report\n${'='.repeat(40)}\n` +
      `Date: ${new Date().toLocaleString()}\nBus: ${busSel.value}\n${vehLine}\n` +
      `Modules found: ${found.length} | DTCs: ${totalCodes}\n\n`;
    found.forEach(m => {
      body += `■ ${m.name} (${m.addr}) [${m.proto}]\n`;
      if (m.codes.length) m.codes.forEach(c => {
        const d = [c, dtcDesc(c)];
        body += `   ${c} — ${d[1]}\n`;
      });
      else body += '   No codes\n';
      body += '\n';
    });
    body += `— Generated by Bunyan ECU Suite (simulation)`;
    const subj = encodeURIComponent(`ECU Scan Report — ${totalCodes} DTCs`);
    const bdy = encodeURIComponent(body);
    window.open(`mailto:?subject=${subj}&body=${bdy}`, '_blank');
    toast(t('toast.saved'));
  };
}
