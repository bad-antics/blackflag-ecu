/* ============ Fault Tracker — DTC history & trends ============ */
function page_faults(root) {
  const wrap = el('div');

  const head = card(t('fault.title'), '📈');
  head.appendChild(el('div','muted mb', t('fault.subtitle')));
  const btns = el('div','flex gap8');
  const expBtn = el('button','btn sm', `📥 ${t('common.export')}`);
  const clrBtn = el('button','btn danger sm', `🗑 ${t('common.clear')}`);
  btns.appendChild(expBtn); btns.appendChild(clrBtn);
  head.appendChild(btns);
  const filt = document.createElement('input');
  filt.className = 'input'; filt.id = 'fltFilter';
  filt.placeholder = t('common.search') + ' — DTC / ' + t('common.description');
  filt.style.marginTop = '10px';
  filt.oninput = () => render();
  head.appendChild(filt);
  wrap.appendChild(head);

  const statsCard = card('', '📊'); statsCard.id = 'fltStats';
  wrap.appendChild(statsCard);

  const listCard = card('', '📋'); listCard.id = 'fltList';
  const detailCard = card('', '🔍'); detailCard.id = 'fltDetail'; detailCard.className += ' hidden';
  wrap.appendChild(listCard); wrap.appendChild(detailCard);
  root.appendChild(wrap);

  function history() { return BF.store.get('dtcHistory', []); }

  // per-code aggregation
  function codeStats() {
    const map = {};
    history().forEach((snap, si) => {
      snap.codes.forEach(c => {
        if (!map[c.code]) map[c.code] = { code: c.code, desc: dtcDesc(c.code),
          count: 0, snaps: [], modules: new Set(), first: snap.ts, last: snap.ts, lastMode: c.mode };
        const e = map[c.code];
        e.count++; e.snaps.push({ ts: snap.ts, module: c.module, mode: c.mode, vehicle: snap.vehicle });
        e.modules.add(c.module); e.last = snap.ts; e.lastMode = c.mode;
      });
    });
    const latestTs = history().length ? history()[0].ts : 0;
    Object.values(map).forEach(e => {
      e.active = e.snaps.some(s => s.ts === latestTs);
      e.status = e.active ? e.lastMode : 'Resolved';
      e.modules = [...e.modules];
    });
    return Object.values(map).sort((a, b) => b.count - a.count);
  }

  let fltMode = 'all'; // all | active | resolved
  function render() {
    const hist = history();
    let codes = codeStats();
    const ffCodes = new Set(BF.store.get('ffHistory', []).map(f => f.code));
    const q = ((document.getElementById('fltFilter') || {}).value || '').toLowerCase().trim();
    if (fltMode === 'active') codes = codes.filter(c => c.active);
    else if (fltMode === 'resolved') codes = codes.filter(c => !c.active);
    if (q) codes = codes.filter(c =>
      c.code.toLowerCase().includes(q) || c.desc.toLowerCase().includes(q) ||
      c.modules.join(' ').toLowerCase().includes(q));
    const active = codeStats().filter(c => c.active).length;
    const resolved = codeStats().length - active;

    document.getElementById('fltStats').innerHTML =
      `<h3><span class="ico">📊</span>${t('fault.title')}</h3>
       <div class="grid cols-4 gap8">
        <div class="card" style="padding:10px"><div class="muted" style="font-size:11px">${t('fault.scans')}</div><div style="font-size:22px;font-weight:700">${hist.length}</div></div>
        <div class="card" style="padding:10px"><div class="muted" style="font-size:11px">${t('fault.unique')}</div><div style="font-size:22px;font-weight:700">${codes.length}</div></div>
        <div class="card" style="padding:10px"><div class="muted" style="font-size:11px">${t('fault.active')}</div><div style="font-size:22px;font-weight:700;color:var(--red,#f85149)">${active}</div></div>
        <div class="card" style="padding:10px"><div class="muted" style="font-size:11px">${t('fault.resolved')}</div><div style="font-size:22px;font-weight:700;color:var(--green,#3fb950)">${resolved}</div></div>
       </div>`;

    const c = document.getElementById('fltList');
    c.innerHTML = `<h3><span class="ico">📋</span>${t('fault.codesSeen')}</h3>`;
    if (!codeStats().length) { c.appendChild(emptyState('📭', t('fault.empty'), '')); return; }
    // status filter chips
    const chips = el('div', 'flex gap8 wrap mb8');
    [['all', t('common.all')], ['active', `🔴 ${t('fault.active')}`], ['resolved', `✓ ${t('fault.resolved')}`]]
      .forEach(([m, lbl]) => {
        const b = el('button', 'btn sm' + (fltMode === m ? ' primary' : ' ghost'), lbl);
        b.onclick = () => { fltMode = m; render(); };
        chips.appendChild(b);
      });
    const shown = el('span', 'muted', `${codes.length} / ${codeStats().length}`);
    shown.style.cssText = 'font-size:11px;align-self:center';
    chips.appendChild(shown);
    c.appendChild(chips);
    if (!codes.length) { c.appendChild(emptyState('🔍', t('common.none'), '')); return; }
    c.appendChild(table(
      ['DTC', t('common.description'), t('fault.times'), t('fault.firstSeen'), t('fault.lastSeen'), t('common.status'), ''],
      codes.map(e => {
        const st = e.status === 'Resolved' ? '<span class="badge green">✓ ' + t('fault.resolvedTag') + '</span>'
          : e.lastMode === '07 Pending' ? '<span class="badge yellow">⏳ ' + t('dtc.pending') + '</span>'
          : e.lastMode === '0A Permanent' ? '<span class="badge purple">🔒 ' + t('dtc.permanent') + '</span>'
          : '<span class="badge red">🔴 ' + t('dtc.stored') + '</span>';
        return [`<span class="mono badge red">${e.code}</span>${ffCodes.has(e.code) ? ' <span title="' + esc(t('ff.title')) + '">❄</span>' : ''}`, esc(e.desc),
          `<b>${e.count}</b>`,
          `<span class="mono" style="font-size:11px">${new Date(e.first).toLocaleDateString()}</span>`,
          `<span class="mono" style="font-size:11px">${new Date(e.last).toLocaleString()}</span>`,
          st,
          `<button class="btn sm" data-code="${e.code}">🔍</button>`];
      })
    ));
    c.querySelectorAll('button[data-code]').forEach(b => b.onclick = () => showDetail(b.dataset.code));
  }

  function showDetail(code) {
    const e = codeStats().find(x => x.code === code);
    if (!e) return;
    const c = document.getElementById('fltDetail');
    c.classList.remove('hidden');
    c.innerHTML = `<h3><span class="ico">🔍</span>${code} — ${esc(e.desc)}</h3>
      <div class="muted mb" style="font-size:11px">${e.modules.join(', ')} · ${t('fault.times')}: ${e.count}</div>
      ${e.status !== 'Resolved' && typeof dtcStatusMeaning === 'function' && dtcStatusMeaning(e.lastMode) ?
        `<div class="muted mb" style="font-size:11.5px">ℹ️ ${esc(dtcStatusMeaning(e.lastMode))}</div>` : ''}`;
    c.appendChild(table(['#', t('common.time'), t('scan.module'), 'Mode', t('common.vehicle')],
      e.snaps.map((s, i) => [
        `<span class="muted mono">${i + 1}</span>`,
        `<span class="mono">${new Date(s.ts).toLocaleString()}</span>`,
        esc(s.module),
        `<span class="mono muted">${s.mode}</span>`,
        `<span class="muted">${esc(s.vehicle || '—')}</span>`
      ])));
    const ex = typeof dtcOfflineExplain === 'function' ? dtcOfflineExplain(code) : null;
    if (ex) {
      const kindKey = ex.generic ? 'dtx.generic' : 'dtx.mfr';
      const exBox = el('div', 'mt', `<span class="badge ${ex.generic ? 'green' : 'purple'}">${esc(t(kindKey))}</span>
        <span class="badge blue">${esc(ex.system)}</span>
        ${ex.area ? `<span class="badge gray">${esc(ex.area)}</span>` : ''}`);
      exBox.style.fontSize = '11.5px';
      c.appendChild(exBox);
    }
    const btnRow = el('div', 'flex gap8 mt wrap');
    const ffBtn = el('button', 'btn sm', `❄ ${t('ff.title')}`);
    ffBtn.onclick = () => {
      BF.store.set('ffCode', code);
      location.hash = '#/freezeframe';
    };
    btnRow.appendChild(ffBtn);
    if (typeof aiExplainCode === 'function' && !BF.store.get('aiHidden')) {
      const aiBtn = el('button', 'btn sm', `🤖 ${t('dtx.ai')}`);
      aiBtn.onclick = async () => {
        const db = (typeof DTC_DB !== 'undefined' ? DTC_DB : []).find(x => x.code === code) || {};
        const d = { code, desc: e.desc, sev: db.sev || '', causes: db.causes || [] };
        const host = el('div', 'mt');
        host.innerHTML = `<div class="muted" style="font-size:12px">🤖 ${esc(t('dtx.thinking'))}</div>`;
        c.appendChild(host);
        try {
          const veh = BF.vehicle && BF.vehicle();
          const txt = await aiExplainCached(d, veh);
          host.innerHTML = `<div style="border-top:1px solid var(--border);padding-top:8px">
            <div class="muted" style="font-size:11px;margin-bottom:4px">🤖 ${esc(t('dtx.ai'))}:</div>
            <div style="font-size:12.5px;white-space:pre-wrap">${esc(txt)}</div></div>`;
        } catch (err) {
          host.innerHTML = `<span class="badge red">${esc(t('dtx.aiFail'))}</span>
            <span class="muted" style="font-size:11px"> ${esc(err.message || '')} — ${t('dtx.aiSetup')}</span>`;
        }
      };
      btnRow.appendChild(aiBtn);
    }
    c.appendChild(btnRow);
    if (c.scrollIntoView) c.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  expBtn.onclick = () => {
    const codes = codeStats();
    if (!codes.length) { toast(t('fault.empty'), 2000); return; }
    downloadCSV('dtc_history.csv',
      ['DTC','Description','Occurrences','First Seen','Last Seen','Status','Modules'],
      codes.map(e => [e.code, e.desc, e.count, new Date(e.first).toISOString(),
        new Date(e.last).toISOString(), e.status, e.modules.join('; ')]));
    toast(t('toast.exported'));
  };
  clrBtn.onclick = () => {
    if (!confirm(t('set.clearConfirm'))) return;
    BF.store.set('dtcHistory', []); render();
    document.getElementById('fltDetail').classList.add('hidden');
    toast(t('toast.cleared'));
  };
  render();
}
