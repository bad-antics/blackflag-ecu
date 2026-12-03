/* ============ Jobs / Work Orders ============ */
/* Workshop job cards: customer + vehicle + complaint + codes + costs */

const JOB_STATUS = {
  open:      { label: 'job.st.open',      color: 'blue'   },
  progress:  { label: 'job.st.progress',  color: 'yellow' },
  done:      { label: 'job.st.done',      color: 'green'  },
  invoiced:  { label: 'job.st.invoiced',  color: 'purple' },
};

function jobSubtotal(j) { return (+j.labor || 0) + (+j.parts || 0); }
function jobVat(j) { return jobSubtotal(j) * ((+j.vat || 0) / 100); }
function jobTotal(j) { return jobSubtotal(j) + jobVat(j); }

function jobs() { return BF.store.get('jobs', []); }
function saveJobs(j) { BF.store.set('jobs', j); }

function page_jobs(root) {
  const wrap = el('div');

  const head = card(t('job.title'), '📋');
  head.appendChild(el('div', 'muted mb', t('job.subtitle')));
  const f = el('div', 'form-row cols-3');
  const q = document.createElement('input');
  q.id = 'jobSearch'; q.placeholder = t('job.search');
  const st = document.createElement('select');
  st.innerHTML = `<option value="">${t('common.all')} — ${t('job.status')}</option>` +
    Object.keys(JOB_STATUS).map(k => `<option value="${k}">${t(JOB_STATUS[k].label)}</option>`).join('');
  const addBtn = el('button', 'btn primary', `＋ ${t('job.new')}`);
  const csvBtn = el('button', 'btn sm', `📥 ${t('common.export')}`);
  csvBtn.onclick = () => {
    downloadCSV('work_orders.csv',
      ['ID','Date','Customer','Vehicle','Complaint','Status','Codes','Labor','Parts','Total','Notes'],
      jobs().sort((a,b)=>b.ts-a.ts).map(j => [
        j.id, new Date(j.ts).toLocaleDateString(), j.customer||'', j.vehicle||'', j.complaint||'',
        t(JOB_STATUS[j.status]?.label||''), (j.codes||[]).join('; '), j.labor||0, j.parts||0,
        jobTotal(j).toFixed(2), (j.notes||'').replace(/\n/g,' ')
      ]));
    toast(t('toast.exported'));
  };
  const qr = el('div'); qr.appendChild(q);
  const sr = el('div'); sr.innerHTML = `<label class="fld">${t('job.status')}</label>`; sr.appendChild(st);
  const br = el('div'); br.appendChild(addBtn); br.appendChild(csvBtn);
  f.appendChild(qr); f.appendChild(sr); f.appendChild(br);
  head.appendChild(f);
  const stats = el('div', 'flex gap8 wrap mb'); stats.id = 'jobStats';
  head.appendChild(stats);
  wrap.appendChild(head);

  const listCard = card('', '🗂️');
  listCard.id = 'jobList';
  wrap.appendChild(listCard);
  root.appendChild(wrap);

  function renderStats() {
    const js = jobs();
    const c = {};
    js.forEach(j => c[j.status] = (c[j.status] || 0) + 1);
    const rev = js.filter(j => j.status === 'invoiced' || j.status === 'done')
      .reduce((a, j) => a + (+j.labor || 0) + (+j.parts || 0), 0);
    document.getElementById('jobStats').innerHTML =
      `<span class="badge blue">${js.length} ${t('job.count')}</span>` +
      Object.keys(JOB_STATUS).map(k => c[k] ? `<span class="badge ${JOB_STATUS[k].color}">${t(JOB_STATUS[k].label)}: ${c[k]}</span>` : '').join('') +
      `<span class="badge green">${t('job.revenue')}: ${rev.toFixed(0)}</span>`;
  }

  function render() {
    const query = q.value.trim().toLowerCase();
    const fs = st.value;
    const res = jobs().filter(j => {
      if (fs && j.status !== fs) return false;
      if (query && !((j.customer || '') + ' ' + (j.vehicle || '') + ' ' + (j.complaint || '') + ' ' + (j.codes || []).join(' ')).toLowerCase().includes(query)) return false;
      return true;
    }).sort((a, b) => b.ts - a.ts);
    const c = document.getElementById('jobList');
    c.innerHTML = `<h3><span class="ico">🗂️</span>${t('job.list')}</h3>`;
    if (!res.length) { c.innerHTML += `<div class="muted">${t('job.empty')}</div>`; return; }
    c.appendChild(table(
      [t('job.id'), t('job.customer'), t('job.vehicle'), t('job.status'), t('job.codes'), t('job.total'), ''],
      res.map(j => [
        `<span class="mono muted">#${j.id}</span>${j.inv ? `<br><span class="mono badge purple" style="font-size:9px">${j.inv}</span>` : ''}`,
        esc(j.customer || '—'),
        esc(j.vehicle || '—'),
        `<span class="badge ${JOB_STATUS[j.status]?.color || 'gray'}">${t(JOB_STATUS[j.status]?.label || 'job.st.open')}</span>`,
        (j.codes || []).length ? `<span class="mono">${j.codes.slice(0, 3).join(' ')}</span>${j.codes.length > 3 ? ` <span class="muted">+${j.codes.length - 3}</span>` : ''}` : '<span class="muted">—</span>',
        `<b>${BF.currency()}${jobTotal(j).toFixed(0)}</b>`,
        `<button class="btn sm" data-job="${j.id}">✎</button> <button class="btn sm danger" data-del="${j.id}">✕</button>`
      ])
    ));
    c.querySelectorAll('[data-job]').forEach(b => b.onclick = () => openJob(+b.dataset.job));
    c.querySelectorAll('[data-del]').forEach(b => b.onclick = () => {
      if (confirm(t('job.confirmDel'))) {
        saveJobs(jobs().filter(x => x.id !== +b.dataset.del)); renderStats(); render();
      }
    });
  }

  function vehicleOptions(sel) {
    return `<option value="">${t('job.noVehicle')}</option>` +
      (VEHICLE_DB.vehicles || []).map(v => `<option value="${esc(v.make + ' ' + v.model)}" ${sel === v.make + ' ' + v.model ? 'selected' : ''}>${esc(v.make)} ${esc(v.model)}${v.years ? ' (' + v.years[0] + '-' + v.years[v.years.length - 1] + ')' : ''}</option>`).join('');
  }

  function openJob(id, draft) {
    const j = jobs().find(x => x.id === id) || { id: 0, ts: Date.now(), status: 'open', codes: [], ...(draft || {}) };
    const ov = el('div', 'modal-overlay');
    ov.innerHTML = `<div class="modal" style="max-width:640px;max-height:88vh;overflow-y:auto">
      <h3>${j.id ? t('job.edit') + ' #' + j.id : t('job.new')}</h3>
      <div class="form-row cols-2">
        <div><label class="fld">${t('job.customer')}</label><input id="jCust" list="jCustList" value="${esc(j.customer || '')}" placeholder="${t('job.customerPh')}"><datalist id="jCustList">${[...new Set(jobs().map(x => x.customer).filter(Boolean))].map(c => `<option value="${esc(c)}">`).join('')}</datalist></div>
        <div><label class="fld">${t('job.vehicle')}</label><select id="jVeh">${vehicleOptions(j.vehicle)}</select></div>
      </div>
      <div class="form-row cols-2">
        <div><label class="fld">${t('job.complaint')}</label><input id="jComp" value="${esc(j.complaint || '')}"></div>
        <div><label class="fld">${t('job.status')}</label><select id="jStatus">${Object.keys(JOB_STATUS).map(k => `<option value="${k}" ${j.status === k ? 'selected' : ''}>${t(JOB_STATUS[k].label)}</option>`).join('')}</select></div>
      </div>
      <div class="form-row cols-3">
        <div><label class="fld">${t('job.labor')} (${BF.currency()})</label><input id="jLabor" type="number" min="0" value="${j.labor || 0}"></div>
        <div><label class="fld">${t('job.parts')} (${BF.currency()})</label><input id="jParts" type="number" min="0" value="${j.parts || 0}"></div>
        <div><label class="fld">VAT %</label><input id="jVat" type="number" min="0" max="100" step="0.5" value="${j.vat ?? BF.vatRate()}"></div>
      </div>
      <div><label class="fld">${t('job.codes')} <span class="muted">(${t('job.codesHint')})</span></label>
        <div class="flex gap8"><input id="jCodes" class="mono" style="flex:1" value="${esc((j.codes || []).join(', '))}" placeholder="P0300, P0171...">
        <button class="btn sm" id="jPull" title="${t('job.pull')}">📥</button></div></div>
      <div><label class="fld">${t('job.notes')}</label><textarea id="jNotes" rows="3" style="width:100%">${esc(j.notes || '')}</textarea></div>
      <div class="flex gap8 mt">
        <button class="btn primary" id="jSave">${t('common.save')}</button>
        ${j.id ? `<button class="btn" id="jPrint">🖨 ${t('job.print')}</button>` : ''}
        <button class="btn ghost" id="jCancel">${t('common.cancel')}</button>
      </div></div>`;
    document.body.appendChild(ov);
    ov.onclick = e => { if (e.target === ov) ov.remove(); };
    ov.querySelector('#jCancel').onclick = () => ov.remove();
    // pull latest DTC codes from scan history
    ov.querySelector('#jPull').onclick = () => {
      const codes = [...new Set((BF.store.get('dtcHistory', []) || []).flatMap(s => (s.codes || []).map(c => c.code)))];
      if (codes.length) { ov.querySelector('#jCodes').value = codes.join(', '); toast(t('toast.saved')); }
      else toast(t('job.noCodes'), 2000, 'warn');
    };
    if (j.id) ov.querySelector('#jPrint').onclick = () => printJob(j);
    ov.querySelector('#jSave').onclick = () => {
      const codes = (ov.querySelector('#jCodes').value.match(/[PCBU][0-9A-Fa-f]{4}/g) || []).map(x => x.toUpperCase());
      const status = ov.querySelector('#jStatus').value;
      // sequential invoice number when marked invoiced
      let inv = j.inv || '';
      if (status === 'invoiced' && !inv) {
        const maxInv = Math.max(0, ...jobs().map(x => parseInt((x.inv || '').replace(/\D/g, '')) || 0));
        inv = 'INV-' + String(maxInv + 1).padStart(4, '0');
      }
      const job = {
        id: j.id || Date.now(),
        ts: j.ts || Date.now(),
        inv,
        customer: ov.querySelector('#jCust').value.trim(),
        vehicle: ov.querySelector('#jVeh').value,
        complaint: ov.querySelector('#jComp').value.trim(),
        status: ov.querySelector('#jStatus').value,
        labor: +ov.querySelector('#jLabor').value || 0,
        parts: +ov.querySelector('#jParts').value || 0,
        vat: +ov.querySelector('#jVat').value || 0,
        codes, notes: ov.querySelector('#jNotes').value.trim(),
      };
      const all = jobs().filter(x => x.id !== job.id);
      all.push(job); saveJobs(all);
      ov.remove(); renderStats(); render();
      toast(t('toast.saved'));
    };
  }

  function printJob(j) {
    const w = window.open('', '_blank', 'width=800,height=900');
    if (!w) return;
    const stt = JOB_STATUS[j.status] ? t(JOB_STATUS[j.status].label) : j.status;
    w.document.write(`<!DOCTYPE html><html><head><title>Job #${j.id}</title><style>
      body{font-family:system-ui;background:#fff;color:#111;padding:28px;max-width:720px;margin:auto}
      h1{font-size:22px;margin-bottom:2px} .muted{color:#555;font-size:13px}
      .grid{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:14px 0;font-size:14px}
      .lbl{color:#777;font-size:11px;text-transform:uppercase}
      table{border-collapse:collapse;width:100%;margin-top:14px;font-size:13px}
      td,th{border:1px solid #ccc;padding:7px 10px;text-align:left}
      th{background:#f4f4f4} .tot{font-weight:700;font-size:15px}
      @media print{button{display:none}}
    </style></head><body>
    <h1>${t('job.title')} #${j.id}${j.inv ? ` · <span style="font-size:14px">${esc(j.inv)}</span>` : ''}</h1><div class="muted">${new Date(j.ts).toLocaleString()}</div>
    <div class="grid">
      <div><div class="lbl">${t('job.customer')}</div>${esc(j.customer || '—')}</div>
      <div><div class="lbl">${t('job.vehicle')}</div>${esc(j.vehicle || '—')}</div>
      <div><div class="lbl">${t('job.status')}</div>${esc(stt)}</div>
      <div><div class="lbl">${t('job.complaint')}</div>${esc(j.complaint || '—')}</div>
    </div>
    ${j.codes && j.codes.length ? `<table><tr><th>${t('job.codes')}</th></tr><tr><td class="mono">${j.codes.join(', ')}</td></tr></table>` : ''}
    ${j.notes ? `<p style="font-size:13px;white-space:pre-wrap">${esc(j.notes)}</p>` : ''}
    <table><tr><th>${t('job.labor')}</th><th>${t('job.parts')}</th><th>VAT (${j.vat || 0}%)</th><th class="tot">${t('job.total')}</th></tr>
    <tr><td>${BF.currency()}${(+j.labor || 0).toFixed(2)}</td><td>${BF.currency()}${(+j.parts || 0).toFixed(2)}</td><td>${BF.currency()}${jobVat(j).toFixed(2)}</td><td class="tot">${BF.currency()}${jobTotal(j).toFixed(2)}</td></tr></table>
    <script>window.onload=()=>window.print()<\/script></body></html>`);
    w.document.close();
  }

  // open prefilled draft (e.g. "create job" from a DTC detail)
  const draft = BF.store.get('jobDraft', null);
  if (draft) { BF.store.set('jobDraft', null); openJob(0, draft); }

  addBtn.onclick = () => openJob(0);
  q.oninput = render;
  st.onchange = render;
  renderStats();
  render();
}
