/* ============ Technical Manuals & Procedures (Mechanic-Vault style) ============ */
// Aggregates: DTC diagnostic procedures (DTC_PROC/FAMILY_LABEL from dtcs.js) + torque specs.

const TORQUE_SPECS = [
  { cat: 'engine',  item: 'man.tq.oilplug',   loc: 'Oil pan',        nm: '25–40',  ft: '18–30',  note: 'man.tq.n1' },
  { cat: 'engine',  item: 'man.tq.spark',     loc: 'Cylinder head',  nm: '20–30',  ft: '15–22',  note: 'man.tq.n2' },
  { cat: 'engine',  item: 'man.tq.vcover',    loc: 'Valve cover',    nm: '8–12',   ft: '6–9',    note: 'man.tq.n3' },
  { cat: 'engine',  item: 'man.tq.imani',     loc: 'Intake manifold',nm: '20–30',  ft: '15–22',  note: 'man.tq.n3' },
  { cat: 'engine',  item: 'man.tq.emani',     loc: 'Exhaust manifold',nm: '25–40', ft: '18–30',  note: 'man.tq.n4' },
  { cat: 'engine',  item: 'man.tq.o2',        loc: 'Exhaust',        nm: '40–60',  ft: '30–45',  note: 'man.tq.n5' },
  { cat: 'engine',  item: 'man.tq.timing',    loc: 'Timing cover',   nm: '—',      ft: '—',      note: 'man.tq.n6' },
  { cat: 'brakes',  item: 'man.tq.lug',       loc: 'Wheel hub',      nm: '100–120',ft: '75–90',  note: 'man.tq.n7' },
  { cat: 'brakes',  item: 'man.tq.caliper',   loc: 'Steering knuckle',nm: '90–120',ft: '65–90',  note: 'man.tq.n3' },
  { cat: 'brakes',  item: 'man.tq.brakehose', loc: 'Caliper bracket',nm: '35–50',  ft: '25–37',  note: 'man.tq.n3' },
  { cat: 'susp',    item: 'man.tq.strut',     loc: 'Strut tower',    nm: '60–90',  ft: '45–65',  note: 'man.tq.n7' },
  { cat: 'susp',    item: 'man.tq.sway',      loc: 'Subframe',       nm: '50–80',  ft: '37–60',  note: 'man.tq.n3' },
  { cat: 'drivetrain',item:'man.tq.cv',       loc: 'Hub',            nm: '200–300',ft: '150–220',note: 'man.tq.n8' },
  { cat: 'drivetrain',item:'man.tq.driveshaft',loc:'Transmission',   nm: '80–120', ft: '60–90',  note: 'man.tq.n8' },
  { cat: 'exhaust', item: 'man.tq.exhflange', loc: 'Exhaust flange', nm: '25–40',  ft: '18–30',  note: 'man.tq.n9' },
  { cat: 'elec',    item: 'man.tq.battery',   loc: 'Battery tray',   nm: '5–8',    ft: '4–6',    note: 'man.tq.n10' },
  { cat: 'elec',    item: 'man.tq.ecu',       loc: 'ECU bracket',    nm: '8–12',   ft: '6–9',    note: 'man.tq.n11' },
  { cat: 'elec',    item: 'man.tq.ground',    loc: 'Body/chassis',   nm: '10–15',  ft: '7–11',   note: 'man.tq.n12' },
];
const TQ_CATS = ['engine','brakes','susp','drivetrain','exhaust','elec'];

function manModal(title, html) {
  const ov = el('div', 'modal-overlay');
  ov.innerHTML = `<div class="modal" style="max-width:640px;max-height:88vh;overflow-y:auto">${html}</div>`;
  ov.onclick = e => { if (e.target === ov) ov.remove(); };
  document.body.appendChild(ov);
  const x = ov.querySelector('.modal-close,[data-close]');
  if (x) x.onclick = () => ov.remove();
  ov.querySelectorAll('[data-close]').forEach(b => b.onclick = () => ov.remove());
  return ov;
}

function page_manuals(root) {
  const wrap = el('div');

  const head = card(t('man.title'), '📖');
  head.appendChild(el('div', 'muted mb', t('man.subtitle')));
  const f = el('div', 'form-row cols-3');
  const q = document.createElement('input'); q.placeholder = t('man.search'); q.id = 'manQ';
  const cat = document.createElement('select'); cat.id = 'manCat';
  const cats = [['all', t('man.catAll')], ['proc', t('man.catProc')], ...TQ_CATS.map(c => ['tq_' + c, t('man.cat_' + c)])];
  cat.innerHTML = cats.map(([v, l]) => `<option value="${v}">${l}</option>`).join('');
  const printBtn = el('button', 'btn sm', '🖨 ' + t('diag.print'));
  printBtn.onclick = () => {
    const rows = TORQUE_SPECS.map(s =>
      `<tr><td>${esc(t(s.item))}</td><td>${esc(s.loc)}</td><td class="mono">${s.nm}</td><td class="mono">${s.ft}</td><td>${esc(t(s.note))}</td></tr>`).join('');
    const w = window.open('', '_blank');
    w.document.write(`<html><head><title>${t('man.title')}</title><style>
      body{font-family:sans-serif;padding:24px;color:#000}h1{font-size:18px}
      table{border-collapse:collapse;width:100%;font-size:12px}
      th,td{border:1px solid #999;padding:5px 8px;text-align:start}th{background:#eee}
      h2{font-size:14px;margin-top:20px}</style></head><body>
      <h1>📖 ${esc(t('man.title'))}</h1>
      <div style="color:#555;font-size:12px">${esc(t('man.torqueHint'))}</div>
      <h2>${esc(t('man.torque'))}</h2>
      <table><thead><tr><th>${esc(t('man.item'))}</th><th>${esc(t('man.location'))}</th><th>N·m</th><th>ft·lb</th><th>${esc(t('man.note'))}</th></tr></thead><tbody>${rows}</tbody></table>
      </body></html>`);
    w.document.close(); w.print();
  };
  f.appendChild(q); f.appendChild(cat); f.appendChild(printBtn);
  head.appendChild(f);
  wrap.appendChild(head);

  // ── Procedures section ──
  const procCard = card(t('man.procs'), '🔧');
  const grid = el('div', 'grid cols-3');
  grid.id = 'manGrid';
  procCard.appendChild(grid);
  wrap.appendChild(procCard);

  // ── Torque section ──
  const tqCard = card(t('man.torque'), '🔩');
  const twrap = el('div'); twrap.id = 'manTq';
  tqCard.appendChild(twrap);
  wrap.appendChild(tqCard);

  root.appendChild(wrap);

  function openProc(fam) {
    const proc = DTC_PROC[fam];
    if (!proc) return;
    const label = t(FAMILY_LABEL[fam] || 'dtc.fam.powertrain');
    const steps = (proc.steps || []).map((s, i) =>
      `<li style="margin:6px 0"><b>${i + 1}.</b> ${esc(t(s))}</li>`).join('');
    const meas = (proc.meas || []).map(([k, v]) =>
      `<tr><td>${esc(t(k))}</td><td class="mono">${esc(v)}</td></tr>`).join('');
    const rel = DTC_DB.filter(d => dtcFamily(d.code)[0] === fam).slice(0, 6)
      .map(d => `<span class="chip mono" data-code="${d.code}">${d.code}</span>`).join(' ');
    manModal(esc(label), `
      <h3 style="margin:0 0 10px">🔧 ${esc(label)} — ${t('dtc.procedure')}</h3>
      <div class="muted" style="font-size:12px;margin-bottom:10px">${esc(t('man.procHint'))}</div>
      <h4>${t('dtc.procedure')}</h4><ol style="padding-inline-start:20px">${steps}</ol>
      <h4>${t('dtc.measurements')}</h4>
      <table class="tbl"><thead><tr><th>${t('man.measure')}</th><th>${t('man.expected')}</th></tr></thead><tbody>${meas}</tbody></table>
      <h4>${t('man.relatedCodes')}</h4><div>${rel || '<span class="muted">—</span>'}</div>
      <div class="flex gap8 mt16">
        <button class="btn sm" data-godtc>⚠️ ${t('nav.dtcs')}</button>
        <button class="btn sm" data-printp>🖨</button>
        <button class="btn sm" data-close>✕</button>
      </div>`);
    document.querySelector('.modal-overlay [data-godtc]').onclick = () => { location.hash = '#/dtcs'; };
    document.querySelector('.modal-overlay [data-printp]').onclick = () => {
      const w = window.open('', '_blank');
      w.document.write(`<html><head><title>${esc(label)}</title><style>
        body{font-family:sans-serif;padding:24px;color:#000}h1{font-size:18px}
        ol{padding-inline-start:22px}li{margin:6px 0}table{border-collapse:collapse;width:100%;font-size:12px}
        th,td{border:1px solid #999;padding:5px 8px;text-align:start}th{background:#eee}</style></head><body>
        <h1>🔧 ${esc(label)}</h1>
        <h3>${t('dtc.procedure')}</h3><ol>${steps}</ol>
        <h3>${t('dtc.measurements')}</h3>
        <table><thead><tr><th>${t('man.measure')}</th><th>${t('man.expected')}</th></tr></thead><tbody>${meas}</tbody></table>
        </body></html>`);
      w.document.close(); w.print();
    };
    document.querySelectorAll('.modal-overlay [data-code]').forEach(c => c.onclick = () => { location.hash = '#/dtcs'; });
  }

  function renderTq() {
    const catSel = cat.value;
    const tqOnly = catSel.startsWith('tq_') || catSel === 'all';
    const list = TORQUE_SPECS.filter(s =>
      (catSel === 'all' || catSel === 'tq_' + s.cat || catSel === 'proc') &&
      (!q.value || t(s.item).toLowerCase().includes(q.value.toLowerCase()) ||
       s.loc.toLowerCase().includes(q.value.toLowerCase()) || s.nm.includes(q.value)));
    twrap.innerHTML = '';
    if (!list.length) { twrap.innerHTML = `<div class="muted">${t('common.none')}</div>`; }
    else twrap.appendChild(table(
      [t('man.item'), t('man.location'), 'N·m', 'ft·lb', t('man.note')],
      list.map(s => [
        `<b>${esc(t(s.item))}</b>`, esc(s.loc),
        s.nm === '—' ? '—' : `<span class="mono">${s.nm}</span>`,
        s.ft === '—' ? '—' : `<span class="mono">${s.ft}</span>`,
        `<span class="muted" style="font-size:11px">${esc(t(s.note))}</span>`
      ])));
    // hide torque card if category=proc only
    tqCard.style.display = (catSel === 'proc') ? 'none' : '';
  }

  function renderProc() {
    const showProc = cat.value !== 'all' || true; // procedures always shown unless tq-only? keep visible
    const hideProc = TQ_CATS.some(c => cat.value === 'tq_' + c);
    procCard.style.display = hideProc ? 'none' : '';
    const fams = Object.keys(DTC_PROC);
    const qq = (q.value || '').toLowerCase();
    grid.innerHTML = '';
    fams.filter(f => !qq || t(FAMILY_LABEL[f] || '').toLowerCase().includes(qq) ||
        (DTC_PROC[f].steps || []).some(s => t(s).toLowerCase().includes(qq)))
      .forEach(f => {
        const proc = DTC_PROC[f];
        const cardEl = el('div', 'card');
        cardEl.style.cssText = 'cursor:pointer;padding:12px';
        cardEl.innerHTML = `<div class="flex gap8" style="align-items:center">
          <span style="font-size:20px">🔧</span>
          <div><b>${esc(t(FAMILY_LABEL[f]))}</b>
          <div class="muted" style="font-size:11px">${proc.steps.length} ${t('man.steps')} · ${proc.meas.length} ${t('man.meas')}</div></div></div>`;
        cardEl.onclick = () => openProc(f);
        grid.appendChild(cardEl);
      });
    if (!grid.children.length) grid.innerHTML = `<div class="muted" style="grid-column:1/-1">${t('common.none')}</div>`;
  }

  function render() { renderProc(); renderTq(); }
  q.oninput = render; cat.onchange = render;
  render();
  // deep-link from Engine Explorer: auto-open that family's procedure
  const focus = BF.store.get('manualsFocus', null);
  if (focus && DTC_PROC[focus]) { BF.store.set('manualsFocus', null); setTimeout(() => openProc(focus), 50); }
}
