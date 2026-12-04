/* ============ UI helpers ============ */
const BF = {
  store: {
    get(k, d) { try { const v = localStorage.getItem('bf_' + k); return v ? JSON.parse(v) : d; } catch { return d; } },
    set(k, v) { localStorage.setItem('bf_' + k, JSON.stringify(v)); }
  },
  rand: (a, b) => a + Math.random() * (b - a),
  ri: (a, b) => Math.floor(BF.rand(a, b + 1)),
  pick: arr => arr[Math.floor(Math.random() * arr.length)],
  hex: n => Array.from({length:n}, () => '0123456789ABCDEF'[BF.ri(0,15)]).join(' '),
  uid: () => 't_' + Date.now().toString(36) + BF.ri(100,999),
  fmtBytes(n) {
    if (n < 1024) return n + ' B';
    if (n < 1048576) return (n/1024).toFixed(1) + ' KB';
    return (n/1048576).toFixed(2) + ' MB';
  },
  units() { return BF.store.get('units', 'metric'); },
  isImperial() { return BF.units() === 'imperial'; },
  currency() { return BF.store.get('currency', '$'); },
  /* obdium parity: partial-VIN privacy — mask middle chars when hideVin on */
  maskVin(vin) {
    const s = String(vin || '');
    if (!BF.store.get('hideVin') || s.length < 8) return s;
    return s.slice(0, 3) + '•'.repeat(s.length - 7) + s.slice(-4);
  },
  vatRate() { return +BF.store.get('vatRate', 0) || 0; },
  speed(kmh) { return BF.isImperial() ? Math.round(kmh * 0.621371) : Math.round(kmh); },
  speedUnit() { return BF.isImperial() ? 'mph' : 'km/h'; },
  temp(c) { return BF.isImperial() ? Math.round(c * 9/5 + 32) : Math.round(c); },
  tempUnit() { return BF.isImperial() ? '°F' : '°C'; },
  pressure(kpa) { return BF.isImperial() ? +(kpa * 0.145038).toFixed(1) : +kpa.toFixed(1); },
  pressureUnit() { return BF.isImperial() ? 'psi' : 'kPa'; },
  /* generic unit conversion for display: °C/km/h/kPa/km → imperial */
  convert(v, unit) {
    if (!BF.isImperial() || v == null || isNaN(v)) return { v, u: unit };
    const u = String(unit || '');
    if (u === '°C') return { v: +(v * 9/5 + 32).toFixed(1), u: '°F' };
    if (u === 'km/h') return { v: +(v * 0.621371).toFixed(1), u: 'mph' };
    if (u === 'kPa') return { v: +(v * 0.145038).toFixed(1), u: 'psi' };
    if (u === 'km') return { v: +(v * 0.621371).toFixed(1), u: 'mi' };
    return { v, u };
  },

  // shared vehicle context
  vehicle() { return BF.store.get('vehicle', null); },
  setVehicle(v) {
    BF.store.set('vehicle', v);
    // auto-save to profiles list if it has an id
    if (v && v.id) {
      const profs = BF.store.get('vehicleProfiles', []);
      const i = profs.findIndex(p => p.id === v.id);
      if (i >= 0) profs[i] = { ...v, lastUsed: Date.now() };
      else profs.push({ ...v, lastUsed: Date.now() });
      BF.store.set('vehicleProfiles', profs);
    }
    BF.updateVehicleBadge && BF.updateVehicleBadge();
  },
  clearVehicle() { BF.store.set('vehicle', null); BF.updateVehicleBadge && BF.updateVehicleBadge(); },
  // vehicle profiles management
  profiles() { return BF.store.get('vehicleProfiles', []); },
  saveProfile(v) {
    const profs = BF.profiles();
    const i = profs.findIndex(p => p.id === (v.id || v.vin));
    if (i >= 0) profs[i] = { ...v, lastUsed: Date.now() };
    else profs.push({ ...v, lastUsed: Date.now() });
    BF.store.set('vehicleProfiles', profs);
    return profs;
  },
  deleteProfile(id) {
    BF.store.set('vehicleProfiles', BF.profiles().filter(p => p.id !== id && p.vin !== id));
  },
};

const TOAST_META = {
  ok:   ['✓', 'ok'],
  err:  ['✕', 'err'],
  warn: ['⚠', 'warn'],
};
function toast(msg, ms = 2500, type = 'info') {
  if (BF.store.get('hideNotifications') && type === 'info') return;
  const box = document.getElementById('toast');
  if (!box) return;
  const el = document.createElement('div');
  el.className = 'toast' + (type !== 'info' ? ' ' + type : '');
  const meta = TOAST_META[type];
  el.innerHTML = (meta ? `<span class="t-ico">${meta[0]}</span>` : '') + `<span>${esc(msg)}</span>`;
  box.appendChild(el);
  setTimeout(() => {
    el.classList.add('out');
    setTimeout(() => el.remove(), 260);
  }, ms);
}

/* convenience typed toasts */
toast.ok   = (m, ms) => toast(m, ms, 'ok');
toast.err  = (m, ms) => toast(m, ms, 'err');
toast.warn = (m, ms) => toast(m, ms, 'warn');

/* empty state block */
function emptyState(ico, title, sub) {
  return el('div', 'empty-state',
    `<div class="es-ico">${ico || '📭'}</div>` +
    `<div class="es-title">${esc(title || '')}</div>` +
    (sub ? `<div class="es-sub">${esc(sub)}</div>` : ''));
}

/* small inline spinner */
function spinner(size) {
  const s = el('span', 'inline-spinner');
  s.style.cssText = `display:inline-block;width:${size || 14}px;height:${size || 14}px;border-radius:50%;border:2px solid var(--border-hi);border-top-color:var(--accent);animation:spin .7s linear infinite;vertical-align:-2px`;
  return s;
}

function el(tag, cls, html) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html !== undefined) e.innerHTML = html;
  return e;
}
function esc(s) { return String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }

function table(headers, rows) {
  const tb = el('table', 'table');
  tb.innerHTML = '<thead><tr>' + headers.map(h => `<th>${esc(h)}</th>`).join('') + '</tr></thead>';
  const body = el('tbody');
  rows.forEach(r => {
    const tr = el('tr');
    r.forEach(c => { const td = el('td'); td.innerHTML = c; tr.appendChild(td); });
    body.appendChild(tr);
  });
  tb.appendChild(body);
  return tb;
}

function progressBar(pct) {
  const w = el('div', 'progress');
  const f = el('div'); f.style.width = Math.min(100, pct) + '%';
  w.appendChild(f); return w;
}

function card(title, ico, body) {
  const c = el('div', 'card');
  const h = el('h3');
  if (ico) h.innerHTML = `<span class="ico">${ico}</span>${esc(title)}`;
  else h.textContent = title;
  c.appendChild(h);
  if (typeof body === 'string') c.insertAdjacentHTML('beforeend', body);
  else if (body) c.appendChild(body);
  return c;
}

/* ---- local history ---- */
function addHistory(type, detail) {
  const h = BF.store.get('history', []);
  const veh = BF.vehicle && BF.vehicle();
  const auto = veh ? [veh.make, veh.model].filter(Boolean).join(' ') : '';
  const sess = window.BF && BF.auth && BF.auth.session ? BF.auth.session() : null;
  h.unshift({ type, time: new Date().toISOString(), detail: detail || auto || null,
    user: sess ? sess.name : null });
  BF.store.set('history', h.slice(0, 50));
}
function getHistory() { return BF.store.get('history', []); }

/* ---- file download helper ---- */
function downloadFile(name, content, mime) {
  const blob = new Blob([content], { type: mime || 'text/plain;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
function downloadCSV(name, headers, rows) {
  const escCsv = v => {
    const s = String(v ?? '');
    return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  };
  const csv = [headers.map(escCsv).join(','),
    ...rows.map(r => r.map(escCsv).join(','))].join('\r\n');
  downloadFile(name, '﻿' + csv, 'text/csv;charset=utf-8');
}

/* ---- theme-aware chart colors ---- */
function accentColor() {
  const v = getComputedStyle(document.body).getPropertyValue('--accent');
  return (v || '#2dd4bf').trim();
}
function accent2Color() {
  const v = getComputedStyle(document.body).getPropertyValue('--accent2');
  return (v || '#5eead4').trim();
}

/* ---- canvas line chart ---- */
function lineChart(canvas, data, opts = {}) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const dpr = window.devicePixelRatio || 1;
  const W = canvas.clientWidth || 600, H = canvas.clientHeight || 160;
  canvas.width = W * dpr; canvas.height = H * dpr;
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, W, H);
  if (!data || data.length < 2) return;
  const min = opts.min ?? Math.min(...data), max = opts.max ?? Math.max(...data);
  const pad = 8;
  const xs = i => pad + i * (W - 2*pad) / (data.length - 1);
  const ys = v => H - pad - (v - min) / (max - min || 1) * (H - 2*pad);
  // grid
  ctx.strokeStyle = 'rgba(128,128,128,.15)'; ctx.lineWidth = 1;
  for (let g = 0; g <= 4; g++) {
    const y = pad + g * (H - 2*pad) / 4;
    ctx.beginPath(); ctx.moveTo(pad, y); ctx.lineTo(W - pad, y); ctx.stroke();
  }
  // labels
  ctx.fillStyle = '#9aa7b4'; ctx.font = '10px monospace';
  ctx.fillText(max.toFixed(1), 2, pad + 8);
  ctx.fillText(min.toFixed(1), 2, H - pad);
  // area
  const grad = ctx.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, (opts.color || accentColor()) + '55');
  grad.addColorStop(1, 'transparent');
  ctx.beginPath();
  ctx.moveTo(xs(0), ys(data[0]));
  data.forEach((v, i) => ctx.lineTo(xs(i), ys(v)));
  ctx.lineTo(xs(data.length-1), H); ctx.lineTo(xs(0), H); ctx.closePath();
  ctx.fillStyle = grad; ctx.fill();
  // line
  ctx.beginPath();
  data.forEach((v, i) => i ? ctx.lineTo(xs(i), ys(v)) : ctx.moveTo(xs(i), ys(v)));
  ctx.strokeStyle = opts.color || accentColor(); ctx.lineWidth = 2; ctx.stroke();
  // last point
  const lx = xs(data.length-1), ly = ys(data[data.length-1]);
  ctx.beginPath(); ctx.arc(lx, ly, 4, 0, 7); ctx.fillStyle = opts.color || accentColor(); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.font = '11px monospace';
  ctx.fillText(data[data.length-1].toFixed(2), Math.max(2, lx - 40), Math.max(12, ly - 8));
}

/* ---- multi-series line chart (normalized overlay) ---- */
function multiLineChart(canvas, series, opts = {}) {
  const ctx = canvas.getContext('2d');
  if (!ctx || !series || !series.length) return;
  const dpr = window.devicePixelRatio || 1;
  const W = canvas.clientWidth || 600, H = canvas.clientHeight || 160;
  canvas.width = W * dpr; canvas.height = H * dpr;
  ctx.scale(dpr, dpr); ctx.clearRect(0, 0, W, H);
  const pad = { l: 34, r: 8, t: 18, b: 18 };
  const n = Math.max(...series.map(s => s.data.length));
  if (n < 2) return;
  // legend
  let lx = pad.l;
  ctx.font = '10px monospace';
  series.forEach(s => {
    ctx.fillStyle = s.color;
    ctx.fillRect(lx, 4, 10, 3);
    ctx.fillStyle = '#9aa7b4'; ctx.fillText(s.label, lx + 14, 8);
    lx += ctx.measureText(s.label).width + 30;
  });
  // global min/max across series (or per-series normalize if opts.normalize)
  let gMin = Infinity, gMax = -Infinity;
  series.forEach(s => { gMin = Math.min(gMin, ...s.data); gMax = Math.max(gMax, ...s.data); });
  if (opts.normalize) { gMin = 0; gMax = 1; }
  const xs = i => pad.l + i * (W - pad.l - pad.r) / (n - 1);
  const ys = v => pad.t + (H - pad.t - pad.b) * (1 - (v - gMin) / ((gMax - gMin) || 1));
  ctx.strokeStyle = 'rgba(128,128,128,.15)'; ctx.lineWidth = 1;
  for (let g = 0; g <= 4; g++) {
    const y = pad.t + g * (H - pad.t - pad.b) / 4;
    ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(W - pad.r, y); ctx.stroke();
  }
  series.forEach(s => {
    ctx.beginPath();
    s.data.forEach((v, i) => {
      const x = pad.l + i * (W - pad.l - pad.r) / Math.max(1, s.data.length - 1);
      const y = ys(v);
      i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
    });
    ctx.strokeStyle = s.color; ctx.lineWidth = 1.8; ctx.stroke();
    // last point
    const li = s.data.length - 1;
    ctx.beginPath(); ctx.arc(pad.l + li * (W - pad.l - pad.r) / Math.max(1, s.data.length - 1), ys(s.data[li]), 3, 0, 7);
    ctx.fillStyle = s.color; ctx.fill();
  });
  ctx.fillStyle = '#9aa7b4'; ctx.font = '10px monospace';
  ctx.fillText(gMax.toFixed(1), 2, pad.t + 4);
  ctx.fillText(gMin.toFixed(1), 2, H - pad.b + 4);
}

/* ---- bar/dyno chart ---- */
function barChart(canvas, labels, values, opts = {}) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const dpr = window.devicePixelRatio || 1;
  const W = canvas.clientWidth || 600, H = canvas.clientHeight || 200;
  canvas.width = W * dpr; canvas.height = H * dpr;
  ctx.scale(dpr, dpr); ctx.clearRect(0, 0, W, H);
  const max = Math.max(...values) * 1.15 || 1;
  const bw = (W - 40) / values.length;
  ctx.font = '11px sans-serif'; ctx.textAlign = 'center';
  values.forEach((v, i) => {
    const h = (v / max) * (H - 40);
    const x = 20 + i * bw + bw * 0.15, y = H - 24 - h;
    const g = ctx.createLinearGradient(0, y, 0, H - 24);
    g.addColorStop(0, opts.color2 || accent2Color()); g.addColorStop(1, opts.color || accentColor());
    ctx.fillStyle = g;
    ctx.fillRect(x, y, bw * 0.7, h);
    ctx.fillStyle = '#e6edf3';
    ctx.fillText(v.toFixed(0), x + bw * 0.35, y - 5);
    ctx.fillStyle = '#9aa7b4';
    ctx.fillText(labels[i], x + bw * 0.35, H - 8);
  });
  ctx.textAlign = 'start';
}

/* ---- gauge ---- */
function gauge(canvas, value, min, max, label, unit, warn) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const dpr = window.devicePixelRatio || 1;
  const W = canvas.clientWidth || 200, H = canvas.clientHeight || 130;
  canvas.width = W * dpr; canvas.height = H * dpr;
  ctx.scale(dpr, dpr); ctx.clearRect(0, 0, W, H);
  const cx = W / 2, cy = H - 14, r = Math.min(W / 2 - 12, H - 30);
  const a0 = Math.PI, a1 = 2 * Math.PI;
  const frac = Math.max(0, Math.min(1, (value - min) / (max - min)));
  const ang = a0 + frac * (a1 - a0);
  // arc bg
  ctx.lineWidth = 12; ctx.lineCap = 'round';
  ctx.strokeStyle = '#2a3542';
  ctx.beginPath(); ctx.arc(cx, cy, r, a0, a1); ctx.stroke();
  // warn zone
  if (warn) {
    const wfrac = (warn - min) / (max - min);
    ctx.strokeStyle = 'rgba(248,81,73,.5)';
    ctx.beginPath(); ctx.arc(cx, cy, r, a0 + wfrac * Math.PI, a1); ctx.stroke();
  }
  // value arc
  const col = warn && value >= warn ? '#f85149' : accentColor();
  ctx.strokeStyle = col;
  ctx.beginPath(); ctx.arc(cx, cy, r, a0, ang); ctx.stroke();
  // needle
  ctx.strokeStyle = '#e6edf3'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(cx, cy);
  ctx.lineTo(cx + Math.cos(ang) * (r - 16), cy + Math.sin(ang) * (r - 16)); ctx.stroke();
  ctx.beginPath(); ctx.arc(cx, cy, 5, 0, 7); ctx.fillStyle = '#e6edf3'; ctx.fill();
  // text
  ctx.fillStyle = col.trim(); ctx.font = 'bold 20px monospace'; ctx.textAlign = 'center';
  ctx.fillText(value.toFixed(1), cx, cy - r * 0.45);
  ctx.fillStyle = '#9aa7b4'; ctx.font = '11px sans-serif';
  ctx.fillText(unit || '', cx, cy - r * 0.45 + 16);
  ctx.fillText(label || '', cx, cy - 6);
  ctx.textAlign = 'start';
}
