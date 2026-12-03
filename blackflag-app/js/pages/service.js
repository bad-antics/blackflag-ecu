/* ============ Service Schedule / Maintenance Reminders ============ */
const SERVICE_ITEMS = [
  { id:'oil',      ico:'🛢️', km:10000, mo:6 },
  { id:'oilfilter',ico:'🌀', km:10000, mo:6 },
  { id:'airfilter',ico:'💨', km:30000, mo:24 },
  { id:'cabinfilter',ico:'🌬️', km:20000, mo:12 },
  { id:'sparkplugs',ico:'⚡', km:80000, mo:48 },
  { id:'brakes',   ico:'🛑', km:50000, mo:24 },
  { id:'brakefluid',ico:'💧', km:40000, mo:24 },
  { id:'coolant',  ico:'❄️', km:60000, mo:48 },
  { id:'transfluid',ico:'⚙️', km:60000, mo:48 },
  { id:'timingbelt',ico:'🔗', km:120000, mo:96 },
  { id:'timingchain',ico:'⛓️', km:200000, mo:120 },
  { id:'battery',  ico:'🔋', km:60000, mo:48 },
  { id:'tires',    ico:'🛞', km:10000, mo:12 },
  { id:'alignment',ico:'📐', km:20000, mo:12 },
  { id:'wipers',   ico:'🌧️', km:20000, mo:12 },
];

function page_service(root) {
  const wrap = el('div');

  const head = card(t('svc.title'), '🔧');
  head.appendChild(el('div','muted mb', t('svc.subtitle')));
  const veh = BF.vehicle();
  if (veh) {
    const vb = el('div','badge blue mb');
    vb.textContent = `🚗 ${veh.make || ''} ${veh.model || ''}${veh.year ? ' (' + veh.year + ')' : ''}`;
    head.appendChild(vb);
  } else {
    head.appendChild(el('div','muted mb', t('svc.noVehicle')));
  }
  const odoRow = el('div','form-row');
  odoRow.innerHTML = `<label class="fld">${t('svc.odometer')}</label>`;
  const odoInp = document.createElement('input');
  odoInp.type = 'number'; odoInp.id = 'svcOdo'; odoInp.min = '0'; odoInp.placeholder = '0';
  odoInp.value = BF.store.get('odometer', 0);
  odoInp.onchange = () => { BF.store.set('odometer', +odoInp.value || 0); render(); };
  odoRow.appendChild(odoInp);
  // live odometer sync from the simulator
  const liveBtn = el('button', 'btn sm', `⚡ ${t('sens.live')}`);
  liveBtn.style.whiteSpace = 'nowrap';
  let liveInt = null;
  liveBtn.onclick = () => {
    if (liveInt) {
      clearInterval(liveInt); liveInt = null;
      liveBtn.classList.remove('primary');
      liveBtn.innerHTML = `⚡ ${t('sens.live')}`;
      return;
    }
    const sync = () => {
      odoInp.value = Math.round(BF.sim.state.odoKm);
      BF.store.set('odometer', +odoInp.value);
      render();
    };
    sync();
    liveBtn.classList.add('primary');
    liveBtn.innerHTML = `⏹ ${t('sens.live')}`;
    liveInt = setInterval(sync, 5000);
    if (window.BFApp && BFApp.timers) BFApp.timers.push(liveInt);
  };
  odoRow.appendChild(liveBtn);
  const printBtn = el('button', 'btn sm', `🖨 ${t('diag.print')}`);
  printBtn.onclick = () => {
    const items = SERVICE_ITEMS.map(it => ({ it, st: statusOf(it) }));
    const w = window.open('', '_blank', 'width=760,height=800');
    if (!w) return;
    const v = BF.vehicle();
    w.document.write(`<!DOCTYPE html><html><head><title>${t('svc.title')}</title><style>
      body{font-family:system-ui;background:#fff;color:#111;padding:26px}
      h1{font-size:19px} table{border-collapse:collapse;width:100%;margin-top:12px;font-size:12px}
      td,th{border:1px solid #ccc;padding:6px 9px;text-align:left} th{background:#f4f4f4}
      @media print{button{display:none}}
    </style></head><body>
    <h1>${t('svc.title')} — ${esc(v ? (v.make + ' ' + (v.model || '')) : t('svc.noVehicle'))}</h1>
    <p style="font-size:12px;color:#555">${t('svc.odometer')}: ${(+odoInp.value || 0).toLocaleString()} km · ${new Date().toLocaleDateString()}</p>
    <table><tr><th>${t('svc.item')}</th><th>${t('svc.interval')}</th><th>${t('svc.lastDone')}</th><th>${t('svc.nextDue')}</th><th>${t('common.status')}</th></tr>
    ${items.map(({it,st}) => {
      const badge = st.state === 'overdue' ? t('svc.overdue') : st.state === 'soon' ? t('svc.soon') : st.state === 'ok' ? t('svc.ok') : '—';
      const last = st.rec ? `${new Date(st.rec.date).toLocaleDateString()} · ${st.rec.km} km` : '—';
      const nextKm = st.rec ? (st.rec.km||0)+it.km : '—';
      return `<tr><td>${esc(t('svc.item.'+it.id))}</td><td>${it.km/1000}k km / ${it.mo}mo</td><td>${last}</td><td>${nextKm}</td><td>${badge}</td></tr>`;
    }).join('')}
    </table><script>window.onload=()=>window.print()<\/script></body></html>`);
    w.document.close();
  };
  head.appendChild(odoRow);
  head.appendChild(printBtn);
  wrap.appendChild(head);

  const listCard = card('', '📋'); listCard.id = 'svcList';
  wrap.appendChild(listCard);
  root.appendChild(wrap);

  function records() { return BF.store.get('serviceRecords', {}); }
  function saveRecords(r) { BF.store.set('serviceRecords', r); }
  function vehKey() { const v = BF.vehicle(); return v ? (v.vin || v.id || (v.make + v.model)) : 'default'; }

  function statusOf(item) {
    const rec = records()[vehKey()]?.[item.id];
    const odo = +odoInp.value || 0;
    if (!rec) return { state: 'unknown', pct: 0 };
    const kmSince = odo - (rec.km || 0);
    const moSince = rec.mo != null ? monthsBetween(rec.mo) : 0;
    const kmPct = Math.min(1, kmSince / item.km);
    const moPct = moSince == null ? 0 : Math.min(1, moSince / item.mo);
    const pct = Math.max(kmPct, moPct);
    const state = pct >= 1 ? 'overdue' : pct >= 0.8 ? 'soon' : 'ok';
    return { state, pct, kmSince, moSince, rec };
  }
  function monthsBetween(dateStr) {
    const d = new Date(dateStr); if (isNaN(d)) return null;
    const now = new Date();
    return (now.getFullYear() - d.getFullYear()) * 12 + (now.getMonth() - d.getMonth()) + (now.getDate() - d.getDate()) / 30;
  }

  function render() {
    const c = document.getElementById('svcList');
    const odo = +odoInp.value || 0;
    const items = SERVICE_ITEMS.map(it => ({ it, st: statusOf(it) }));
    const overdue = items.filter(x => x.st.state === 'overdue').length;
    const soon = items.filter(x => x.st.state === 'soon').length;

    c.innerHTML = `<h3><span class="ico">📋</span>${t('svc.schedule')}
      ${overdue ? `<span class="badge red">${overdue} ${t('svc.overdue')}</span>` : ''}
      ${soon ? `<span class="badge yellow">${soon} ${t('svc.soon')}</span>` : ''}</h3>`;
    c.appendChild(table(
      ['', t('svc.item'), t('svc.interval'), t('svc.lastDone'), t('svc.nextDue'), t('common.status'), t('common.actions')],
      items.map(({ it, st }) => {
        const badge = st.state === 'overdue' ? `<span class="badge red">🔴 ${t('svc.overdue')}</span>`
          : st.state === 'soon' ? `<span class="badge yellow">🟡 ${t('svc.soon')}</span>`
          : st.state === 'ok' ? `<span class="badge green">🟢 ${t('svc.ok')}</span>`
          : `<span class="muted">—</span>`;
        const interval = it.km >= 1000 ? `${(it.km/1000)}k km / ${it.mo}mo` : `${it.km} km / ${it.mo}mo`;
        const last = st.rec ? `${new Date(st.rec.date).toLocaleDateString()} · ${st.rec.km} km` : '—';
        const next = st.rec ? (() => {
            const nextKm = (st.rec.km || 0) + it.km;
            const kmLeft = Math.max(0, nextKm - odo);
            return `<span class="mono">${BF.isImperial() ? Math.round(kmLeft*0.621) : kmLeft} ${BF.speedUnit()}</span>`;
          })() : '—';
        return [
          `<span style="font-size:18px">${it.ico}</span>`,
          `<b>${t('svc.item.' + it.id)}</b>`,
          `<span class="muted" style="font-size:11px">${interval}</span>`,
          `<span style="font-size:11px">${last}</span>`,
          next,
          badge,
          `<button class="btn sm" data-svc="${it.id}">✓ ${t('svc.markDone')}</button>`
        ];
      })
    ));
    c.querySelectorAll('button[data-svc]').forEach(b => {
      b.onclick = () => {
        const recs = records();
        const k = vehKey();
        if (!recs[k]) recs[k] = {};
        recs[k][b.dataset.svc] = { km: +odoInp.value || 0, date: new Date().toISOString() };
        saveRecords(recs); render();
        toast(t('toast.saved'));
      };
    });
  }
  render();
}
