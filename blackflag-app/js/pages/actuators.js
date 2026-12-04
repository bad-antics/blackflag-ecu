/* ============ Output / Actuator Tests — VCDS-style component tests ============ */
function page_actuators(root) {
  const wrap = el('div');
  wrap.innerHTML = `<div class="flex between mb"><h2 style="margin:0"><span class="ico">🔘</span>${t('act.title')}</h2>
    <div class="flex gap8">
      <select id="actVeh" class="input" style="width:auto"></select>
      <button class="btn sm danger" id="actAllOff">⏹ ${t('act.allOff')}</button>
    </div></div>
    <div class="card"><div class="muted mb" style="font-size:12px">${t('act.subtitle')}</div>
    <div id="actGrid" class="grid cols-3"></div>
    <div class="card mt" id="actLogCard"><h3>${t('act.log')}</h3><div id="actLog" class="mono" style="font-size:11px;line-height:1.8">—</div></div></div>`;
  root.appendChild(wrap);

  const vs = document.getElementById('actVeh');
  vs.innerHTML = '<option value="">— ECU —</option>' +
    VEHICLE_DB.vehicles.slice(0, 30).map(v => `<option value="${esc(v.make + ' ' + v.model)}">${esc(v.make)} ${esc(v.model)}</option>`).join('');

  const ACTUATORS = [
    ['Fuel Pump','⛽','grp.fuel',1],['Injection Valve Cyl 1','💉','grp.inject',1],['Injection Valve Cyl 2','💉','grp.inject',1],
    ['Injection Valve Cyl 3','💉','grp.inject',1],['Injection Valve Cyl 4','💉','grp.inject',1],
    ['Ignition Coil 1','⚡','grp.ign',1],['Ignition Coil 2','⚡','grp.ign',1],['Ignition Coil 3','⚡','grp.ign',1],['Ignition Coil 4','⚡','grp.ign',1],
    ['Throttle Valve','🎛️','grp.throttle',1],['Idle Air Valve','🌬️','grp.throttle',1],
    ['EGR Valve','♻️','grp.egr',1],['Purge Valve','💨','grp.evap',1],['Vent Valve','💨','grp.evap',1],
    ['Cooling Fan 1','🌀','grp.cooling',1],['Cooling Fan 2','🌀','grp.cooling',1],
    ['Radiator Fan Relay','🔌','grp.cooling',1],['Fuel Pump Relay','🔌','grp.fuel',1],
    ['O2 Heater Bank 1','🔥','grp.o2',1],['O2 Heater Bank 2','🔥','grp.o2',1],
    ['EVAP Canister Valve','🧪','grp.evap',0],['PCV Valve','💨','grp.evap',0],
    ['Clutch Switch','🔘','grp.trans',0],['Brake Light Switch','🔘','grp.body',0],
    ['Horn Relay','📯','grp.body',0],['Washer Pump','💧','grp.body',0],['Wiper Motor','🌧️','grp.body',0],
    ['A/C Compressor Clutch','❄️','grp.hvac',0],['HVAC Blend Door','❄️','grp.hvac',0],['HVAC Fan','🌀','grp.hvac',0],
    ['ABS Pump Motor','🛞','grp.chassis',0],['ABS Valves','🛞','grp.chassis',0],
    ['Airbag Squib 1','🛡️','grp.safety',0],['Airbag Squib 2','🛡️','grp.safety',0],
    ['Starter Relay','🔋','grp.electrical',0],['Glow Plugs Relay','🔥','grp.electrical',0],
    ['Alternator Excitation','🔋','grp.electrical',0],['Headlight Relay','💡','grp.body',0],
  ];

  const state = {}; // name -> on
  const logEl = document.getElementById('actLog');

  function log(msg) {
    const d = document.createElement('div');
    d.innerHTML = `<span class="muted">[${new Date().toLocaleTimeString()}]</span> ${msg}`;
    logEl.prepend(d);
    while (logEl.children.length > 30) logEl.lastChild.remove();
  }

  function render() {
    const grid = document.getElementById('actGrid');
    grid.innerHTML = '';
    ACTUATORS.forEach(([name, ico, grp, en]) => {
      const card = el('div', 'card');
      card.style.padding = '10px';
      card.style.opacity = en ? '1' : '.55';
      const on = !!state[name];
      card.innerHTML = `<div class="flex between">
        <b style="font-size:13px">${ico} ${esc(name)}</b>
        <span class="badge ${on ? 'green' : 'muted'}">${on ? 'ON' : 'OFF'}</span></div>
        <div class="mt"><button class="btn sm ${on ? 'danger' : 'primary'}" data-act="${esc(name)}" ${en ? '' : 'disabled'}>
          ${on ? '⏹ ' + t('act.turnOff') : '▶ ' + t('act.turnOn')}</button>
        <span class="muted" style="font-size:10px;margin-inline-start:6px">${t('act.grp.' + grp.replace('grp.','')) || grp}</span></div>`;
      grid.appendChild(card);
    });
    grid.querySelectorAll('button[data-act]').forEach(b => {
      b.onclick = () => {
        const n = b.dataset.act;
        state[n] = !state[n];
        log(`${state[n] ? '▶' : '⏹'} ${n} → ${state[n] ? 'ON' : 'OFF'}`);
        if (!state[n]) {
          // safety: fuel pump/injectors/squibs can't stay on
          if (/Fuel Pump|Injection|Squib|Starter|Glow/.test(n)) {
            setTimeout(() => { if (state[n]) { state[n] = false; log(`⚠ ${n} auto-off (safety)`); render(); } }, 3000);
          }
        }
        render();
      };
    });
  }

  document.getElementById('actAllOff').onclick = () => {
    Object.keys(state).forEach(k => state[k] = false);
    log('⏹ ' + t('act.allOff'));
    render();
  };
  render();
}
