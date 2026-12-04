/* ============ ECU Cloning ============ */
function page_cloning(root) {
  const wrap = el('div', 'grid');
  wrap.style.gridTemplateColumns = 'minmax(300px,1fr) 1.4fr';
  wrap.style.gap = '14px';

  const left = card(t('clone.title'), '💾');
  left.appendChild(el('div', 'muted mb', t('clone.subtitle')));

  const f = el('div', 'form-row');
  const fileIn = document.createElement('input');
  fileIn.type = 'file'; fileIn.accept = '.bin,.hex,.eep,.rom,.orig';
  const srcSel = document.createElement('select');
  const _veh = BF.vehicle() || {};
  const _ecu = resolveEcu(_veh);
  if (_ecu) {
    const o = document.createElement('option');
    o.value = 'matched'; o.textContent = `★ ${_ecu.mfr} ${_ecu.name}`;
    srcSel.appendChild(o);
  }
  ['Bosch EDC17','Bosch MED17','Denso','Continental','MPC5xxx','SH7xxx','Generic'].forEach(x => {
    const o = document.createElement('option'); o.textContent = x; srcSel.appendChild(o);
  });
  if (_ecu) srcSel.value = 'matched';
  const fileRow = el('div'); fileRow.innerHTML = `<label class="fld">${t('clone.file')}</label>`; fileRow.appendChild(fileIn);
  const srcRow = el('div'); srcRow.innerHTML = `<label class="fld">${t('clone.source')} — ${t('common.ecu')}</label>`; srcRow.appendChild(srcSel);
  f.appendChild(fileRow); f.appendChild(srcRow);
  left.appendChild(f);

  const selInfo = el('div', 'muted mb'); selInfo.id = 'cloneFileInfo';
  left.appendChild(selInfo);

  if (_ecu) {
    const ec = el('div', 'card mb'); ec.style.padding = '8px 10px';
    ec.innerHTML = `<div class="flex between center" style="font-size:12px">
      <b>${esc(_ecu.mfr)} ${esc(_ecu.name)}</b>
      <span class="badge ${_ecu.sec && _ecu.sec.includes('Secure') ? 'red' : 'yellow'}">${esc(_ecu.sec || '')}</span></div>
      <div class="muted" style="font-size:10px;margin-top:3px">${esc(_ecu.arch)} · flash ${esc(_ecu.flash)} · eeprom ${esc(_ecu.eeprom)}</div>`;
    left.appendChild(ec);
  }

  const btns = el('div', 'flex gap8 wrap mb');
  const readBtn = el('button', 'btn', `📖 ${t('clone.read')}`);
  const writeBtn = el('button', 'btn', `✍️ ${t('clone.write')}`);
  const cloneBtn = el('button', 'btn primary', `⧉ ${t('clone.clone')}`);
  btns.appendChild(readBtn); btns.appendChild(writeBtn); btns.appendChild(cloneBtn);
  left.appendChild(btns);

  const progWrap = el('div'); progWrap.id = 'cloneProgWrap'; progWrap.className = 'hidden';
  progWrap.innerHTML = `<label class="fld">${t('clone.progress')}</label>`;
  const pb = progressBar(0); pb.className = 'progress mb'; pb.id = 'cloneProg';
  progWrap.appendChild(pb);
  const ptxt = el('div', 'muted'); ptxt.id = 'cloneProgText'; progWrap.appendChild(ptxt);
  left.appendChild(progWrap);

  const brick = el('div', 'badge red mb'); brick.textContent = '⚠ ' + t('clone.brick');
  left.appendChild(brick);
  const sim = el('div', 'badge yellow'); sim.textContent = t('clone.simNote');
  left.appendChild(sim);
  wrap.appendChild(left);

  const right = card(t('clone.done'), '📋');
  right.id = 'cloneLogCard';
  const log = el('div', 'log-box'); log.id = 'cloneLog';
  right.appendChild(log);
  wrap.appendChild(right);
  root.appendChild(wrap);

  let busy = false, fileData = null;

  function L(msg, cls) {
    const d = el('div', 'ln ' + (cls || ''));
    d.innerHTML = `<span class="t">[${new Date().toLocaleTimeString()}]</span> ${esc(msg)}`;
    log.appendChild(d); log.scrollTop = log.scrollHeight;
  }
  function setProg(p, txt) {
    const bar = document.getElementById('cloneProg');
    if (!bar) return;
    bar.firstElementChild.style.width = p + '%';
    const pt = document.getElementById('cloneProgText');
    if (pt) pt.textContent = txt || '';
    const w = document.getElementById('cloneProgWrap');
    if (w) w.classList.remove('hidden');
  }

  fileIn.onchange = () => {
    const f = fileIn.files[0];
    if (!f) { fileData = null; selInfo.textContent = ''; return; }
    selInfo.innerHTML = `<b>${esc(f.name)}</b> — ${BF.fmtBytes(f.size)}`;
    // read as arraybuffer for "backup" simulation
    const rd = new FileReader();
    rd.onload = () => { fileData = rd.result; };
    rd.readAsArrayBuffer(f);
  };

  async function runOp(kind) {
    if (busy) return;
    busy = true;
    const steps = kind === 'read' ? [
      ['Starting ECU backup read...', 10],
      ['Connecting to ECU boot mode...', 25],
      ['Reading flash sectors...', 55],
      ['Verifying data integrity...', 80],
      ['Backup complete', 100],
    ] : kind === 'write' ? [
      ['Starting ECU write...', 10],
      ['Validating file checksum...', 25],
      ['Erasing flash sectors...', 45],
      ['Writing data...', 70],
      ['Verifying write...', 90],
      ['Write complete', 100],
    ] : [
      ['Starting ECU clone operation...', 10],
      ['Reading source ECU...', 30],
      ['Writing to target ECU...', 60],
      ['Finalizing clone...', 85],
      ['Clone complete', 100],
    ];
    L(kind === 'read' ? t('clone.readStart') : kind === 'write' ? t('clone.writeStart') : t('clone.cloneStart'), 'warn');
    for (const [txt, pct] of steps) {
      await new Promise(r => setTimeout(r, BF.rand(400, 900)));
      setProg(pct, txt);
      L(txt);
    }
    if (kind === 'read') {
      // simulate saving backup file
      const blob = new Blob([new Uint8Array(BF.ri(400000, 600000))], {type:'application/octet-stream'});
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      const srcName = srcSel.value === 'matched' && _ecu ? _ecu.name.replace(/\W/g, '_') : srcSel.value.replace(/\W/g,'_');
      a.download = `ECU_BACKUP_${srcName}_${Date.now()}.bin`;
      a.click();
      L(t('clone.backupSaved') + ': ' + a.download, 'ok');
      toast(t('toast.saved'));
    }
    if (kind === 'write' || kind === 'clone') {
      L(t('clone.verifyOk'), 'ok');
    }
    addHistory('clone');
    busy = false;
    setTimeout(() => { const w = document.getElementById('cloneProgWrap'); if (w) w.classList.add('hidden'); }, 3000);
  }

  readBtn.onclick = () => runOp('read');
  writeBtn.onclick = () => { if (!fileData) { toast('⚠ ' + t('common.warning') + ': ' + t('clone.file'), 3000); return; } runOp('write'); };
  cloneBtn.onclick = () => runOp('clone');
}
