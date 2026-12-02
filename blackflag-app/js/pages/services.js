/* ============ UDS Diagnostic Services (ISO 14229) ============ */
/* Simulated UDS service explorer — request/response log */
function page_services(root) {
  const wrap = el('div');

  const head = card(t('uds.title'), '🧰');
  head.appendChild(el('div', 'muted mb', t('uds.subtitle')));
  const sessRow = el('div', 'form-row');
  sessRow.innerHTML = `<label class="fld">${t('uds.session')}</label>`;
  const sessSel = document.createElement('select');
  sessSel.innerHTML = [
    ['01', t('uds.sess.default')], ['02', t('uds.sess.extended')], ['03', t('uds.sess.programming')]
  ].map(([v, l]) => `<option value="${v}">${l}</option>`).join('');
  sessRow.appendChild(sessSel);
  const sessBtn = el('button', 'btn sm', `10 ${t('common.send')}`);
  sessRow.appendChild(sessBtn);
  head.appendChild(sessRow);
  wrap.appendChild(head);

  // service grid
  const gridCard = card(t('uds.services'), '⚙️');
  const grid = el('div', 'grid2'); grid.id = 'udsGrid';
  gridCard.appendChild(grid);
  wrap.appendChild(gridCard);

  const logCard = card(t('uds.log'), '📟');
  const logEl = el('div', 'mono', '');
  logEl.id = 'udsLog';
  logEl.style.cssText = 'background:var(--bg2);border:1px solid var(--border);border-radius:8px;padding:10px;font-size:11px;max-height:280px;overflow-y:auto;white-space:pre-wrap;line-height:1.5';
  logCard.appendChild(logEl);
  const clrBtn = el('button', 'btn sm mt', `🗑 ${t('common.clear')}`);
  clrBtn.onclick = () => { logEl.innerHTML = ''; };
  logCard.appendChild(clrBtn);
  wrap.appendChild(logCard);
  root.appendChild(wrap);

  let session = '01';
  const t0 = Date.now();
  const now = () => ((Date.now() - t0) / 1000).toFixed(3) + 's';

  function hexReq(bytes) { return bytes.map(b => b.toString(16).toUpperCase().padStart(2, '0')).join(' '); }
  function logRx(tx, rx, ms = BF.rand(8, 40)) {
    logEl.innerHTML += `<span style="color:#58a6ff">${now()} TX → ${esc(tx)}</span>\n` +
      `<span style="color:#3fb950">${now()} RX ← ${esc(rx)}  <span class="muted">(${ms.toFixed(1)}ms)</span></span>\n\n`;
    logEl.scrollTop = logEl.scrollHeight;
  }

  const DID_DB = [
    ['F190', 'VIN'], ['F18C', 'Serial Number'], ['F187', 'Spare Part Number'],
    ['F188', 'ECU Software Number'], ['F191', 'HW Number'], ['F197', 'System Name'],
    ['F1A0', 'Boot SW Fingerprint'], ['F186', 'Active Diagnostic Session'],
    ['0100', 'VIN (alt)'], ['F1B0', 'ODX File'],
  ];

  const ROUTINES = [
    ['0203', 'Check Programming Dependencies'], ['FF00', 'Erase Memory'],
    ['0202', 'Check Memory'], ['0300', 'Custom Routine'],
  ];

  const SERVICES = [
    { id: '10', name: 'DiagnosticSessionControl', desc: t('uds.s10'), params: 'subFunction 01/02/03' },
    { id: '11', name: 'ECUReset', desc: t('uds.s11'), params: '01 hard / 02 keyOffOn / 03 soft' },
    { id: '14', name: 'ClearDiagnosticInformation', desc: t('uds.s14'), params: 'groupOfDTC 0xFFFFFF' },
    { id: '19', name: 'ReadDTCInformation', desc: t('uds.s19'), params: 'sub 02 reportDTCByStatusMask' },
    { id: '22', name: 'ReadDataByIdentifier', desc: t('uds.s22'), params: 'DID F190/F18C/F187...' },
    { id: '2E', name: 'WriteDataByIdentifier', desc: t('uds.s2e'), params: 'DID + data (demo)' },
    { id: '27', name: 'SecurityAccess', desc: t('uds.s27'), params: 'level 01/02 seed-key' },
    { id: '28', name: 'CommunicationControl', desc: t('uds.s28'), params: 'enableRx/Tx disable' },
    { id: '31', name: 'RoutineControl', desc: t('uds.s31'), params: 'start/stop/checkResult' },
    { id: '34', name: 'RequestDownload', desc: t('uds.s34'), params: 'addr+size for flash' },
    { id: '36', name: 'TransferData', desc: t('uds.s36'), params: 'block sequence counter' },
    { id: '37', name: 'RequestTransferExit', desc: t('uds.s37'), params: 'final checksum' },
    { id: '3E', name: 'TesterPresent', desc: t('uds.s3e'), params: 'keep-alive 00/80' },
    { id: '85', name: 'ControlDTCSetting', desc: t('uds.s85'), params: 'on/off DTC emission' },
  ];

  function resp(sid, data) {
    return [parseInt(sid, 16) + 0x40, ...(data || [])];
  }
  let txHex = '';

  function send(sid, sub, payload) {
    txHex = hexReq([parseInt(sid, 16), ...(sub || []), ...(payload || [])]);
    return txHex;
  }

  function buildRequest(svc) {
    const sid = parseInt(svc.id, 16);
    switch (svc.id) {
      case '10': {
        const sub = parseInt(sessSel.value, 10);
        send('10', [sub, 0x00]);
        session = sessSel.value;
        return { rx: resp('10', [sub]), delay: 25, extra: `session → ${sessSel.value}` };
      }
      case '11': {
        send('11', [BF.pick([1, 2, 3])]);
        return { rx: resp('11'), delay: 800, extra: t('uds.rst') };
      }
      case '14': {
        send('14', [0xFF, 0xFF, 0xFF, BF.pick([0, 1])]);
        return { rx: resp('14'), delay: 30, extra: t('uds.dtcsCleared') };
      }
      case '19': {
        send('19', [0x02, 0xFF]);
        const n = BF.ri(0, 4);
        const dtcs = Array.from({ length: n }, () => [BF.pick([0x03, 0x07, 0x0A]), BF.ri(0, 255), BF.ri(0, 255)]);
        return { rx: resp('19', [0x59, n, ...dtcs.flat()]), delay: 35, extra: `${n} DTCs` };
      }
      case '22': {
        const did = BF.pick(DID_DB);
        send('22', [parseInt(did[0].slice(0, 2), 16), parseInt(did[0].slice(2), 16)]);
        const veh = BF.vehicle() || {};
        const ecu = resolveEcu(veh);
        const strBytes = s => Array.from(String(s).slice(0, 17)).map(c => c.charCodeAt(0));
        let val;
        if (did[1] === 'VIN' || did[0] === '0100') val = strBytes(veh.vin || '1HGBH41JXMN109186');
        else if (did[1] === 'Serial Number') val = [0x00, BF.ri(0, 255), BF.ri(0, 255), BF.ri(0, 255)];
        else if (did[1] === 'ECU Software Number') val = strBytes(ecu ? ecuHash(ecu.name + 'SW') : 'ECU-SW-' + BF.hex(2).replace(/ /g, ''));
        else if (did[1] === 'HW Number' || did[1] === 'ECU Hardware Number') val = strBytes(ecu ? ecuHash(ecu.name + 'HW') : 'HW-' + BF.hex(2).replace(/ /g, ''));
        else if (did[1] === 'System Name') val = strBytes(ecu ? `${ecu.mfr} ${ecu.name}` : 'Engine Control Module');
        else val = Array.from({ length: BF.ri(4, 12) }, () => BF.ri(0, 255));
        return { rx: resp('22', [parseInt(did[0].slice(0, 2), 16), parseInt(did[0].slice(2), 16), val.length, ...val]), delay: 30, extra: `${did[0]} ${did[1]}` };
      }
      case '2E': {
        send('2E', [0xF1, 0x90, BF.ri(0, 255)]);
        return { rx: resp('2E'), delay: 30, extra: 'write accepted (demo)' };
      }
      case '27': {
        const lvl = BF.pick([1, 2]);
        if (lvl === 1) {
          send('27', [0x01]);
          const seed = Array.from({ length: 4 }, () => BF.ri(0, 255));
          return { rx: resp('27', [0x01, 0x67, seed.length, ...seed]), delay: 20, extra: `seed=${hexReq(seed)}` };
        }
        send('27', [0x02, ...Array.from({ length: 4 }, () => BF.ri(0, 255))]);
        return { rx: resp('27', [0x02]), delay: 20, extra: t('uds.secGranted') };
      }
      case '28': {
        send('28', [BF.pick([0x80, 0x81, 0x82, 0x83]), 0x03, BF.pick([0, 1])]);
        return { rx: resp('28'), delay: 25 };
      }
      case '31': {
        const rid = BF.pick(ROUTINES);
        send('31', [BF.pick([1, 2, 3]), parseInt(rid[0].slice(0, 2), 16), parseInt(rid[0].slice(2), 16)]);
        const st = BF.pick([0x01, 0x02]);
        return { rx: resp('31', [st, parseInt(rid[0].slice(0, 2), 16), parseInt(rid[0].slice(2), 16)]), delay: 40, extra: `${rid[0]} ${rid[1]} → 0x${st.toString(16).toUpperCase()}` };
      }
      case '34': {
        const size = BF.ri(0x1000, 0x80000);
        send('34', [0x44, 0x00, 0x00, BF.ri(0, 255), 0x00, 0x00, (size >> 16) & 0xFF, (size >> 8) & 0xFF, size & 0xFF]);
        return { rx: resp('34', [0x44, BF.ri(0, 255)]), delay: 30, extra: `size=0x${size.toString(16)}` };
      }
      case '36': {
        send('36', [BF.ri(1, 255)]);
        return { rx: resp('36', [BF.ri(1, 255)]), delay: 20 };
      }
      case '37': {
        send('37');
        return { rx: resp('37'), delay: 150, extra: t('uds.flashDone') };
      }
      case '3E': {
        send('3E', [BF.pick([0x00, 0x80])]);
        return { rx: resp('3E'), delay: 10 };
      }
      case '85': {
        send('85', [BF.pick([0x01, 0x02])]);
        return { rx: resp('85'), delay: 15 };
      }
    }
  }

  function sendService(svc) {
    const r = buildRequest(svc);
    if (!r) return;
    logRx(txHex, hexReq(r.rx), r.delay);
    if (r.extra) {
      const last = logEl.lastElementChild;
      if (last) last.innerHTML += `  <span class="muted">// ${esc(r.extra)}</span>`;
    }
  }

  // render service cards
  SERVICES.forEach(svc => {
    const c = card('', '⚙️');
    c.style.padding = '10px';
    c.innerHTML = `<div class="flex gap8" style="align-items:center">
        <span class="badge blue mono" style="font-size:11px">${svc.id}</span>
        <b style="font-size:12px">${svc.name}</b></div>
      <div class="muted" style="font-size:11px;margin:4px 0">${esc(svc.desc)}</div>
      <div class="muted mono" style="font-size:10px">${esc(svc.params)}</div>
      <button class="btn sm mt" data-svc="${svc.id}" style="width:100%">▶ ${t('common.send')}</button>`;
    grid.appendChild(c);
  });
  grid.querySelectorAll('button[data-svc]').forEach(b => {
    b.onclick = () => {
      const svc = SERVICES.find(s => s.id === b.dataset.svc);
      if (svc) sendService(svc);
      addHistory('scan');
    };
  });

  // DID quick-send buttons
  const didCard = card(t('uds.dids'), '🔢');
  const didRow = el('div', 'flex gap8 wrap');
  DID_DB.forEach(d => {
    const b = el('button', 'btn sm mono', d[0]);
    b.onclick = () => {
      txHex = hexReq([0x22, parseInt(d[0].slice(0, 2), 16), parseInt(d[0].slice(2), 16)]);
      const veh = BF.vehicle() || {};
      const ecu = resolveEcu(veh);
      const strB = s => Array.from(String(s).slice(0, 17)).map(c => c.charCodeAt(0));
      const val = (d[1] === 'VIN' || d[0] === '0100') ? strB(veh.vin || '1HGBH41JXMN109186')
        : d[1] === 'ECU Software Number' ? strB(ecu ? ecuHash(ecu.name + 'SW') : 'ECU-SW-' + BF.hex(2).replace(/ /g, ''))
        : d[1] === 'HW Number' ? strB(ecu ? ecuHash(ecu.name + 'HW') : 'HW-' + BF.hex(2).replace(/ /g, ''))
        : d[1] === 'System Name' ? strB(ecu ? `${ecu.mfr} ${ecu.name}` : 'Engine Control Module')
        : Array.from({ length: BF.ri(4, 10) }, () => BF.ri(0, 255));
      const rx = resp('22', [parseInt(d[0].slice(0, 2), 16), parseInt(d[0].slice(2), 16), val.length, ...val]);
      logRx(txHex, hexReq(rx));
      const last = logEl.lastElementChild;
      if (last) last.innerHTML += `  <span class="muted">// ${d[0]} ${d[1]}</span>`;
    };
    didRow.appendChild(b);
  });
  didCard.appendChild(didRow);
  wrap.insertBefore(didCard, logCard);
}
