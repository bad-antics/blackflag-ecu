/* ============================================================
   Transmission artwork — isometric 3D cutaway
   ------------------------------------------------------------
   Realism model
     • true oblique/isometric projection (x = shaft axis,
       y = up, z = toward the viewer) — parts are built from
       real 3D primitives, not drawn by hand
     • cast-aluminium housing cut open at the front so every
       internal member is visible and separately labelled
     • torque converter (pump / turbine / stator / lock-up),
       planetary sets, clutch packs, servo bands, valve body,
       solenoid block, oil pump, filter, cooler, TCM, selector
       lever — all modelled with real dimensions
     • helical gear teeth, synchro-style brass rings, splined
       shafts, selector knob with the shift pattern
     • leader lines to numbered labels, workshop-manual style

   Public API
     BFTransArt.build(opts)   -> { markup, anchors }
     BFTransArt.paint(svg, m)  -> update the live drawing
   ============================================================ */
(function (global) {
  'use strict';

  const RAD = Math.PI / 180;
  const C45 = Math.SQRT1_2;

  /* ---------- projection ---------- */
  function proj(x, y, z, o) {
    const xr = (x - z) * C45;
    const zr = (x + z) * C45;
    return [
      o.ox + xr * o.s,
      o.oy + (-y * Math.cos(o.tilt) + zr * Math.sin(o.tilt)) * o.s,
    ];
  }
  function P(o, x, y, z) { return proj(x, y, z, o).map(v => +v.toFixed(1)); }
  function pathOf(pts, close) {
    let d = '';
    for (let i = 0; i < pts.length; i++) d += (i ? 'L' : 'M') + pts[i][0] + ' ' + pts[i][1];
    return d + (close === false ? '' : 'Z');
  }
  function poly(pts, fill, extra) {
    return `<path d="${pathOf(pts)}" fill="${fill}"${extra || ''}/>`;
  }

  /* ---------- primitives ---------- */
  /* cylinder along the x axis: body + end cap */
  function cyl(o, x1, x2, cy, cz, r, opt) {
    opt = opt || {};
    const teeth = opt.teeth || 0;
    const phase = opt.phase || 0;
    const steps = teeth ? Math.max(60, teeth * 6) : 30;
    const b3 = [], f3 = [];
    for (let i = 0; i < steps; i++) {
      const a = i / steps * Math.PI * 2;
      let rr = r;
      if (teeth) {
        const t = (a / (Math.PI * 2)) * teeth + phase;
        const f2 = t - Math.floor(t);
        const dd = Math.min(f2, 1 - f2) * 2;
        rr = dd < 0.44 ? r * 1.09 : r * 0.955;
      }
      b3.push(P(o, x1, cy + Math.sin(a) * rr, cz + Math.cos(a) * rr));
      f3.push(P(o, x2, cy + Math.sin(a) * rr, cz + Math.cos(a) * rr));
    }
    const bodyPts = b3.concat(f3.slice().reverse());
    const cap = pathOf(f3);
    let s = poly(bodyPts, opt.body || 'url(#txIsoMetal)');
    if (opt.stroke !== false) s += `<path d="${cap}" fill="${opt.cap || 'url(#txIsoFace)'}" stroke="${opt.line || '#2c363d'}" stroke-width="${opt.lw || 0.9}"/>`;
    return s;
  }
  /* disc stack (clutch pack) */
  function stack(o, x1, x2, cy, cz, r, count, opt) {
    opt = opt || {};
    let s = '';
    const step = (x2 - x1) / count;
    for (let i = 0; i < count; i++) {
      const x = x1 + step * i + step * 0.18;
      const fric = i % 2 === 0;
      s += cyl(o, x, x + step * 0.74, cy, cz, r, {
        body: fric ? (opt.fric || '#8a5a36') : (opt.steel || '#a7b6bf'),
        cap: fric ? (opt.fric || '#8a5a36') : (opt.steel || '#a7b6bf'),
        line: '#141b20', lw: 0.5,
      });
    }
    return s;
  }
  /* ring (band / synchro) */
  function ring(o, x1, x2, cy, cz, r, w, fill, stroke) {
    const steps = 34;
    const outer = [], inner = [];
    for (let i = 0; i < steps; i++) {
      const a = i / steps * Math.PI * 2;
      const ro = r, ri = r - w;
      outer.push(P(o, x1, cy + Math.sin(a) * ro, cz + Math.cos(a) * ro));
      inner.unshift(P(o, x1, cy + Math.sin(a) * ri, cz + Math.cos(a) * ri));
    }
    let s = poly(outer.concat(inner), fill, ` stroke="${stroke || '#6b5424'}" stroke-width="0.8"`);
    for (let i = 0; i < steps; i++) {
      const a = i / steps * Math.PI * 2;
      s += `<path d="M${P(o, x1, cy + Math.sin(a) * r, cz + Math.cos(a) * r).join(' ')}L${P(o, x2, cy + Math.sin(a) * r, cz + Math.cos(a) * r).join(' ')}" stroke="${stroke || '#6b5424'}" stroke-width="0.7" opacity=".55"/>`;
    }
    return s;
  }
  /* box in world space */
  function box(o, x0, x1, y0, y1, z0, z1, fill, stroke, extra) {
    const a = P(o, x0, y1, z0), b = P(o, x1, y1, z0), c = P(o, x1, y1, z1), d = P(o, x0, y1, z1);
    const e = P(o, x0, y0, z0), f = P(o, x1, y0, z0), g = P(o, x1, y0, z1), h = P(o, x0, y0, z1);
    let s = '';
    s += poly([a, b, c, d], fill.top || fill, extra);
    s += poly([d, c, g, h], fill.front || fill, extra);
    s += poly([e, f, g, h], fill.bottom || fill, extra);
    return s;
  }
  /* bolt */
  function bolt(o, x, y, z, r) {
    const p = P(o, x, y, z);
    return `<ellipse cx="${p[0]}" cy="${p[1]}" rx="${(r * o.s * 1.15).toFixed(1)}" ry="${(r * o.s * 0.55).toFixed(1)}" fill="#5c6870" stroke="#20282d" stroke-width="0.7"/>`;
  }

  /* ============================================================
     SCENE
     ============================================================ */
  const S = {
    o: { ox: 330, oy: 396, s: 1.17, tilt: 26 * RAD },
    L: 560, H: 196, D: 150,
    axY: 104, axZ: 74,
  };

  /* part anchors in world space — used for labels and the fault pin */
  const ANCH = {
    flex: [26, 104, 74],
    tcPump: [52, 168, 74],
    tcTurbine: [56, 104, 74],
    tcStator: [58, 52, 74],
    tcLockup: [24, 104, 74],
    inputShaft: [118, 104, 74],
    c1: [166, 104, 74],
    pg1: [224, 104, 74],
    c2: [276, 104, 74],
    b1: [316, 104, 74],
    pg2: [362, 104, 74],
    c3: [410, 104, 74],
    b2: [450, 104, 74],
    c4: [492, 104, 74],
    outShaft: [540, 104, 74],
    oss: [558, 150, 74],
    axle: [600, 104, 74],
    pump: [92, 26, 118],
    filter: [140, 22, 122],
    vb: [280, 26, 126],
    accum: [430, 24, 120],
    pcv: [212, 34, 128],
    solTCC: [214, 12, 140],
    solA: [248, 12, 140],
    solB: [282, 12, 140],
    solC: [316, 12, 140],
    solD: [350, 12, 140],
    cooler: [500, 30, 120],
    tcm: [470, 186, 44],
  };

  /* ---------- housing ---------- */
  function housing(o) {
    const { L, H, D } = S;
    let s = '';
    /* bell housing — a cylinder shell around the converter */
    s += cyl(o, -6, 14, 104, 74, 104, { body: 'url(#txIsoCast)', cap: 'url(#txIsoCastFace)', line: '#39434a' });
    /* main case: back wall (seen through the opening), top, left end */
    s += poly([P(o, 0, H, 0), P(o, L, H, 0), P(o, L, 0, 0), P(o, 0, 0, 0)], '#1b2329', ' stroke="#2c363d" stroke-width="0.8"');
    s += poly([P(o, 0, H, 0), P(o, L, H, 0), P(o, L, H, D), P(o, 0, H, D)], 'url(#txIsoCast)', ' stroke="#39434a" stroke-width="0.9"');
    s += poly([P(o, 0, H, 0), P(o, 0, H, D), P(o, 0, 0, D), P(o, 0, 0, 0)], 'url(#txIsoCastDark)', ' stroke="#39434a" stroke-width="0.9"');
    /* ribs on the top deck */
    for (let i = 1; i < 7; i++) {
      const x = i * (L / 7);
      s += `<path d="M${P(o, x, H, 4).join(' ')}L${P(o, x, H, D - 4).join(' ')}" stroke="#5d6a72" stroke-width="1.4" opacity=".7"/>`;
    }
    /* front frame with the cut-away opening */
    const ox0 = 96, ox1 = 528, oy0 = 22, oy1 = H - 6;
    const frame = [
      [P(o, 0, 0, D), P(o, L, 0, D), P(o, L, oy0, D), P(o, ox0, oy0, D), P(o, ox0, oy1, D), P(o, 0, oy1, D)],
    ];
    /* draw the front wall as four strips around the opening */
    s += poly([P(o, 0, 0, D), P(o, L, 0, D), P(o, L, oy0, D), P(o, 0, oy0, D)], 'url(#txIsoCastDark)', ' stroke="#39434a" stroke-width="0.9"');
    s += poly([P(o, 0, oy1, D), P(o, L, oy1, D), P(o, L, H, D), P(o, 0, H, D)], 'url(#txIsoCastDark)', ' stroke="#39434a" stroke-width="0.9"');
    s += poly([P(o, 0, oy0, D), P(o, ox0, oy0, D), P(o, ox0, oy1, D), P(o, 0, oy1, D)], 'url(#txIsoCastDark)', ' stroke="#39434a" stroke-width="0.9"');
    s += poly([P(o, ox1, oy0, D), P(o, L, oy0, D), P(o, L, oy1, D), P(o, ox1, oy1, D)], 'url(#txIsoCastDark)', ' stroke="#39434a" stroke-width="0.9"');
    /* bright cut edge around the opening */
    s += `<path d="M${P(o, ox0, oy0, D).join(' ')}L${P(o, ox1, oy0, D).join(' ')}L${P(o, ox1, oy1, D).join(' ')}L${P(o, ox0, oy1, D).join(' ')}Z" fill="none" stroke="#c3ced4" stroke-width="2" opacity=".85"/>`;
    /* bottom flange with bolt bosses */
    s += poly([P(o, 0, 0, D + 16), P(o, L, 0, D + 16), P(o, L, 0, 0), P(o, 0, 0, 0)], 'url(#txIsoCastDark)', ' stroke="#39434a" stroke-width="0.9"');
    for (let i = 0; i <= 10; i++) {
      const x = 18 + i * (L - 36) / 10;
      s += bolt(o, x, 0, D + 12, 6);
      s += bolt(o, x, 0, 6, 6);
    }
    return s;
  }

  /* ---------- torque converter ---------- */
  function converter(o) {
    let s = '';
    /* housing shell */
    s += cyl(o, 0, 78, 104, 74, 92, { body: 'url(#txIsoMetal)', cap: 'url(#txIsoFace)', line: '#39434a' });
    /* impeller vanes (dark disc) */
    s += cyl(o, 30, 40, 104, 74, 78, { body: '#2b343a', cap: 'url(#txIsoDark)', line: '#48535a' });
    /* turbine */
    s += cyl(o, 40, 50, 104, 74, 64, { body: '#39434a', cap: 'url(#txIsoFace)', line: '#5d6971' });
    /* stator (brass) */
    s += cyl(o, 50, 58, 104, 74, 48, { body: '#c8a35c', cap: '#e0bd7d', line: '#6b5424' });
    /* lock-up clutch friction ring */
    s += ring(o, 12, 22, 104, 74, 84, 9, 'url(#txIsoFriction)', '#3a2416');
    /* hub */
    s += cyl(o, 58, 76, 104, 74, 20, { body: 'url(#txIsoMetal)', cap: 'url(#txIsoFace)', line: '#39434a' });
    return s;
  }

  /* ---------- shafts ---------- */
  function shaft(o, x0, x1, r, teeth) {
    let s = cyl(o, x0, x1, 104, 74, r, { body: 'url(#txIsoMetal)', cap: 'url(#txIsoFace)', line: '#39434a' });
    if (teeth) {
      const n = 18;
      let d = '';
      for (let i = 0; i < n; i++) {
        const a = i / n * Math.PI * 2;
        const p1 = P(o, x0, 104 + Math.sin(a) * r, 74 + Math.cos(a) * r);
        const p2 = P(o, x1, 104 + Math.sin(a) * r, 74 + Math.cos(a) * r);
        d += `M${p1.join(' ')}L${p2.join(' ')}`;
      }
      s += `<path d="${d}" stroke="#2c363d" stroke-width="0.6" opacity=".7" fill="none"/>`;
    }
    return s;
  }

  /* ---------- planetary set ---------- */
  function planetary(o, id, xc, R, sunT, planetT, ringT) {
    let s = '';
    /* ring gear */
    s += `<g id="txIsoSpin_${id}">`;
    s += cyl(o, xc - 16, xc + 16, 104, 74, R, { body: 'url(#txIsoMetal)', cap: 'url(#txIsoFace)', line: '#48535a', teeth: ringT });
    s += `</g>`;
    /* planets, staggered in depth so they read as separate wheels */
    const zs = [74 - R * 0.34, 74, 74 + R * 0.34];
    zs.forEach((z, i) => {
      const y = 104 + (i === 1 ? 0 : (i === 0 ? R * 0.28 : -R * 0.28));
      s += cyl(o, xc - 10, xc + 10, y, z, R * 0.3, { body: '#9aa8b0', cap: 'url(#txIsoFace)', line: '#39434a', teeth: planetT });
    });
    /* sun */
    s += cyl(o, xc - 11, xc + 11, 104, 74, R * 0.22, { body: '#c3ced4', cap: 'url(#txIsoFace)', line: '#39434a', teeth: sunT });
    return s;
  }

  /* ---------- clutch pack ---------- */
  function clutch(o, id, x0, x1, r) {
    let s = '';
    /* hub the plates ride on */
    s += cyl(o, x0 - 2, x1 + 2, 104, 74, r * 0.42, { body: '#5d6971', cap: 'url(#txIsoDark)', line: '#39434a' });
    /* friction + steel plates */
    s += stack(o, x0, x1, 104, 74, r, 8, { fric: '#a8672f', steel: '#c3ced4' });
    /* apply piston + spring */
    s += cyl(o, x1 + 2, x1 + 11, 104, 74, r + 7, { body: 'url(#txIsoMetal)', cap: 'url(#txIsoFace)', line: '#39434a' });
    return s;
  }

  /* ---------- servo band ---------- */
  function band(o, id, xc, r) {
    let s = '';
    s += cyl(o, xc - 12, xc + 12, 104, 74, r, { body: '#4e5a62', cap: 'url(#txIsoDark)', line: '#39434a' });
    s += ring(o, xc - 15, xc + 15, 104, 74, r + 6, 9, '#d8b26a', '#6b5424');
    /* servo piston below with a push rod */
    s += cyl(o, xc - 9, xc + 9, 44, 74, 13, { body: 'url(#txIsoMetal)', cap: 'url(#txIsoFace)', line: '#39434a' });
    s += `<path d="M${P(o, xc, 56, 74).join(' ')}L${P(o, xc, 92, 74).join(' ')}" stroke="#9aa8b0" stroke-width="3"/>`;
    return s;
  }

  /* ---------- valve body + solenoids ---------- */
  function valveBody(o) {
    let s = '';
    /* main casting */
    s += box(o, 186, 452, 6, 44, 100, 140, {
      top: 'url(#txIsoCast)', front: 'url(#txIsoCastDark)', bottom: '#39434a',
    }, ' stroke="#2c363d" stroke-width="0.9"');
    /* separator plate */
    s += poly([P(o, 186, 44, 140), P(o, 452, 44, 140), P(o, 452, 44, 100), P(o, 186, 44, 100)], '#6b7780', ' stroke="#39434a" stroke-width="0.6" opacity=".9"');
    /* spool valves */
    for (let i = 0; i < 6; i++) {
      const x = 210 + i * 38;
      s += `<g><path d="M${P(o, x, 36, 132).join(' ')}L${P(o, x, 52, 132).join(' ')}" stroke="#9aa8b0" stroke-width="3.4" stroke-linecap="round"/></g>`;
    }
    /* accumulators / PCV */
    s += cyl(o, 424, 442, 18, 120, 16, { body: 'url(#txIsoMetal)', cap: 'url(#txIsoFace)', line: '#39434a' });
    /* solenoid block in front of the valve body */
    s += box(o, 196, 380, 2, 22, 140, 166, { top: 'url(#txIsoCast)', front: 'url(#txIsoCastDark)', bottom: '#39434a' }, ' stroke="#2c363d" stroke-width="0.8"');
    const labels = ['TCC', 'A', 'B', 'C', 'D'];
    labels.forEach((lb, i) => {
      const x = 208 + i * 34;
      s += `<g class="txIsoSol" id="txIsoSol_${lb}">`;
      s += cyl(o, x, x + 22, 12, 153, 9, { body: '#3a2a16', cap: '#c08a4a', line: '#6b5424' });
      s += `</g>`;
    });
    return s;
  }

  /* ---------- oil pump / filter / cooler ---------- */
  function oilCircuit(o) {
    let s = '';
    /* pump */
    s += cyl(o, 56, 104, 28, 116, 26, { body: 'url(#txIsoCast)', cap: 'url(#txIsoFace)', line: '#39434a' });
    s += cyl(o, 70, 90, 28, 116, 13, { body: 'url(#txIsoMetal)', cap: 'url(#txIsoFace)', line: '#39434a' });
    /* filter can */
    s += cyl(o, 118, 152, 24, 124, 17, { body: 'url(#txIsoMetal)', cap: 'url(#txIsoFace)', line: '#39434a' });
    /* cooler */
    s += box(o, 462, 556, 10, 54, 104, 142, { top: 'url(#txIsoCast)', front: 'url(#txIsoCastDark)', bottom: '#39434a' }, ' stroke="#2c363d" stroke-width="0.9"');
    for (let i = 0; i < 7; i++) {
      const x = 468 + i * 13;
      s += `<path d="M${P(o, x, 14, 142).join(' ')}L${P(o, x, 50, 142).join(' ')}" stroke="#8d9aa2" stroke-width="1.6" opacity=".9"/>`;
    }
    return s;
  }

  /* ---------- TCM + harness ---------- */
  function control(o) {
    let s = '';
    s += box(o, 420, 528, 160, 200, 16, 62, { top: 'url(#txIsoCast)', front: 'url(#txIsoCastDark)', bottom: '#39434a' }, ' stroke="#2c363d" stroke-width="0.9"');
    /* heatsink fins */
    for (let i = 0; i < 8; i++) {
      const x = 426 + i * 12;
      s += `<path d="M${P(o, x, 200, 18).join(' ')}L${P(o, x, 200, 60).join(' ')}" stroke="#8d9aa2" stroke-width="2" opacity=".85"/>`;
    }
    /* connector */
    s += box(o, 424, 452, 162, 172, 62, 74, { top: '#5c6870', front: '#39434a', bottom: '#39434a' }, ' stroke="#20282d" stroke-width="0.7"');
    /* harness down to the solenoid block */
    s += `<path d="M${P(o, 438, 162, 68).join(' ')}L${P(o, 438, 120, 90).join(' ')}L${P(o, 380, 60, 150).join(' ')}L${P(o, 300, 20, 150).join(' ')}" fill="none" stroke="#4b565e" stroke-width="2.4" stroke-linejoin="round"/>`;
    /* harness to the output speed sensor */
    s += `<path d="M${P(o, 470, 160, 60).join(' ')}L${P(o, 540, 140, 70).join(' ')}L${P(o, 556, 132, 74).join(' ')}" fill="none" stroke="#4b565e" stroke-width="1.8"/>`;
    return s;
  }

  /* ---------- selector lever + knob (the visual anchor of the reference) ---------- */
  function selector(o) {
    const x = 132, z = 74;
    let s = '';
    /* rubber boot — stacked tori */
    for (let i = 0; i < 6; i++) {
      const y = 196 + i * 12;
      const r = 34 - i * 3.4;
      s += cyl(o, x - 5, x + 5, y, z, r, { body: '#23292e', cap: '#39434a', line: '#141b20' });
    }
    /* lever rod */
    s += cyl(o, x - 4, x + 4, 258, z, 6, { body: 'url(#txIsoMetal)', cap: 'url(#txIsoFace)', line: '#39434a' });
    /* knob */
    s += cyl(o, x - 12, x + 12, 276, z, 22, { body: '#3b2f4c', cap: '#5a4a70', line: '#241c30' });
    const kp = P(o, x, 296, z);
    s += `<ellipse cx="${kp[0]}" cy="${kp[1]}" rx="${(20 * o.s).toFixed(1)}" ry="${(11 * o.s).toFixed(1)}" fill="#4b3a5c" stroke="#241c30" stroke-width="1"/>`;
    /* shift pattern on the knob */
    const pat = [['R', -11, 5], ['1', 0, -5], ['3', 11, -5], ['5', 22, -5], ['2', 0, 5], ['4', 11, 5], ['6', 22, 5]];
    pat.forEach(p => {
      const q = P(o, x + p[1] * 0.7, 296, z - p[2] * 0.9);
      s += `<text x="${q[0]}" y="${q[1] + 3}" class="tx-iso-shift" text-anchor="middle">${p[0]}</text>`;
    });
    return s;
  }

  /* ---------- output / axle ---------- */
  function output(o) {
    let s = '';
    s += shaft(o, 520, 596, 13, true);
    /* extension housing */
    s += cyl(o, 528, 566, 104, 74, 34, { body: 'url(#txIsoCast)', cap: 'url(#txIsoCastFace)', line: '#39434a' });
    /* output speed sensor */
    s += box(o, 548, 568, 128, 142, 66, 82, { top: '#5c6870', front: '#39434a', bottom: '#39434a' }, ' stroke="#20282d" stroke-width="0.7"');
    /* axle + CV boot */
    s += cyl(o, 596, 640, 104, 74, 11, { body: 'url(#txIsoMetal)', cap: 'url(#txIsoFace)', line: '#39434a' });
    for (let i = 0; i < 5; i++) {
      s += cyl(o, 604 + i * 7, 607 + i * 7, 104, 74, 16 - i * 0.6, { body: '#2b343a', cap: '#39434a', line: '#1b2329' });
    }
    s += cyl(o, 638, 664, 104, 74, 15, { body: 'url(#txIsoMetal)', cap: 'url(#txIsoFace)', line: '#39434a' });
    return s;
  }

  /* ============================================================
     BUILD
     ============================================================ */
  function build(opts) {
    opts = opts || {};
    const names = opts.names || {};
    const o = S.o;
    const W = opts.width || 1280, H = opts.height || 640;

    /* --- artwork, back to front --- */
    let art = '';
    art += housing(o);
    art += converter(o);
    art += shaft(o, 96, 130, 11, true);
    art += planetary(o, 'pg1', 224, 52, 30, 22, 72);
    art += planetary(o, 'pg2', 362, 48, 26, 20, 58);
    art += clutch(o, 'c1', 150, 186, 40);
    art += clutch(o, 'c2', 258, 292, 38);
    art += clutch(o, 'c3', 392, 424, 36);
    art += clutch(o, 'c4', 474, 506, 34);
    art += band(o, 'b1', 316, 34);
    art += band(o, 'b2', 450, 32);
    art += output(o);
    art += valveBody(o);
    art += oilCircuit(o);
    art += control(o);
    art += selector(o);

    /* --- interactive groups: one <g> per catalogue part --- */
    const hotspots = {
      flex: [30, 104, 74, 26],
      tcPump: [40, 150, 74, 30],
      tcTurbine: [52, 104, 74, 26],
      tcStator: [58, 66, 74, 20],
      tcLockup: [18, 104, 74, 18],
      inputShaft: [112, 104, 74, 14],
      c1: [168, 104, 74, 30],
      pg1: [224, 104, 74, 38],
      c2: [275, 104, 74, 28],
      b1: [316, 104, 74, 30],
      pg2: [362, 104, 74, 36],
      c3: [408, 104, 74, 28],
      b2: [450, 104, 74, 26],
      c4: [490, 104, 74, 26],
      outShaft: [548, 104, 74, 16],
      oss: [558, 135, 74, 10],
      axle: [624, 104, 74, 26],
      pump: [80, 28, 116, 22],
      filter: [135, 24, 124, 14],
      vb: [300, 26, 132, 60],
      accum: [432, 18, 120, 14],
      pcv: [212, 36, 132, 12],
      solTCC: [214, 12, 153, 12],
      solA: [248, 12, 153, 12],
      solB: [282, 12, 153, 12],
      solC: [316, 12, 153, 12],
      solD: [350, 12, 153, 12],
      cooler: [508, 32, 124, 30],
      tcm: [474, 180, 40, 36],
    };

    const parts = [];
    Object.keys(hotspots).forEach(id => {
      const h = hotspots[id];
      const c = P(o, h[0], h[1], h[2]);
      const rx = h[3] * o.s * 1.25, ry = rx * 0.55;
      parts.push(`<g class="tx-iso-part" data-part="${id}" tabindex="0" role="button">
        <ellipse class="tx-iso-hit" cx="${c[0]}" cy="${c[1]}" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}"/>
        <ellipse class="tx-iso-halo" cx="${c[0]}" cy="${c[1]}" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}"/>
      </g>`);
    });

    /* --- labels with leader lines --- */
    const anchors = {};
    Object.keys(ANCH).forEach(id => { anchors[id] = P(o, ANCH[id][0], ANCH[id][1], ANCH[id][2]); });

    const labelIds = Object.keys(ANCH).filter(id => names[id]);
    const centreX = W / 2;
    const left = [], right = [];
    labelIds.forEach(id => {
      const a = anchors[id];
      (a[0] < centreX - 40 ? left : right).push({ id, a });
    });
    const top = 62, bottom = H - 62;
    const numbers = opts.numbers || {};
    const rtl = !!opts.rtl;
    function place(list, xEdge, dir) {
      list.sort((p, q) => p.a[1] - q.a[1]);
      const n = list.length;
      const step = n > 1 ? (bottom - top) / (n - 1) : 0;
      const anchor = dir < 0 ? 'end' : 'start';
      let out = '';
      list.forEach((it, i) => {
        const ly = n > 1 ? top + step * i : (top + bottom) / 2;
        const lx = xEdge;
        const tx = dir < 0 ? lx - 8 : lx + 8;
        const mid = (it.a[0] + tx) / 2;
        const num = numbers[it.id];
        out += `<g class="tx-iso-label" data-part="${it.id}">
          <path class="tx-iso-lead" d="M${tx} ${ly} L${mid} ${ly} L${it.a[0]} ${it.a[1]}"/>
          <circle class="tx-iso-dot" cx="${it.a[0]}" cy="${it.a[1]}" r="9"/>
          ${num ? `<text class="tx-iso-num" x="${it.a[0]}" y="${it.a[1] + 3.4}" text-anchor="middle">${num}</text>` : ''}
          <text class="tx-iso-txt" x="${tx}" y="${ly + 4}" text-anchor="${anchor}">${names[it.id]}</text>
        </g>`;
      });
      return out;
    }
    let labels = place(left, 196, -1) + place(right, 1012, 1);

    /* --- fault marker (positioned by paint) --- */
    const marker = `<g id="txIsoMarker" class="tx-iso-marker" style="display:none">
      <circle id="txIsoPulse" class="tx-iso-pulse" r="16"/>
      <circle id="txIsoDot" class="tx-iso-dot2" r="11"/>
      <text id="txIsoSign" class="tx-iso-sign" text-anchor="middle">!</text>
      <g id="txIsoLabel"><rect class="tx-iso-box" rx="7"/><text id="txIsoName" class="tx-iso-name"></text><text id="txIsoCode" class="tx-iso-code"></text></g>
    </g>`;

    const defs = `<defs>
      <linearGradient id="txIsoMetal" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#eef3f6"/><stop offset=".35" stop-color="#b7c3ca"/><stop offset=".7" stop-color="#7e8a92"/><stop offset="1" stop-color="#4c565d"/>
      </linearGradient>
      <linearGradient id="txIsoCast" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#93a1a9"/><stop offset=".55" stop-color="#67737b"/><stop offset="1" stop-color="#414b52"/>
      </linearGradient>
      <linearGradient id="txIsoCastDark" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#6d7a82"/><stop offset="1" stop-color="#39434a"/>
      </linearGradient>
      <radialGradient id="txIsoFace" cx="42%" cy="38%" r="70%">
        <stop offset="0" stop-color="#e6edf1"/><stop offset=".6" stop-color="#a3b0b8"/><stop offset="1" stop-color="#5d6971"/>
      </radialGradient>
      <radialGradient id="txIsoDark" cx="42%" cy="38%" r="70%">
        <stop offset="0" stop-color="#4a555d"/><stop offset="1" stop-color="#1d262c"/>
      </radialGradient>
      <radialGradient id="txGlowG" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="#fb7185" stop-opacity=".85"/><stop offset="1" stop-color="#fb7185" stop-opacity="0"/>
      </radialGradient>
      <pattern id="txIsoFriction" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
        <rect width="5" height="5" fill="#6b4326"/><line x1="0" y1="0" x2="0" y2="5" stroke="#9a6a41" stroke-width="1.6"/>
      </pattern>
    </defs>`;

    return {
      markup: defs + `<g class="tx-iso-art">${art}</g>` + parts.join('') + `<g class="tx-iso-labels">${labels}</g>` + marker,
      anchors: anchors,
      width: W, height: H,
    };
  }

  /* ============================================================
     PAINT — live state
     ============================================================ */
  function paint(svg, m, state) {
    if (!svg || !m) return;
    const o = S.o;
    const get = id => svg.querySelector('#' + id);
    const spin = (id, deg) => {
      const e = get(id);
      if (!e) return;
      const c = P(o, ANCH[id.split('_')[1]] ? ANCH[id.split('_')[1]][0] : 0, 104, 74);
      e.setAttribute('transform', `rotate(${deg.toFixed(1)} ${c[0]} ${c[1]})`);
    };
    const ang = state && state.ang ? state.ang : {};
    spin('txIsoSpin_pg1', ang.p1 || 0);
    spin('txIsoSpin_pg2', ang.p2 || 0);
    /* applied clutches glow */
    ['C1', 'C2', 'C3', 'C4'].forEach(k => {
      const el = svg.querySelector(`.tx-iso-part[data-part="${k.toLowerCase()}"] .tx-iso-halo`);
      if (!el) return;
      const st = m.cl[k].applied ? 'on' : '';
      el.setAttribute('class', 'tx-iso-halo ' + st);
    });
    /* fault marker */
    const mk = get('txIsoMarker');
    if (!mk) return;
    const f = state && state.finding;
    if (!f || !m.on) { mk.style.display = 'none'; return; }
    const a = state.anchor || [0, 0];
    mk.style.display = '';
    mk.setAttribute('class', 'tx-iso-marker ' + f.sev);
    get('txIsoPulse').setAttribute('cx', a[0]); get('txIsoPulse').setAttribute('cy', a[1]);
    get('txIsoDot').setAttribute('cx', a[0]); get('txIsoDot').setAttribute('cy', a[1]);
    get('txIsoSign').setAttribute('x', a[0]); get('txIsoSign').setAttribute('y', a[1] + 4);
    const nm = get('txIsoName'), cd = get('txIsoCode'), box = get('txIsoLabel').querySelector('rect');
    const label = (state.name || '').length > 26 ? (state.name || '').slice(0, 25) + '…' : (state.name || '');
    const bw = Math.max(140, label.length * 7.2 + 30);
    let bx = a[0] + 20, by = a[1] - 46;
    if (bx + bw > (state.width || 1280) - 10) bx = a[0] - bw - 20;
    if (by < 60) by = a[1] + 20;
    box.setAttribute('x', bx); box.setAttribute('y', by);
    box.setAttribute('width', bw); box.setAttribute('height', 34);
    nm.setAttribute('x', bx + 10); nm.setAttribute('y', by + 14); nm.textContent = label;
    cd.setAttribute('x', bx + 10); cd.setAttribute('y', by + 27); cd.textContent = (f.code || '') + ' · ' + (f.txt || '').slice(0, 44);
  }

  global.BFTransArt = { build, paint, ANCH, S };
})(window);
