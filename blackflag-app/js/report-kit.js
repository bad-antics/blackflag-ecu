/* ============================================================
   BFReport — shared workshop report document builder
   Produces a clean, print/PDF-ready A4 document with a
   consistent brand, summary strip, sections and signatures.
   Used by the Report Studio and by page-level exports.
   ============================================================ */

const BFReport = {
  accent: '#0f766e',
  accentSoft: '#e6f4f2',

  esc(v) { return (typeof esc === 'function' ? esc(v) : String(v ?? '')); },

  badge(text, tone) {
    const t = String(tone || 'gray').replace(/[^a-z]/gi, '');
    return `<span class="doc-badge ${t}">${this.esc(text)}</span>`;
  },

  kv(rows) {
    return `<table class="doc-kv"><tbody>${(rows || []).map(([k, v]) =>
      `<tr><th>${this.esc(k)}</th><td>${v == null || v === '' ? '—' : v}</td></tr>`).join('')}</tbody></table>`;
  },

  table(headers, rows, opts = {}) {
    const head = `<thead><tr>${(headers || []).map(h => `<th>${this.esc(h)}</th>`).join('')}</tr></thead>`;
    const body = `<tbody>${(rows || []).map(r =>
      `<tr${opts.rowClass ? ` class="${opts.rowClass}"` : ''}>${r.map(c => `<td>${c == null || c === '' ? '—' : c}</td>`).join('')}</tr>`).join('')}</tbody>`;
    return `<table class="doc-table">${head}${body}</table>`;
  },

  summary(items) {
    if (!items || !items.length) return '';
    return `<div class="doc-summary">${items.map(it =>
      `<div class="doc-stat ${it.tone || ''}"><div class="doc-stat-v">${it.value == null ? '—' : it.value}</div><div class="doc-stat-l">${this.esc(it.label || '')}</div></div>`).join('')}</div>`;
  },

  section(sec) {
    if (!sec) return '';
    const tone = sec.tone ? ` tone-${String(sec.tone).replace(/[^a-z]/gi, '')}` : '';
    return `<section class="doc-sec${tone}">
      <div class="doc-sec-h"><span class="doc-sec-ico">${sec.icon || ''}</span><span>${this.esc(sec.title || '')}</span></div>
      <div class="doc-sec-b">${sec.body == null || sec.body === '' ? `<div class="doc-empty">${this.esc((typeof t === 'function' ? t('rpt.noData') : 'No data'))}</div>` : sec.body}</div>
    </section>`;
  },

  css() {
    return `<style>
      :root{
        --ink:#111827; --ink2:#4b5563; --ink3:#9aa3af; --line:#e5e7eb; --soft:#f8fafb;
        --accent:${this.accent}; --accent-soft:${this.accentSoft};
        --red:#b42318; --red-soft:#fdecea; --amber:#a15c07; --amber-soft:#fff6e5;
        --green:#067647; --green-soft:#e7f6ee; --blue:#175cd3; --blue-soft:#e8f1fd;
        --violet:#6941c6; --violet-soft:#f2edfd;
      }
      *{box-sizing:border-box;margin:0;padding:0}
      html,body{background:#eef1f4;color:var(--ink)}
      body{font-family:'Segoe UI',Tahoma,'Noto Kufi Arabic',Arial,sans-serif;font-size:12px;line-height:1.55;-webkit-print-color-adjust:exact;print-color-adjust:exact}
      .doc{max-width:900px;margin:26px auto;background:#fff;padding:38px 42px 30px;box-shadow:0 18px 50px rgba(17,24,39,.16);border-radius:10px}
      .doc-tools{max-width:900px;margin:18px auto -8px;display:flex;gap:8px;justify-content:flex-end}
      .doc-tools button{display:inline-flex;align-items:center;gap:7px;padding:9px 18px;border:0;border-radius:9px;background:var(--accent);color:#fff;font-weight:700;font-size:13px;cursor:pointer}
      .doc-tools button.ghost{background:#fff;color:var(--ink2);border:1px solid var(--line)}
      .doc-head{display:flex;justify-content:space-between;align-items:flex-start;gap:22px;padding-bottom:18px;border-bottom:2px solid var(--ink)}
      .doc-brand{display:flex;align-items:center;gap:12px}
      .doc-mark{width:46px;height:46px;border-radius:12px;background:var(--accent);display:flex;align-items:center;justify-content:center;flex:0 0 46px}
      .doc-mark svg{width:26px;height:26px;stroke:#fff;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
      .doc-brand h1{font-size:19px;letter-spacing:-.2px;line-height:1.15}
      .doc-brand .doc-sub{font-size:10.5px;color:var(--ink2);margin-top:2px}
      .doc-head-meta{text-align:end;font-size:10.5px;color:var(--ink2);line-height:1.7;white-space:nowrap}
      .doc-head-meta b{color:var(--ink);font-size:11px}
      .doc-titlebar{display:flex;align-items:flex-end;justify-content:space-between;gap:16px;margin:20px 0 16px}
      .doc-titlebar h2{font-size:22px;letter-spacing:-.3px;line-height:1.2}
      .doc-titlebar .doc-tag{font-family:Consolas,monospace;font-size:10px;font-weight:700;color:var(--accent);background:var(--accent-soft);border:1px solid #bfe3df;padding:3px 9px;border-radius:20px;white-space:nowrap}
      .doc-summary{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:9px;margin-bottom:16px}
      .doc-stat{border:1px solid var(--line);border-radius:9px;padding:11px 12px;background:var(--soft)}
      .doc-stat-v{font-size:18px;font-weight:800;letter-spacing:-.4px;font-variant-numeric:tabular-nums}
      .doc-stat-l{font-size:9.5px;text-transform:uppercase;letter-spacing:.7px;color:var(--ink2);margin-top:2px;font-weight:700}
      .doc-stat.green .doc-stat-v{color:var(--green)} .doc-stat.red .doc-stat-v{color:var(--red)}
      .doc-stat.amber .doc-stat-v{color:var(--amber)} .doc-stat.blue .doc-stat-v{color:var(--blue)}
      .doc-meta{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:8px;border:1px solid var(--line);border-radius:9px;padding:11px 13px;margin-bottom:16px;background:var(--soft)}
      .doc-meta div{font-size:10.5px;color:var(--ink2)}
      .doc-meta b{color:var(--ink)}
      .doc-sec{border:1px solid var(--line);border-radius:9px;margin-bottom:12px;overflow:hidden;break-inside:avoid;page-break-inside:avoid}
      .doc-sec-h{display:flex;align-items:center;gap:8px;padding:8px 13px;font-weight:800;font-size:11.5px;letter-spacing:.2px;background:#f3f5f7;border-bottom:1px solid var(--line);border-inline-start:4px solid var(--accent)}
      .doc-sec.tone-red .doc-sec-h{border-inline-start-color:var(--red)} .doc-sec.tone-amber .doc-sec-h{border-inline-start-color:#d97706}
      .doc-sec.tone-green .doc-sec-h{border-inline-start-color:var(--green)} .doc-sec.tone-blue .doc-sec-h{border-inline-start-color:var(--blue)}
      .doc-sec-ico{font-size:13px}
      .doc-sec-b{padding:11px 13px}
      .doc-kv{width:100%;border-collapse:collapse;font-size:10.8px}
      .doc-kv th{text-align:start;font-weight:600;color:var(--ink2);padding:4px 8px 4px 0;width:35%;vertical-align:top;border-bottom:1px solid #f1f3f5}
      .doc-kv td{padding:4px 0;vertical-align:top;border-bottom:1px solid #f1f3f5;overflow-wrap:anywhere}
      .doc-kv tr:last-child th,.doc-kv tr:last-child td{border-bottom:0}
      .doc-table{width:100%;border-collapse:collapse;font-size:10.8px}
      .doc-table th{text-align:start;padding:6px 8px;background:#f3f5f7;border-bottom:1px solid var(--line);font-size:9.5px;text-transform:uppercase;letter-spacing:.6px;color:var(--ink2)}
      .doc-table td{padding:6px 8px;border-bottom:1px solid #f1f3f5;vertical-align:top;overflow-wrap:anywhere}
      .doc-table tr:last-child td{border-bottom:0}
      .doc-badge{display:inline-block;padding:1.5px 8px;border-radius:20px;font-size:9.5px;font-weight:800;letter-spacing:.2px;white-space:nowrap}
      .doc-badge.red{background:var(--red-soft);color:var(--red)} .doc-badge.amber,.doc-badge.yellow{background:var(--amber-soft);color:var(--amber)}
      .doc-badge.green{background:var(--green-soft);color:var(--green)} .doc-badge.blue{background:var(--blue-soft);color:var(--blue)}
      .doc-badge.violet,.doc-badge.purple{background:var(--violet-soft);color:var(--violet)} .doc-badge.gray{background:#f3f4f6;color:var(--ink2)}
      .doc-badge.teal,.doc-badge.orange{background:var(--accent-soft);color:var(--accent)}
      .doc-code{font-family:Consolas,'Courier New',monospace;font-weight:700}
      .doc-note{font-size:10.5px;color:var(--ink2);border-inline-start:3px solid var(--line);padding-inline-start:9px;margin:7px 0}
      .doc-empty{color:var(--ink3);font-size:10.8px;font-style:italic}
      .doc-list{margin:0;padding-inline-start:18px}
      .doc-list li{margin:4px 0;font-size:10.8px}
      .doc-sign{margin-top:26px;display:grid;grid-template-columns:1fr 1fr;gap:54px;break-inside:avoid}
      .doc-sign div{border-top:1px solid #6b7280;padding-top:7px;text-align:center;font-size:10px;color:var(--ink2)}
      .doc-sign b{display:block;color:var(--ink);font-size:11px}
      .doc-foot{margin-top:20px;padding-top:9px;border-top:1px solid var(--line);display:flex;justify-content:space-between;gap:12px;font-size:9px;color:var(--ink3)}
      .doc-foot .doc-sim{color:var(--amber)}
      @page{size:A4;margin:13mm}
      @media print{
        html,body{background:#fff}
        .doc-tools{display:none!important}
        .doc{box-shadow:none;border-radius:0;margin:0;padding:0;max-width:none}
        .doc-sec{break-inside:avoid}
      }
      @media (max-width:700px){.doc{padding:22px 18px}.doc-head{flex-direction:column}.doc-head-meta{text-align:start}}
    </style>`;
  },

  doc(opts = {}) {
    const lang = opts.lang || (typeof LANG !== 'undefined' ? LANG : 'en');
    const dir = opts.dir || (lang === 'ar' ? 'rtl' : 'ltr');
    const date = opts.date || new Date().toLocaleString(lang === 'ar' ? 'ar-EG' : undefined);
    const tn = k => (typeof t === 'function' ? t(k) : k);
    const parts = [];
    parts.push(`<!DOCTYPE html><html lang="${lang}" dir="${dir}"><head><meta charset="utf-8">`);
    parts.push(`<meta name="viewport" content="width=device-width,initial-scale=1">`);
    parts.push(`<title>${this.esc(opts.title || 'Report')}${opts.reportNo ? ' — ' + this.esc(opts.reportNo) : ''}</title>`);
    parts.push(this.css());
    parts.push(`</head><body>`);
    if (opts.showTools !== false) {
      parts.push(`<div class="doc-tools">
        <button class="ghost" onclick="window.print()">🖨 ${this.esc(tn('common.print'))}</button>
      </div>`);
    }
    parts.push(`<main class="doc">`);
    parts.push(`<header class="doc-head">
      <div class="doc-brand">
        <div class="doc-mark"><svg viewBox="0 0 24 24"><path d="M5 21V4"/><path d="M5 4h12l-2.2 4.2L17 12.4H5"/></svg></div>
        <div><h1>Bunyan ECU Suite</h1><div class="doc-sub">${this.esc(tn('app.subtitle'))}</div></div>
      </div>
      <div class="doc-head-meta">
        ${opts.reportNo ? `# <b>${this.esc(opts.reportNo)}</b><br>` : ''}
        ${this.esc(date)}<br>${opts.shop ? this.esc(opts.shop) : this.esc(tn('rpt.confidential'))}
      </div>
    </header>`);
    parts.push(`<div class="doc-titlebar"><h2>${this.esc(opts.title || '')}</h2>${opts.tag ? `<span class="doc-tag">${this.esc(opts.tag)}</span>` : ''}</div>`);
    if (opts.subtitle) parts.push(`<div class="doc-note" style="margin-bottom:14px">${this.esc(opts.subtitle)}</div>`);
    if (opts.summary && opts.summary.length) parts.push(this.summary(opts.summary));
    if (opts.meta && opts.meta.length) {
      parts.push(`<div class="doc-meta">${opts.meta.filter(Boolean).map(([k, v]) =>
        `<div><b>${this.esc(k)}:</b> ${v == null || v === '' ? '—' : v}</div>`).join('')}</div>`);
    }
    (opts.sections || []).forEach(s => parts.push(this.section(s)));
    if (opts.signatures && opts.signatures.length) {
      parts.push(`<div class="doc-sign">${opts.signatures.map(s =>
        `<div><b>${this.esc(s.label || '')}</b>${this.esc(s.value || ' ')}</div>`).join('')}</div>`);
    }
    parts.push(`<footer class="doc-foot">
      <span>${this.esc(opts.generatedBy || tn('rpt.generatedBy'))}</span>
      <span class="doc-sim">${this.esc(opts.note || tn('rpt.simNote'))}</span>
    </footer>`);
    parts.push(`</main>`);
    parts.push(`</body></html>`);
    return parts.join('');
  },

  open(opts = {}) {
    const html = this.doc(opts);
    const w = window.open('', '_blank', 'width=980,height=900');
    if (!w) { this.download(opts); return; }
    w.document.open();
    w.document.write(html);
    w.document.close();
    return w;
  },

  download(opts = {}, filename) {
    const html = this.doc(Object.assign({ showTools: false }, opts));
    const name = filename || ('report_' + Date.now() + '.html');
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  }
};

window.BFReport = BFReport;
