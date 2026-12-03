/* ============ Safety Recalls (NHTSA) ============ */
/* Queries the free NHTSA recalls API — no key required */
const RC_API = 'https://api.nhtsa.gov/recalls/recallsByVehicle';
const CP_API = 'https://api.nhtsa.gov/complaints/complaintsByVehicle';
const VPIC = 'https://vpic.nhtsa.dot.gov/api/vehicles';

function page_recalls(root) {
  const wrap = el('div');

  const head = card(t('rc.title'), '🚨');
  head.appendChild(el('div', 'muted mb', t('rc.subtitle')));

  const veh = BF.vehicle();
  const f = el('div', 'form-row cols-3');
  const mkIn = document.createElement('input'); mkIn.id = 'rcMake'; mkIn.placeholder = t('vin.make'); mkIn.setAttribute('list', 'rcMakes');
  const mdIn = document.createElement('input'); mdIn.id = 'rcModel'; mdIn.placeholder = t('vin.model'); mdIn.setAttribute('list', 'rcModels');
  const yrIn = document.createElement('input'); yrIn.id = 'rcYear'; yrIn.placeholder = t('common.year'); yrIn.type = 'number';
  if (veh) { mkIn.value = veh.make || ''; mdIn.value = veh.model || ''; yrIn.value = veh.year || ''; }
  const mkList = document.createElement('datalist'); mkList.id = 'rcMakes';
  const mdList = document.createElement('datalist'); mdList.id = 'rcModels';
  f.append(mkList, mdList);
  [mkIn, mdIn, yrIn].forEach(i => { const d = el('div'); d.appendChild(i); f.appendChild(d); });
  head.appendChild(f);

  const row = el('div', 'flex gap8 wrap mt');
  const goBtn = el('button', 'btn', `🔍 ${t('rc.search')}`);
  const cpBtn = el('button', 'btn ghost sm', `👥 ${t('rc.complaints')}`);
  const prBtn = el('button', 'btn ghost sm', `🖨 ${t('common.print')}`);
  prBtn.style.display = 'none';
  const st = el('span', 'muted', '');
  row.appendChild(goBtn); row.appendChild(cpBtn); row.appendChild(prBtn); row.appendChild(st);
  head.appendChild(row);
  wrap.appendChild(head);

  const listCard = card('', '📋');
  listCard.id = 'rcList';
  wrap.appendChild(listCard);
  const cpCard = card('', '👥');
  cpCard.id = 'rcComplaints'; cpCard.className += ' hidden';
  wrap.appendChild(cpCard);
  root.appendChild(wrap);

  const cache = () => BF.store.get('recallsCache', {});

  function escHtml(s) { return esc(s || ''); }

  let lastItems = null, lastMeta = '';
  function render(items, meta) {
    lastItems = items || []; lastMeta = meta || '';
    const c = document.getElementById('rcList');
    if (!items || !items.length) {
      c.innerHTML = `<h3><span class="ico">📋</span>${t('rc.title')}</h3><div class="muted">${t('rc.none')}</div>`;
      return;
    }
    let html = `<h3><span class="ico">📋</span>${t('rc.results')} — <b>${items.length}</b></h3>`;
    if (meta) html += `<div class="muted mb" style="font-size:11px">${escHtml(meta)}</div>`;
    items.forEach((r, i) => {
      html += `<div class="card mb" style="border-inline-start:3px solid var(--accent)">
        <div class="flex between center mb">
          <b>#${i + 1} · ${escHtml(r.NHTSACampaignNumber)}</b>
          <span class="badge ${r.ParkIt === 'Yes' || r.ParkOutside === 'Yes' ? 'red' : 'orange'}">${escHtml(r.Component || '')}</span>
        </div>
        <div class="grid cols-2 gap8" style="font-size:12.5px">
          <div><div class="muted" style="font-size:10px">${t('rc.manufacturer')}</div>${escHtml(r.Manufacturer)}</div>
          <div><div class="muted" style="font-size:10px">${t('rc.date')}</div>${escHtml((r.ReportReceivedDate || '').slice(0, 10))}</div>
          <div style="grid-column:1/-1"><div class="muted" style="font-size:10px">${t('rc.summary')}</div>${escHtml(r.Summary)}</div>
          ${r.Consequence ? `<div style="grid-column:1/-1"><div class="muted" style="font-size:10px">${t('rc.consequence')}</div>${escHtml(r.Consequence)}</div>` : ''}
          ${r.Remedy ? `<div style="grid-column:1/-1"><div class="muted" style="font-size:10px">${t('rc.remedy')}</div>${escHtml(r.Remedy)}</div>` : ''}
          ${r.Notes ? `<div style="grid-column:1/-1"><div class="muted" style="font-size:10px">${t('rc.notes')}</div>${escHtml(r.Notes)}</div>` : ''}
        </div></div>`;
    });
    c.innerHTML = html;
  }

  async function search() {
    const make = mkIn.value.trim(), model = mdIn.value.trim(), year = yrIn.value.trim();
    if (!make || !model || !year) { st.textContent = t('rc.needAll'); return; }
    const key = `${make}|${model}|${year}`.toLowerCase();
    const cc = cache();
    if (cc[key]) { render(cc[key].results, cc[key].meta); st.textContent = t('rc.cached'); prBtn.style.display = ''; return; }
    st.textContent = t('rc.searching');
    goBtn.disabled = true;
    try {
      const url = `${RC_API}?make=${encodeURIComponent(make)}&model=${encodeURIComponent(model)}&modelYear=${encodeURIComponent(year)}&format=json`;
      const res = await fetch(url);
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const data = await res.json();
      const results = data.results || [];
      cc[key] = { results, meta: `${make} ${model} ${year}`, ts: Date.now() };
      BF.store.set('recallsCache', cc);
      render(results, `${make} ${model} ${year}`);
      st.textContent = results.length ? `${results.length} ${t('rc.found')}` : t('rc.none');
      prBtn.style.display = results.length ? '' : 'none';
      addHistory('recalls');
    } catch (e) {
      st.innerHTML = `<span class="badge red">${t('rc.offline')}</span>`;
    }
    goBtn.disabled = false;
  }

  /* NHTSA owner complaints — same free API family */
  async function complaints() {
    const make = mkIn.value.trim(), model = mdIn.value.trim(), year = yrIn.value.trim();
    if (!make || !model || !year) { st.textContent = t('rc.needAll'); return; }
    const key = `cp|${make}|${model}|${year}`.toLowerCase();
    const cc = BF.store.get('complaintsCache', {});
    const card2 = document.getElementById('rcComplaints');
    document.getElementById('rcList').classList.add('hidden');
    card2.classList.remove('hidden');
    if (cc[key]) { renderComplaints(cc[key].results); st.textContent = t('rc.cached'); return; }
    st.textContent = t('rc.searching');
    cpBtn.disabled = true;
    try {
      const url = `${CP_API}?make=${encodeURIComponent(make)}&model=${encodeURIComponent(model)}&modelYear=${encodeURIComponent(year)}&format=json`;
      const res = await fetch(url);
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const data = await res.json();
      const results = data.results || [];
      cc[key] = { results, ts: Date.now() };
      BF.store.set('complaintsCache', cc);
      renderComplaints(results);
      st.textContent = results.length ? `${results.length} ${t('rc.found')}` : t('rc.none');
    } catch (e) {
      st.innerHTML = `<span class="badge red">${t('rc.offline')}</span>`;
    }
    cpBtn.disabled = false;
  }

  let cpItems = [];
  function renderComplaints(items) {
    cpItems = items || [];
    const c = document.getElementById('rcComplaints');
    if (!items || !items.length) {
      c.innerHTML = `<h3><span class="ico">👥</span>${t('rc.complaints')}</h3><div class="muted">${t('rc.none')}</div>`;
      return;
    }
    /* safety stats header */
    const fires = items.filter(r => r.fire === true || r.Fire === 'Yes').length;
    const crashes = items.filter(r => r.crash === true || r.Crash === 'Yes').length;
    const injuries = items.reduce((s, r) => s + (+r.numberOfInjuries || +r.Injury || 0), 0);
    const deaths = items.reduce((s, r) => s + (+r.numberOfDeaths || +r.Death || 0), 0);
    let html = `<h3><span class="ico">👥</span>${t('rc.complaints')} — <b>${items.length}</b></h3>
      <div class="flex gap8 wrap mb" style="font-size:11.5px">
        <span class="badge ${fires ? 'red' : 'green'}">🔥 ${t('rc.fire')}: ${fires}</span>
        <span class="badge ${crashes ? 'red' : 'green'}">💥 ${t('rc.crash')}: ${crashes}</span>
        <span class="badge ${injuries ? 'orange' : 'green'}">🤕 ${t('rc.injury')}: ${injuries}</span>
        <span class="badge ${deaths ? 'red' : 'green'}">💀 ${t('rc.death')}: ${deaths}</span>
      </div>
      <input class="input mb" id="rcCpFilter" placeholder="${esc(t('common.search'))}" style="max-width:340px">`;
    html += `<div id="rcCpRows"></div>`;
    c.innerHTML = html;
    const rowsBox = c.querySelector('#rcCpRows');
    const filt = c.querySelector('#rcCpFilter');
    function drawRows() {
      const q = (filt.value || '').toLowerCase();
      const list = cpItems.filter(r => !q ||
        String(r.components || r.Components || '').toLowerCase().includes(q) ||
        String(r.summary || r.Summary || '').toLowerCase().includes(q) ||
        String(r.manufacturer || r.Manufacturer || '').toLowerCase().includes(q));
      let rh = '';
      list.slice(0, 50).forEach((r, i) => {
      const inj = +r.numberOfInjuries || +r.Injury || 0;
      const dth = +r.numberOfDeaths || +r.Death || 0;
      const flags = [
        (r.crash === true || r.Crash === 'Yes') ? `<span class="badge red">${t('rc.crash')}</span>` : '',
        (r.fire === true || r.Fire === 'Yes') ? `<span class="badge red">${t('rc.fire')}</span>` : '',
        inj > 0 ? `<span class="badge orange">${t('rc.injury')} ${inj}</span>` : '',
        dth > 0 ? `<span class="badge red">${t('rc.death')} ${dth}</span>` : '',
      ].filter(Boolean).join(' ');
      rh += `<div class="card mb" style="border-inline-start:3px solid var(--yellow)">
        <div class="flex between center mb">
          <b>#${i + 1} · ${escHtml(r.odiNumber || r.ODINumber || '')}</b>
          <span>${flags}</span>
        </div>
        <div class="grid cols-2 gap8" style="font-size:12.5px">
          <div><div class="muted" style="font-size:10px">${t('rc.manufacturer')}</div>${escHtml(r.manufacturer || r.Manufacturer)}</div>
          <div><div class="muted" style="font-size:10px">${t('rc.date')}</div>${escHtml((r.dateComplaintFiled || r.DateComplaintFiled || '').slice(0, 10))}</div>
          ${r.components ? `<div style="grid-column:1/-1"><div class="muted" style="font-size:10px">${t('rc.component')}</div>${escHtml(r.components)}</div>` : ''}
          ${r.summary ? `<div style="grid-column:1/-1"><div class="muted" style="font-size:10px">${t('rc.summary')}</div>${escHtml(r.summary)}</div>` : ''}
        </div></div>`;
      });
      if (list.length > 50) rh += `<div class="muted">… ${list.length - 50} more</div>`;
      if (!list.length) rh = `<div class="muted">${t('common.none')}</div>`;
      rowsBox.innerHTML = rh;
    }
    filt.oninput = drawRows;
    drawRows();
  }

  /* vPIC dropdowns — makes for cars, models per make+year */
  async function loadMakes() {
    try {
      const res = await fetch(`${VPIC}/GetMakesForVehicleType/car?format=json`);
      const data = await res.json();
      const names = (data.Results || []).map(r => r.Make_Name).filter(Boolean).sort();
      if (names.length) {
        mkList.innerHTML = names.map(n => `<option value="${escHtml(n)}">`).join('');
        BF.store.set('nhtsaMakes', { names, ts: Date.now() });
      }
    } catch (e) { /* offline — free text still works */ }
  }
  let mdTimer = null;
  async function loadModels() {
    const make = mkIn.value.trim(), year = yrIn.value.trim();
    if (!make || !year) { mdList.innerHTML = ''; return; }
    try {
      const res = await fetch(`${VPIC}/GetModelsForMake/${encodeURIComponent(make)}?modelYear=${encodeURIComponent(year)}&format=json`);
      const data = await res.json();
      const names = (data.Results || []).map(r => r.Model_Name).filter(Boolean).sort();
      mdList.innerHTML = names.map(n => `<option value="${escHtml(n)}">`).join('');
    } catch (e) { /* ignore */ }
  }
  mkIn.addEventListener('input', () => { clearTimeout(mdTimer); mdTimer = setTimeout(loadModels, 400); });
  yrIn.addEventListener('input', () => { clearTimeout(mdTimer); mdTimer = setTimeout(loadModels, 400); });
  loadMakes();
  if (mkIn.value && yrIn.value) loadModels();

  goBtn.onclick = () => { document.getElementById('rcComplaints').classList.add('hidden'); document.getElementById('rcList').classList.remove('hidden'); search(); };
  cpBtn.onclick = complaints;
  [mkIn, mdIn, yrIn].forEach(i => i.addEventListener('keydown', e => { if (e.key === 'Enter') search(); }));
  prBtn.onclick = () => {
    if (!lastItems || !lastItems.length) return;
    BFReport.open({
      title: t('rc.title'), tag: 'NHTSA',
      reportNo: 'RC-' + (mkIn.value + '-' + yrIn.value).replace(/\s+/g, '-'),
      meta: [
        [t('rc.manufacturer'), esc(mkIn.value)],
        ['Model', esc(mdIn.value)],
        ['Year', esc(yrIn.value)],
        [t('rc.results'), String(lastItems.length)],
      ],
      sections: lastItems.map((r, i) => ({
        title: `#${i + 1} · ${r.NHTSACampaignNumber || ''}`,
        icon: '🚨', tone: (r.ParkIt === 'Yes' || r.ParkOutside === 'Yes') ? 'red' : 'amber',
        body: BFReport.kv([
          [t('rc.manufacturer'), escHtml(r.Manufacturer)],
          [t('rc.date'), escHtml((r.ReportReceivedDate || '').slice(0, 10))],
          ['Component', escHtml(r.Component)],
          [t('rc.summary'), escHtml(r.Summary)],
          ...(r.Consequence ? [[t('rc.consequence'), escHtml(r.Consequence)]] : []),
          ...(r.Remedy ? [[t('rc.remedy'), escHtml(r.Remedy)]] : []),
          ...(r.Notes ? [[t('rc.notes'), escHtml(r.Notes)]] : []),
        ]),
      })),
    });
  };

  // prefill from last VIN decode if vehicle empty
  if (!veh) {
    const vh = BF.store.get('vinHistory', [])[0];
    if (vh) { mkIn.value = vh.make || ''; mdIn.value = vh.model || ''; yrIn.value = vh.year || ''; }
  }
  // prefill + auto-search when arriving from VIN decoder
  const pre = BF.store.get('recallsPrefill', null);
  if (pre) {
    BF.store.set('recallsPrefill', null);
    if (pre.make) mkIn.value = pre.make;
    if (pre.model) mdIn.value = pre.model;
    if (pre.year) yrIn.value = pre.year;
    if (mkIn.value && mdIn.value && yrIn.value) setTimeout(search, 50);
  }
}
