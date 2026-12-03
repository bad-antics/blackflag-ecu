/* ============ Engine / Sub-Assembly Explorer ============ */
// Layered view of engine systems → components → torque specs, DTC families, diagrams.

const ENG_SYS = [
  { id: 'block', ico: '⚙️', key: 'expl.sys.block', comps: [
    ['Cylinder block','man.tq.ground'],['Main caps','man.tq.n6'],['Freeze plugs','man.tq.n9'],['Oil gallery plugs','man.tq.n3']]},
  { id: 'head', ico: '🔩', key: 'expl.sys.head', comps: [
    ['Cylinder head','man.tq.n6'],['Valve cover','man.tq.vcover'],['Cam caps','man.tq.n3'],['Spark plugs','man.tq.spark']]},
  { id: 'intake', ico: '🌬️', key: 'expl.sys.intake', comps: [
    ['Intake manifold','man.tq.imani'],['Throttle body','man.tq.n3'],['PCV valve','man.tq.n12'],['Air filter box','man.tq.n10']]},
  { id: 'exhaust', ico: '💨', key: 'expl.sys.exhaust', comps: [
    ['Exhaust manifold','man.tq.emani'],['Downpipe flex','man.tq.exhflange'],['Catalytic converter','man.tq.n4'],['O2 sensors','man.tq.o2']]},
  { id: 'fuel', ico: '⛽', key: 'expl.sys.fuel', comps: [
    ['Fuel rail','man.tq.n3'],['Injectors','man.tq.n5'],['Fuel pump','man.tq.n1'],['Pressure regulator','man.tq.n12']]},
  { id: 'ignition', ico: '⚡', key: 'expl.sys.ignition', comps: [
    ['Ignition coils','man.tq.n3'],['Coil packs','man.tq.n3'],['CKP sensor','man.tq.n3'],['CMP sensor','man.tq.n3']]},
  { id: 'cooling', ico: '❄️', key: 'expl.sys.cooling', comps: [
    ['Thermostat housing','man.tq.n3'],['Water pump','man.tq.n3'],['Radiator hoses','man.tq.n9'],['Coolant temp sensor','man.tq.n12']]},
  { id: 'lubrication', ico: '🛢️', key: 'expl.sys.lubrication', comps: [
    ['Oil pan','man.tq.oilplug'],['Oil pump','man.tq.n3'],['Oil filter','man.tq.n1'],['PCV / breather','man.tq.n12']]},
  { id: 'electrical', ico: '🔌', key: 'expl.sys.electrical', comps: [
    ['ECU','man.tq.ecu'],['Battery','man.tq.battery'],['Ground straps','man.tq.ground'],['Alternator','man.tq.n3']]},
  { id: 'transmission', ico: '🔄', key: 'expl.sys.transmission', comps: [
    ['Transmission','man.tq.n6'],['Torque converter','man.tq.n8'],['CV axles','man.tq.cv'],['Driveshaft','man.tq.driveshaft']]},
];

function page_explorer(root) {
  const wrap = el('div');
  const head = card(t('expl.title'), '🧭');
  head.appendChild(el('div', 'muted mb', t('expl.subtitle')));
  const veh = BF.vehicle && BF.vehicle();
  if (veh) {
    const badge = el('div', 'badge blue mb8', `🚗 ${esc(veh.make)} ${esc(veh.model)} ${esc(veh.year || '')} — ${esc(veh.ecu || '')}`);
    if (veh.ecu) { badge.style.cursor = 'pointer'; badge.title = t('nav.ecus'); badge.onclick = () => location.hash = '#/ecus'; }
    head.appendChild(badge);
  }
  wrap.appendChild(head);

  // system tabs + detail pane
  const row = el('div', 'grid cols-2');
  const left = card(t('expl.systems'), '🗂️');
  const right = card(t('expl.components'), '🔩');
  const tabs = el('div', 'flex gap8 wrap');
  let active = ENG_SYS[0].id;
  ENG_SYS.forEach(s => {
    const b = el('button', 'btn sm' + (s.id === active ? ' primary' : ''), `${s.ico} ${esc(t(s.key))}`);
    b.onclick = () => { active = s.id; render(); };
    b.dataset.sys = s.id;
    tabs.appendChild(b);
  });
  left.appendChild(tabs);

  const detail = el('div'); detail.id = 'explDetail';
  right.appendChild(detail);
  row.appendChild(left); row.appendChild(right);
  wrap.appendChild(row);
  root.appendChild(wrap);

  function render() {
    tabs.querySelectorAll('button').forEach(b => b.classList.toggle('primary', b.dataset.sys === active));
    const sys = ENG_SYS.find(s => s.id === active);
    const fam = { fuel: 'fuel', ignition: 'misfire', exhaust: 'emissions', cooling: 'sensors',
      intake: 'idle', electrical: 'computer', transmission: 'transmission' }[active] || 'powertrain';
    detail.innerHTML = '';
    detail.appendChild(el('h3', '', `${sys.ico} ${esc(t(sys.key))}`));
    detail.appendChild(table(
      [t('expl.component'), t('man.torque'), t('dtc.fam.' + fam), ''],
      sys.comps.map(([name, tqKey]) => {
        const tq = TORQUE_SPECS.find(x => x.item === tqKey);
        return [
          `<b class="expl-comp" data-comp="${esc(name)}" data-tq="${esc(tqKey)}" style="cursor:pointer">${esc(name)}</b>`,
          tq ? `<span class="mono">${tq.nm} N·m / ${tq.ft} ft·lb</span>` : '<span class="muted">—</span>',
          `<span class="badge yellow">${esc(t('dtc.fam.' + fam))}</span>`,
          `<button class="btn sm" data-open="${fam}">📖</button>`
        ];
      })));
    detail.querySelectorAll('.expl-comp').forEach(c => c.onclick = () => {
      const tqKey = c.dataset.tq;
      const tq = TORQUE_SPECS.find(x => x.item === tqKey);
      const rel = DTC_DB.filter(d => dtcFamily(d.code)[0] === fam).slice(0, 8)
        .map(d => `<span class="chip mono" data-code="${d.code}" style="cursor:pointer">${d.code}</span>`).join(' ');
      const ov = el('div', 'modal-overlay');
      ov.innerHTML = `<div class="modal" style="max-width:520px">
        <button class="modal-close" data-x>✕</button>
        <h3>${sys.ico} ${esc(c.dataset.comp)}</h3>
        <div class="muted" style="font-size:12px">${esc(t(sys.key))}</div>
        ${tq ? `<div class="mt8"><b>${t('man.torque')}:</b> <span class="mono">${tq.nm} N·m / ${tq.ft} ft·lb</span><br>
          <span class="muted" style="font-size:11px">${esc(t(tq.note))}</span></div>` : ''}
        <h4 class="mt12">${t('dtc.fam.' + fam)}</h4>
        <div>${rel || '<span class="muted">—</span>'}</div>
        <div class="flex gap8 mt16">
          <button class="btn sm" data-go="manuals">📖 ${t('nav.manuals')}</button>
          <button class="btn sm" data-go="dtcs">⚠️ ${t('nav.dtcs')}</button>
          <button class="btn sm" data-printc>🖨</button>
        </div></div>`;
      ov.onclick = e => { if (e.target === ov || e.target.dataset.x !== undefined) ov.remove(); };
      ov.querySelectorAll('[data-go]').forEach(b => b.onclick = () => { ov.remove(); BF.store.set('manualsFocus', fam); location.hash = '#/' + b.dataset.go; });
      const pc = ov.querySelector('[data-printc]');
      if (pc) pc.onclick = () => {
        const w = window.open('', '_blank');
        w.document.write(`<html><head><title>${esc(c.dataset.comp)}</title><style>
          body{font-family:sans-serif;padding:24px;color:#000}h1{font-size:17px}
          table{border-collapse:collapse;font-size:12px}th,td{border:1px solid #999;padding:4px 8px;text-align:start}</style></head><body>
          <h1>${sys.ico} ${esc(c.dataset.comp)} — ${esc(t(sys.key))}</h1>
          ${tq ? `<p><b>${t('man.torque')}:</b> <span class="mono">${tq.nm} N·m / ${tq.ft} ft·lb</span> — ${esc(t(tq.note))}</p>` : ''}
          <h3>${esc(t('dtc.fam.' + fam))}</h3>
          <table>${DTC_DB.filter(d => dtcFamily(d.code)[0] === fam).slice(0, 20)
            .map(d => `<tr><td class="mono">${d.code}</td><td>${esc(d.desc || '')}</td></tr>`).join('')}</table>
          </body></html>`);
        w.document.close(); w.print();
      };
      ov.querySelectorAll('[data-code]').forEach(ch => ch.onclick = () => { ov.remove(); location.hash = '#/dtcs'; });
      document.body.appendChild(ov);
    });
    detail.querySelectorAll('[data-open]').forEach(b => b.onclick = () => {
      // jump to manuals page filtered by family
      BF.store.set('manualsFocus', b.dataset.open);
      location.hash = '#/manuals';
    });
  }
  render();
}
