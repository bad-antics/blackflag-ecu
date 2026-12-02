/* ============ J2534 PassThru Interface ============ */
const J2534_PROTOCOLS = [
  'ISO 15765 (CAN)', 'ISO 9141', 'ISO 14230 (KWP2000)', 'J1850 PWM',
  'J1850 VPW', 'ISO 15765 CAN-FD', 'DoIP (ISO 13400)', 'J1939',
];

function page_j2534(root) {
  const wrap = el('div', 'grid');
  wrap.style.gridTemplateColumns = 'minmax(300px,1fr) 1.5fr';
  wrap.style.gap = '14px';

  const left = card(t('j2534.title'), '🔌');
  left.appendChild(el('div', 'muted mb', t('j2534.subtitle')));

  const devBadge = el('div', 'badge yellow mb'); devBadge.textContent = t('j2534.demo');
  left.appendChild(devBadge);

  const devSel = document.createElement('select');
  devSel.innerHTML = `<option value="">${t('common.select')}</option>
    <option value="demo">${t('j2534.demoDevice')}</option>
    <option value="elm">ELM327 (Limited J2534)</option>
    <option value="obdlink">OBDLink MX+</option>
    <option value="ds">DrewTech Mongoose</option>`;
  const devRow = el('div', 'form-row'); devRow.innerHTML = `<label class="fld">${t('j2534.device')}</label>`;
  devRow.appendChild(devSel);
  left.appendChild(devRow);

  const info = el('div', 'card mb hidden'); info.id = 'jInfo';
  left.appendChild(info);

  const btns = el('div', 'flex gap8 wrap mb');
  const connBtn = el('button', 'btn', `🔌 ${t('j2534.connect')}`);
  const discBtn = el('button', 'btn danger hidden', `⏏ ${t('j2534.disconnect')}`);
  const ops = el('div', 'grid cols-2 gap8'); ops.id = 'jOps'; ops.className = 'hidden';
  const opDefs = [
    ['readId', '📖 ' + t('j2534.readId')], ['readFlash', '📥 ' + t('j2534.readFlash')],
    ['writeFlash', '📤 ' + t('j2534.writeFlash')], ['recovery', '🆘 ' + t('j2534.recovery')],
    ['clearDtcs', '🗑 ' + t('j2534.clearDtcs')], ['liveData', '📊 ' + t('j2534.liveData')],
  ];
  opDefs.forEach(([id, lbl]) => {
    const b = el('button', 'btn sm', lbl); b.dataset.op = id;
    ops.appendChild(b);
  });
  btns.appendChild(connBtn); btns.appendChild(discBtn);
  left.appendChild(btns);
  left.appendChild(ops);

  // progress
  const progWrap = el('div', 'hidden mt'); progWrap.id = 'jProgWrap';
  progWrap.innerHTML = `<label class="fld">${t('clone.progress')}</label>`;
  const pb = progressBar(0); pb.className = 'progress mb'; pb.id = 'jProg';
  progWrap.appendChild(pb);
  const pt = el('div', 'muted'); pt.id = 'jProgText'; progWrap.appendChild(pt);
  left.appendChild(progWrap);

  wrap.appendChild(left);

  const right = el('div'); right.style.display = 'grid'; right.style.gap = '14px'; right.style.alignContent = 'start';
  const logCard = card('Activity', '📜');
  const log = el('div', 'log-box'); log.id = 'jLog';
  logCard.appendChild(log);
  right.appendChild(logCard);

  const protoCard = card(t('j2534.protocols'), '📡');
  protoCard.innerHTML = J2534_PROTOCOLS.map(p => `<span class="badge blue" style="margin:2px">${p}</span>`).join('');
  right.appendChild(protoCard);

  const liveCard = card(t('j2534.liveData'), '📈'); liveCard.id = 'jLive'; liveCard.className = 'hidden';
  const liveChart = document.createElement('canvas'); liveChart.className = 'chart'; liveChart.style.height = '200px';
  liveCard.appendChild(liveChart);
  right.appendChild(liveCard);

  wrap.appendChild(right);
  root.appendChild(wrap);

  let connected = false, busy = false, liveTimer = null, liveData = [];

  function L(msg, cls) {
    const d = el('div', 'ln ' + (cls || ''));
    d.innerHTML = `<span class="t">[${new Date().toLocaleTimeString()}]</span> ${esc(msg)}`;
    log.appendChild(d); log.scrollTop = log.scrollHeight;
  }
  function setProg(p, txt) {
    const bar = document.getElementById('jProg');
    if (!bar) return;
    bar.firstElementChild.style.width = p + '%';
    const pt = document.getElementById('jProgText');
    if (pt) pt.textContent = txt || '';
    const w = document.getElementById('jProgWrap');
    if (w) {
      w.classList.remove('hidden');
      if (p >= 100) setTimeout(() => w.classList.add('hidden'), 2500);
    }
  }

  devSel.onchange = () => {
    const d = devSel.value;
    const c = document.getElementById('jInfo');
    if (!d) { c.classList.add('hidden'); return; }
    c.classList.remove('hidden');
    const names = { demo: t('j2534.demoDevice'), elm: 'ELM327 v1.5', obdlink: 'OBDLink MX+ v4.2', ds: 'Mongoose Pro' };
    c.innerHTML = `
      <div class="grid" style="gap:6px;font-size:12px">
        <div class="flex between"><span class="muted">${t('j2534.device')}</span><b>${names[d]}</b></div>
        <div class="flex between"><span class="muted">${t('j2534.fw')}</span><b class="mono">${d === 'demo' ? '2.0.1-demo' : BF.ri(1,5)}.${BF.ri(0,9)}.${BF.ri(0,99)}</b></div>
        <div class="flex between"><span class="muted">Serial</span><b class="mono">${BF.hex(4).replace(/ /g,'').slice(0,12)}</b></div>
      </div>`;
  };

  connBtn.onclick = async () => {
    if (busy) return;
    if (connected) { doDisconnect(); return; }
    const d = devSel.value;
    if (!d) { toast('⚠ ' + t('common.warning') + ': ' + t('common.select'), 3000); return; }
    busy = true;
    L('PassThruOpen — connecting to device...', 'warn');
    await new Promise(r => setTimeout(r, 700));
    L('PassThruConnect — establishing protocol channel (ISO15765)...', 'warn');
    await new Promise(r => setTimeout(r, 600));
    connected = true;
    connBtn.innerHTML = `⏏ ${t('common.disconnect')}`; connBtn.className = 'btn danger';
    discBtn.classList.remove('hidden'); document.getElementById('jOps').classList.remove('hidden');
    L('Connected. Channel: ISO15765 @ 500kbps', 'ok');
    busy = false;
  };

  function doDisconnect() {
    connected = false;
    stopLive();
    connBtn.innerHTML = `🔌 ${t('j2534.connect')}`; connBtn.className = 'btn';
    discBtn.classList.add('hidden'); document.getElementById('jOps').classList.add('hidden');
    document.getElementById('jLive').classList.add('hidden');
    L('PassThruClose — disconnected', 'warn');
  }
  discBtn.onclick = doDisconnect;

  async function op(id) {
    if (!connected || busy) return;
    busy = true;
    const veh = BF.vehicle() || {};
    const ecu = resolveEcu(veh);
    const ecuId = ecu ? (ecu.mfr.slice(0, 4) + '-' + ecu.name.replace(/[^A-Z0-9]/gi, '').slice(0, 8)).toUpperCase() : BF.hex(8);
    const seqs = {
      readId: [['Reading ECU identification...', 30], ['ECU ID: ' + ecuId + (ecu ? ' (' + ecu.name + ')' : ''), 70], ['Done', 100]],
      readFlash: [['Reading flash memory...', 20], ['Reading sector 0x0000...', 45], ['Reading sector 0x8000...', 70], ['Decompressing...', 90], ['Flash read complete (512 KB)', 100]],
      writeFlash: [['Validating file...', 20], ['Erasing flash...', 40], ['Writing flash...', 75], ['Verifying...', 95], ['Write complete', 100]],
      recovery: [['Entering boot mode...', 30], ['Recovery session active', 60], ['Ready for recovery flash', 100]],
      clearDtcs: [['Reading DTCs...', 30], ['Clearing DTCs...', 70], ['DTCs cleared', 100]],
      liveData: [['Starting live data stream...', 50], ['Streaming PIDs...', 100]],
    };
    L('Operation: ' + id, 'warn');
    for (const [txt, pct] of seqs[id]) {
      await new Promise(r => setTimeout(r, BF.rand(350, 800)));
      setProg(pct, txt); L(txt, pct === 100 ? 'ok' : '');
    }
    if (id === 'liveData') startLive();
    addHistory('scan');
    busy = false;
  }

  document.getElementById('jOps').querySelectorAll('button').forEach(b => {
    b.onclick = () => op(b.dataset.op);
  });

  function startLive() {
    document.getElementById('jLive').classList.remove('hidden');
    liveData = [];
    stopLive();
    liveTimer = setInterval(() => {
      const s = BF.sim && BF.sim.snapshot ? BF.sim.snapshot() : null;
      const rpm = s && s.engineOn ? s.rpm + BF.rand(-15, 15) : BF.rand(780, 850);
      liveData.push(Math.max(0, rpm)); if (liveData.length > 100) liveData.shift();
      lineChart(liveChart, liveData, { min: 0, max: 7000, color: '#3fb950' });
    }, 300);
    BFApp.timers.push(liveTimer);
  }
  function stopLive() { if (liveTimer) { clearInterval(liveTimer); liveTimer = null; } }
}
