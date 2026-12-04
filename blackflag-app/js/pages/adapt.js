/* ============ Adaptation Channels — VAG-style adapt values ============ */
function page_adapt(root) {
  const wrap = el('div');
  wrap.innerHTML = `<div class="flex between mb"><h2 style="margin:0"><span class="ico">⚙️</span>${t('adapt.title')}</h2>
    <div class="flex gap8">
      <span id="adaptLive" class="badge gray">—</span>
      <select id="adaptVeh" class="input" style="width:auto"></select>
      <button class="btn sm" id="adaptRead">📥 ${t('adapt.readAll')}</button>
      <button class="btn sm" id="adaptSave">💾 ${t('adapt.saveChanges')}</button>
    </div></div>
    <div class="card"><div class="muted mb" style="font-size:12px">${t('adapt.subtitle')}</div>
    <div class="tabs" id="adaptTabs"></div><div id="adaptBody"></div></div>`;
  root.appendChild(wrap);

  const vs = document.getElementById('adaptVeh');
  vs.innerHTML = '<option value="">— ECU —</option>' +
    VEHICLE_DB.vehicles.slice(0, 30).map(v => `<option value="${esc(v.make + ' ' + v.model)}">${esc(v.make)} ${esc(v.model)}</option>`).join('');

  // adaptation channel groups (VAG-style)
  const GROUPS = {
    idle: { label: 'adapt.grp.idle', chans: [
      ['001','Idle Air Control','%',-20,20,0],['002','Idle Target RPM','rpm',600,1200,800],
      ['003','Idle Fuel Trim','%',-15,15,2.4],['004','Idle Ignition Advance','°',-10,20,6],
    ]},
    throttle: { label: 'adapt.grp.throttle', chans: [
      ['101','Throttle Potentiation','%',0,100,12],['102','Throttle Basic Setting','steps',0,255,128],
      ['103','Throttle Adaptation','steps',-128,127,4],['104','Pedal Sensor Offset','mV',-500,500,32],
    ]},
    fuel: { label: 'adapt.grp.fuel', chans: [
      ['201','Lambda Control','mV',0,5000,2500],['202','Fuel Trim Bank1','%',-20,20,1.2],
      ['203','Fuel Trim Bank2','%',-20,20,-0.8],['204','Injection Quantity','mm³/st',0,60,12.5],
    ]},
    trans: { label: 'adapt.grp.trans', chans: [
      ['301','Clutch Adaptation','steps',-100,100,15],['302','Shift Timing','ms',0,2000,450],
      ['303','Torque Reduction','Nm',0,400,80],['304','Kickdown Adaptation','%',0,100,35],
    ]},
  };

  const state = {}; // chanId -> value
  const dirty = new Set();

  function renderTabs() {
    const tabs = document.getElementById('adaptTabs');
    tabs.innerHTML = '';
    Object.keys(GROUPS).forEach((k, i) => {
      const b = el('div', 'tab' + (i === 0 ? ' active' : ''), t(GROUPS[k].label));
      b.dataset.grp = k;
      b.onclick = () => {
        tabs.querySelectorAll('.tab').forEach(x => x.classList.remove('active'));
        b.classList.add('active'); renderBody(k);
      };
      tabs.appendChild(b);
    });
    renderBody(Object.keys(GROUPS)[0]);
  }

  function renderBody(grp) {
    const body = document.getElementById('adaptBody');
    const g = GROUPS[grp];
    body.innerHTML = '';
    const tbl = table(
      [t('common.name'), t('adapt.channel'), t('adapt.unit'), t('adapt.value'), t('adapt.nominal'), t('adapt.status')],
      g.chans.map(([id, name, unit, mn, mx, nom]) => {
        const v = state[id] !== undefined ? state[id] : +(nom + BF.rand(-1, 1) * (mx - mn) * 0.05).toFixed(2);
        state[id] = v;
        const dev = Math.abs(v - nom);
        const st = dev > (mx - mn) * 0.3 ? `<span class="badge red">${t('adapt.outOfRange')}</span>`
          : dev > (mx - mn) * 0.15 ? `<span class="badge yellow">${t('adapt.check')}</span>`
          : `<span class="badge green">${t('test.pass')}</span>`;
        return [`<b>${esc(name)}</b> <span class="muted mono">#${id}</span>`, id, unit,
          `<input class="input mono" style="width:80px" data-ch="${id}" value="${v}" ${state['lock_'+id] ? 'disabled' : ''}>`,
          `<span class="mono muted">${nom}</span>`, st];
      })
    );
    body.appendChild(tbl);
    // wire inputs
    tbl.querySelectorAll('input[data-ch]').forEach(inp => {
      inp.onchange = () => {
        const id = inp.dataset.ch;
        const ch = g.chans.find(c => c[0] === id);
        const v = parseFloat(inp.value);
        if (isNaN(v)) { inp.value = state[id]; return; }
        state[id] = Math.max(ch[3], Math.min(ch[4], v));
        inp.value = state[id];
        dirty.add(id);
      };
    });
  }

  // seed adaptation channels from the live simulator when possible
  function simChan(id, c) {
    const S = BF.sim.state;
    const map = {
      '001': () => +(5 + S.throttlePct * 0.4).toFixed(2),
      '002': () => +(S.engineOn ? Math.max(600, Math.min(1200, S.rpm * 0.85)) : 600).toFixed(0),
      '003': () => +S.stft1.toFixed(2),
      '004': () => +(6 + (S.rpm - 800) / 1200).toFixed(1),
      '101': () => +S.throttlePct.toFixed(1),
      '102': () => +(S.throttlePct * 2.55).toFixed(0),
      '103': () => +((S.throttlePct - 12) * 1.4).toFixed(0),
      '104': () => +(S.speedKmh * 3).toFixed(0),
      '201': () => +(S.o2up * 1000).toFixed(0),
      '202': () => +S.stft1.toFixed(2),
      '203': () => +(S.stft1 * 0.8).toFixed(2),
      '204': () => +(4 + S.loadPct * 0.5).toFixed(1),
      '301': () => +(S.speedKmh * 0.3 - 20).toFixed(0),
      '302': () => +(350 + S.speedKmh * 2).toFixed(0),
      '303': () => +(S.rpm / 12).toFixed(0),
      '304': () => +(S.throttlePct * 0.8).toFixed(0),
    };
    const f = map[id];
    if (f) { const v = f(); return Math.max(c[3], Math.min(c[4], v)); }
    return +(c[5] + BF.rand(-1, 1) * (c[4] - c[3]) * 0.06).toFixed(2);
  }

  function readAll() {
    const btn = document.getElementById('adaptRead');
    btn.disabled = true; btn.textContent = t('test.running');
    Object.keys(GROUPS).forEach(k => GROUPS[k].chans.forEach(c => {
      state[c[0]] = simChan(c[0], c);
    }));
    setTimeout(() => { btn.disabled = false; btn.innerHTML = `📥 ${t('adapt.readAll')}`; renderBody(document.querySelector('#adaptTabs .tab.active').dataset.grp); toast(t('toast.loaded')); addHistory('scan'); }, 900);
  }

  document.getElementById('adaptSave').onclick = () => {
    if (!dirty.size) { toast(t('adapt.noChanges'), 2500); return; }
    const btn = document.getElementById('adaptSave');
    btn.disabled = true;
    setTimeout(() => {
      dirty.forEach(id => BF.store.set('adapt_' + id, state[id]));
      dirty.clear();
      btn.disabled = false;
      toast(t('adapt.savedOk'));
      renderBody(document.querySelector('#adaptTabs .tab.active').dataset.grp);
    }, 800);
  };

  document.getElementById('adaptRead').onclick = readAll;

  // live engine badge
  const adpLv = setInterval(() => {
    const b = document.getElementById('adaptLive'); if (!b) { clearInterval(adpLv); return; }
    const S = BF.sim.state;
    b.textContent = S.engineOn ? `● ${Math.round(S.rpm)} rpm · ${S.mode}` : '● ' + t('dash.engineOff');
    b.className = 'badge ' + (S.engineOn ? 'green' : 'gray');
  }, 1000);
  if (window.BFApp && BFApp.timers) BFApp.timers.push(adpLv);

  renderTabs();
}
