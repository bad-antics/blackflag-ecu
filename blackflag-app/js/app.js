/* ============ App shell: router, nav, themes ============ */
const PAGES = [
  // ── Main ──────────────────────────────────────────────
  { id: 'dashboard',   ico: '🏠', key: 'nav.dashboard',   group: 'main' },
  { id: 'vindecoder',  ico: '🔍', key: 'nav.vindecoder',  group: 'main' },
  // ── Diagnostics ───────────────────────────────────────
  { id: 'scanner',     ico: '📡', key: 'nav.scanner',     group: 'diag' },
  { id: 'live',        ico: '📊', key: 'nav.live',        group: 'diag' },
  { id: 'logger',      ico: '📼', key: 'nav.logger',      group: 'diag' },
  { id: 'freezeframe', ico: '❄️', key: 'nav.freezeframe', group: 'diag' },
  { id: 'obd06',       ico: '🧪', key: 'nav.obd06',       group: 'diag' },
  { id: 'mode09',      ico: '🚗', key: 'nav.mode09',      group: 'diag' },
  { id: 'fueltrim',    ico: '⚗️', key: 'nav.fueltrim',    group: 'diag' },
  { id: 'tests',       ico: '🧪', key: 'nav.tests',       group: 'diag' },
  { id: 'readiness',   ico: '🌿', key: 'nav.readiness',   group: 'diag' },
  { id: 'guided',      ico: '🧭', key: 'nav.guided',      group: 'diag' },
  // ── Repair & Service ──────────────────────────────────
  { id: 'service',     ico: '🔧', key: 'nav.service',     group: 'repair' },
  { id: 'battery',     ico: '🔋', key: 'nav.battery',     group: 'repair' },
  { id: 'voltmeter',   ico: '⚡', key: 'nav.voltmeter',   group: 'repair' },
  { id: 'engine',      ico: '🔧', key: 'nav.engine',      group: 'repair' },
  { id: 'trip',        ico: '⛽', key: 'nav.trip',        group: 'repair' },
  { id: 'actuators',   ico: '🔘', key: 'nav.actuators',   group: 'repair' },
  { id: 'injectors',   ico: '💉', key: 'nav.injectors',   group: 'repair' },
  { id: 'transmission', ico: '⚙️', key: 'nav.transmission', group: 'repair' },
  { id: 'ignition',    ico: '⚡', key: 'nav.ignition',    group: 'repair' },
  { id: 'adapt',       ico: '⚙️', key: 'nav.adapt',       group: 'repair' },
  { id: 'coding',      ico: '💾', key: 'nav.coding',      group: 'repair' },
  { id: 'emissions',   ico: '🌿', key: 'nav.emissions',   group: 'repair' },
  { id: 'unlock',      ico: '🔓', key: 'nav.unlock',      group: 'repair' },
  { id: 'cloning',     ico: '💾', key: 'nav.cloning',     group: 'repair' },
  { id: 'tunes',       ico: '🎯', key: 'nav.tunes',       group: 'repair' },
  { id: 'services',    ico: '🧰', key: 'nav.services',    group: 'repair' },
  { id: 'bench',       ico: '🛠️', key: 'nav.bench',       group: 'repair' },
  // ── Reference & Tools ─────────────────────────────────
  { id: 'sensors',     ico: '🌡️', key: 'nav.sensors',     group: 'info' },
  { id: 'pidmap',      ico: '🧭', key: 'nav.pidmap',      group: 'info' },
  { id: 'dtcs',        ico: '⚠️', key: 'nav.dtcs',        group: 'info' },
  { id: 'faults',      ico: '📈', key: 'nav.faults',      group: 'info' },
  { id: 'ecus',        ico: '🖥️', key: 'nav.ecus',        group: 'info' },
  { id: 'protocols',   ico: '📡', key: 'nav.protocols',   group: 'info' },
  { id: 'can',         ico: '📶', key: 'nav.can',         group: 'info' },
  { id: 'j2534',       ico: '🔌', key: 'nav.j2534',       group: 'info' },
  { id: 'diagrams',    ico: '🗺️', key: 'nav.diagrams',    group: 'info' },
  { id: 'performance', ico: '📈', key: 'nav.performance', group: 'info' },
  { id: 'history',     ico: '🕘', key: 'nav.history',     group: 'info' },
  { id: 'jobs',        ico: '📋', key: 'nav.jobs',        group: 'info' },
  { id: 'manuals',     ico: '📖', key: 'nav.manuals',     group: 'info' },
  { id: 'explorer',    ico: '🧭', key: 'nav.explorer',    group: 'info' },
  { id: 'report',      ico: '📄', key: 'nav.report',      group: 'info' },
  { id: 'recalls',     ico: '🚨', key: 'nav.recalls',     group: 'info' },
  { id: 'settings',    ico: '⚙️', key: 'nav.settings',    group: 'info' },
];

const THEMES = [
  { id: 'dark',   key: 'theme.dark' },
  { id: 'light',  key: 'theme.light' },
  { id: 'amber',  key: 'theme.amber' },
  { id: 'navy',   key: 'theme.navy' },
  { id: 'auto',   key: 'theme.auto' },
];

function closeSidebar() {
  const sb = document.getElementById('sidebar');
  const ov = document.getElementById('sidebarOverlay');
  if (sb) sb.classList.remove('open');
  if (ov) ov.classList.remove('show');
}

const BFApp = {
  current: 'dashboard',
  timers: [],

  init() {
    this.buildNav();
    this.buildThemeSelect();
    this.bindLangToggle();
    this.bindSidebarToggle();
    applyI18n(document);
    document.title = t('app.title') + ' — ' + t('app.subtitle');
    this.applyTheme(BF.store.get('theme', 'dark'));
    if (BF.store.get('presenter', false)) document.body.classList.add('presenter');
    window.addEventListener('hashchange', () => this.route());
    window.addEventListener('keydown', e => {
      if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K')) {
        e.preventDefault(); this.showPalette(); return;
      }
      if (e.key === '?' || (e.key === '/' && e.shiftKey)) { e.preventDefault(); this.showHelp(); return; }
      if (e.ctrlKey && e.key === ',') { e.preventDefault(); this.showAbout(); return; }
      if (!e.ctrlKey || e.altKey || e.shiftKey) return;
      const tag = (e.target.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'select' || tag === 'textarea') return;
      const n = +e.key;
      if (n >= 1 && n <= 9) {
        const p = PAGES[n - 1];
        if (p) { e.preventDefault(); location.hash = '#/' + p.id; }
      }
    });
    // vehicle badge in topbar
    const tb = document.getElementById('topbar');
    if (tb && !document.getElementById('vehBadge')) {
      const vb = el('div', 'status-pill'); vb.id = 'vehBadge'; vb.style.cursor = 'pointer';
      vb.title = 'Current vehicle — click to clear';
      vb.onclick = () => { BF.clearVehicle(); toast(t('veh.cleared')); };
      const actions = tb.querySelector('.topbar-actions') || tb;
      actions.insertBefore(vb, document.getElementById('topbarStatus'));
    }
    /* user badge — always visible: guest gets setup/sign-in, signed user gets account menu */
    if (window.BF && BF.auth) {
      const acts = tb.querySelector('.topbar-actions') || tb;
      BF.auth.mountBadge(acts);
    }
    BF.updateVehicleBadge = () => {
      const vb = document.getElementById('vehBadge');
      if (!vb) return;
      const v = BF.vehicle();
      vb.textContent = v ? `🚗 ${v.make} ${v.model}` : '';
      vb.style.display = v ? '' : 'none';
    };
    BF.updateVehicleBadge();
    this.initVehBar();
    // live engine status pill in topbar (global — survives page navigation)
    const tsp = document.getElementById('topbarStatus');
    if (tsp && !BFApp._statusTick) {
      const upd = () => {
        if (!tsp.isConnected) { clearInterval(BFApp._statusTick); BFApp._statusTick = null; return; }
        const s = BF.sim && BF.sim.snapshot ? BF.sim.snapshot() : null;
        if (!s) { tsp.textContent = '●'; tsp.className = 'status-pill'; return; }
        if (s.engineOn) {
          tsp.className = 'status-pill';
          tsp.innerHTML = `● <span class="mono" style="font-size:10px">${Math.round(s.rpm)} rpm · ${s.volt.toFixed(1)}V</span>`;
          tsp.title = `Engine ON — ${Math.round(s.speedKmh)} km/h · ${s.gear || 'N'}`;
        } else {
          tsp.className = 'status-pill off';
          tsp.innerHTML = `○ <span style="font-size:10px">${t('dash.engineOff')}</span>`;
          tsp.title = '';
        }
      };
      upd();
      BFApp._statusTick = setInterval(upd, 1000);
    }
    // help + search buttons in topbar
    const sb = document.getElementById('searchBtn');
    if (sb) sb.onclick = () => this.showPalette();
    if (tb && !document.getElementById('helpBtn')) {
      const hb = el('button', 'icon-btn no-print', '?');
      hb.id = 'helpBtn'; hb.title = 'Help (?)';
      hb.onclick = () => this.showHelp();
      const acts = tb.querySelector('.topbar-actions') || tb;
      acts.appendChild(hb);
    }
    this.route();
  },

  // Hierarchical vehicle selector: Make → Model → Year → ECU (VEHICLE_DB)
  initVehBar() {
    const bar = document.getElementById('vehBar');
    if (!bar || typeof VEHICLE_DB === 'undefined') return;
    const vehs = VEHICLE_DB.vehicles || [];
    const mk = document.getElementById('vehMake');
    const md = document.getElementById('vehModel');
    const yr = document.getElementById('vehYear');
    const ec = document.getElementById('vehEcu');
    const ph = { make: t('veh.make'), model: t('veh.model'), year: t('veh.year'), ecu: t('veh.ecu') };
    [mk, md, yr, ec].forEach(s => s && (s.dataset.ph = ''));

    const makes = [...new Set(vehs.map(v => v.make))].sort();
    mk.innerHTML = `<option value="">${ph.make}</option>` + makes.map(m => `<option>${esc(m)}</option>`).join('');

    const cur = BF.vehicle();
    function modelsOf(make) { return vehs.filter(v => v.make === make); }
    function fillModels() {
      const list = mk.value ? modelsOf(mk.value) : [];
      md.innerHTML = `<option value="">${ph.model}</option>` +
        [...new Set(list.map(v => v.model))].sort().map(m => `<option>${esc(m)}</option>`).join('');
      yr.innerHTML = `<option value="">${ph.year}</option>`;
      ec.innerHTML = `<option value="">${ph.ecu}</option>`;
    }
    function fillYears() {
      const hit = modelsOf(mk.value).find(v => v.model === md.value);
      yr.innerHTML = `<option value="">${ph.year}</option>`;
      ec.innerHTML = `<option value="">${ph.ecu}</option>`;
      if (!hit) return;
      const m = String(hit.years || '').match(/(\d{4})\s*-\s*(\d{4})/);
      const lo = m ? +m[1] : 2000, hi = m ? +m[2] : 2026;
      for (let y = hi; y >= lo; y--) yr.innerHTML += `<option>${y}</option>`;
      ec.innerHTML = `<option value="">${esc(hit.ecu || '')}</option>`;
    }
    fillModels();
    mk.onchange = fillModels; md.onchange = fillYears;
    yr.onchange = () => {
      const hit = modelsOf(mk.value).find(v => v.model === md.value);
      ec.innerHTML = `<option value="">${esc(hit ? hit.ecu : '')}</option>`;
    };
    document.getElementById('vehApply').onclick = () => {
      if (!mk.value || !md.value) { toast(t('veh.pick'), 2000, 'warn'); return; }
      const hit = modelsOf(mk.value).find(v => v.model === md.value) || {};
      BF.setVehicle({
        id: `${mk.value}|${md.value}|${yr.value || 'na'}`,
        make: mk.value, model: md.value,
        year: yr.value || '', ecu: ec.value || hit.ecu || '',
        protocols: hit.protocols || [],
      });
      toast(`${mk.value} ${md.value} ${yr.value}`.trim(), 2500, 'ok');
    };
    document.getElementById('vehClear').onclick = () => {
      mk.value = md.value = yr.value = ec.value = '';
      fillModels(); BF.clearVehicle();
    };
    // restore previous selection
    if (cur && cur.make) {
      mk.value = cur.make; fillModels(); md.value = cur.model || '';
      if (md.value) { fillYears(); yr.value = cur.year || ''; }
      if (yr.value) yr.onchange();
    }
  },

  buildNav() {
    const nav = document.getElementById('nav');
    nav.innerHTML = '';
    // quick-search hint → command palette
    const hint = el('div', 'nav-search-hint',
      `<span>🔍</span><span data-i18n="nav.quick"></span><span class="kbd">Ctrl K</span>`);
    hint.onclick = () => this.showPalette();
    nav.appendChild(hint);

    const closedGroups = BF.store.get('navGroups', {});
    const visPages = PAGES.filter(p => !window.BF || !BF.auth || BF.auth.canPage(p.id));
    let lastGroup = null, wrap = null;
    visPages.forEach(p => {
      if (p.group !== lastGroup) {
        lastGroup = p.group;
        const g = el('button', 'nav-group');
        g.type = 'button';
        g.innerHTML = `<span data-i18n="nav.group.${p.group}"></span><span class="nav-chev">▾</span>`;
        nav.appendChild(g);
        wrap = el('div', 'nav-items');
        nav.appendChild(wrap);
        const gid = p.group, isClosed = !!closedGroups[gid];
        if (isClosed) { g.classList.add('collapsed'); wrap.classList.add('closed'); wrap.style.maxHeight = '0'; }
        else wrap.style.maxHeight = '4000px';
        g.onclick = () => {
          const nowClosed = !g.classList.contains('collapsed');
          g.classList.toggle('collapsed', nowClosed);
          wrap.classList.toggle('closed', nowClosed);
          const cg = BF.store.get('navGroups', {});
          if (nowClosed) cg[gid] = true; else delete cg[gid];
          BF.store.set('navGroups', cg);
        };
      }
      const item = el('div', 'nav-item');
      item.dataset.page = p.id;
      item.title = t(p.key);
      item.setAttribute('role', 'link');
      item.innerHTML = `<span class="ico">${p.ico}</span><span data-i18n="${p.key}"></span>`;
      item.onclick = () => {
        location.hash = '#/' + p.id;
        if (window.innerWidth <= 900) closeSidebar();
      };
      wrap.appendChild(item);
    });
    applyI18n(nav);
  },

  buildThemeSelect() {
    const sel = document.getElementById('themeSelect');
    THEMES.forEach(t => {
      const o = document.createElement('option');
      o.value = t.id; o.dataset.i18n = t.key; o.textContent = t.id;
      sel.appendChild(o);
    });
    sel.value = BF.store.get('theme', 'dark');
    applyI18n(sel);
    sel.onchange = () => this.applyTheme(sel.value);
  },

  applyTheme(id) {
    /* migrate legacy theme ids from earlier builds */
    const LEGACY = { day: 'light', green: 'amber', ford: 'navy', orange: 'dark' };
    id = LEGACY[id] || id;
    /* 'auto' resolves to light (07:00-19:00) or dark by local time */
    const resolved = id === 'auto'
      ? ((() => { const h = new Date().getHours(); return (h >= 7 && h < 19) ? 'light' : 'dark'; })())
      : (THEMES.some(t => t.id === id) ? id : 'dark');
    [...document.body.classList].forEach(c => { if (c.startsWith('theme-')) document.body.classList.remove(c); });
    document.body.classList.add('theme-' + resolved);
    BF.store.set('theme', id);
    const sel = document.getElementById('themeSelect');
    if (sel) sel.value = id;
    /* auto: re-resolve at the next 07:00 / 19:00 boundary */
    if (id === 'auto' && !this._autoThemeTimer) {
      const now = new Date();
      const next = new Date(now); next.setSeconds(5, 0);
      next.setHours(now.getHours() < 7 ? 7 : 19, 0, 5, 0);
      if (next <= now) { next.setDate(next.getDate() + 1); next.setHours(7, 0, 5, 0); }
      this._autoThemeTimer = setTimeout(() => this.applyTheme('auto'), next - now);
      this.timers.push(this._autoThemeTimer);
    } else if (id !== 'auto' && this._autoThemeTimer) {
      clearTimeout(this._autoThemeTimer); this._autoThemeTimer = null;
    }
  },

  showHelp() {
    this.closeModal();
    const ov = el('div', 'modal-overlay');
    const rows = PAGES.slice(0, 9).map((p, i) =>
      `<tr><td><span class="kbd">Ctrl+${i + 1}</span></td><td>${p.ico} ${t(p.key)}</td></tr>`).join('');
    ov.innerHTML = `<div class="modal">
      <span class="close-x" id="mhX">✕</span>
      <h2>⌨ ${t('help.title')}</h2>
      <table class="table"><tbody>
      <tr><td><span class="kbd">?</span></td><td>${t('help.this')}</td></tr>
      <tr><td><span class="kbd">Ctrl+,</span></td><td>${t('help.about')}</td></tr>
      ${rows}
      </tbody></table>
      <h2 style="margin-top:16px">🧭 ${t('help.features')}</h2>
      <div class="muted" style="font-size:13px;line-height:1.9">
        🔍 VIN Decoder &nbsp; 📡 Scanner &nbsp; 📊 Live Data &nbsp; 🌿 I/M Readiness<br>
        🔓 Unlock &nbsp; 💾 Cloning &nbsp; 🎯 Tunes &nbsp; 🛠️ Bench &nbsp; 📶 CAN Monitor<br>
        🖥️ ECU DB &nbsp; 📈 Performance &nbsp; 🗺️ Diagrams &nbsp; ⚠️ DTCs &nbsp; 📜 History
      </div>
      <div class="mt muted" style="font-size:11px">${t('set.simNote')}</div>
    </div>`;
    document.body.appendChild(ov);
    ov.querySelector('#mhX').onclick = () => ov.remove();
    ov.onclick = e => { if (e.target === ov) ov.remove(); };
  },

  showAbout() {
    this.closeModal();
    const ov = el('div', 'modal-overlay');
    ov.innerHTML = `<div class="modal">
      <span class="close-x" id="maX">✕</span>
      <h2>🏴 Bunyan ECU Suite</h2>
      <div class="muted" style="font-size:13px">${t('set.version')}</div>
      <div class="mt" style="font-size:13px;line-height:1.9">
        ${t('help.aboutBody')}
      </div>
      <div class="mt muted" style="font-size:11px">Generated with Devin · MIT-inspired clean-room rebuild</div>
    </div>`;
    document.body.appendChild(ov);
    ov.querySelector('#maX').onclick = () => ov.remove();
    ov.onclick = e => { if (e.target === ov) ov.remove(); };
  },

  showPalette() {
    this.closeModal();
    const ov = el('div', 'modal-overlay');
    ov.style.alignItems = 'flex-start'; ov.style.paddingTop = '12vh';
    const inp = document.createElement('input');
    inp.id = 'palInp'; inp.placeholder = t('pal.placeholder');
    inp.style.marginBottom = '8px';
    const list = el('div'); list.id = 'palList';
    list.style.maxHeight = '50vh'; list.style.overflowY = 'auto';
    ov.innerHTML = `<div class="modal" style="max-width:520px">
      <div id="palWrap"></div></div>`;
    document.body.appendChild(ov);
    ov.querySelector('#palWrap').appendChild(inp);
    ov.querySelector('#palWrap').appendChild(list);

    const canSee = p => !window.BF || !BF.auth || BF.auth.canPage(p.id);
    const ACTIONS = [
      ...PAGES.filter(canSee).map(p => {
        const pi = PAGES.indexOf(p);
        return { label: `${p.ico} ${t(p.key)}`, hint: pi < 9 ? 'Ctrl+' + (pi + 1) : '', grp: p.group, run: () => location.hash = '#/' + p.id };
      }),
      { label: '🌐 ' + t('set.language'), hint: 'EN/AR/ES/FR', grp: 'actions', run: () => { const o = ['en','ar','es','fr']; setLang(o[(o.indexOf(LANG) + 1) % o.length]); } },
      { label: '🖨 ' + t('common.print'), hint: '', grp: 'actions', run: () => window.print() },
      { label: '❓ ' + t('help.title'), hint: '?', grp: 'actions', run: () => this.showHelp() },
      { label: 'ℹ️ About', hint: '', grp: 'actions', run: () => this.showAbout() },
      { label: '✨ ' + t('set.demo'), hint: '', grp: 'actions', run: () => { location.hash = '#/settings'; setTimeout(() => { const b = [...document.querySelectorAll('button')].find(x => /Demo|تجريبية/.test(x.textContent)); if (b) { window.confirm = () => true; b.click(); } }, 300); } },
      { label: '🚗 ' + t('veh.clear'), hint: '', grp: 'actions', run: () => { BF.clearVehicle(); toast(t('veh.cleared')); } },
    ];
    let sel = 0, shown = [];
    function render() {
      const q = inp.value.trim().toLowerCase();
      shown = ACTIONS.filter(a => !q || a.label.toLowerCase().includes(q) || (a.hint || '').toLowerCase().includes(q));
      // ECU database hits — jump straight to the processor card
      if (q.length >= 2 && typeof ECU_DB !== 'undefined') {
        ECU_DB.filter(e => (e.mfr + ' ' + e.name).toLowerCase().includes(q) || e.name.toLowerCase().includes(q))
          .slice(0, 6)
          .forEach(e => shown.push({
            label: `🖥️ ${e.mfr} ${e.name}`,
            hint: 'ECU' + (e.fuel ? ' · ' + e.fuel : ''),
            run: () => { BF.store.set('ecuSearchPreset', e.name); location.hash = '#/ecus'; }
          }));
      }
      sel = Math.min(sel, shown.length - 1);
      let html = '', lastG = null;
      shown.forEach((a, i) => {
        if (a.grp && a.grp !== lastG) {
          lastG = a.grp;
          html += `<div class="pal-grp muted" style="padding:9px 12px 3px;font-size:10px;font-weight:700;letter-spacing:.7px;text-transform:uppercase;opacity:.75">${esc(t('nav.group.' + a.grp))}</div>`;
        }
        html += `<div class="pal-item" data-i="${i}" style="padding:8px 12px;border-radius:8px;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:8px;${i === sel ? 'background:var(--bg3);color:var(--accent)' : ''}">
          <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${a.label}</span>${a.hint ? `<span class="kbd muted" style="flex:none">${a.hint}</span>` : ''}</div>`;
      });
      list.innerHTML = html ||
        `<div class="muted" style="padding:12px">${t('pal.empty')}</div>`;
      list.querySelectorAll('.pal-item').forEach(d => {
        d.onclick = () => { ov.remove(); shown[+d.dataset.i].run(); };
        d.onmouseenter = () => { sel = +d.dataset.i; render(); };
      });
    }
    inp.oninput = () => { sel = 0; render(); };
    inp.onkeydown = e => {
      if (e.key === 'Escape') ov.remove();
      else if (e.key === 'ArrowDown') { sel = Math.min(sel + 1, shown.length - 1); render(); e.preventDefault(); }
      else if (e.key === 'ArrowUp') { sel = Math.max(sel - 1, 0); render(); e.preventDefault(); }
      else if (e.key === 'Enter' && shown[sel]) { ov.remove(); shown[sel].run(); }
    };
    ov.onclick = e => { if (e.target === ov) ov.remove(); };
    render();
    inp.focus();
  },

  closeModal() { document.querySelectorAll('.modal-overlay').forEach(m => m.remove()); },

  bindSidebarToggle() {
    const btn = document.getElementById('sidebarToggle');
    const sb = document.getElementById('sidebar');
    const ov = document.getElementById('sidebarOverlay');
    const collapsed = BF.store.get('sidebarCollapsed', false);
    if (collapsed) sb.classList.add('collapsed');
    const sync = () => {
      const isOpen = sb.classList.contains('open');
      const isCollapsed = sb.classList.contains('collapsed');
      btn.title = isOpen || !isCollapsed ? t('shell.collapse') : t('shell.expand');
      btn.setAttribute('aria-expanded', String(isOpen || (!isCollapsed && window.innerWidth > 900)));
      if (ov) ov.classList.toggle('show', isOpen);
    };
    btn.onclick = () => {
      if (window.innerWidth <= 900) {
        sb.classList.toggle('open');
      } else {
        sb.classList.toggle('collapsed');
        BF.store.set('sidebarCollapsed', sb.classList.contains('collapsed'));
      }
      sync();
    };
    if (ov) ov.onclick = () => { closeSidebar(); sync(); };
    sync();
  },

  bindLangToggle() {
    document.querySelectorAll('.lang-btn').forEach(b => {
      b.onclick = () => setLang(b.dataset.lang);
    });
  },

  route() {
    let hash = location.hash.replace('#/', '') || 'dashboard';
    /* role guard — viewer/tech can only open permitted pages */
    if (window.BF && BF.auth && !BF.auth.canPage(hash)) {
      toast(t('auth.denied'), 3000, 'warn');
      location.hash = '#/dashboard';
      return;
    }
    const page = PAGES.find(p => p.id === hash) ? hash : 'dashboard';
    this.current = page;
    // nav active
    document.querySelectorAll('.nav-item').forEach(n =>
      n.classList.toggle('active', n.dataset.page === page));
    // title
    const p = PAGES.find(x => x.id === page);
    document.getElementById('pageTitle').textContent = t(p.key);
    const pg = document.getElementById('pageGroup');
    if (pg) pg.textContent = t('nav.group.' + p.group);
    // render
    const container = document.getElementById('page');
    container.innerHTML = '';
    container.classList.remove('page-enter');
    void container.offsetWidth; // restart animation
    container.classList.add('page-enter');
    // clear timers
    this.timers.forEach(clearInterval); this.timers = [];
    const fn = window['page_' + page];
    if (fn) {
      try { fn(container); }
      catch (err) {
        console.error('Page render failed:', page, err);
        container.innerHTML = '';
        container.appendChild(el('div', 'card',
          `<div class="empty-state"><div class="es-ico">⚠️</div>
           <div class="es-title">${esc(t('err.pageTitle'))}</div>
           <div class="es-sub mono" style="font-size:11px">${esc(String(err && err.message || err))}</div></div>`));
        toast(t('err.pageToast'), 3500, 'err');
      }
    }
    applyI18n(container);
    // track page usage (global + per-user audit)
    const usage = BF.store.get('pageUsage', {});
    usage[page] = (usage[page] || 0) + 1;
    BF.store.set('pageUsage', usage);
    if (window.BF && BF.auth && BF.auth.pageView) BF.auth.pageView(page);
    BF.rerender = () => {
      const p = PAGES.find(x => x.id === this.current);
      if (p) {
        document.getElementById('pageTitle').textContent = t(p.key);
        const pg = document.getElementById('pageGroup');
        if (pg) pg.textContent = t('nav.group.' + p.group);
      }
      if (window['page_' + this.current]) {
        const c = document.getElementById('page'); c.innerHTML='';
        try { window['page_' + this.current](c); }
        catch (err) { console.error('Rerender failed:', err); }
        applyI18n(c);
      }
    };
  }
};

// theme label keys need entries — add dynamically if missing
window.BFApp = BFApp;
window.BF = BF;

document.addEventListener('DOMContentLoaded', () => {
  // obdium parity: deleteLogsOnExit — wipe diagnostic logs on launch
  if (BF.store.get('deleteLogsOnExit')) {
    ['dtcHistory','ffHistory','recordings','aiExplainCache'].forEach(k => BF.store.set(k, k === 'aiExplainCache' ? {} : []));
  }
  /* auth gate: sign-in required when users exist + requireLogin */
  if (window.BF && BF.auth) BF.auth.init(() => { BF.auth.armIdle(); BFApp.init(); });
  else BFApp.init();
});
