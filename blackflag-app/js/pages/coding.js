/* ============ Long Coding — VAG byte-level coding editor ============ */
function page_coding(root) {
  const wrap = el('div');
  wrap.innerHTML = `<div class="flex between mb"><h2 style="margin:0"><span class="ico">💾</span>${t('code.title')}</h2>
    <div class="flex gap8">
      <select id="codeVeh" class="input" style="width:auto"></select>
      <button class="btn sm" id="codeBackup">⬇ ${t('code.backup')}</button>
      <button class="btn sm primary" id="codeWrite">✍️ ${t('code.write')}</button>
    </div></div>
    <div class="grid cols-2 gap8">
      <div class="card"><h3>${t('code.bytes')}</h3><div id="codeBytes"></div></div>
      <div class="card"><h3>${t('code.legend')}</h3><div id="codeLegend"></div>
        <div class="card mt"><h3>${t('code.log')}</h3><div id="codeLog" class="mono" style="font-size:11px;line-height:1.8">—</div></div>
      </div>
    </div>`;
  root.appendChild(wrap);

  const vs = document.getElementById('codeVeh');
  vs.innerHTML = '<option value="">— ECU —</option>' +
    VEHICLE_DB.vehicles.slice(0, 30).map(v => `<option value="${esc(v.make + ' ' + v.model)}">${esc(v.make)} ${esc(v.model)}</option>`).join('');

  // coding bytes with bit labels (VAG long coding style)
  const BYTES = [
    { off: 0x00, name: 'Equipment', bits: [['Lights','follows','always'],['Fog','auto','manual'],['Coming Home','on','off']] },
    { off: 0x01, name: 'Comfort', bits: [['Windows','one-touch','manual'],['Mirrors','auto-fold','manual'],['Locks','remote','key']] },
    { off: 0x02, name: 'Wipers', bits: [['Rain Sensor','on','off'],['Service Pos','auto','manual'],['Speed Dep','on','off']] },
    { off: 0x03, name: 'Climate', bits: [['AC','auto','manual'],['Recirc','auto','manual'],['Rear AC','on','off']] },
    { off: 0x04, name: 'Audio', bits: [['Nav','on','off'],['Phone','on','off'],['Steering Ctrl','on','off']] },
    { off: 0x05, name: 'Driver Assist', bits: [['Park Assist','on','off'],['Lane Assist','on','off'],['Cruise','adaptive','std']] },
    { off: 0x06, name: 'Security', bits: [['Immobilizer','on','off'],['Alarm','on','off'],['Tilt Sensor','on','off']] },
    { off: 0x07, name: 'Region', bits: [['Market','EU','US'],['Units','metric','imperial'],['Language','auto','fixed']] },
  ];

  // generate deterministic coding bytes
  const coding = {};
  BYTES.forEach(b => coding[b.off] = BF.ri(0x20, 0xDF));
  const orig = { ...coding };

  function render() {
    const box = document.getElementById('codeBytes');
    box.innerHTML = '';
    BYTES.forEach(b => {
      const row = el('div', 'flex between mb');
      row.style.cssText = 'padding:8px;border:1px solid var(--border);border-radius:8px;align-items:center';
      const changed = coding[b.off] !== orig[b.off];
      row.innerHTML = `<div>
        <b class="mono">0x${b.off.toString(16).toUpperCase().padStart(2,'0')}</b> ${esc(b.name)}
        ${changed ? '<span class="badge yellow">Δ</span>' : ''}</div>
        <div class="flex gap8" style="align-items:center">
          <span class="mono muted" style="font-size:11px">${coding[b.off].toString(2).padStart(8,'0')}</span>
          <button class="btn sm" data-dec="${b.off}">−</button>
          <span class="mono" style="min-width:36px;text-align:center">${coding[b.off]}</span>
          <button class="btn sm" data-inc="${b.off}">+</button>
        </div>`;
      box.appendChild(row);
    });
    box.querySelectorAll('button[data-inc],button[data-dec]').forEach(btn => {
      btn.onclick = () => {
        const off = +(btn.dataset.inc || btn.dataset.dec);
        coding[off] = (coding[off] + (btn.dataset.inc ? 1 : -1) + 256) % 256;
        render();
      };
    });
    // legend
    const leg = document.getElementById('codeLegend');
    leg.innerHTML = BYTES.map(b =>
      `<div class="mb" style="font-size:12px"><b>${esc(b.name)}</b><div class="muted">` +
      b.bits.map(([n,a,c]) => `${n}: ${a}/${c}`).join(' · ') + `</div></div>`).join('');
  }

  function log(msg) {
    const d = document.createElement('div');
    d.innerHTML = `<span class="muted">[${new Date().toLocaleTimeString()}]</span> ${msg}`;
    const l = document.getElementById('codeLog');
    l.prepend(d); while (l.children.length > 20) l.lastChild.remove();
  }

  document.getElementById('codeBackup').onclick = () => {
    const csv = ['offset,name,value,orig,binary'].concat(
      BYTES.map(b => [b.off, b.name, coding[b.off], orig[b.off], coding[b.off].toString(2).padStart(8,'0')])
    );
    downloadCSV('ecu_coding.csv', csv[0], csv.slice(1));
    log('⬇ ' + t('code.backupDone'));
    toast(t('toast.exported'));
  };

  document.getElementById('codeWrite').onclick = () => {
    const btn = document.getElementById('codeWrite');
    btn.disabled = true; btn.textContent = t('test.running');
    log('✍️ ' + t('code.writing'));
    setTimeout(() => {
      BYTES.forEach(b => BF.store.set('coding_' + b.off, coding[b.off]));
      Object.assign(orig, coding);
      log('✅ ' + t('code.writeOk'));
      btn.disabled = false; btn.innerHTML = `✍️ ${t('code.write')}`;
      render(); addHistory('tune');
      toast(t('toast.tuneFlashed'));
    }, 1400);
  };

  render();
}
