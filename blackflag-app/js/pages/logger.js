/* ============ Data Logger ============ */
function page_logger(root) {
  const wrap = el('div');

  const head = card(t('log.title'), '📼');
  head.appendChild(el('div', 'muted mb', t('log.subtitle')));
  const btns = el('div', 'flex gap8');
  const expAll = el('button', 'btn sm', `📥 ${t('log.exportAll')}`);
  const clrAll = el('button', 'btn danger sm', `🗑 ${t('common.clear')}`);
  btns.appendChild(expAll); btns.appendChild(clrAll);
  head.appendChild(btns);
  wrap.appendChild(head);

  const listCard = card('', '📋'); listCard.id = 'lgList';
  const detailCard = card('', '📈'); detailCard.id = 'lgDetail'; detailCard.className += ' hidden';
  wrap.appendChild(listCard); wrap.appendChild(detailCard);
  root.appendChild(wrap);

  function recordings() { return BF.store.get('recordings', []); }

  function render() {
    const recs = recordings();
    const c = document.getElementById('lgList');
    c.innerHTML = `<h3><span class="ico">📋</span>${t('log.title')}</h3>`;
    if (!recs.length) { c.appendChild(emptyState('📼', t('log.empty'), '')); return; }
    c.appendChild(table(
      ['#', t('log.date'), t('log.samples'), t('log.duration'), t('log.vehicle'), ''],
      recs.map((r, i) => {
        const dur = r.data.length > 1 ? ((r.data[r.data.length-1].t - r.data[0].t) / 1000).toFixed(1) + 's' : '—';
        const rpmMax = r.data.length ? Math.max(...r.data.map(x => x.rpm)) : 0;
        return [
          `<span class="muted mono">${i + 1}</span>`,
          `<span class="mono">${new Date(r.ts).toLocaleString()}</span>`,
          `<span class="mono">${r.n}</span>`,
          `<span class="mono">${dur}</span>`,
          `<span class="muted">${esc(r.vehicle || '—')}</span>`,
          `<span class="flex gap4"><button class="btn sm" data-lg="${r.id}">👁 ${t('log.view')}</button>
           <button class="btn sm" data-ldel="${r.id}" title="${t('common.delete')}">✕</button></span>`
        ];
      })
    ));
    c.querySelectorAll('button[data-lg]').forEach(b => b.onclick = () => showDetail(b.dataset.lg));
    c.querySelectorAll('button[data-ldel]').forEach(b => b.onclick = () => {
      BF.store.set('recordings', recordings().filter(x => x.id !== b.dataset.ldel));
      render(); toast(t('toast.cleared'));
    });
  }

  function showDetail(id) {
    const r = recordings().find(x => x.id === id);
    if (!r) return;
    const c = document.getElementById('lgDetail');
    c.classList.remove('hidden');
    const d = r.data;
    const dur = d.length > 1 ? ((d[d.length-1].t - d[0].t) / 1000).toFixed(1) : '0';
    const rpmVals = d.map(x => x.rpm);
    const thrVals = d.map(x => x.p);
    c.innerHTML = `<h3><span class="ico">📈</span>${t('log.detail')} — ${new Date(r.ts).toLocaleString()}</h3>
      <div class="muted mb mono" style="font-size:12px">${r.n} ${t('log.samples')} · ${dur}s · ${esc(r.vehicle || '—')}</div>
      <div class="grid2">
        <canvas id="lgChart" height="160" style="width:100%;background:var(--bg2);border:1px solid var(--border);border-radius:8px"></canvas>
        <div id="lgStats" class="mono" style="font-size:12px"></div>
      </div>
      <div class="flex gap8 mt">
        <button class="btn sm" id="lgPlay">▶ ${t('live.playback')}</button>
        <button class="btn sm" id="lgCsv">⬇ CSV</button>
        <button class="btn danger sm" id="lgDel">🗑 ${t('common.delete')}</button>
      </div>`;

    // normalized overlay: RPM + throttle
    multiLineChart(document.getElementById('lgChart'), [
      { label: 'RPM', data: rpmVals, color: '#3fb950' },
      { label: 'Throttle', data: thrVals, color: accentColor() }
    ], { normalize: true });

    // stats
    const st = document.getElementById('lgStats');
    const stat = (l, v) => `<div class="mb2"><span class="muted">${l}:</span> <b>${v}</b></div>`;
    const sorted = [...rpmVals].sort((a, b) => a - b);
    const p90 = sorted[Math.floor(sorted.length * 0.9)] || 0;
    st.innerHTML = `<div class="grid" style="grid-template-columns:1fr 1fr;gap:4px 14px">` +
      stat('RPM min', Math.min(...rpmVals).toFixed(0)) +
      stat('RPM max', Math.max(...rpmVals).toFixed(0)) +
      stat('RPM avg', (rpmVals.reduce((a,b)=>a+b,0)/rpmVals.length).toFixed(0)) +
      stat('RPM P90', p90.toFixed(0)) +
      stat('Thr max', Math.max(...thrVals).toFixed(1) + '%') +
      stat('Thr avg', (thrVals.reduce((a,b)=>a+b,0)/thrVals.length).toFixed(1) + '%') +
      `</div>`;

    document.getElementById('lgPlay').onclick = () => {
      const cv = document.getElementById('lgChart');
      let i = 0;
      const stepMs = Math.max(30, 4000 / rpmVals.length);
      const iv = setInterval(() => {
        const slice = rpmVals.slice(0, i);
        if (slice.length > 1) lineChart(cv, slice.slice(-90), { min: 0, max: 8000, color: '#3fb950' });
        i += Math.max(1, Math.floor(rpmVals.length / 90));
        if (i >= rpmVals.length) clearInterval(iv);
      }, stepMs);
      BFApp.timers.push(iv);
      toast(t('live.playing'));
    };
    document.getElementById('lgCsv').onclick = () => {
      downloadCSV('log_' + r.ts + '.csv', ['time_ms', 'rpm', 'throttle_phase'],
        d.map(x => [x.t, x.rpm, x.p]));
      toast(t('toast.exported'));
    };
    document.getElementById('lgDel').onclick = () => {
      BF.store.set('recordings', recordings().filter(x => x.id !== id));
      c.classList.add('hidden'); render(); toast(t('toast.cleared'));
    };
    if (c.scrollIntoView) c.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  expAll.onclick = () => {
    const recs = recordings();
    if (!recs.length) { toast(t('log.empty'), 2000); return; }
    const rows = [];
    recs.forEach(r => r.data.forEach(x => rows.push([new Date(r.ts).toISOString(), r.id, x.t, x.rpm, x.p])));
    downloadCSV('bunyan_logs.csv', ['recording_ts', 'recording_id', 'time_ms', 'rpm', 'throttle_phase'], rows);
    toast(t('toast.exported'));
  };
  clrAll.onclick = () => {
    if (!confirm(t('set.clearConfirm'))) return;
    BF.store.set('recordings', []); render();
    document.getElementById('lgDetail').classList.add('hidden');
    toast(t('toast.cleared'));
  };
  render();
}
