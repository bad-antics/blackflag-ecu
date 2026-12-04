/* ============ History / Operations Log ============ */
function page_history(root) {
  const wrap = el('div');

  const head = card(t('hist.title'), '🕘');
  head.appendChild(el('div', 'muted mb', t('hist.subtitle')));
  const f = el('div', 'form-row cols-3');
  const typeSel = document.createElement('select');
  typeSel.innerHTML = `<option value="">${t('common.all')}</option>` +
    ['scan','clone','unlock','tune','vindecode','emissions','j2534','recalls','login'].map(x =>
      `<option value="${x}">${t('hist.' + x)}</option>`).join('');
  const qInp = document.createElement('input'); qInp.placeholder = t('common.search'); qInp.id = 'hQ';
  const fromInp = document.createElement('input'); fromInp.type = 'date'; fromInp.id = 'hFrom';
  const toInp = document.createElement('input'); toInp.type = 'date'; toInp.id = 'hTo';
  f.appendChild(typeSel);
  const rq = el('div'); rq.innerHTML = `<label class="fld">${t('common.search')}</label>`; rq.appendChild(qInp);
  const r1 = el('div'); r1.innerHTML = `<label class="fld">${t('hist.from')}</label>`; r1.appendChild(fromInp);
  const r2 = el('div'); r2.innerHTML = `<label class="fld">${t('hist.to')}</label>`; r2.appendChild(toInp);
  f.appendChild(rq); f.appendChild(r1); f.appendChild(r2);
  head.appendChild(f);
  const chips = el('div', 'flex gap8 wrap mt'); chips.id = 'hChips';
  head.appendChild(chips);

  const btns = el('div', 'flex gap8 wrap mt');
  const expBtn = el('button', 'btn sm', `📥 ${t('common.export')}`);
  const clrBtn = el('button', 'btn danger sm', `🗑 ${t('common.clear')}`);
  btns.appendChild(expBtn); btns.appendChild(clrBtn);
  head.appendChild(btns);
  const cnt = el('div', 'muted mb'); cnt.id = 'hCount';
  head.appendChild(cnt);
  wrap.appendChild(head);

  const listCard = card('', '📋');
  listCard.id = 'hList';
  wrap.appendChild(listCard);
  root.appendChild(wrap);

  function filtered() {
    let h = getHistory().slice();
    const ty = typeSel.value;
    if (ty) h = h.filter(x => x.type === ty);
    if (fromInp.value) h = h.filter(x => x.time.slice(0,10) >= fromInp.value);
    if (toInp.value) h = h.filter(x => x.time.slice(0,10) <= toInp.value);
    const q = (qInp.value || '').trim().toLowerCase();
    if (q) h = h.filter(x => ((x.type||'') + ' ' + (x.detail||'')).toLowerCase().includes(q));
    return h;
  }

  function renderChips() {
    const all = getHistory();
    const counts = {};
    all.forEach(x => counts[x.type] = (counts[x.type]||0)+1);
    chips.innerHTML = '';
    Object.entries(counts).forEach(([ty, n]) => {
      const b = el('button', 'btn sm' + (typeSel.value === ty ? ' primary' : ''),
        `${t('hist.' + ty) || ty} · ${n}`);
      b.onclick = () => { typeSel.value = (typeSel.value === ty) ? '' : ty; render(); };
      chips.appendChild(b);
    });
  }

  function render() {
    const h = filtered();
    document.getElementById('hCount').textContent =
      `${h.length} / ${getHistory().length} ${t('hist.entries')}`;
    const c = document.getElementById('hList');
    c.innerHTML = `<h3><span class="ico">📋</span>${t('hist.title')}</h3>`;
    if (!h.length) { c.innerHTML += `<div class="muted">${t('dash.noActivity')}</div>`; return; }
    c.appendChild(table(
      ['#', t('common.type'), t('common.detail'), t('common.time'), t('common.status')],
      h.map((x, i) => [
        `<span class="muted mono">${i + 1}</span>`,
        `<span class="badge blue">${t('hist.' + x.type) || esc(x.type)}</span>`,
        (x.user ? `<span class="badge purple" style="font-size:10px">${esc(x.user)}</span> ` : '') +
        `<span class="muted" style="font-size:11px">${esc(x.detail || '—')}</span>`,
        `<span class="mono">${new Date(x.time).toLocaleString()}</span>`,
        `<span class="badge green">${t('common.done')}</span>`
      ])
    ));
    renderChips();
  }

  typeSel.onchange = render;
  fromInp.onchange = render;
  toInp.onchange = render;
  qInp.oninput = () => render();

  expBtn.onclick = () => {
    const h = filtered();
    downloadCSV('bunyan_history.csv',
      ['#', 'Type', 'User', 'Detail', 'Time', 'Status'],
      h.map((x, i) => [i + 1, x.type, x.user || '', x.detail || '', new Date(x.time).toLocaleString(), 'done']));
    toast(t('toast.exported'));
  };
  clrBtn.onclick = () => {
    if (!confirm(t('set.clearConfirm'))) return;
    BF.store.set('history', []); render();
    toast(t('toast.cleared'));
  };
  render();
}
