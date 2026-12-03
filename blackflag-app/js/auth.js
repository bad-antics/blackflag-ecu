/* ============ Auth: users, roles, permissions ============ */
/* Roles: admin (everything) · tech (all pages, no user mgmt / wipe) · viewer (read-only pages)
   Backward compatible: no users configured → full admin access, no login. */

/* viewer = read-only / reference pages (no repair actions, no settings) */
const VIEWER_PAGES = new Set([
  'dashboard','vindecoder',
  'live','freezeframe','logger','obd06','mode09','readiness',
  'sensors','pidmap','dtcs','faults','ecus','protocols','can','j2534',
  'diagrams','performance','history','jobs','manuals','explorer','report','recalls'
]);

/* i18n — merged into I18N before app init (same pattern as theme.* keys) */
const AUTH_I18N = {
en:{
 'auth.signin':'Sign In','auth.subtitle':'Bunyan ECU Suite — restricted access',
 'auth.user':'Username','auth.pin':'PIN / Password','auth.currentPin':'Current PIN','auth.login':'Sign In',
 'auth.bad':'Invalid username or PIN','auth.required':'Authentication required',
 'auth.logout':'Log out','auth.switch':'Switch user','auth.guest':'Guest',
 'auth.users':'Users & Roles','auth.addUser':'Add User','auth.name':'Full Name',
 'auth.username':'Username','auth.role':'Role','auth.active':'Active','auth.created':'Created',
 'auth.resetPin':'Reset PIN','auth.newPin':'New PIN (min 4)','auth.delUser':'Delete',
 'auth.requireLogin':'Require login on start','auth.guestNote':'Login not required — device is trusted (full access until a user signs in)',
 'auth.role.admin':'Administrator','auth.role.tech':'Technician','auth.role.viewer':'Viewer',
 'auth.denied':'Access denied for your role','auth.lastAdmin':'Cannot remove the last administrator',
 'auth.userAdded':'User added','auth.userDeleted':'User deleted','auth.pinReset':'PIN updated',
 'auth.userOn':'User enabled','auth.userOff':'User disabled','auth.self':'(you)',
 'auth.permNote':'Viewer = read-only pages · Technician = all tools, no user management · Administrator = everything',
 'auth.noUsers':'No users yet — add an administrator to enable login',
 'auth.locked':'Too many attempts — try again in {s}s','auth.wrongPin':'Current PIN incorrect',
 'auth.pinMismatch':'PINs do not match','auth.customPerms':'Custom page access',
 'auth.roleDefault':'Role default','auth.permSaved':'Permissions updated',
 'auth.lastLogin':'Last login','auth.fails':'{n} failed',
 'auth.idleLogout':'Auto-logout after inactivity (min, 0 = off)','auth.pagesUsed':'{n} page views',
 'hist.login':'User Login'
},
ar:{
 'auth.signin':'تسجيل الدخول','auth.subtitle':'حزمة بنيان ECU — وصول مقيد',
 'auth.user':'اسم المستخدم','auth.pin':'الرقم السري / كلمة المرور','auth.currentPin':'الرقم الحالي','auth.login':'دخول',
 'auth.bad':'اسم المستخدم أو الرقم السري غير صحيح','auth.required':'المصادقة مطلوبة',
 'auth.logout':'تسجيل الخروج','auth.switch':'تبديل المستخدم','auth.guest':'زائر',
 'auth.users':'المستخدمون والأدوار','auth.addUser':'إضافة مستخدم','auth.name':'الاسم الكامل',
 'auth.username':'اسم المستخدم','auth.role':'الدور','auth.active':'نشط','auth.created':'أُنشئ',
 'auth.resetPin':'إعادة تعيين الرقم','auth.newPin':'رقم جديد (4+)','auth.delUser':'حذف',
 'auth.requireLogin':'طلب تسجيل الدخول عند البدء','auth.guestNote':'الدخول غير مطلوب — الجهاز موثوق (وصول كامل حتى يسجّل مستخدم)',
 'auth.role.admin':'مدير','auth.role.tech':'فني','auth.role.viewer':'مشاهد',
 'auth.denied':'الوصول مرفوض لدورك','auth.lastAdmin':'لا يمكن إزالة آخر مدير',
 'auth.userAdded':'أُضيف المستخدم','auth.userDeleted':'حُذف المستخدم','auth.pinReset':'حُدّث الرقم',
 'auth.userOn':'فُعّل المستخدم','auth.userOff':'عُطّل المستخدم','auth.self':'(أنت)',
 'auth.permNote':'مشاهد = صفحات قراءة فقط · فني = كل الأدوات بدون إدارة مستخدمين · مدير = كل شيء',
 'auth.noUsers':'لا مستخدمين بعد — أضف مديراً لتفعيل الدخول',
 'auth.locked':'محاولات كثيرة — أعد المحاولة بعد {s} ث','auth.wrongPin':'الرقم الحالي غير صحيح',
 'auth.pinMismatch':'الرقمان غير متطابقين','auth.customPerms':'وصول صفحات مخصص',
 'auth.roleDefault':'افتراضي الدور','auth.permSaved':'حُدّثت الصلاحيات',
 'auth.lastLogin':'آخر دخول','auth.fails':'{n} محاولات فاشلة',
 'auth.idleLogout':'خروج تلقائي بعد خمول (دقيقة، 0 = معطّل)','auth.pagesUsed':'{n} مشاهدة صفحات',
 'hist.login':'دخول مستخدم'
},
es:{
 'auth.signin':'Iniciar sesión','auth.subtitle':'Bunyan ECU Suite — acceso restringido',
 'auth.user':'Usuario','auth.pin':'PIN / Contraseña','auth.currentPin':'PIN actual','auth.login':'Entrar',
 'auth.bad':'Usuario o PIN incorrectos','auth.required':'Autenticación requerida',
 'auth.logout':'Cerrar sesión','auth.switch':'Cambiar usuario','auth.guest':'Invitado',
 'auth.users':'Usuarios y Roles','auth.addUser':'Añadir usuario','auth.name':'Nombre completo',
 'auth.username':'Usuario','auth.role':'Rol','auth.active':'Activo','auth.created':'Creado',
 'auth.resetPin':'Restablecer PIN','auth.newPin':'PIN nuevo (mín. 4)','auth.delUser':'Eliminar',
 'auth.requireLogin':'Solicitar inicio de sesión','auth.guestNote':'Sin login obligatorio — dispositivo confiable (acceso total hasta que un usuario entre)',
 'auth.role.admin':'Administrador','auth.role.tech':'Técnico','auth.role.viewer':'Lector',
 'auth.denied':'Acceso denegado para tu rol','auth.lastAdmin':'No se puede eliminar el último administrador',
 'auth.userAdded':'Usuario añadido','auth.userDeleted':'Usuario eliminado','auth.pinReset':'PIN actualizado',
 'auth.userOn':'Usuario activado','auth.userOff':'Usuario desactivado','auth.self':'(tú)',
 'auth.permNote':'Lector = solo lectura · Técnico = todas las herramientas sin gestión de usuarios · Admin = todo',
 'auth.noUsers':'Sin usuarios aún — añade un administrador para activar el login',
 'auth.locked':'Demasiados intentos — reintenta en {s}s','auth.wrongPin':'PIN actual incorrecto',
 'auth.pinMismatch':'Los PIN no coinciden','auth.customPerms':'Acceso personalizado',
 'auth.roleDefault':'Predeterminado del rol','auth.permSaved':'Permisos actualizados',
 'auth.lastLogin':'Último acceso','auth.fails':'{n} fallos',
 'auth.idleLogout':'Cierre automático por inactividad (min, 0 = off)','auth.pagesUsed':'{n} vistas',
 'hist.login':'Inicio de sesión'
},
fr:{
 'auth.signin':'Connexion','auth.subtitle':'Bunyan ECU Suite — accès restreint',
 'auth.user':'Nom d’utilisateur','auth.pin':'PIN / Mot de passe','auth.currentPin':'PIN actuel','auth.login':'Se connecter',
 'auth.bad':'Identifiant ou PIN incorrect','auth.required':'Authentification requise',
 'auth.logout':'Déconnexion','auth.switch':'Changer d’utilisateur','auth.guest':'Invité',
 'auth.users':'Utilisateurs & Rôles','auth.addUser':'Ajouter','auth.name':'Nom complet',
 'auth.username':'Identifiant','auth.role':'Rôle','auth.active':'Actif','auth.created':'Créé',
 'auth.resetPin':'Réinitialiser PIN','auth.newPin':'Nouveau PIN (min 4)','auth.delUser':'Suppr.',
 'auth.requireLogin':'Exiger la connexion au démarrage','auth.guestNote':'Connexion non requise — appareil de confiance (accès total jusqu’à la connexion)',
 'auth.role.admin':'Administrateur','auth.role.tech':'Technicien','auth.role.viewer':'Lecteur',
 'auth.denied':'Accès refusé pour votre rôle','auth.lastAdmin':'Impossible de supprimer le dernier administrateur',
 'auth.userAdded':'Utilisateur ajouté','auth.userDeleted':'Utilisateur supprimé','auth.pinReset':'PIN mis à jour',
 'auth.userOn':'Utilisateur activé','auth.userOff':'Utilisateur désactivé','auth.self':'(vous)',
 'auth.permNote':'Lecteur = lecture seule · Technicien = tous les outils sauf gestion utilisateurs · Admin = tout',
 'auth.noUsers':'Aucun utilisateur — ajoutez un administrateur pour activer la connexion',
 'auth.locked':'Trop de tentatives — réessayez dans {s}s','auth.wrongPin':'PIN actuel incorrect',
 'auth.pinMismatch':'Les PIN ne correspondent pas','auth.customPerms':'Accès pages personnalisé',
 'auth.roleDefault':'Défaut du rôle','auth.permSaved':'Permissions mises à jour',
 'auth.lastLogin':'Dernière connexion','auth.fails':'{n} échecs',
 'auth.idleLogout':'Déconnexion auto après inactivité (min, 0 = off)','auth.pagesUsed':'{n} pages vues',
 'hist.login':'Connexion utilisateur'
}};
['en','ar','es','fr'].forEach(l => Object.assign(I18N[l], AUTH_I18N[l]));

const BF_AUTH = {
  _session: null,   /* in-memory only — re-login on every app start when required */

  users() { return BF.store.get('users', []); },
  saveUsers(u) { BF.store.set('users', u); },

  /* salted non-crypto hash — local single-machine app, obfuscation not vault security */
  hash(s) {
    s = 'bf_ecu::' + String(s || '');
    let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
    for (let i = 0; i < s.length; i++) {
      const ch = s.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761); h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (h2 >>> 0).toString(16).padStart(8,'0') + (h1 >>> 0).toString(16).padStart(8,'0');
  },

  session() { return this._session; },

  /* effective role: session → users-configured state → legacy open mode */
  role() {
    if (this._session) return this._session.role;
    if (this.users().length === 0) return 'admin';
    return BF.store.get('requireLogin', true) ? 'viewer' : 'admin';
  },
  isAdmin() { return this.role() === 'admin'; },

  canPage(pid) {
    /* per-user page override wins over role */
    const s = this._session;
    if (s && Array.isArray(s.perms)) return s.perms.includes(pid) || pid === 'dashboard';
    const r = this.role();
    if (r === 'admin' || r === 'tech') return true;
    return VIEWER_PAGES.has(pid);
  },
  can(perm) {
    const r = this.role();
    if (perm === 'users') return r === 'admin';
    if (perm === 'wipe')  return r === 'admin';
    return true;
  },

  /* login gate — call once at startup; invokes onReady() when app may boot */
  init(onReady) {
    BFApp.applyTheme(BF.store.get('theme', 'dark'));
    if (this.users().length && BF.store.get('requireLogin', true) && !this._session) {
      this.showLogin(onReady);
    } else onReady();
  },

  _fails: { count: 0, until: 0 },

  login(username, pin) {
    /* lockout: 5 failed attempts → 30s cooldown */
    if (Date.now() < this._fails.until) return 'locked';
    const us = this.users();
    const u = us.find(x => x.username.toLowerCase() === String(username).trim().toLowerCase());
    if (!u || !u.active || u.pin !== this.hash(pin)) {
      this._fails.count++;
      if (u) { u.failCount = (u.failCount || 0) + 1; this.saveUsers(us); }
      if (this._fails.count >= 5) { this._fails.until = Date.now() + 30000; this._fails.count = 0; }
      return null;
    }
    this._fails.count = 0; this._fails.until = 0;
    u.lastLogin = new Date().toISOString(); u.failCount = 0;
    this.saveUsers(us);
    this._session = { id: u.id, name: u.name, username: u.username, role: u.role,
      perms: Array.isArray(u.perms) ? u.perms.slice() : null };
    if (typeof addHistory === 'function') addHistory('login', `${u.name} · ${t('auth.role.' + u.role)}`);
    return u;
  },

  lockSeconds() { return Math.max(0, Math.ceil((this._fails.until - Date.now()) / 1000)); },

  /* idle auto-logout — call once after app boot; activity resets the timer */
  armIdle() {
    const arm = () => {
      if (this._idleT) { clearTimeout(this._idleT); this._idleT = null; }
      const m = +BF.store.get('idleLogoutMin', 0) || 0;
      if (m > 0 && this._session) this._idleT = setTimeout(() => this.logout(), m * 60000);
    };
    if (!this._idleBound) {
      this._idleBound = arm;
      ['mousemove', 'keydown', 'click', 'touchstart', 'scroll'].forEach(e =>
        document.addEventListener(e, this._idleBound, { passive: true }));
    }
    arm();
  },

  /* per-user page-view counter (audit) */
  pageView(pageId) {
    const uid = this._session ? this._session.id : 'guest';
    const all = BF.store.get('userPages', {});
    all[uid] = all[uid] || {};
    all[uid][pageId] = (all[uid][pageId] || 0) + 1;
    BF.store.set('userPages', all);
  },
  pageViews(uid) {
    const all = BF.store.get('userPages', {});
    const p = all[uid] || {};
    return Object.values(p).reduce((a, b) => a + b, 0);
  },

  /* change own PIN — verifies current PIN first */
  changePin(userId, oldPin, newPin) {
    const u = this.users().find(x => x.id === userId);
    if (!u || u.pin !== this.hash(oldPin)) return 'wrongPin';
    this.updateUser(userId, { pin: newPin });
    return 'ok';
  },

  logout() { this._session = null; location.reload(); },

  /* full-screen sign-in overlay (no dismiss — auth is mandatory when shown) */
  showLogin(onReady) {
    BFApp.closeModal && BFApp.closeModal();
    const ov = el('div', 'login-overlay');
    ov.innerHTML = `<div class="login-card">
      <div class="login-brand">🏴</div>
      <h2>${esc(t('auth.signin'))}</h2>
      <div class="muted" style="font-size:12px;margin-bottom:14px">${esc(t('auth.subtitle'))}</div>
      <label class="fld">${esc(t('auth.user'))}</label>
      <input id="liUser" class="input" autocomplete="username" style="width:100%;margin-bottom:10px">
      <label class="fld">${esc(t('auth.pin'))}</label>
      <input id="liPin" class="input" type="password" autocomplete="current-password" style="width:100%;margin-bottom:14px">
      <div id="liErr" class="login-err hidden"></div>
      <button id="liGo" class="btn primary" style="width:100%">${esc(t('auth.login'))}</button>
      <div class="login-langs" id="liLangs">
        ${['en','ar','es','fr'].map(l => `<button class="btn sm ghost" data-l="${l}">${l.toUpperCase()}</button>`).join('')}
      </div>
    </div>`;
    document.body.appendChild(ov);
    const u = ov.querySelector('#liUser'), p = ov.querySelector('#liPin'),
          err = ov.querySelector('#liErr'), go = ov.querySelector('#liGo');
    const fail = msg => { err.textContent = msg; err.classList.remove('hidden'); p.select(); };
    const tryLogin = () => {
      if (this.lockSeconds() > 0) {
        return fail(t('auth.locked').replace('{s}', this.lockSeconds()));
      }
      const usr = this.login(u.value, p.value);
      if (usr === 'locked') return fail(t('auth.locked').replace('{s}', this.lockSeconds()));
      if (!usr) return fail(t('auth.bad'));
      ov.remove(); onReady && onReady();
    };
    go.onclick = tryLogin;
    p.onkeydown = e => { if (e.key === 'Enter') tryLogin(); };
    u.onkeydown = e => { if (e.key === 'Enter') p.focus(); };
    ov.querySelectorAll('#liLangs button').forEach(b => b.onclick = () => { setLang(b.dataset.l); location.reload(); });
    u.focus();
  },

  /* topbar badge: shows current identity; click → account menu */
  mountBadge(anchor) {
    if (!anchor || document.getElementById('userBadge')) return;
    const b = el('div', 'status-pill'); b.id = 'userBadge'; b.style.cursor = 'pointer';
    b.onclick = e => { e.stopPropagation(); this.userMenu(b); };
    anchor.insertBefore(b, document.getElementById('topbarStatus') || null);
    this.updateBadge();
  },
  updateBadge() {
    const b = document.getElementById('userBadge'); if (!b) return;
    const s = this._session, r = this.role();
    b.innerHTML = s
      ? `👤 <span style="font-size:10px">${esc(s.name)} · ${esc(t('auth.role.' + r))}</span>`
      : `👤 <span style="font-size:10px">${esc(t('auth.guest'))} · ${esc(t('auth.role.' + r))}</span>`;
    b.title = t('auth.switch');
  },
  userMenu(anchor) {
    document.querySelectorAll('.user-menu').forEach(m => m.remove());
    const hasUsers = this.users().length > 0;
    const m = el('div', 'user-menu');
    const s = this._session;
    m.innerHTML = `<div class="um-head">
        <b>${esc(s ? s.name : t('auth.guest'))}</b>
        <span class="badge ${this.isAdmin() ? 'purple' : 'blue'}">${esc(t('auth.role.' + this.role()))}</span>
      </div>` +
      (s ? `<button class="um-item" data-a="pin">🔑 ${esc(t('auth.resetPin'))}</button>` : '') +
      (hasUsers ? `<button class="um-item" data-a="switch">🔀 ${esc(t('auth.switch'))}</button>` : '') +
      (s ? `<button class="um-item" data-a="logout">🚪 ${esc(t('auth.logout'))}</button>` : '');
    document.body.appendChild(m);
    const r = anchor.getBoundingClientRect();
    m.style.top = (r.bottom + 6) + 'px';
    m.style.insetInlineEnd = Math.max(8, window.innerWidth - r.right) + 'px';
    m.querySelectorAll('.um-item').forEach(b => b.onclick = () => {
      m.remove();
      if (b.dataset.a === 'logout' || b.dataset.a === 'switch') { this.logout(); return; }
      if (b.dataset.a === 'pin') {
        /* verify current PIN, then set new one twice */
        const cur = prompt(t('auth.currentPin'));
        if (cur === null) return;
        const u = this.users().find(x => x.id === s.id);
        if (!u || u.pin !== this.hash(cur)) { toast(t('auth.wrongPin'), 3000, 'err'); return; }
        const np = prompt(t('auth.newPin'));
        if (!np || np.length < 4) return;
        const np2 = prompt(t('auth.newPin'));
        if (np2 !== np) { toast(t('auth.pinMismatch'), 3000, 'err'); return; }
        this.updateUser(s.id, { pin: np });
        toast(t('auth.pinReset'));
      }
    });
    setTimeout(() => document.addEventListener('click', function h() {
      m.remove(); document.removeEventListener('click', h);
    }, { once: true }), 0);
  },

  /* ---------- user management (admin, used by settings) ---------- */
  addUser({ name, username, pin, role }) {
    const us = this.users();
    if (us.some(u => u.username.toLowerCase() === username.toLowerCase())) return 'dup';
    us.push({
      id: 'u_' + Date.now().toString(36), name: name.trim(), username: username.trim(),
      pin: this.hash(pin), role: ['admin','tech','viewer'].includes(role) ? role : 'viewer',
      active: true, created: new Date().toISOString()
    });
    this.saveUsers(us);
    /* bootstrap: creator of the FIRST account is signed in automatically —
       otherwise role() would drop them to viewer mid-session */
    if (us.length === 1 && !this._session) {
      const nu = us[0];
      this._session = { id: nu.id, name: nu.name, username: nu.username, role: nu.role, perms: null };
    }
    return 'ok';
  },
  updateUser(id, patch) {
    const us = this.users(); const u = us.find(x => x.id === id); if (!u) return;
    if (patch.role && ['admin','tech','viewer'].includes(patch.role)) u.role = patch.role;
    if (patch.perms !== undefined) u.perms = Array.isArray(patch.perms) ? patch.perms.slice() : null;
    if (patch.active !== undefined) u.active = !!patch.active;
    if (patch.name !== undefined) u.name = patch.name;
    if (patch.pin) { u.pin = this.hash(patch.pin); u.failCount = 0; }
    this.saveUsers(us);
    /* keep live session in sync when admin edits the signed-in user */
    if (this._session && this._session.id === id) {
      if (patch.perms !== undefined) this._session.perms = Array.isArray(patch.perms) ? patch.perms.slice() : null;
      if (patch.role) this._session.role = u.role;
    }
  },
  deleteUser(id) {
    const us = this.users(); const u = us.find(x => x.id === id); if (!u) return 'nf';
    /* protect last active admin */
    if (u.role === 'admin' && u.active &&
        !us.some(x => x.id !== id && x.role === 'admin' && x.active)) return 'lastAdmin';
    this.saveUsers(us.filter(x => x.id !== id));
    if (this._session && this._session.id === id) this.logout();
    return 'ok';
  },
  adminCount() { return this.users().filter(u => u.role === 'admin' && u.active).length; },

  /* per-user page-access editor — overrides the role's default page set */
  permEditor(user, onDone) {
    BFApp.closeModal && BFApp.closeModal();
    const ov = el('div', 'modal-overlay');
    const custom = Array.isArray(user.perms);
    const groups = {};
    (typeof PAGES !== 'undefined' ? PAGES : []).forEach(p => {
      (groups[p.group] = groups[p.group] || []).push(p);
    });
    const gnames = { main: 'nav.group.main', diag: 'nav.group.diag', repair: 'nav.group.repair', info: 'nav.group.info' };
    ov.innerHTML = `<div class="modal" style="max-width:560px;max-height:80vh;overflow-y:auto">
      <span class="close-x" data-x>✕</span>
      <h2>🗒 ${esc(t('auth.customPerms'))} — ${esc(user.name)}</h2>
      <label class="fld" style="display:flex;gap:8px;align-items:center;margin:10px 0">
        <input type="radio" name="pmode" value="role" ${custom ? '' : 'checked'}> ${esc(t('auth.roleDefault'))}
        <span class="badge ${user.role === 'admin' ? 'purple' : 'blue'}">${esc(t('auth.role.' + user.role))}</span>
      </label>
      <label class="fld" style="display:flex;gap:8px;align-items:center;margin-bottom:10px">
        <input type="radio" name="pmode" value="custom" ${custom ? 'checked' : ''}> ${esc(t('auth.customPerms'))}
      </label>
      <div id="pmlist" style="display:${custom ? 'block' : 'none'}">
        ${Object.entries(groups).map(([g, ps]) => `
          <div class="muted" style="font-size:11px;margin:10px 0 4px;text-transform:uppercase">${esc(t(gnames[g] || g))}</div>
          <div class="flex gap8 wrap" style="margin-bottom:6px">
            ${ps.map(p => `<label style="font-size:12px;display:flex;gap:4px;align-items:center;cursor:pointer">
              <input type="checkbox" class="pmchk" value="${p.id}" ${custom && user.perms.includes(p.id) ? 'checked' : ''}>
              ${p.ico} ${esc(t(p.key))}</label>`).join('')}
          </div>`).join('')}
      </div>
      <div class="flex gap8 mt16">
        <button class="btn primary sm" id="pmSave">${esc(t('common.save') || 'Save')}</button>
        <button class="btn ghost sm" data-x>${esc(t('common.cancel') || 'Cancel')}</button>
      </div></div>`;
    document.body.appendChild(ov);
    ov.querySelectorAll('[data-x]').forEach(b => b.onclick = () => ov.remove());
    ov.onclick = e => { if (e.target === ov) ov.remove(); };
    ov.querySelectorAll('input[name=pmode]').forEach(r => r.onchange = () => {
      ov.querySelector('#pmlist').style.display = r.value === 'custom' && r.checked ? 'block' : 'none';
    });
    ov.querySelector('#pmSave').onclick = () => {
      const mode = ov.querySelector('input[name=pmode]:checked').value;
      const perms = mode === 'custom'
        ? [...ov.querySelectorAll('.pmchk:checked')].map(c => c.value)
        : null;
      this.updateUser(user.id, { perms });
      /* live session sync happens inside updateUser */
      toast(t('auth.permSaved')); ov.remove(); onDone && onDone();
    };
  },
};
BF.auth = BF_AUTH;
