/* ============ App shell: router, nav, themes ============ */
const PAGES = [
  { id: 'dashboard',   ico: '🏠', key: 'nav.dashboard',   group: 'main' },
  { id: 'vindecoder',  ico: '🔍', key: 'nav.vindecoder',  group: 'main' },
  { id: 'scanner',     ico: '📡', key: 'nav.scanner',     group: 'ecu' },
  { id: 'voltmeter',   ico: '⚡', key: 'nav.voltmeter',   group: 'ecu' },
  { id: 'unlock',      ico: '🔓', key: 'nav.unlock',      group: 'ecu' },
  { id: 'cloning',     ico: '💾', key: 'nav.cloning',     group: 'ecu' },
  { id: 'tunes',       ico: '🎯', key: 'nav.tunes',       group: 'ecu' },
  { id: 'emissions',   ico: '🌿', key: 'nav.emissions',   group: 'ecu' },
  { id: 'engine',      ico: '🔧', key: 'nav.engine',      group: 'ecu' },
  { id: 'live',        ico: '📊', key: 'nav.live',        group: 'ecu' },
  { id: 'readiness',   ico: '🌿', key: 'nav.readiness',   group: 'ecu' },
  { id: 'bench',       ico: '🛠️', key: 'nav.bench',       group: 'ecu' },
  { id: 'ecus',        ico: '🖥️', key: 'nav.ecus',        group: 'info' },
  { id: 'j2534',       ico: '🔌', key: 'nav.j2534',       group: 'info' },
  { id: 'performance', ico: '📈', key: 'nav.performance', group: 'info' },
  { id: 'diagrams',    ico: '🗺️', key: 'nav.diagrams',    group: 'info' },
  { id: 'dtcs',        ico: '⚠️', key: 'nav.dtcs',        group: 'info' },
  { id: 'protocols',   ico: '📡', key: 'nav.protocols',   group: 'info' },
  { id: 'can',         ico: '📶', key: 'nav.can',         group: 'info' },
  { id: 'history',     ico: '🕘', key: 'nav.history',     group: 'info' },
  { id: 'settings',    ico: '⚙️', key: 'nav.settings',    group: 'info' },
];

const THEMES = [
  { id: 'dark',   key: 'theme.dark' },
  { id: 'green',  key: 'theme.green' },
  { id: 'ford',   key: 'theme.ford' },
  { id: 'orange', key: 'theme.orange' },
];

const BFApp = {
  current: 'dashboard',
  timers: [],

  init() {
    this.buildNav();
    this.buildThemeSelect();
    this.bindLangToggle();
    this.bindSidebarToggle();
    this.applyTheme(BF.store.get('theme', 'dark'));
    if (BF.store.get('presenter', false)) document.body.classList.add('presenter');
    window.addEventListener('hashchange', () => this.route());
    window.addEventListener('keydown', e => {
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
    // help button in topbar
    const tb = document.getElementById('topbar');
    if (tb && !document.getElementById('helpBtn')) {
      const hb = el('button', 'btn sm no-print', '?');
      hb.id = 'helpBtn'; hb.title = 'Help (?)';
      hb.onclick = () => this.showHelp();
      tb.appendChild(hb);
    }
    this.route();
  },

  buildNav() {
    const nav = document.getElementById('nav');
    nav.innerHTML = '';
    let lastGroup = null;
    PAGES.forEach(p => {
      if (p.group !== lastGroup) {
        lastGroup = p.group;
        const g = el('div', 'nav-group'); g.dataset.i18n = 'nav.group.' + p.group;
        nav.appendChild(g);
      }
      const item = el('div', 'nav-item');
      item.dataset.page = p.id;
      item.innerHTML = `<span class="ico">${p.ico}</span><span data-i18n="${p.key}"></span>`;
      item.onclick = () => { location.hash = '#/' + p.id; };
      nav.appendChild(item);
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
    document.body.className = 'theme-' + id;
    BF.store.set('theme', id);
    const sel = document.getElementById('themeSelect');
    if (sel) sel.value = id;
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
      <h2>🏴 BlackFlag ECU Suite</h2>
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

  closeModal() { document.querySelectorAll('.modal-overlay').forEach(m => m.remove()); },

  bindSidebarToggle() {
    const btn = document.getElementById('sidebarToggle');
    const sb = document.getElementById('sidebar');
    const collapsed = BF.store.get('sidebarCollapsed', false);
    if (collapsed) sb.classList.add('collapsed');
    btn.onclick = () => {
      sb.classList.toggle('collapsed');
      BF.store.set('sidebarCollapsed', sb.classList.contains('collapsed'));
    };
  },

  bindLangToggle() {
    document.querySelectorAll('.lang-btn').forEach(b => {
      b.onclick = () => setLang(b.dataset.lang);
    });
  },

  route() {
    const hash = location.hash.replace('#/', '') || 'dashboard';
    const page = PAGES.find(p => p.id === hash) ? hash : 'dashboard';
    this.current = page;
    // nav active
    document.querySelectorAll('.nav-item').forEach(n =>
      n.classList.toggle('active', n.dataset.page === page));
    // title
    const p = PAGES.find(x => x.id === page);
    document.getElementById('pageTitle').textContent = t(p.key);
    // render
    const container = document.getElementById('page');
    container.innerHTML = '';
    // clear timers
    this.timers.forEach(clearInterval); this.timers = [];
    const fn = window['page_' + page];
    if (fn) fn(container);
    // track page usage
    const usage = BF.store.get('pageUsage', {});
    usage[page] = (usage[page] || 0) + 1;
    BF.store.set('pageUsage', usage);
    applyI18n(container);
    BF.rerender = () => {
      const p = PAGES.find(x => x.id === this.current);
      if (p) document.getElementById('pageTitle').textContent = t(p.key);
      if (window['page_' + this.current]) {
        const c = document.getElementById('page'); c.innerHTML='';
        window['page_' + this.current](c); applyI18n(c);
      }
    };
  }
};

// theme label keys need entries — add dynamically if missing
window.BFApp = BFApp;
window.BF = BF;

document.addEventListener('DOMContentLoaded', () => {
  // ensure theme names exist in i18n
  I18N.en['theme.dark']='Dark'; I18N.en['theme.green']='Retro Green';
  I18N.en['theme.ford']='Ford Blue'; I18N.en['theme.orange']='Orange Tech';
  I18N.ar['theme.dark']='داكن'; I18N.ar['theme.green']='أخضر ريترو';
  I18N.ar['theme.ford']='أزرق فورد'; I18N.ar['theme.orange']='برتقالي تقني';
  BFApp.init();
});
