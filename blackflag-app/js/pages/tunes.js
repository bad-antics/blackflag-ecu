/* ============ Tune Manager ============ */
function page_tunes(root) {
  const wrap = el('div', 'grid');
  wrap.style.gridTemplateColumns = 'minmax(300px,1fr) 1.5fr';
  wrap.style.gap = '14px';

  // left: tune list
  const left = card(t('tunes.title'), '🎯');
  const toolbar = el('div', 'flex gap8 wrap mb');
  const newBtn = el('button', 'btn primary sm', `+ ${t('tunes.new')}`);
  const impBtn = el('button', 'btn sm', `📥 ${t('tunes.import')}`);
  const refBtn = el('button', 'btn sm', `🔄 ${t('tunes.refresh')}`);
  const cmpBtn = el('button', 'btn sm', `⇄ ${t('tunes.compare')}`);
  cmpBtn.disabled = true;
  const bakBtn = el('button', 'btn sm', `💾 ${t('tunes.backup')}`);
  const resBtn = el('button', 'btn sm', `📂 ${t('tunes.restore')}`);
  const resFile = document.createElement('input');
  resFile.type = 'file'; resFile.accept = '.json'; resFile.className = 'hidden';
  toolbar.appendChild(newBtn); toolbar.appendChild(impBtn); toolbar.appendChild(refBtn);
  toolbar.appendChild(cmpBtn); toolbar.appendChild(bakBtn); toolbar.appendChild(resBtn);
  left.appendChild(toolbar); left.appendChild(resFile);
  const cmpHint = el('div', 'muted mb hidden'); cmpHint.id = 'cmpHint';
  cmpHint.textContent = t('tunes.selectTwo');
  left.appendChild(cmpHint);
  const listEl = el('div'); listEl.id = 'tuneList';
  left.appendChild(listEl);
  wrap.appendChild(left);

  // right: details / editor
  const right = el('div'); right.id = 'tuneDetail';
  right.innerHTML = `<div class="card"><div class="muted">${t('tunes.empty')}</div></div>`;
  wrap.appendChild(right);
  root.appendChild(wrap);

  // hidden file input
  const fileIn = document.createElement('input');
  fileIn.type = 'file'; fileIn.accept = '.bin,.hex,.tune,.json'; fileIn.className = 'hidden';
  root.appendChild(fileIn);

  function getTunes() { return BF.store.get('tunes', []); }
  function setTunes(ts) { BF.store.set('tunes', ts); }

  function stockTunes() {
    return [
      { id: 'stock1', name: 'Stage 0 — Stock', desc: 'Factory calibration', type: 'stock', power: 0, size: '512 KB', created: '—', vehicle: 'Universal', params: { boost: 0, fuel: 0, timing: 0, revlimit: 0, limiter: 0 } },
      { id: 'stock2', name: 'Stage 1 — Economy', desc: 'Fuel economy focused', type: 'stock', power: 5, size: '512 KB', created: '—', vehicle: 'Universal', params: { boost: -2, fuel: -3, timing: 0, revlimit: 0, limiter: 0 } },
    ];
  }

  function allTunes() {
    const ts = getTunes();
    return ts.length ? ts : stockTunes();
  }

  let selected = null;
  const compareSet = new Set();

  function renderList() {
    const ts = allTunes();
    listEl.innerHTML = '';
    ts.forEach(tune => {
      const item = el('div', 'card mb');
      item.style.padding = '10px 12px';
      item.style.cursor = 'pointer';
      item.style.borderColor = selected === tune.id ? 'var(--accent)' : (compareSet.has(tune.id) ? 'var(--blue)' : '');
      const inCmp = compareSet.has(tune.id);
      item.innerHTML = `
        <div class="flex between center">
          <b>${esc(tune.name)}</b>
          <span class="flex gap8 center">
            <button class="btn sm ${inCmp ? 'primary' : ''}" data-cmp="${tune.id}" title="${t('tunes.compare')}">⇄</button>
            <span class="badge ${tune.type === 'stock' ? 'blue' : 'orange'}">${tune.type === 'stock' ? t('tunes.stock') : t('tunes.custom')}</span>
          </span>
        </div>
        <div class="muted" style="font-size:12px;margin-top:4px">${esc(tune.desc || '')}</div>
        <div class="flex between mt" style="font-size:11px">
          <span>${t('tunes.powerGain')}: <b style="color:var(--green)">+${tune.power || 0} hp</b></span>
          <span class="muted">${BF.fmtBytes(parseInt(tune.size) || 512*1024)}</span>
        </div>`;
      item.querySelector('[data-cmp]').onclick = (e) => {
        e.stopPropagation();
        if (compareSet.has(tune.id)) compareSet.delete(tune.id);
        else { if (compareSet.size >= 2) compareSet.delete([...compareSet][0]); compareSet.add(tune.id); }
        cmpBtn.disabled = compareSet.size !== 2;
        document.getElementById('cmpHint').classList.toggle('hidden', compareSet.size === 2);
        renderList();
      };
      item.onclick = () => { selected = tune.id; renderList(); renderDetail(tune); };
      listEl.appendChild(item);
    });
  }

  function renderCompare() {
    if (compareSet.size !== 2) return;
    const [a, b] = [...compareSet].map(id => allTunes().find(x => x.id === id)).filter(Boolean);
    if (!a || !b) return;
    const keys = ['boost','fuel','timing','revlimit','limiter','fan'];
    const units = {boost:'%',fuel:'%',timing:'°',revlimit:'rpm',limiter:'km/h',fan:'°C'};
    const labels = {boost:t('tunes.param.boost'),fuel:t('tunes.param.fuel'),timing:t('tunes.param.timing'),revlimit:t('tunes.param.revlimit'),limiter:t('tunes.param.limiter'),fan:t('tunes.param.fan')};
    let html = `<div class="card">
      <h3 style="margin:0"><span class="ico">⇄</span>${t('tunes.compareTitle')}</h3>
      <table class="table mt">
        <thead><tr><th>${t('common.name')}</th><th class="mono">${esc(a.name)}</th><th class="mono">${esc(b.name)}</th><th>Δ</th></tr></thead>
        <tbody>`;
    const pa = a.params || {}, pb = b.params || {};
    keys.forEach(k => {
      const va = pa[k] ?? 0, vb = pb[k] ?? 0, diff = vb - va;
      const dcell = diff === 0 ? '—' : `<b style="color:${diff > 0 ? 'var(--green)' : 'var(--red)'}">${diff > 0 ? '+' : ''}${diff}</b>`;
      html += `<tr><td>${labels[k]}</td><td class="mono">${va} ${units[k]}</td><td class="mono">${vb} ${units[k]}</td><td>${dcell}</td></tr>`;
    });
    html += `</tbody></table>
      <div class="grid cols-3 gap8 mt">
        <div><div class="muted" style="font-size:11px">${t('tunes.powerGain')}</div><b>${a.power||0} vs ${b.power||0} hp</b></div>
        <div><div class="muted" style="font-size:11px">${t('common.type')}</div><b>${a.type} vs ${b.type}</b></div>
        <div><div class="muted" style="font-size:11px">${t('tunes.size')}</div><b>${BF.fmtBytes(parseInt(a.size)||0)} vs ${BF.fmtBytes(parseInt(b.size)||0)}</b></div>
      </div>
      <div class="mt"><button class="btn sm" id="cmpClose">${t('common.close')}</button></div>
    </div>`;
    right.innerHTML = html;
    document.getElementById('cmpClose').onclick = () => {
      compareSet.clear(); cmpBtn.disabled = true;
      document.getElementById('cmpHint').classList.add('hidden');
      renderList();
      right.innerHTML = `<div class="card"><div class="muted">${t('tunes.empty')}</div></div>`;
    };
  }
  cmpBtn.onclick = renderCompare;

  function renderDetail(tune) {
    const p = tune.params || {};
    const sliders = [
      ['boost', t('tunes.param.boost'), -5, 30, '%'],
      ['fuel', t('tunes.param.fuel'), -10, 15, '%'],
      ['timing', t('tunes.param.timing'), -10, 15, '°'],
      ['revlimit', t('tunes.param.revlimit'), 4000, 9000, 'rpm'],
      ['limiter', t('tunes.param.limiter'), 100, 300, 'km/h'],
      ['fan', t('tunes.param.fan'), -10, 20, '°C'],
    ];
    let html = `
      <div class="card">
        <div class="flex between center mb">
          <h3 style="margin:0"><span class="ico">🎯</span>${esc(tune.name)}</h3>
          <div class="flex gap8">
            <button class="btn sm" id="tdReport">📄 ${t('tunes.report')}</button>
            <button class="btn primary sm" id="tdFlash">⚡ ${t('tunes.flash')}</button>
            <button class="btn danger sm" id="tdDel">🗑 ${t('common.delete')}</button>
          </div>
        </div>
        <div class="muted mb">${esc(tune.desc || '')}</div>
        <div class="grid cols-3 gap8 mb">
          <div><div class="muted" style="font-size:11px">${t('tunes.vehicle')}</div><b>${esc(tune.vehicle || '—')}</b></div>
          <div><div class="muted" style="font-size:11px">${t('tunes.size')}</div><b>${BF.fmtBytes(parseInt(tune.size) || 524288)}</b></div>
          <div><div class="muted" style="font-size:11px">${t('tunes.created')}</div><b>${esc(tune.created || '—')}</b></div>
        </div>
        <h3 style="font-size:13px">${t('tunes.params')}</h3>
        <div class="flex gap8 wrap mb">
          <button class="btn sm" data-preset="s1">${t('tunes.stage1')}</button>
          <button class="btn sm" data-preset="s2">${t('tunes.stage2')}</button>
          <button class="btn sm" data-preset="s3">${t('tunes.stage3')}</button>
        </div>
        <div class="grid" style="gap:12px">`;
    sliders.forEach(([k, lbl, min, max, unit]) => {
      const val = p[k] !== undefined ? p[k] : 0;
      html += `
        <div>
          <div class="flex between" style="font-size:12px">
            <span>${lbl}</span><b class="mono" id="pv_${k}">${val} ${unit}</b>
          </div>
          <input type="range" min="${min}" max="${max}" value="${val}" id="ps_${k}" style="width:100%">
        </div>`;
    });
    html += `</div>
        <div class="mt"><button class="btn sm" id="tdApply">${t('common.save')}</button></div>
      </div>`;
    right.innerHTML = html;

    sliders.forEach(([k, , , , unit]) => {
      const inp = document.getElementById('ps_' + k);
      inp.oninput = () => {
        document.getElementById('pv_' + k).textContent = inp.value + ' ' + unit;
        tune.params[k] = +inp.value;
        if (!stockTunes().some(s => s.id === tune.id)) {
          const ts = getTunes(); const i = ts.findIndex(x => x.id === tune.id);
          if (i >= 0) { ts[i] = tune; setTunes(ts); }
        }
      };
    });
    // stage presets
    const PRESETS = {
      s1: { boost: 5, fuel: 5, timing: 2, revlimit: 6800, limiter: 0, fan: 3 },
      s2: { boost: 10, fuel: 8, timing: 4, revlimit: 7200, limiter: 0, fan: 5 },
      s3: { boost: 18, fuel: 12, timing: 6, revlimit: 7800, limiter: 250, fan: 8 },
    };
    right.querySelectorAll('[data-preset]').forEach(b => {
      b.onclick = () => {
        const pr = PRESETS[b.dataset.preset];
        if (!pr) return;
        Object.entries(pr).forEach(([k, v]) => {
          tune.params[k] = v;
          const inp = document.getElementById('ps_' + k);
          const pv = document.getElementById('pv_' + k);
          if (inp) { inp.value = v; }
          if (pv) { pv.textContent = v + ' ' + (sliders.find(s => s[0] === k)?.[4] || ''); }
        });
        if (!stockTunes().some(s => s.id === tune.id)) {
          const ts = getTunes(); const i = ts.findIndex(x => x.id === tune.id);
          if (i >= 0) { ts[i] = tune; setTunes(ts); }
        }
        toast(t('toast.saved'));
      };
    });
    document.getElementById('tdApply').onclick = () => {
      // activating a tune affects the dyno estimate on the Performance page
      BF.store.set('activeTune', { name: tune.name, params: { ...(tune.params || {}) } });
      toast(t('toast.saved') + ' — ' + tune.name);
    };
    document.getElementById('tdReport').onclick = () => {
      const rows = sliders.map(([k, lbl, , , unit]) =>
        `<tr><td>${lbl}</td><td class="mono">${p[k] !== undefined ? p[k] : 0} ${unit}</td></tr>`).join('');
      const html = `<!DOCTYPE html><html dir="${LANG === 'ar' ? 'rtl' : 'ltr'}"><head><meta charset="utf-8"><title>${esc(tune.name)}</title>
        <style>body{font-family:Segoe UI,Tahoma,sans-serif;max-width:700px;margin:40px auto;color:#222}h1{color:#ff6b1a}table{width:100%;border-collapse:collapse;margin:16px 0}td,th{border:1px solid #ccc;padding:8px;text-align:start}.meta{color:#666;font-size:13px}.warn{color:#c00;font-weight:bold}</style></head><body>
        <h1>🏴 Bunyan ECU — Tune Report</h1>
        <div class="meta">Generated: ${new Date().toLocaleString()} | Lang: ${LANG.toUpperCase()}</div>
        <h2>${esc(tune.name)}</h2>
        <div class="meta">${esc(tune.desc || '')}</div>
        <table><tr><th>Vehicle</th><td>${esc(tune.vehicle || '—')}</td></tr>
        <tr><th>Type</th><td>${tune.type === 'stock' ? t('tunes.stock') : t('tunes.custom')}</td></tr>
        <tr><th>${t('tunes.powerGain')}</th><td>+${tune.power || 0} hp</td></tr>
        <tr><th>${t('tunes.size')}</th><td>${BF.fmtBytes(parseInt(tune.size) || 524288)}</td></tr>
        <tr><th>${t('tunes.created')}</th><td>${esc(tune.created || '—')}</td></tr></table>
        <h3>${t('tunes.params')}</h3><table>${rows}</table>
        <div class="warn">${t('clone.brick')}</div>
        <div class="meta">${t('set.simNote')}</div>
        <div style="margin-top:24px"><button onclick="window.print()" style="padding:10px 24px;background:#ff6b1a;color:#fff;border:none;border-radius:8px;font-size:14px;cursor:pointer">🖨 Print / Save as PDF</button></div>
        </body></html>`;
      const blob = new Blob([html], { type: 'text/html' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = tune.name.replace(/\W/g,'_') + '_report.html';
      a.click();
      toast(t('toast.saved'));
    };
    document.getElementById('tdFlash').onclick = () => {
      const panel = el('div', 'card mt');
      panel.id = 'flashPanel';
      const sectors = 16;
      let html = `<h3 style="margin:0"><span class="ico">⚡</span>${esc(tune.name)} — ${t('tunes.flash')}</h3>
        <div class="prog mt"><div class="prog-fill" id="fpBar" style="width:0%"></div></div>
        <div class="flex between" style="font-size:12px"><span class="muted" id="fpPct">0%</span><span class="mono muted" id="fpPhase"></span></div>
        <div class="mono mt" id="fpLog" style="font-size:11px;max-height:140px;overflow-y:auto;background:var(--bg);border-radius:8px;padding:10px;line-height:1.7"></div>`;
      panel.innerHTML = html;
      right.querySelector('.card').appendChild(panel);
      const bar = panel.querySelector('#fpBar'), pct = panel.querySelector('#fpPct'),
            phase = panel.querySelector('#fpPhase'), log = panel.querySelector('#fpLog');
      const t0 = Date.now();
      const line = (msg, ok) => {
        const d = document.createElement('div');
        d.innerHTML = `<span class="muted">[${((Date.now()-t0)/1000).toFixed(1)}s]</span> ${msg}`;
        if (ok === true) d.style.color = 'var(--green)';
        if (ok === false) d.style.color = 'var(--red)';
        log.appendChild(d); log.scrollTop = log.scrollHeight;
      };
      const setP = (p, ph) => { bar.style.width = p + '%'; pct.textContent = Math.round(p) + '%'; phase.textContent = ph || ''; };
      BFApp.timer(() => {
        line('Initializing programmer interface...', true);
        line('Connecting to ECU via CAN bus @ 500kbit...');
      }, 300);
      BFApp.timer(() => {
        line('ECU identified: ' + (tune.vehicle || 'MED17') + ' — processor unlocked');
        line('Reading current flash for backup...');
      }, 900);
      let s = 0;
      const step = () => {
        if (s >= sectors) {
          BFApp.timer(() => {
            line(t('tunes.flashVerify'), true);
          }, 400);
          BFApp.timer(() => {
            setP(100, 'DONE');
            line(t('tunes.flashDone'), true);
            addHistory('tune');
            toast(t('toast.tuneFlashed'));
          }, 1200);
          return;
        }
        const addr = (0x08000 + s * 0x8000).toString(16).toUpperCase().padStart(6,'0');
        const pct0 = (s / sectors) * 92;
        setP(pct0 + 4, t('tunes.flashSector') + ' ' + (s+1) + '/' + sectors);
        line(`Sector ${s+1}/${sectors} @ 0x${addr}: ${BF.fmtBytes(32*1024)} written ✓`);
        s++;
        BFApp.timer(step, BF.ri(120, 260));
      };
      BFApp.timer(() => {
        line('Backup complete — ' + BF.fmtBytes(parseInt(tune.size) || 524288) + ' saved');
        line('Erasing flash sectors...');
      }, 1600);
      BFApp.timer(step, 2200);
    };
    document.getElementById('tdDel').onclick = () => {
      if (!confirm(t('tunes.deleteConfirm'))) return;
      const ts = getTunes().filter(x => x.id !== tune.id);
      setTunes(ts); selected = null; renderList();
      right.innerHTML = `<div class="card"><div class="muted">${t('tunes.empty')}</div></div>`;
    };
  }

  newBtn.onclick = () => {
    const name = prompt(t('common.name') + ':', 'Custom Tune ' + (getTunes().length + 1));
    if (!name) return;
    const cv = BF.vehicle();
    const tune = {
      id: BF.uid(), name, desc: '', type: 'custom', power: BF.ri(10, 80),
      size: String(BF.ri(400, 900) * 1024), created: new Date().toISOString().slice(0,10),
      vehicle: cv ? `${cv.make} ${cv.model}` : 'Universal',
      params: { boost: BF.ri(5,15), fuel: BF.ri(3,10), timing: BF.ri(2,8), revlimit: BF.ri(6500,8000), limiter: 0, fan: BF.ri(-5,10) }
    };
    const ts = getTunes(); ts.push(tune); setTunes(ts);
    selected = tune.id; renderList(); renderDetail(tune);
  };

  impBtn.onclick = () => fileIn.click();

  bakBtn.onclick = () => {
    const data = { app: 'bunyan-app', version: 1, exported: new Date().toISOString(), tunes: getTunes() };
    downloadFile('tunes_backup.json', JSON.stringify(data, null, 2), 'application/json');
    toast(t('toast.exported'));
  };
  resBtn.onclick = () => resFile.click();
  resFile.onchange = () => {
    const f = resFile.files[0]; if (!f) return;
    const rd = new FileReader();
    rd.onload = () => {
      try {
        const data = JSON.parse(rd.result);
        const arr = Array.isArray(data) ? data : (data.tunes || []);
        if (!Array.isArray(arr) || !arr.length) throw new Error('bad');
        setTunes(arr); renderList();
        toast(t('toast.loaded'));
      } catch { toast(t('common.error')); }
    };
    rd.readAsText(f);
  };
  fileIn.onchange = () => {
    const f = fileIn.files[0]; if (!f) return;
    const tune = {
      id: BF.uid(), name: f.name.replace(/\.[^.]+$/, ''), desc: 'Imported file',
      type: 'custom', power: BF.ri(10, 80), size: String(f.size),
      created: new Date().toISOString().slice(0,10), vehicle: 'Imported',
      params: { boost: BF.ri(5,15), fuel: BF.ri(3,10), timing: BF.ri(2,8), revlimit: BF.ri(6500,8000), limiter: 0, fan: 0 }
    };
    const ts = getTunes(); ts.push(tune); setTunes(ts);
    selected = tune.id; renderList(); renderDetail(tune);
    toast(t('toast.loaded'));
  };

  refBtn.onclick = () => { renderList(); if (selected) { const t2 = allTunes().find(x => x.id === selected); if (t2) renderDetail(t2); } };

  renderList();
}
