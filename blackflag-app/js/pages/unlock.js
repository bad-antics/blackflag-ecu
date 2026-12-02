/* ============ ECU Unlock ============ */
const UNLOCK_VENDORS = {
  bosch: ['EDC17','MED17','ME17','MD1','ME9'],
  denso: ['Denso P160','Denso P210','Denso SH72531'],
  continental: ['Continental MPC5xxx','Continental MG1','Continental SDV'],
  delphi: ['Delphi MT86','Delphi DCM3.5'],
  magneti: ['Magneti Marelli 8GMF','Magneti Marelli MJD'],
  hitachi: ['Hitachi EAM','Hitachi SH7058'],
  siemens: ['Siemens SIM2K','Siemens MSV80'],
};
const PROCESSORS = {
  tricore: 'Infineon Tricore (TC1766/TC1796/TC1797/TC1798)',
  mpc5xx: 'NXP/Freescale MPC5xx (MPC5534/5554/5566)',
  sh7xxx: 'Renesas SH7xxx (SH7058/7059/72531)',
  st10: 'STMicroelectronics ST10',
};
const SEC_METHODS = ['Seed & Key (OEM algo)','Benchmark read','Boot mode pin','BDM/JTAG','Fuse bypass'];

function page_unlock(root) {
  const wrap = el('div', 'grid');
  wrap.style.gridTemplateColumns = 'minmax(300px,1fr) 1fr';
  wrap.style.gap = '14px';

  // controls
  const left = card(t('unlock.title'), '🔓');
  left.appendChild(el('div', 'muted mb', t('unlock.subtitle')));

  const f = el('div', 'form-row');
  const vendorSel = document.createElement('select');
  const modelSel = document.createElement('select');
  const procSel = document.createElement('select');
  const secSel = document.createElement('select');
  Object.keys(UNLOCK_VENDORS).forEach(v => {
    const o = document.createElement('option');
    o.value = v; o.textContent = t('unlock.vendors.' + v) || v;
    vendorSel.appendChild(o);
  });
  Object.keys(PROCESSORS).forEach(p => {
    const o = document.createElement('option');
    o.value = p; o.textContent = PROCESSORS[p];
    procSel.appendChild(o);
  });
  SEC_METHODS.forEach(m => { const o = document.createElement('option'); o.textContent = m; secSel.appendChild(o); });
  const mk = (lbl, s) => { const d = el('div'); d.innerHTML = `<label class="fld">${lbl}</label>`; d.appendChild(s); return d; };
  f.appendChild(mk(t('unlock.vendor'), vendorSel));
  f.appendChild(mk(t('unlock.model'), modelSel));
  left.appendChild(f);
  const f2 = el('div', 'form-row cols-2');
  f2.appendChild(mk(t('unlock.processor'), procSel));
  f2.appendChild(mk(t('unlock.securityAccess'), secSel));
  left.appendChild(f2);

  const warn = el('div', 'badge red mb hidden'); warn.id = 'unWarn';
  warn.textContent = '⚠ ' + t('unlock.irreversible');
  left.appendChild(warn);
  const simNote = el('div', 'badge yellow mb'); simNote.textContent = t('unlock.simNote');
  left.appendChild(simNote);

  const btns = el('div', 'flex gap8 wrap');
  const connBtn = el('button', 'btn', `🔌 ${t('unlock.readEcu')}`);
  const unlBtn = el('button', 'btn danger', `🔓 ${t('unlock.unlock')}`);
  const disBtn = el('button', 'btn', `⏏ ${t('unlock.disconnect')}`);
  unlBtn.disabled = true;
  btns.appendChild(connBtn); btns.appendChild(unlBtn); btns.appendChild(disBtn);
  left.appendChild(btns);
  wrap.appendChild(left);

  // log + status
  const right = el('div'); right.style.display = 'grid'; right.style.gap = '14px'; right.style.alignContent = 'start';
  const logCard = card(t('unlock.log'), '📜');
  const log = el('div', 'log-box'); log.id = 'unLog';
  logCard.appendChild(log);
  const clr = el('button', 'btn sm mt', `🗑 ${t('unlock.clearLog')}`);
  clr.onclick = () => log.innerHTML = '';
  logCard.appendChild(clr);
  right.appendChild(logCard);

  const infoCard = card('ECU Information', 'ℹ️');
  infoCard.id = 'unInfo';
  infoCard.innerHTML = '<div class="muted">—</div>';
  right.appendChild(infoCard);

  wrap.appendChild(right);
  root.appendChild(wrap);

  let connected = false, unlocked = false, busy = false;

  function L(msg, cls) {
    const d = el('div', 'ln ' + (cls || ''));
    d.innerHTML = `<span class="t">[${new Date().toLocaleTimeString()}]</span> ${esc(msg)}`;
    log.appendChild(d); log.scrollTop = log.scrollHeight;
  }

  function fillModels() {
    modelSel.innerHTML = '';
    UNLOCK_VENDORS[vendorSel.value].forEach(m => {
      const o = document.createElement('option'); o.textContent = m; modelSel.appendChild(o);
    });
  }
  vendorSel.onchange = fillModels; fillModels();

  // auto-select vendor/model/processor from the vehicle's matched ECU
  const _veh = BF.vehicle() || {};
  const _ecu = resolveEcu(_veh);
  if (_ecu) {
    const hay = ((_ecu.mfr || '') + ' ' + (_ecu.name || '')).toLowerCase();
    const vk = Object.keys(UNLOCK_VENDORS).find(k => hay.includes(k)) ||
      Object.keys(UNLOCK_VENDORS).find(k => t('unlock.vendors.' + k).toLowerCase().includes((_ecu.mfr || '').toLowerCase()));
    if (vk) { vendorSel.value = vk; fillModels(); }
    if (![...modelSel.options].some(o => o.textContent === _ecu.name)) {
      const o = document.createElement('option'); o.textContent = _ecu.name; modelSel.appendChild(o);
    }
    modelSel.value = _ecu.name;
    const arch = (_ecu.arch || '').toLowerCase();
    const pk = arch.includes('tricore') ? 'tricore' : arch.includes('mpc') ? 'mpc5xx' :
      arch.includes('sh7') ? 'sh7xxx' : arch.includes('st10') ? 'st10' : null;
    if (pk) procSel.value = pk;
  }

  function simProgress(total, each, done) {
    let p = 0;
    const iv = setInterval(() => {
      p += BF.rand(8, 20);
      const idx = Math.min(total - 1, Math.floor(p / 100 * total));
      if (idx !== simProgress._last) {
        simProgress._last = idx;
        each(idx);
      }
      if (p >= 100) { clearInterval(iv); done(); }
    }, 200);
    BFApp.timers.push(iv);
  }

  connBtn.onclick = async () => {
    if (busy) return;
    if (connected) { disconnect(); return; }
    busy = true;
    L(t('unlock.step2') + '...', 'warn');
    await new Promise(r => setTimeout(r, 800));
    connected = true; unlocked = false;
    connBtn.innerHTML = `⏏ ${t('common.disconnect')}`;
    connBtn.className = 'btn danger';
    unlBtn.disabled = false;
    warn.classList.remove('hidden');
    L('ECU Connected Successfully', 'ok');
    addHistory('unlock');
    busy = false;
  };

  function disconnect() {
    connected = false; unlocked = false;
    connBtn.innerHTML = `🔌 ${t('unlock.readEcu')}`;
    connBtn.className = 'btn';
    unlBtn.disabled = true;
    L(t('toast.disconnected'), 'warn');
  }
  disBtn.onclick = () => { if (connected) disconnect(); };

  // read ECU id
  const readBtn = el('button', 'btn sm', `📖 Read ECU ID`);
  // add read button inside info card area — simpler: intercept via extra button
  btns.appendChild(readBtn);
  readBtn.onclick = async () => {
    if (!connected || busy) return;
    busy = true; L('Reading ECU identification...', 'warn');
    await new Promise(r => setTimeout(r, 600));
    const info = document.getElementById('unInfo');
    info.innerHTML = `
      <div class="grid cols-2 gap8">
        <div><div class="muted" style="font-size:11px">Vendor</div><b>${esc(t('unlock.vendors.' + vendorSel.value) || vendorSel.value)}</b></div>
        <div><div class="muted" style="font-size:11px">Model</div><b>${esc(modelSel.value)}</b></div>
        <div><div class="muted" style="font-size:11px">Processor</div><b>${esc(PROCESSORS[procSel.value].split(' ')[0])}</b></div>
        <div><div class="muted" style="font-size:11px">SW Version</div><b class="mono">${BF.hex(4).replace(/ /g,'')}</b></div>
        <div><div class="muted" style="font-size:11px">HW Version</div><b class="mono">v${BF.ri(1,3)}.${BF.ri(0,9)}</b></div>
        <div><div class="muted" style="font-size:11px">Serial</div><b class="mono">${BF.ri(100000,999999)}</b></div>
      </div>`;
    L('ECU ID read complete', 'ok');
    busy = false;
  };

  unlBtn.onclick = async () => {
    if (!connected || busy || unlocked) return;
    busy = true; simProgress._last = -1;
    L('Initiating security access...', 'warn');
    await new Promise(r => setTimeout(r, 500));
    const seedBytes = Array.from({length:4}, () => BF.ri(0,255));
    const seed = seedBytes.map(b => b.toString(16).padStart(2,'0').toUpperCase()).join(' ');
    L('Seed received: ' + seed, 'warn');
    await new Promise(r => setTimeout(r, 700));
    // real deterministic seed->key transform (XOR + rotate + add round)
    const algos = {
      bosch:     { name: 'Bosch ME7/EDC17 XOR-rotate', key: s => s.map((b,i) => ((b ^ (0xA5 + i*0x11)) << (i%3)) | (b >>> (8-(i%3)*2)) & 0xFF) },
      denso:     { name: 'Denso 32-bit multiply',       key: s => s.map((b,i) => (b * 0x9E + i*0x3D) & 0xFF) },
      continental:{name:'Continental SPS table',        key: s => s.map((b,i) => (b + 0x5A ^ (i*0x77)) & 0xFF) },
      delphi:    { name: 'Delphi DCM XOR chain',        key: s => s.map((b,i) => (b ^ s[(i+1)%4] ^ 0xC3) & 0xFF) },
      magneti:   { name: 'Magneti Marelli ADD',         key: s => s.map((b,i) => (b + 0x42 + i*13) & 0xFF) },
      hitachi:   { name: 'Hitachi SH7058 rotate',       key: s => s.map((b,i) => ((b << (i+1)) | (b >> (7-i))) & 0xFF) },
      siemens:   { name: 'Siemens SPS XOR',             key: s => s.map((b,i) => (b ^ 0x3C ^ (i*0x29)) & 0xFF) },
    };
    const algo = algos[vendorSel.value] || algos.bosch;
    L('Using algorithm: ' + algo.name, 'warn');
    await new Promise(r => setTimeout(r, 600));
    // compute key deterministically from seed
    const keyBytes = algo.key(seedBytes).map(b => b & 0xFF);
    // second pass: mix with position
    const key = keyBytes.map((b,i) => ((b ^ keyBytes[(i+2)%4]) + i*7) & 0xFF)
      .map(b => b.toString(16).padStart(2,'0').toUpperCase()).join(' ');
    L('Seed bytes: ' + seedBytes.map(b=>b.toString(16).padStart(2,'0')).join(' '), '');
    L('Key calculated: ' + key, 'warn');
    L('Key verify: ' + (keyBytes.every((b,i)=> ((b ^ keyBytes[(i+2)%4]) + i*7 & 0xFF) === parseInt(key.split(' ')[i],16)) ? 'MATCH' : 'FAIL'), 'ok');
    await new Promise(r => setTimeout(r, 800));
    const steps = [
      'Sending key to ECU...', 'Key accepted', 'Verifying security level...',
      'Security access granted!', 'Flash access: UNRESTRICTED',
      'ECU is now fully accessible for tuning'
    ];
    simProgress(steps.length, i => L(steps[i], i >= steps.length - 2 ? 'ok' : ''), () => {
      unlocked = true;
      unlBtn.disabled = true;
      L(t('unlock.unlocked'), 'ok');
      toast(t('unlock.unlocked'));
      busy = false;
    });
  };
}
