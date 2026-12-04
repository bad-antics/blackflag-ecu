/* ============ Fuel Trim & O2 Analyzer ============ */
function page_fueltrim(root) {
  const wrap = el('div');

  const head = card(t('ft.title'), '⛽');
  head.appendChild(el('div','muted mb', t('ft.subtitle')));
  const btns = el('div','flex gap8');
  const runBtn = el('button','btn primary sm', `▶ ${t('ft.run')}`);
  const liveBtn = el('button','btn sm', `📡 ${t('ft.useLive')}`);
  btns.appendChild(runBtn); btns.appendChild(liveBtn);
  head.appendChild(btns);
  wrap.appendChild(head);

  const inputCard = card(t('ft.inputs'), '📝');
  const grid = el('div','grid cols-3 gap8'); grid.id = 'ftInputs';
  inputCard.appendChild(grid);
  wrap.appendChild(inputCard);

  const resultCard = card(t('ft.result'), '🔬'); resultCard.id = 'ftResult';
  resultCard.innerHTML = `<div class="muted">${t('ft.hint')}</div>`;
  wrap.appendChild(resultCard);
  root.appendChild(wrap);

  const FIELDS = [
    ['stft1','STFT Bank 1 (%)','-20..20', BF.ri(-8, 8).toFixed(1)],
    ['ltft1','LTFT Bank 1 (%)','-25..25', BF.ri(-10, 10).toFixed(1)],
    ['stft2','STFT Bank 2 (%)','-20..20', BF.ri(-8, 8).toFixed(1)],
    ['ltft2','LTFT Bank 2 (%)','-25..25', BF.ri(-10, 10).toFixed(1)],
    ['o2up','O2 Upstream (V)','0..1.3', (0.1 + Math.random()*0.8).toFixed(2)],
    ['o2dn','O2 Downstream (V)','0..1.3', (0.5 + Math.random()*0.4).toFixed(2)],
    ['map','MAP (kPa)','10..250', BF.ri(25, 40)],
    ['rpm','RPM','0..8000', BF.ri(700, 950)],
  ];
  FIELDS.forEach(([id, label, rng, def]) => {
    const r = el('div');
    r.innerHTML = `<label class="fld">${label}</label>
      <input type="number" step="any" id="ft_${id}" value="${def}">
      <div class="muted" style="font-size:10px">${rng}</div>`;
    grid.appendChild(r);
  });
  function val(id) { return parseFloat(document.getElementById('ft_' + id)?.value); }
  function num(id, d=0) { const v = val(id); return isNaN(v) ? d : v; }

  function diagnose() {
    const stft1=num('stft1'), ltft1=num('ltft1'), stft2=num('stft2'), ltft2=num('ltft2');
    const o2up=num('o2up',0.5), o2dn=num('o2dn',0.65), map=num('map',30), rpm=num('rpm',800);
    const issues = [];
    const lean = ltft1 > 10 || stft1 > 15;
    const rich = ltft1 < -10 || stft1 < -15;
    const bankDiff = Math.abs(ltft1 - ltft2) > 8;
    const o2lazy = o2up > 0.4 && o2up < 0.7 && rpm > 1500; // slow switching check
    const o2dnHigh = o2dn > 0.8;

    if (lean) issues.push({ sev:'high', txt:t('ft.lean'), causes:[t('ft.c.vacuum'),t('ft.c.injector'),t('ft.c.fuelpress'),t('ft.c.maf')] });
    if (rich) issues.push({ sev:'high', txt:t('ft.rich'), causes:[t('ft.c.injectorLeak'),t('ft.c.pressure'),t('ft.c.o2'),t('ft.c.thermostat')] });
    if (bankDiff) issues.push({ sev:'med', txt:t('ft.bankdiff'), causes:[t('ft.c.exhLeak'),t('ft.c.injBank'),t('ft.c.headGasket')] });
    if (o2lazy && rpm > 2000) issues.push({ sev:'med', txt:t('ft.o2lazy'), causes:[t('ft.c.o2Age'),t('ft.c.contam'),t('ft.c.wiring')] });
    if (o2dnHigh && !rich) issues.push({ sev:'low', txt:t('ft.catFail'), causes:[t('ft.c.cat'),t('ft.c.o2dn')] });
    if (map > 100 && rpm < 1500) issues.push({ sev:'med', txt:t('ft.highmap'), causes:[t('ft.c.boostLeak'),t('ft.c.mdp')] });
    if (!issues.length) issues.push({ sev:'ok', txt:t('ft.ok'), causes:[t('ft.c.none')] });

    const sevBadge = s => s==='high'?'<span class="badge red">'+t('ft.sevHigh')+'</span>':
      s==='med'?'<span class="badge yellow">'+t('ft.sevMed')+'</span>':
      s==='low'?'<span class="badge blue">'+t('ft.sevLow')+'</span>':'<span class="badge green">'+t('ft.sevOk')+'</span>';

    const c = document.getElementById('ftResult');
    c.innerHTML = `<h3><span class="ico">🔬</span>${t('ft.result')}</h3>` +
      issues.map(i => `<div class="card" style="padding:10px;margin-bottom:8px;border-right:3px solid ${i.sev==='high'?'var(--red,#f85149)':i.sev==='med'?'var(--yellow,#d29922)':i.sev==='low'?'var(--blue,#58a6ff)':'var(--green,#3fb950)'}">
        <div class="flex gap8" style="align-items:center">${sevBadge(i.sev)}<b>${esc(i.txt)}</b></div>
        <div class="muted" style="font-size:11px;margin-top:4px">${i.causes.map(esc).join(' · ')}</div>
      </div>`).join('') +
      `<div class="flex gap8 mt"><button class="btn sm" id="ftGuided">🧭 ${t('ft.gotoGuided')}</button>
       <button class="btn sm" id="ftSnap">📸 ${t('live.snapshot')}</button></div>`;
    document.getElementById('ftGuided').onclick = () => { location.hash = '#/guided'; };
    document.getElementById('ftSnap').onclick = () => {
      addHistory('scan'); toast(t('toast.saved'));
    };
  }
  runBtn.onclick = diagnose;
  let liveInt = null;
  function pullLive() {
    if (!BF.sim) { toast(t('ft.noSim'), 2000); return false; }
    const s = BF.sim.snapshot();
    const set = (id, v) => { const i = document.getElementById('ft_' + id); if (i) i.value = (+v).toFixed(2); };
    set('stft1', s.stft1); set('ltft1', s.ltft1);
    set('stft2', s.stft1 + BF.rand(-1, 1)); set('ltft2', s.ltft1 + BF.rand(-1, 1));
    set('o2up', s.o2up); set('o2dn', s.o2dn); set('map', s.mapKpa); set('rpm', s.rpm);
    return true;
  }
  liveBtn.onclick = () => {
    if (liveInt) {
      clearInterval(liveInt); liveInt = null;
      liveBtn.innerHTML = `📡 ${t('ft.useLive')}`; liveBtn.classList.remove('danger');
      return;
    }
    if (!pullLive()) return;
    liveInt = setInterval(() => {
      if (!document.getElementById('ftResult')) { clearInterval(liveInt); liveInt = null; liveBtn.innerHTML = `📡 ${t('ft.useLive')}`; liveBtn.classList.remove('danger'); return; }
      pullLive(); diagnose();
    }, 1000);
    if (window.BFApp && BFApp.timers) BFApp.timers.push(liveInt);
    liveBtn.innerHTML = `⏹ ${t('common.disconnect')}`; liveBtn.classList.add('danger');
    diagnose();
    toast(t('ft.liveLoaded'));
  };
}
