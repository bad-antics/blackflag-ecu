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
  { id: 'transmission', ico: '🔄', key: 'expl.sys.transmission', detailed: true, comps: [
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
  let txSort = 'group';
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
    const isTx = !!(sys.detailed && window.BFTransAPI);
    row.classList.toggle('expl-tx-layout', isTx);
    if (isTx) { renderTransmission(sys, fam); return; }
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
        BFReport.open({
          title: `${sys.ico} ${c.dataset.comp} — ${t(sys.key)}`, tag: 'COMP',
          meta: tq ? [[t('man.torque'), `${tq.nm} N·m / ${tq.ft} ft·lb — ${esc(t(tq.note))}`]] : [],
          sections: [{
            icon: '⚠️', title: t('dtc.fam.' + fam),
            body: BFReport.table(['Code', 'Description'],
              DTC_DB.filter(d => dtcFamily(d.code)[0] === fam).slice(0, 20)
                .map(d => [`<span class="doc-code">${d.code}</span>`, esc(d.desc || '')])),
          }],
        });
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

  /* ---------- transmission: the real 29-component catalogue ---------- */
  /* the explorer reads the very same catalogue the cutaway drawing uses,
     so a number in the table is always the number printed on the drawing */
  function focusTransPart(id) {
    BF.store.set('txFocus', id);
    location.hash = '#/transmission';
  }

  function renderTransmission(sys, fam) {
    const API = window.BFTransAPI;
    const parts = API.parts();
    const groups = API.groups();

    const head = el('div', 'expl-tx-head');
    head.innerHTML = `<div class="expl-tx-title"><b>${esc(t('expl.tx.parts'))}</b>
        <span class="expl-tx-count">${parts.length}</span></div>
      <div class="expl-tx-hint">${esc(t('expl.tx.hint'))}</div>`;
    const sorts = el('div', 'expl-tx-sorts');
    [['group', t('expl.tx.sortGroup')], ['num', t('expl.tx.sortNum')]].forEach(([k, lbl]) => {
      const b = el('button', 'btn sm ' + (txSort === k ? 'primary' : 'ghost'), lbl);
      b.onclick = () => { txSort = k; render(); };
      sorts.appendChild(b);
    });
    head.appendChild(sorts);
    detail.appendChild(head);

    const legend = el('div', 'expl-tx-legend');
    groups.forEach(g => {
      const n = parts.filter(p => p.group === g.id).length;
      legend.appendChild(el('span', 'expl-tx-lg', `${g.ico} ${esc(g.name)} <b>${n}</b>`));
    });
    detail.appendChild(legend);

    /* one row per component — the number is the one printed on the drawing */
    const rowHtml = p => {
      const specTxt = p.specs.map(s => `${s[0]}: ${s[1]}`).join(' · ');
      return `<td class="expl-tx-num"><span>${p.num}</span></td>` +
        `<td><b class="expl-tx-name">${esc(p.name)}</b><div class="expl-tx-desc">${esc(p.desc)}</div></td>` +
        `<td class="expl-tx-grp">${p.groupIco} ${esc(p.groupName)}</td>` +
        `<td class="mono expl-tx-spec">${esc(specTxt || '—')}</td>` +
        `<td>${p.dtc.length ? p.dtc.map(c => `<span class="expl-tx-dtc">${esc(c)}</span>`).join(' ') : '<span class="muted">—</span>'}</td>` +
        `<td class="expl-tx-act"><button type="button" class="btn sm ghost" data-focus="${esc(p.id)}" title="${esc(t('expl.tx.view'))}">🔍</button></td>`;
    };
    const headCells = `<th>${esc(t('expl.tx.no'))}</th>` +
      `<th>${esc(t('expl.component'))}</th>` +
      (txSort === 'num' ? `<th>${esc(t('expl.tx.group'))}</th>` : '') +
      `<th>${esc(t('expl.tx.specs'))}</th>` +
      `<th>${esc(t('expl.tx.dtc'))}</th>` +
      `<th>${esc(t('expl.tx.act'))}</th>`;

    if (txSort === 'num') {
      const sec = el('div', 'expl-tx-sec');
      const tb = el('table', 'table expl-tx-tbl');
      tb.innerHTML = '<thead><tr>' + headCells + '</tr></thead>';
      const body = el('tbody');
      parts.slice().sort((a, b) => a.num - b.num).forEach(p => {
        const tr = el('tr', 'row-click expl-tx-row');
        tr.dataset.pid = p.id;
        tr.innerHTML = rowHtml(p);
        body.appendChild(tr);
      });
      tb.appendChild(body);
      sec.appendChild(tb);
      detail.appendChild(sec);
    } else {
      groups.forEach(g => {
        const gp = parts.filter(p => p.group === g.id);
        if (!gp.length) return;
        const sec = el('div', 'expl-tx-sec');
        sec.appendChild(el('div', 'expl-tx-sec-h', `${g.ico} ${esc(g.name)} <span class="muted">${gp.length}</span>`));
        const tb = el('table', 'table expl-tx-tbl');
        tb.innerHTML = '<thead><tr>' + headCells + '</tr></thead>';
        const body = el('tbody');
        gp.forEach(p => {
          const tr = el('tr', 'row-click expl-tx-row');
          tr.dataset.pid = p.id;
          tr.innerHTML = rowHtml(p);
          body.appendChild(tr);
        });
        tb.appendChild(body);
        sec.appendChild(tb);
        detail.appendChild(sec);
      });
    }

    detail.querySelectorAll('[data-focus]').forEach(b => b.onclick = e => {
      e.stopPropagation();
      focusTransPart(b.dataset.focus);
    });
    detail.querySelectorAll('.expl-tx-row').forEach(tr => tr.onclick = () => openTransPart(tr.dataset.pid, fam));
  }

  function openTransPart(id, fam) {
    const API = window.BFTransAPI;
    const p = API.parts().find(x => x.id === id);
    if (!p) return;
    const ov = el('div', 'modal-overlay');
    ov.innerHTML = `<div class="modal expl-tx-modal">
      <button class="modal-close" data-x>✕</button>
      <div class="expl-tx-eyebrow">${p.groupIco} ${esc(p.groupName)} · <span class="mono">#${p.num}</span></div>
      <h3 class="expl-tx-mtitle">${esc(p.name)}</h3>
      <div class="expl-tx-mdesc">${esc(p.desc)}</div>
      <div class="expl-tx-mgrid">
        <div>
          <div class="expl-tx-h">${esc(t('expl.tx.specs'))}</div>
          ${p.specs.length ? p.specs.map(s => `<div class="expl-tx-sp"><span class="muted">${esc(s[0])}</span><b class="mono">${esc(s[1])}</b></div>`).join('') : '<span class="muted">—</span>'}
          <div class="expl-tx-h" style="margin-top:14px">${esc(t('expl.tx.dtc'))}</div>
          ${p.dtc.length ? `<div class="expl-tx-dtcs">${p.dtc.map(c => `<span class="expl-tx-dtc">${esc(c)}</span>`).join(' ')}</div>` : '<span class="muted">—</span>'}
        </div>
        <div>
          <div class="expl-tx-h">${esc(t('expl.tx.symptoms'))}</div>
          <div class="expl-tx-syms">${p.symptoms.map(s => `<span class="expl-tx-sym">${esc(s)}</span>`).join('')}</div>
          <div class="expl-tx-h" style="margin-top:14px">${esc(t('expl.tx.test'))}</div>
          ${p.test ? `<div class="expl-tx-test">${esc(p.test.name)}</div>` : '<span class="muted">—</span>'}
          <div class="expl-tx-h" style="margin-top:14px">${esc(t('expl.tx.path'))}</div>
          <div class="expl-tx-path">${esc(p.path.join(' › '))}</div>
          ${p.fault ? `<div class="expl-tx-h" style="margin-top:14px">${esc(t('expl.tx.fault'))}</div>
            <div class="expl-tx-fault"><span class="expl-tx-dtc">${esc(p.fault.code)}</span><span>${esc(p.fault.txt)}</span></div>` : ''}
        </div>
      </div>
      <div class="flex gap8 mt16">
        <button class="btn sm primary" data-focus2="${esc(p.id)}">🔍 ${esc(t('expl.tx.view'))}</button>
        <button class="btn sm" data-go="manuals">📖 ${esc(t('nav.manuals'))}</button>
        <button class="btn sm" data-go="dtcs">⚠️ ${esc(t('nav.dtcs'))}</button>
        <button class="btn sm ghost" data-printc>🖨</button>
      </div>
    </div>`;
    ov.onclick = e => { if (e.target === ov || (e.target.dataset && e.target.dataset.x !== undefined)) ov.remove(); };
    const f2 = ov.querySelector('[data-focus2]');
    if (f2) f2.onclick = () => { ov.remove(); focusTransPart(p.id); };
    ov.querySelectorAll('[data-go]').forEach(b => b.onclick = () => {
      ov.remove();
      if (b.dataset.go === 'manuals') BF.store.set('manualsFocus', fam);
      location.hash = '#/' + b.dataset.go;
    });
    const pc = ov.querySelector('[data-printc]');
    if (pc) pc.onclick = () => {
      BFReport.open({
        title: `${p.groupIco} ${p.name} — ${p.groupName}`, tag: 'TRANSMISSION',
        meta: [['#', String(p.num)], [t('expl.tx.path'), p.path.join(' › ')]],
        sections: [
          { icon: '📐', title: t('expl.tx.specs'), body: BFReport.table([t('expl.tx.specs'), t('expl.tx.value')], p.specs.map(s => [esc(s[0]), esc(s[1])])) },
          { icon: '⚠️', title: t('expl.tx.symptoms'), body: p.symptoms.map(s => `<div>• ${esc(s)}</div>`).join('') || '—' },
          { icon: '🔢', title: t('expl.tx.dtc'), body: p.dtc.map(c => `<span class="doc-code">${esc(c)}</span>`).join(' ') || '—' },
        ],
      });
    };
    document.body.appendChild(ov);
  }

  render();
}
