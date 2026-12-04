/* ============ OBD-II Mode $06 — On-Board Monitoring ============ */
/* SAE J1979 Mode 06: results of the vehicle's own continuous/intrusive monitors.
   Each test reports TID/CID, engineering units, min/max thresholds and the
   measured value with a PASS / FAIL / INCOMPLETE / NOT_APPLICABLE status. */

const M6_TESTS = [
  // [TID, CID, name, system, unit, min, max]
  ['0x01','0x01','Misfire Monitor — Cyl 1','Misfire','counts',0,50],
  ['0x01','0x02','Misfire Monitor — Cyl 2','Misfire','counts',0,50],
  ['0x01','0x03','Misfire Monitor — Cyl 3','Misfire','counts',0,50],
  ['0x01','0x04','Misfire Monitor — Cyl 4','Misfire','counts',0,50],
  ['0x21','0x01','Catalyst Monitor 1','Catalyst','ratio',0.5,1.5],
  ['0x21','0x02','Catalyst Monitor 2','Catalyst','ratio',0.5,1.5],
  ['0x31','0x01','O2 Sensor Heater B1S1','O2 Sensor','mA',0,3000],
  ['0x33','0x01','O2 Response B1S1','O2 Sensor','s',0,100],
  ['0x33','0x02','O2 Response B2S1','O2 Sensor','s',0,100],
  ['0x3B','0x01','EVAP Monitor','EVAP','mbar',-500,500],
  ['0x3C','0x01','EGR Monitor','EGR','%',0,100],
  ['0x41','0x01','NMHC Catalyst Monitor','Catalyst','ratio',0.5,1.5],
  ['0x42','0x01','O2 Sensor Slow Response','O2 Sensor','s',0,120],
  ['0x45','0x01','A/C Refrigerant Monitor','A/C','g',300,600],
  ['0x46','0x01','Secondary Air Monitor','Air','s',0,300],
  ['0x49','0x01','Heated Catalyst Monitor','Catalyst','ratio',0.5,1.5],
  ['0x4A','0x01','EGR/VVT Monitor','VVT','ms',0,2000],
  ['0x4B','0x01','Boost Pressure Monitor','Boost','kPa',0,300],
];

const M6_STATUS = { PASS:'pass', FAIL:'fail', INC:'incomplete', NA:'na' };

function page_obd06(root) {
  const wrap = el('div', 'grid cols-2');
  wrap.style.gridTemplateColumns = 'minmax(300px,1.2fr) 1fr';

  /* ---- left: controls + summary ---- */
  const left = card(t('m6.title'), '🧪');
  left.appendChild(el('div', 'muted mb', t('m6.subtitle')));

  const btnRow = el('div', 'flex gap8 mb');
  const runBtn = el('button', 'btn primary', `▶ ${t('m6.run')}`);
  const expBtn = el('button', 'btn', `⬇ ${t('common.export')}`);
  expBtn.disabled = true;
  btnRow.appendChild(runBtn); btnRow.appendChild(expBtn);
  left.appendChild(btnRow);

  const progWrap = el('div', 'hidden');
  const progLbl = el('div', 'muted', ''); progLbl.style.fontSize = '12px';
  const progBar = progressBar(0);
  progWrap.appendChild(progLbl); progWrap.appendChild(progBar);
  left.appendChild(progWrap);

  const sumBox = el('div', 'mt'); sumBox.id = 'm6sum';
  left.appendChild(sumBox);

  const note = el('div', 'card', `<div class="muted" style="font-size:11px">${esc(t('m6.note'))}</div>`);
  note.style.padding = '10px';
  left.appendChild(note);
  wrap.appendChild(left);

  /* ---- right: results table ---- */
  const right = card(t('m6.results'), '📋');
  right.id = 'm6results';
  right.appendChild(el('div', 'muted', t('m6.empty')));
  wrap.appendChild(right);
  root.appendChild(wrap);

  let running = false, results = [];

  // measured values derived from the live simulator state
  function m6Val(tid, unit, mn, mx) {
    const S = BF.sim.state;
    if (tid === '0x01') return +(S.rpm / 2500 * BF.rand(0.2, 1.8)).toFixed(1);          // misfire counts rise with rpm
    if (tid === '0x21' || tid === '0x41' || tid === '0x49')                            // catalyst ratio drifts with fuel trim
      return +(0.95 + (S.stft1 + S.ltft1) * 0.012 + BF.rand(-0.06, 0.06)).toFixed(2);
    if (tid === '0x31') return +(600 + S.o2up * 900 + BF.rand(-80, 80)).toFixed(0);     // O2 heater mA
    if (tid === '0x33' || tid === '0x42') return +(90 - S.rpm / 220 + BF.rand(-8, 8)).toFixed(0); // faster response at high rpm
    if (tid === '0x3B') return +(BF.rand(-60, 60)).toFixed(0);                          // evap mbar
    if (tid === '0x3C') return +(S.loadPct * BF.rand(0.5, 1.2)).toFixed(0);             // egr % follows load
    if (tid === '0x45') return +(430 + BF.rand(-40, 40)).toFixed(0);                    // refrigerant g
    if (tid === '0x46') return +(BF.rand(10, 120)).toFixed(0);                          // secondary air s
    if (tid === '0x4A') return +(S.rpm / 8 + BF.rand(-30, 30)).toFixed(0);              // vvt ms rises with rpm
    if (tid === '0x4B') return +(S.mapKpa * 1.05 + BF.rand(-5, 5)).toFixed(0);           // boost ≈ MAP
    return +(BF.rand(mn, mx * 0.8)).toFixed(2);
  }

  const badge = s => {
    const cls = s === 'PASS' ? 'green' : s === 'FAIL' ? 'red' : s === 'INC' ? 'yellow' : 'gray';
    return `<span class="badge ${cls}">${t('m6.' + M6_STATUS[s].toLowerCase())}</span>`;
  };

  function render() {
    const box = document.getElementById('m6results');
    if (!box) return;
    if (!results.length) { box.innerHTML = `<h3><span class="ico">📋</span>${esc(t('m6.results'))}</h3><div class="muted">${esc(t('m6.empty'))}</div>`; return; }
    box.innerHTML = `<h3><span class="ico">📋</span>${esc(t('m6.results'))}</h3>`;
    box.appendChild(table(
      [t('m6.test'), 'TID/CID', t('m6.unit'), t('m6.min'), t('m6.max'), t('m6.value'), t('m6.status')],
      results.map(r => [
        `${r.sys} — ${r.name}`, `<code>${r.tid}/${r.cid}</code>`, r.unit,
        r.min.toFixed(r.unit === 'counts' ? 0 : 1), r.max.toFixed(r.unit === 'counts' ? 0 : 1),
        `<b>${r.val.toFixed(r.unit === 'counts' || r.unit === 'g' ? 0 : 1)}</b>`, badge(r.status)
      ])
    ));
  }

  function renderSummary() {
    const box = document.getElementById('m6sum');
    if (!box || !results.length) { if (box) box.innerHTML = ''; return; }
    const n = s => results.filter(r => r.status === s).length;
    box.innerHTML = `<div class="grid cols-4 gap8">` +
      [['pass', n('PASS'), 'green'], ['fail', n('FAIL'), 'red'], ['incomplete', n('INC'), 'yellow'], ['notapplicable', n('NA'), 'gray']]
        .map(([k, v, c]) => `<div class="card stat-card" style="padding:10px;text-align:center">
          <div class="num" style="color:var(--${c === 'gray' ? 'muted' : c})">${v}</div>
          <div class="lbl">${esc(t('m6.' + k))}</div></div>`).join('') + `</div>`;
  }

  runBtn.onclick = () => {
    if (running) return;
    running = true;
    results = [];
    expBtn.disabled = true;
    progWrap.classList.remove('hidden');
    runBtn.disabled = true;
    let i = 0;
    const timer = setInterval(() => {
      if (!document.getElementById('m6results')) { clearInterval(timer); running = false; return; }
      // process a few tests per tick for visible progress
      for (let k = 0; k < 3 && i < M6_TESTS.length; k++, i++) {
        const [tid, cid, name, sys, unit, mn, mx] = M6_TESTS[i];
        let status, val;
        if (!BF.sim.state.engineOn) {
          // monitors need engine run time — mostly incomplete when off
          status = Math.random() < 0.75 ? 'INC' : 'NA';
          val = +(mx * BF.rand(0.2, 0.9)).toFixed(2);
        } else {
          val = m6Val(tid, unit, mn, mx);
          const roll = Math.random();
          if (val < mn || val > mx || roll < 0.05) status = 'FAIL';
          else if (roll < 0.13) { status = 'INC'; val = +(mx * BF.rand(0.2, 0.9)).toFixed(2); }
          else status = 'PASS';
        }
        results.push({ tid, cid, name, sys, unit, min: mn, max: mx, val, status });
      }
      progLbl.textContent = `${t('m6.progress')} ${Math.round(i / M6_TESTS.length * 100)}%`;
      progBar.firstElementChild.style.width = (i / M6_TESTS.length * 100) + '%';
      render(); renderSummary();
      if (i >= M6_TESTS.length) {
        clearInterval(timer);
        running = false;
        progWrap.classList.add('hidden');
        runBtn.disabled = false;
        expBtn.disabled = false;
        addHistory('obd06');
        toast(t('m6.done'));
      }
    }, 160);
    BFApp.timers.push(timer);
  };

  expBtn.onclick = () => {
    downloadCSV('obd06_results.csv',
      ['Test', 'TID', 'CID', 'System', 'Unit', 'Min', 'Max', 'Value', 'Status'],
      results.map(r => [r.name, r.tid, r.cid, r.sys, r.unit, r.min, r.max, r.val, r.status]));
    toast(t('toast.exported'));
  };
}
