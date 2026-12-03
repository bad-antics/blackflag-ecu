/* ============ Settings ============ */
function page_settings(root) {
  const wrap = el('div', 'grid');
  wrap.style.gridTemplateColumns = 'minmax(300px,1fr) 1.4fr';
  wrap.style.gap = '14px';

  const left = el('div'); left.style.display='grid'; left.style.gap='14px'; left.style.alignContent='start';

  // preferences
  const pref = card(t('set.title'), '⚙️');
  pref.appendChild(el('div','muted mb',t('set.subtitle')));

  // language
  const lr = el('div','form-row');
  lr.innerHTML = `<label class="fld">${t('set.language')}</label>`;
  const langSel = document.createElement('select');
  langSel.innerHTML = `<option value="en">English</option><option value="ar">العربية</option><option value="es">Español</option><option value="fr">Français</option>`;
  langSel.value = LANG;
  langSel.onchange = () => setLang(langSel.value);
  lr.appendChild(langSel);
  pref.appendChild(lr);

  // theme
  const tr = el('div','form-row');
  tr.innerHTML = `<label class="fld">${t('set.theme')}</label>`;
  const themeSel = document.createElement('select');
  themeSel.innerHTML = `<option value="dark">Dark</option><option value="green">Retro Green</option><option value="ford">Ford Blue</option><option value="orange">Orange Tech</option>`;
  themeSel.value = BF.store.get('theme','dark');
  themeSel.onchange = () => BFApp.applyTheme(themeSel.value);
  tr.appendChild(themeSel);
  pref.appendChild(tr);

  // presentation mode
  const pr = el('div','form-row');
  pr.innerHTML = `<label class="fld">${t('set.presenter')}</label>`;
  const presChk = document.createElement('input');
  presChk.type = 'checkbox'; presChk.id = 'presChk';
  presChk.checked = document.body.classList.contains('presenter');
  presChk.onchange = () => {
    document.body.classList.toggle('presenter', presChk.checked);
    BF.store.set('presenter', presChk.checked);
  };
  pr.appendChild(presChk);
  pref.appendChild(pr);

  // units (visual only for now)
  const ur = el('div','form-row');
  ur.innerHTML = `<label class="fld">${t('set.units')}</label>`;
  const unitSel = document.createElement('select');
  unitSel.innerHTML = `<option value="metric">${t('set.units.metric')}</option><option value="imperial">${t('set.units.imperial')}</option>`;
  unitSel.value = BF.store.get('units','metric');
  unitSel.onchange = () => { BF.store.set('units', unitSel.value); toast(t('toast.saved')); };
  ur.appendChild(unitSel);
  pref.appendChild(ur);

  // currency + VAT for work orders
  const curRow = el('div','form-row');
  curRow.innerHTML = `<label class="fld">${t('set.currency')}</label>`;
  const curSel = document.createElement('select');
  curSel.innerHTML = ['$', '€', '£', '﷼', 'د.إ', 'ر.س', 'د.أ', 'د.ك', 'ج.م'].map(c => `<option value="${c}" ${BF.store.get('currency','$')===c?'selected':''}>${c}</option>`).join('');
  curSel.onchange = () => { BF.store.set('currency', curSel.value); toast(t('toast.saved')); };
  curRow.appendChild(curSel);
  const vatRow = el('div','form-row');
  vatRow.innerHTML = `<label class="fld">VAT %</label>`;
  const vatInp = document.createElement('input');
  vatInp.type = 'number'; vatInp.min = '0'; vatInp.max = '100'; vatInp.step = '0.5';
  vatInp.value = BF.store.get('vatRate', 0);
  vatInp.onchange = () => { BF.store.set('vatRate', +vatInp.value || 0); toast(t('toast.saved')); };
  vatRow.appendChild(vatInp);
  pref.appendChild(curRow); pref.appendChild(vatRow);

  // privacy: mask VIN (obdium parity)
  const vinRow = el('div','form-row');
  vinRow.innerHTML = `<label class="fld">${esc(t('set.hideVin'))}</label>`;
  const vinChk = document.createElement('input');
  vinChk.type = 'checkbox'; vinChk.checked = !!BF.store.get('hideVin');
  vinChk.onchange = () => { BF.store.set('hideVin', vinChk.checked); toast(t('toast.saved')); };
  vinRow.appendChild(vinChk); pref.appendChild(vinRow);

  // privacy/UX: hide info toasts (obdium parity)
  const ntfRow = el('div','form-row');
  ntfRow.innerHTML = `<label class="fld">${esc(t('set.hideNotif'))}</label>`;
  const ntfChk = document.createElement('input');
  ntfChk.type = 'checkbox'; ntfChk.checked = !!BF.store.get('hideNotifications');
  ntfChk.onchange = () => { BF.store.set('hideNotifications', ntfChk.checked); toast(t('toast.saved')); };
  ntfRow.appendChild(ntfChk); pref.appendChild(ntfRow);

  // AI explain provider (OpenAI-compatible)
  const ai = card('🤖 AI ' + t('set.title'), '🤖');
  ai.appendChild(el('div','muted mb','OpenAI-compatible endpoint — used by "AI Explain" on DTC details'));
  const aiProv = document.createElement('select');
  aiProv.innerHTML = [
    ['openai','OpenAI (api.openai.com)'],
    ['gemini','Gemini (OpenAI-compat)'],
    ['ollama','Ollama (local :11434)'],
    ['custom','Custom endpoint'],
  ].map(([v,l]) => `<option value="${v}" ${BF.store.get('aiProvider','openai')===v?'selected':''}>${l}</option>`).join('');
  aiProv.onchange = () => { BF.store.set('aiProvider', aiProv.value); toast(t('toast.saved')); };
  const aiKey = document.createElement('input');
  aiKey.type = 'password'; aiKey.placeholder = 'API key';
  aiKey.value = BF.store.get('aiKey','');
  aiKey.onchange = () => { BF.store.set('aiKey', aiKey.value); toast(t('toast.saved')); };
  const aiModel = document.createElement('input');
  aiModel.placeholder = 'model (e.g. gpt-4o-mini)';
  aiModel.value = BF.store.get('aiModel','');
  aiModel.onchange = () => { BF.store.set('aiModel', aiModel.value); toast(t('toast.saved')); };
  const aiBase = document.createElement('input');
  aiBase.placeholder = 'base URL (custom only)';
  aiBase.value = BF.store.get('aiBase','');
  aiBase.onchange = () => { BF.store.set('aiBase', aiBase.value); toast(t('toast.saved')); };
  const aiFields = el('div');
  aiFields.className = BF.store.get('aiHidden') ? 'hidden' : '';
  [['Provider',aiProv],['API Key',aiKey],['Model',aiModel],['Base URL',aiBase]].forEach(([l,i])=>{
    const r=el('div','form-row'); r.innerHTML=`<label class="fld">${l}</label>`; r.appendChild(i); aiFields.appendChild(r);
  });
  const aiHide = document.createElement('input');
  aiHide.type = 'checkbox'; aiHide.checked = !!BF.store.get('aiHidden');
  aiHide.onchange = () => {
    BF.store.set('aiHidden', aiHide.checked);
    aiFields.classList.toggle('hidden', aiHide.checked);
    toast(t('toast.saved'));
  };
  const hideRow = el('div','form-row'); hideRow.innerHTML = `<label class="fld">${esc(t('set.aiHide'))}</label>`;
  hideRow.appendChild(aiHide); ai.appendChild(hideRow); ai.appendChild(aiFields);
  left.appendChild(ai);
  left.appendChild(pref);

  // data management
  const data = card(t('set.data'), '💾');
  const db = el('div','flex gap8 wrap');
  const expBtn = el('button','btn','📤 '+t('set.export'));
  const impBtn = el('button','btn','📥 '+t('set.import'));
  const clrBtn = el('button','btn danger','🗑 '+t('set.clear'));
  const demoBtn = el('button','btn','✨ '+t('set.demo'));
  db.appendChild(expBtn); db.appendChild(impBtn); db.appendChild(demoBtn); db.appendChild(clrBtn);
  data.appendChild(db);
  // obdium parity: wipe diagnostic logs on next launch
  const delRow = el('div','form-row');
  delRow.innerHTML = `<label class="fld">${esc(t('set.delLogs'))}</label>`;
  const delChk = document.createElement('input');
  delChk.type = 'checkbox'; delChk.checked = !!BF.store.get('deleteLogsOnExit');
  delChk.onchange = () => { BF.store.set('deleteLogsOnExit', delChk.checked); toast(t('toast.saved')); };
  delRow.appendChild(delChk); data.appendChild(delRow);
  const impFile = document.createElement('input');
  impFile.type='file'; impFile.accept='.json'; impFile.className='hidden';
  data.appendChild(impFile);
  left.appendChild(data);

  // about
  const about = card(t('set.about'), 'ℹ️');
  about.innerHTML += `<div style="font-size:13px">${t('set.version')}</div>
    <div class="muted mt" style="font-size:12px">${t('set.simNote')}</div>`;
  left.appendChild(about);
  wrap.appendChild(left);

  // right: storage info
  const right = el('div'); right.style.display='grid'; right.style.gap='14px'; right.style.alignContent='start';
  const stor = card(t('set.storage'), '🗄️');
  stor.id = 'storInfo';
  right.appendChild(stor);
  const profCard = card('🚗 Vehicle Profiles', '🚗');
  profCard.id = 'setProfiles';
  right.appendChild(profCard);
  const histCard = card('Activity History', '🕘');
  histCard.id = 'setHist';
  right.appendChild(histCard);
  wrap.appendChild(right);
  root.appendChild(wrap);

  function renderStorage() {
    const keys = Object.keys(localStorage).filter(k => k.startsWith('bf_'));
    const c = document.getElementById('storInfo');
    let total = 0;
    const rows = keys.map(k => {
      const v = localStorage.getItem(k) || '';
      total += v.length;
      return [k.replace('bf_',''), BF.fmtBytes(v.length)];
    });
    c.innerHTML = `<h3><span class="ico">🗄️</span>${t('set.storage')}</h3>
      <div class="mb muted">${keys.length} ${t('set.keys')} — ${BF.fmtBytes(total)}</div>` +
      (rows.length ? '' : '<div class="muted">—</div>');
    if (rows.length) {
      const tb = table(['Key','Size'], rows);
      c.appendChild(tb);
    }
  }

  function renderHistory() {
    const h = getHistory();
    const c = document.getElementById('setHist');
    c.innerHTML = `<h3><span class="ico">🕘</span>Activity History (${h.length})</h3>`;
    if (!h.length) { c.innerHTML += '<div class="muted">—</div>'; return; }
    c.appendChild(table(
      [t('common.type'),'Time'],
      h.slice(0,20).map(x=>[`<span class="badge blue">${esc(t('hist.'+x.type)||x.type)}</span>`,esc(new Date(x.time).toLocaleString())])
    ));
  }

  function renderProfiles() {
    const c = document.getElementById('setProfiles');
    const profs = BF.profiles();
    const cur = BF.vehicle();
    c.innerHTML = `<h3><span class="ico">🚗</span>Vehicle Profiles (${profs.length})</h3>`;
    if (!profs.length) { c.innerHTML += '<div class="muted">' + t('prof.empty') + '</div>'; return; }
    profs.sort((a,b) => (b.lastUsed||0) - (a.lastUsed||0)).forEach(p => {
      const isCur = cur && (cur.id === p.id || cur.vin === p.vin);
      const row = el('div', 'flex between mb');
      row.style.cssText = 'padding:6px 8px;border:1px solid var(--border);border-radius:8px;font-size:13px';
      const lbl = document.createElement('span');
      lbl.innerHTML = (isCur ? '<span class="badge green">●</span> ' : '') +
        `<b>${esc(p.make || '')} ${esc(p.model || '')}</b>` +
        (p.year ? ` <span class="muted">${esc(p.year)}</span>` : '') +
        (p.vin ? ` <span class="mono muted">${esc(String(p.vin).slice(-6))}</span>` : '');
      const btns = el('div', 'flex gap8');
      const setB = el('button', 'btn sm', t('prof.set'));
      setB.onclick = () => { BF.setVehicle({ id: p.id, vin: p.vin, make: p.make, model: p.model, year: p.year }); renderProfiles(); BF.updateVehicleBadge(); toast(t('prof.setOk')); };
      const delB = el('button', 'btn sm danger', '✕');
      delB.onclick = () => { BF.deleteProfile(p.id || p.vin); renderProfiles(); };
      btns.appendChild(setB); btns.appendChild(delB);
      row.appendChild(lbl); row.appendChild(btns);
      c.appendChild(row);
    });
  }

  renderStorage(); renderHistory(); renderProfiles();

  expBtn.onclick = () => {
    const data = {};
    Object.keys(localStorage).filter(k=>k.startsWith('bf_')).forEach(k=>{ data[k]=localStorage.getItem(k); });
    const blob = new Blob([JSON.stringify(data,null,2)],{type:'application/json'});
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = 'bunyan-backup-'+Date.now()+'.json'; a.click();
    toast(t('set.exported'));
  };

  impBtn.onclick = () => impFile.click();
  impFile.onchange = () => {
    const f = impFile.files[0]; if(!f) return;
    const rd = new FileReader();
    rd.onload = () => {
      try {
        const d = JSON.parse(rd.result);
        Object.entries(d).forEach(([k,v])=>{ if(k.startsWith('bf_')) localStorage.setItem(k,v); });
        toast(t('set.imported')); renderStorage(); renderHistory(); renderProfiles();
      } catch { toast(t('common.error'),3000); }
    };
    rd.readAsText(f);
  };

  demoBtn.onclick = () => {
    if (!confirm(t('set.demoConfirm'))) return;
    // seed demo history
    const types = ['scan','vindecode','tune','unlock','clone','emissions'];
    const hist = [];
    for (let i = 0; i < 30; i++) {
      hist.push({ type: BF.pick(types), time: new Date(Date.now() - i * BF.rand(3600000, 86400000)).toISOString() });
    }
    BF.store.set('history', hist);
    // seed demo tunes
    const tunes = [
      { id:'demo1', name:'Stage 1 — Bolt-on', desc:'Demo tune', type:'custom', power:45, size:'524288', created:'2025-01-15', vehicle:'Ford F-150', params:{boost:8,fuel:6,timing:3,revlimit:7000,limiter:0,fan:5} },
      { id:'demo2', name:'Stage 2 — Full', desc:'Demo tune', type:'custom', power:85, size:'786432', created:'2025-02-20', vehicle:'Mustang GT', params:{boost:14,fuel:10,timing:5,revlimit:7400,limiter:0,fan:8} },
      { id:'demo3', name:'Economy', desc:'Demo tune', type:'stock', power:5, size:'524288', created:'—', vehicle:'Universal', params:{boost:-2,fuel:-3,timing:0,revlimit:0,limiter:0,fan:0} },
    ];
    BF.store.set('tunes', tunes);
    // seed vin history
    BF.store.set('vinHistory', [
      { vin:'1FTEW1EP5JKD12345', make:'Ford', model:'F-150', year:2018, time:new Date().toISOString() },
      { vin:'2HGFC2F59KH500001', make:'Honda', model:'Civic', year:2019, time:new Date(Date.now()-86400000).toISOString() },
    ]);
    // seed page usage
    BF.store.set('pageUsage', { dashboard:12, scanner:8, tunes:6, live:5, dtcs:4, unlock:3, readiness:2, bench:2, can:1 });
    toast(t('set.demoLoaded'));
    renderStorage(); renderHistory(); renderProfiles();
    BF.rerender && BF.rerender();
  };

  clrBtn.onclick = () => {
    if (!confirm(t('set.clearConfirm'))) return;
    Object.keys(localStorage).filter(k=>k.startsWith('bf_')).forEach(k=>localStorage.removeItem(k));
    toast(t('set.cleared')); renderStorage(); renderHistory(); renderProfiles();
  };
}
