/* ============ Emissions Delete ============ */
function page_emissions(root) {
  const wrap = el('div', 'grid');
  wrap.style.gridTemplateColumns = 'minmax(320px,1fr) 1.4fr';
  wrap.style.gap = '14px';

  const left = card(t('emis.title'), '🌿');
  left.appendChild(el('div', 'muted mb', t('emis.subtitle')));

  const legal = el('div', 'card mb');
  legal.style.borderColor = 'var(--red)';
  legal.style.background = 'rgba(248,81,73,.08)';
  legal.innerHTML = `<b style="color:var(--red)">⚠ ${t('common.warning')}</b><div class="muted mt">${t('emis.legal')}</div>`;
  left.appendChild(legal);

  const f = el('div', 'form-row');
  const nameIn = document.createElement('input');
  nameIn.id = 'emisName'; nameIn.value = 'Emissions Delete';
  const nameRow = el('div'); nameRow.innerHTML = `<label class="fld">${t('emis.configName')}</label>`; nameRow.appendChild(nameIn);
  f.appendChild(nameRow);
  left.appendChild(f);

  const checks = [
    ['dpf', 'emis.dpf'], ['egr', 'emis.egr'], ['cat', 'emis.cat'],
    ['adblue', 'emis.adblue'], ['secondaryAir', 'emis.secondaryAir'],
  ];
  // preselect relevant deletes based on matched ECU fuel type
  const _veh = BF.vehicle() || {};
  const _ecu = resolveEcu(_veh);
  const _fuel = (_ecu && _ecu.fuel) || 'Petrol';
  const _defaultOn = _fuel === 'Diesel' ? ['dpf', 'egr', 'adblue']
    : _fuel === 'EV' ? [] : ['cat', 'egr', 'secondaryAir'];
  const chkWrap = el('div', 'mb');
  checks.forEach(([id, key]) => {
    const l = el('label', 'flex center gap8 mb');
    l.style.cssText = 'cursor:pointer;font-size:13px;padding:6px 0';
    const cb = document.createElement('input');
    cb.type = 'checkbox'; cb.id = 'emis_' + id; cb.style.width = 'auto';
    cb.checked = _defaultOn.includes(id);
    if (_ecu) { const b = el('span', 'badge blue', _fuel); b.style.fontSize = '9px'; l.appendChild(b); }
    l.appendChild(cb);
    l.appendChild(el('span', '', t(key)));
    chkWrap.appendChild(l);
  });
  left.appendChild(chkWrap);

  const btns = el('div', 'flex gap8');
  const genBtn = el('button', 'btn primary', `⚙ ${t('emis.generate')}`);
  const saveBtn = el('button', 'btn', `💾 ${t('emis.save')}`);
  btns.appendChild(genBtn); btns.appendChild(saveBtn);
  left.appendChild(btns);
  wrap.appendChild(left);

  const right = el('div'); right.style.display = 'grid'; right.style.gap = '14px'; right.style.alignContent = 'start';
  const prev = card(t('emis.preview'), '👁️');
  prev.id = 'emisPreview';
  prev.innerHTML = '<div class="muted">—</div>';
  right.appendChild(prev);

  const savedCard = card('Saved Configurations', '📁');
  savedCard.id = 'emisSaved';
  right.appendChild(savedCard);
  wrap.appendChild(right);
  root.appendChild(wrap);

  function renderPreview() {
    const sel = checks.filter(([id]) => document.getElementById('emis_' + id).checked);
    const c = document.getElementById('emisPreview');
    if (!sel.length) { c.innerHTML = '<div class="muted">—</div>'; return; }
    let html = `<div class="grid cols-2 gap8">`;
    sel.forEach(([id, key]) => {
      html += `<div class="card" style="padding:10px">
        <div class="flex between center"><b>${t(key)}</b><span class="badge green">${t('common.yes')}</span></div>
        <div class="muted" style="font-size:11px;margin-top:4px">Status: DTCs disabled, monitors off</div>
      </div>`;
    });
    html += `</div>
      <div class="mt muted" style="font-size:12px">
        Estimated power gain: <b style="color:var(--green)">+${BF.ri(15, 60)} hp</b> |
        Estimated torque: <b style="color:var(--green)">+${BF.ri(20, 90)} lb-ft</b><br>
        ${_ecu ? `<span class="badge blue">${esc(_ecu.mfr)} ${esc(_ecu.name)}</span> ` : ''}Note: EGR/DPF deletes may trigger CEL without proper tuning.
      </div>`;
    c.innerHTML = html;
  }
  checks.forEach(([id]) => document.getElementById('emis_' + id).onchange = renderPreview);
  renderPreview();

  function renderSaved() {
    const cfgs = BF.store.get('emisConfigs', []);
    const c = document.getElementById('emisSaved');
    c.innerHTML = `<h3><span class="ico">📁</span>Saved Configurations</h3>`;
    if (!cfgs.length) { c.innerHTML += '<div class="muted">—</div>'; return; }
    c.appendChild(table(
      [t('common.name'), t('common.type'), 'Date', ''],
      cfgs.map((x, i) => [
        `<b>${esc(x.name)}</b>`,
        x.items.map(k => `<span class="badge purple">${esc(k)}</span>`).join(' '),
        esc(x.date || ''),
        `<button class="btn sm danger" data-del="${i}">🗑</button>`
      ])
    ));
    c.querySelectorAll('[data-del]').forEach(b => b.onclick = () => {
      const a = BF.store.get('emisConfigs', []); a.splice(+b.dataset.del, 1);
      BF.store.set('emisConfigs', a); renderSaved();
    });
  }
  renderSaved();

  genBtn.onclick = () => { renderPreview(); toast(t('common.done')); };
  saveBtn.onclick = () => {
    const sel = checks.filter(([id]) => document.getElementById('emis_' + id).checked);
    if (!sel.length) { toast('⚠ ' + t('common.warning'), 3000); return; }
    const cfgs = BF.store.get('emisConfigs', []);
    cfgs.unshift({
      name: nameIn.value || 'Emissions Delete',
      items: sel.map(([id, key]) => t(key)),
      date: new Date().toISOString().slice(0, 10)
    });
    BF.store.set('emisConfigs', cfgs.slice(0, 20));
    renderSaved(); toast(t('toast.saved'));
  };
}
