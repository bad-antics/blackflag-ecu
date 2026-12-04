/* ============ Protocols & PIDs Reference ============ */
const OBD2_PROTOCOLS = [
  {name:'ISO 9141-2', year:'1996', speed:'10.4 kbps', evo:'K-Line, PWM init', use:'Older Asian/European'},
  {name:'ISO 14230 (KWP2000)', year:'2000', speed:'10.4 kbps', evo:'K-Line fast init', use:'2000s vehicles'},
  {name:'ISO 15765 (CAN 11-bit)', year:'2003+', speed:'500 kbps', evo:'High-speed CAN', use:'Most modern vehicles'},
  {name:'ISO 15765-4 (CAN 29-bit)', year:'2006+', speed:'500 kbps', evo:'Extended addressing', use:'GM/Ford trucks, luxury'},
  {name:'ISO 15765-4 CAN-FD', year:'2019+', speed:'2-5 Mbps', evo:'CAN with Flexible Data-rate', use:'New EVs/hybrids'},
  {name:'J1850 PWM', year:'1996-2004', speed:'41.6 kbps', evo:'Ford domestic', use:'Ford pre-2008'},
  {name:'J1850 VPW', year:'1996-2008', speed:'10.4 kbps', evo:'GM domestic', use:'GM pre-2008'},
  {name:'DoIP (ISO 13400)', year:'2010+', speed:'100 Mbps Ethernet', evo:'Diagnostics over IP', use:'Premium/EVs'},
  {name:'SAE J1939', year:'Heavy duty', speed:'CAN 250/500k', evo:'29-bit CAN', use:'Trucks, agriculture'},
];

const OBD1_PROTOCOLS = [
  {name:'GM Class 2 (ALDL)', year:'1981-1995', speed:'819.2 bps', use:'GM pre-OBD2 (pins A/B)'},
  {name:'Ford EEC-IV', year:'1980-1995', speed:'K-Line 10.4k', use:'Ford pre-OBD2 (pins EEC + STD)'},
  {name:'Ford EEC-V', year:'1995-2000', speed:'K-Line 10.4k', use:'Ford transition period'},
  {name:'Chrysler CCD', year:'1983-1995', speed:'7812.5 bps', use:'Chrysler/Dodge/Plymouth'},
  {name:'Chrysler J1850 VPW', year:'1996+', speed:'10.4 kbps', use:'Chrysler OBD2 (pins 1/2)'},
  {name:'Toyota Enhanced', year:'1987-1995', use:'Toyota pre-OBD2 (pins E1/TE1/E2/TE2)'},
  {name:'Honda PGM-FI', year:'1988-1995', use:'Honda/Acura pre-OBD2'},
  {name:'Nissan Consult', year:'1988-1995', use:'Nissan pre-OBD2'},
  {name:'VW K-Line (VAG)', year:'1990-1995', use:'VW/Audi pre-OBD2 (pins 7/15)'},
  {name:'ISO 9141-2 (early)', year:'1994-1996', speed:'10.4 kbps', use:'First OBD2 adopters'},
];

const MODE01_PIDS = [
  {pid:'010C',name:'Engine RPM',unit:'rpm',range:'0-16383.75',formula:'A*256+B /4'},
  {pid:'010D',name:'Vehicle Speed',unit:'km/h',range:'0-255',formula:'A'},
  {pid:'0105',name:'Engine Coolant Temp',unit:'°C',range:'-40 to 215',formula:'A-40'},
  {pid:'010F',name:'Intake Air Temp',unit:'°C',range:'-40 to 215',formula:'A-40'},
  {pid:'0111',name:'Throttle Position',unit:'%',range:'0-100',formula:'A*100/255'},
  {pid:'0110',name:'MAF Air Flow Rate',unit:'g/s',range:'0-655.35',formula:'(A*256+B)/100'},
  {pid:'010B',name:'Intake Manifold Pressure',unit:'kPa',range:'0-255',formula:'A'},
  {pid:'0104',name:'Engine Load',unit:'%',range:'0-100',formula:'A*100/255'},
  {pid:'0114',name:'Timing Advance',unit:'°',range:'-64 to 63.5',formula:'(A-128)/2'},
  {pid:'0106',name:'STFT Bank 1',unit:'%',range:'-100 to 99.2',formula:'(A-128)*100/128'},
  {pid:'0107',name:'LTFT Bank 1',unit:'%',range:'-100 to 99.2',formula:'(A-128)*100/128'},
  {pid:'0108',name:'STFT Bank 2',unit:'%',range:'-100 to 99.2',formula:'(A-128)*100/128'},
  {pid:'0109',name:'LTFT Bank 2',unit:'%',range:'-100 to 99.2',formula:'(A-128)*100/128'},
  {pid:'0141',name:'O2 Sensor B1S1 Voltage',unit:'V',range:'0-1.275',formula:'A/200'},
  {pid:'0131',name:'O2 Sensor B1S1 Short Term Fuel Trim',unit:'%',range:'-100 to 99.2',formula:'(A-128)*100/128'},
  {pid:'0142',name:'O2 Sensor B1S2 Voltage',unit:'V',range:'0-1.275',formula:'A/200'},
  {pid:'0143',name:'O2 Sensor B1S3/Fuel System Status',unit:'—',range:'—',formula:'A'},
  {pid:'0144',name:'O2 Sensor B1S4/Lambda',unit:'λ',range:'0-1.275',formula:'(2/3)*A'},
  {pid:'0145',name:'O2 Sensor B2S1 Voltage',unit:'V',range:'0-1.275',formula:'A/200'},
  {pid:'0132',name:'O2 Sensor B2S1 STFT',unit:'%',range:'-100 to 99.2',formula:'(A-128)*100/128'},
  {pid:'0146',name:'O2 Sensor B2S2 Voltage',unit:'V',range:'0-1.275',formula:'A/200'},
  {pid:'0147',name:'O2 Sensor B2S3/Fuel System Status',unit:'—',range:'—',formula:'A'},
  {pid:'0148',name:'O2 Sensor B2S4/Lambda',unit:'λ',range:'0-1.275',formula:'(2/3)*A'},
  {pid:'0149',name:'Aux Input Status',unit:'—',range:'—',formula:'A (bitmask)'},
  {pid:'014A',name:'O2 Sensor B1S5/Lambda',unit:'λ',range:'0-1.275',formula:'(2/3)*A'},
  {pid:'014B',name:'O2 Sensor B2S5/Lambda',unit:'λ',range:'0-1.275',formula:'(2/3)*A'},
  {pid:'010E',name:'Timing Advance B',unit:'°',range:'-64 to 63.5',formula:'(A-128)/2'},
  {pid:'0118',name:'AFR B1S1',unit:'λ',range:'0-1.275',formula:'(2/3)*A'},
  {pid:'0119',name:'AFR B1S2',unit:'λ',range:'0-1.275',formula:'(2/3)*A'},
  {pid:'011A',name:'AFR B1S3',unit:'λ',range:'0-1.275',formula:'(2/3)*A'},
  {pid:'011B',name:'AFR B1S4',unit:'λ',range:'0-1.275',formula:'(2/3)*A'},
  {pid:'011C',name:'AFR B1S5',unit:'λ',range:'0-1.275',formula:'(2/3)*A'},
  {pid:'011D',name:'AFR B1S6',unit:'λ',range:'0-1.275',formula:'(2/3)*A'},
  {pid:'011E',name:'AFR B2S1',unit:'λ',range:'0-1.275',formula:'(2/3)*A'},
  {pid:'011F',name:'AFR B2S2',unit:'λ',range:'0-1.275',formula:'(2/3)*A'},
  {pid:'0120',name:'AFR B2S3',unit:'λ',range:'0-1.275',formula:'(2/3)*A'},
  {pid:'0121',name:'AFR B2S4',unit:'λ',range:'0-1.275',formula:'(2/3)*A'},
  {pid:'0122',name:'AFR B2S5',unit:'λ',range:'0-1.275',formula:'(2/3)*A'},
  {pid:'0123',name:'AFR B2S6',unit:'λ',range:'0-1.275',formula:'(2/3)*A'},
  {pid:'0124',name:'O2 Sensor B1S6/Lambda',unit:'λ',range:'0-1.275',formula:'(2/3)*A'},
  {pid:'0125',name:'O2 Sensor B2S6/Lambda',unit:'λ',range:'0-1.275',formula:'(2/3)*A'},
  {pid:'0126',name:'O2 Sensor B1S7/Lambda',unit:'λ',range:'0-1.275',formula:'(2/3)*A'},
  {pid:'0127',name:'O2 Sensor B2S7/Lambda',unit:'λ',range:'0-1.275',formula:'(2/3)*A'},
  {pid:'0128',name:'O2 Sensor B1S8/Lambda',unit:'λ',range:'0-1.275',formula:'(2/3)*A'},
  {pid:'0129',name:'O2 Sensor B2S8/Lambda',unit:'λ',range:'0-1.275',formula:'(2/3)*A'},
  {pid:'012E',name:'EGR Error',unit:'%',range:'-100 to 99.2',formula:'(A-128)*100/128'},
  {pid:'012F',name:'Evap System Vapor Pressure',unit:'Pa',range:'-8192 to 8191.75',formula:'(A*256+B)*0.25'},
  {pid:'0130',name:'Fuel Rail Gauge Pressure',unit:'kPa',range:'-3276.75 to 3276.75',formula:'(A*256+B-32768)*0.079'},
  {pid:'013C',name:'Catalyst Temperature B1S1',unit:'°C',range:'-40 to 6513.5',formula:'(A*256+B)*0.01-40'},
  {pid:'013D',name:'Catalyst Temperature B2S1',unit:'°C',range:'-40 to 6513.5',formula:'(A*256+B)*0.01-40'},
  {pid:'013E',name:'Catalyst Temperature B1S2',unit:'°C',range:'-40 to 6513.5',formula:'(A*256+B)*0.01-40'},
  {pid:'013F',name:'Catalyst Temperature B2S2',unit:'°C',range:'-40 to 6513.5',formula:'(A*256+B)*0.01-40'},
  {pid:'014C',name:'Commanded EGR',unit:'%',range:'0-100',formula:'A*100/255'},
  {pid:'014D',name:'EGR Error',unit:'%',range:'-100 to 99.2',formula:'(A-128)*100/128'},
  {pid:'015B',name:'Hybrid Battery Pack Remaining Life',unit:'%',range:'0-100',formula:'A*100/255'},
];

const OBD2_MODES = [
  {mode:'01',desc:'Show current data — live sensor values'},
  {mode:'02',desc:'Show freeze frame data — snapshot at DTC trigger'},
  {mode:'03',desc:'Show stored diagnostic trouble codes'},
  {mode:'04',desc:'Clear diagnostic trouble codes and reset monitors'},
  {mode:'05',desc:'Test results, oxygen sensor monitoring'},
  {mode:'06',desc:'Test results, non-continuous monitoring (since 1996)'},
  {mode:'07',desc:'Show pending DTCs — not yet confirmed'},
  {mode:'08',desc:'Control operation of on-board component/system'},
  {mode:'09',desc:'Request vehicle information (VIN, calibration IDs, ECU names)'},
  {mode:'0A',desc:'Permanent DTCs — cannot be cleared until repair'},
];

function page_protocols(root) {
  const wrap = el('div', 'grid');
  wrap.style.gridTemplateColumns = 'minmax(320px,1fr) 1.6fr';
  wrap.style.gap = '14px';

  // protocols card
  const left = card(t('proto.protocols'), '📡');
  left.appendChild(table(
    [t('proto.name'), t('proto.year'), t('proto.speed'), t('proto.use')],
    OBD2_PROTOCOLS.map(p => [
      `<b>${p.name}</b>`, p.year, `<span class="mono">${p.speed}</span>`, esc(p.use)
    ])
  ));
  wrap.appendChild(left);

  const right = el('div'); right.style.display='grid'; right.style.gap='14px'; right.style.alignContent='start';

  // modes
  const mc = card(t('proto.modes'), '🔢');
  mc.appendChild(table(
    [t('proto.mode'), t('proto.desc')],
    OBD2_MODES.map(m => [`<span class="mono badge orange">${m.mode}</span>`, esc(m.desc)])
  ));
  right.appendChild(mc);

  // OBD1 protocols (pre-1996)
  const o1c = card(t('proto.obd1') + ` (${OBD1_PROTOCOLS.length})`, '📼');
  o1c.appendChild(el('div', 'muted mb', t('proto.obd1desc')));
  o1c.appendChild(table(
    [t('proto.name'), t('proto.year'), t('proto.speed'), t('proto.use')],
    OBD1_PROTOCOLS.map(p => [
      `<b>${p.name}</b>`, p.year, `<span class="mono">${p.speed}</span>`, esc(p.use)
    ])
  ));
  right.appendChild(o1c);

  // PIDs
  const pc = card(t('proto.pids') + ` (${MODE01_PIDS.length})`, '📊');
  const pids = [...MODE01_PIDS];
  // sort by PID hex
  pids.sort((a,b)=>a.pid.localeCompare(b.pid));
  pc.appendChild(table(
    [t('proto.pid'), t('proto.name'), t('proto.unit'), t('proto.range'), 'Formula', t('sens.live')],
    pids.map(p => [
      `<span class="mono badge blue">${p.pid}</span>`, esc(p.name),
      `<span class="badge purple">${p.unit}</span>`,
      `<span class="mono muted">${p.range}</span>`,
      `<span class="mono muted">${p.formula}</span>`,
      `<span class="pid-live mono" data-pid="${p.pid}" style="color:var(--green)">—</span>`
    ])
  ));
  right.appendChild(pc);

  // live values from the shared simulator (Mode $01 preview)
  const S = () => BF.sim.state;
  const lam = v => Math.max(0.65, Math.min(1.45, 1.05 + (0.45 - v) * 1.2));
  const PID_LIVE = {
    '010C': () => [S().rpm, 'rpm', 0], '010D': () => [S().speedKmh, 'km/h', 0],
    '0105': () => [S().coolantC, '°C', 0], '010F': () => [S().intakeC, '°C', 0],
    '0111': () => [S().throttlePct, '%', 0], '010B': () => [S().mapKpa, 'kPa', 0],
    '0104': () => [S().loadPct, '%', 0], '0114': () => [10 + S().throttlePct * 0.09, '°', 1],
    '0106': () => [S().stft1, '%', 1], '0107': () => [S().ltft1, '%', 1],
    '0108': () => [S().stft1, '%', 1], '0109': () => [S().ltft1, '%', 1],
    '0130': () => [S().mapKpa * 2.1, 'kPa', 0],
    '0141': () => [S().o2up, 'V', 2], '0142': () => [S().o2dn, 'V', 2],
    '0145': () => [S().o2up, 'V', 2], '0146': () => [S().o2dn, 'V', 2],
    '0144': () => [lam(S().o2dn), 'λ', 2], '0148': () => [lam(S().o2dn), 'λ', 2],
    '014C': () => [S().engineOn ? 0 : 0, '%', 0],
    '012F': () => [S().engineOn ? -800 + S().throttlePct * 12 : 0, 'Pa', 0],
    '015B': () => [S().fuelLevelPct, '%', 0],
  };
  let pidLv = null;
  const updPids = () => {
    if (!pc.isConnected) { clearInterval(pidLv); return; }
    pc.querySelectorAll('.pid-live').forEach(s => {
      const f = PID_LIVE[s.dataset.pid];
      s.textContent = f ? `${f()[0].toFixed(f()[2])} ${f()[1]}` : '—';
    });
  };
  setTimeout(updPids, 60);
  pidLv = setInterval(updPids, 1000);
  if (window.BFApp && BFApp.timers) BFApp.timers.push(pidLv);

  wrap.appendChild(right);
  root.appendChild(wrap);
}
