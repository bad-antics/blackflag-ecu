/* ============================================================
   Engine cutaway artwork
   ------------------------------------------------------------
   Builds a realistic, animated cross-section of a four-stroke
   engine as pure SVG (no DOM, no app state). The calculator page
   owns the state and drives it; this file only draws.

   Public API
     BFEngineArt.svg(layout, cyl, phase)      -> SVG string
     BFEngineArt.kin(i, layout, n, phase)     -> kinematics of one cylinder
     BFEngineArt.crankOffsets(layout, n)      -> crank angle of every cylinder
     BFEngineArt.cylXs(n)                     -> cylinder centre lines
     BFEngineArt.bankAngle(layout, n, i)      -> V-bank tilt of one cylinder
     BFEngineArt.valveLift(deg, open, close)  -> 0..1 lift of one valve
     BFEngineArt.fireGlow(deg)                -> 0..1 combustion flash
   ============================================================ */
(function (global) {
  'use strict';

  /* ---------- geometry, in SVG user units ---------- */
  const G = {
    crankY: 380,      // crankshaft centre line
    r: 26,            // crank throw  →  52u stroke
    rod: 86,          // connecting rod, centre to centre
    deck: 252,        // block deck / head mating face
    headTop: 186,     // top face of the cylinder head
    coverTop: 162,    // top of the cam cover
    camY: 196,        // camshaft centre line
    boreBot: 346,     // bottom of the cylinder bore
    chamberY: 243,    // combustion chamber roof
    plenumY: 107,     // intake plenum centre line
    railY: 130,       // fuel rail centre line
    pistonH: 30,      // piston height
    valveLift: 9,     // maximum valve travel
    camBaseIn: 110,   // crank angle of peak intake lift
    camBaseEx: 245,   // crank angle of peak exhaust lift
  };
  G.pinTdc = G.crankY - G.r - G.rod;        // wrist pin at TDC  → 268
  G.pistonTop = G.pinTdc - G.pistonH / 2;    // piston crown at TDC → 253

  /* firing order → crank angle of every cylinder (deg) */
  const FIRE = {
    1: [0],
    2: [0, 180],
    3: [0, 240, 120],
    4: [0, 180, 180, 0],
    5: [0, 144, 288, 72, 216],
    6: [0, 240, 120, 0, 240, 120],
    7: [0, 180, 180, 0, 0, 180, 180],
    8: [0, 180, 180, 0, 0, 180, 180, 0],
    9: [0, 160, 320, 120, 280, 80, 240, 40, 200],
    10: [0, 180, 180, 0, 0, 180, 180, 0, 0, 180],
    11: [0, 180, 180, 0, 0, 180, 180, 0, 0, 180, 180],
    12: [0, 180, 180, 0, 0, 180, 180, 0, 0, 180, 180, 0],
  };

  /* ---------------- kinematics ---------------- */

  function crankOffsets(layout, n) {
    const out = [];
    if (layout === 'v') {
      /* 90° V: the right bank sits 90° ahead on the crank */
      const per = Math.ceil(n / 2), step = 360 / per;
      for (let i = 0; i < n; i++) out.push((((i % 2) * 90) + Math.floor(i / 2) * step) % 360);
      return out;
    }
    const t = FIRE[n] || FIRE[4];
    for (let i = 0; i < n; i++) out.push(t[i % t.length]);
    return out;
  }

  function cylXs(n) {
    const span = 470, mid = 520;
    if (n <= 1) return [mid];
    return Array.from({ length: n }, (_, i) => mid - span / 2 + i * span / (n - 1));
  }

  function bankAngle(layout, n, i) {
    if (layout !== 'v' || n < 2) return 0;
    return i % 2 ? 20 : -20;
  }

  /* true slider-crank: piston, journal and rod angle for one cylinder */
  function kin(i, layout, n, phase) {
    const xs = cylXs(n);
    const offs = crankOffsets(layout, n);
    const th = phase + (offs[i] || 0) * Math.PI / 180;
    const s = Math.sin(th), c = Math.cos(th);
    const x = xs[i];
    const jx = x + G.r * s;
    const jy = G.crankY - G.r * c;
    const pinY = G.crankY - (G.r * c + Math.sqrt(Math.max(1, G.rod * G.rod - G.r * G.r * s * s)));
    return {
      i, x, th, thDeg: th * 180 / Math.PI,
      jx, jy, pinY,
      dy: pinY - G.pinTdc,
      phi: Math.atan2(x - jx, jy - pinY),
    };
  }

  /* valve lift curve — opens before/after the dead centre, peaks mid-event */
  function valveLift(deg, openDeg, closeDeg) {
    const dur = (closeDeg - openDeg + 360) % 360 || 360;
    const d = (deg - openDeg + 360) % 360;
    if (d > dur) return 0;
    return Math.pow(Math.sin(Math.PI * d / dur), 0.75);
  }

  /* combustion flash right after the power stroke starts */
  function fireGlow(deg) {
    let d = ((deg % 360) + 360) % 360;
    if (d > 180) d = 360 - d;
    return Math.max(0, 1 - d / 22);
  }

  /* ---------------- small builders ---------------- */

  function springPath(cx, y0, y1, r, coils) {
    const h = (y1 - y0) / coils;
    let d = `M ${(cx - r).toFixed(1)} ${y0.toFixed(1)}`;
    for (let i = 0; i < coils; i++) {
      d += ` q ${r} ${(h / 2).toFixed(1)} ${(2 * r).toFixed(1)} 0`;
      d += ` q ${-r} ${(h / 2).toFixed(1)} ${(-2 * r).toFixed(1)} 0`;
    }
    return d;
  }

  function teethPath(cx, cy, r0, r1, count) {
    let d = '';
    for (let k = 0; k < count; k++) {
      const a = (k * 360 / count) * Math.PI / 180;
      const c = Math.cos(a), s = Math.sin(a);
      d += `M ${(cx + c * r0).toFixed(1)} ${(cy + s * r0).toFixed(1)} L ${(cx + c * r1).toFixed(1)} ${(cy + s * r1).toFixed(1)} `;
    }
    return d;
  }

  function bladesPath(cx, cy, r0, r1, count, phase) {
    let d = '';
    for (let k = 0; k < count; k++) {
      const a = (k * 360 / count + phase) * Math.PI / 180;
      const c = Math.cos(a), s = Math.sin(a);
      const b = a + 0.55;
      d += `M ${(cx + c * r0).toFixed(1)} ${(cy + s * r0).toFixed(1)} L ${(cx + Math.cos(b) * r1).toFixed(1)} ${(cy + Math.sin(b) * r1).toFixed(1)} `;
    }
    return d;
  }

  const f1 = (v) => (+v).toFixed(1);
  const f2 = (v) => (+v).toFixed(2);

  /* ---------------- per-cylinder markup ---------------- */

  function pistonMarkup(i, x, pw, dy) {
    const top = G.pistonTop, bot = top + G.pistonH;
    const l = x - pw / 2, r = x + pw / 2;
    return `<g class="eng-piston-g" id="engPiston${i}" transform="translate(0 ${f2(dy)})">
      <path class="eng-piston" d="M${f1(l)} ${f1(top + 2)} L${f1(r)} ${f1(top + 2)} L${f1(r)} ${f1(bot - 6)} Q${f1(r)} ${f1(bot)} ${f1(r - 6)} ${f1(bot)} L${f1(l + 6)} ${f1(bot)} Q${f1(l)} ${f1(bot)} ${f1(l)} ${f1(bot - 6)} Z"/>
      <path class="eng-piston-crown" d="M${f1(l)} ${f1(top + 2)} Q${f1(x)} ${f1(top - 2.5)} ${f1(r)} ${f1(top + 2)} L${f1(r)} ${f1(top + 9)} Q${f1(x)} ${f1(top + 4)} ${f1(l)} ${f1(top + 9)} Z"/>
      <path class="eng-ring" d="M${f1(l + 1.5)} ${f1(top + 8)} H${f1(r - 1.5)}"/>
      <path class="eng-ring" d="M${f1(l + 1.5)} ${f1(top + 12.5)} H${f1(r - 1.5)}"/>
      <path class="eng-ring" d="M${f1(l + 1.5)} ${f1(top + 17)} H${f1(r - 1.5)}"/>
      <circle class="eng-pin" cx="${f1(x)}" cy="${f1(G.pinTdc)}" r="${f1(pw * 0.19)}"/>
    </g>`;
  }

  function rodMarkup(i, jx, jy, phi) {
    const L = G.rod;
    return `<g class="eng-rod-g" id="engRod${i}" transform="translate(${f2(jx)} ${f2(jy)}) rotate(${f2(phi * 180 / Math.PI)})">
      <path class="eng-rod" d="M-9.5 -5 L-5 -${L - 8} L5 -${L - 8} L9.5 -5 Z"/>
      <path class="eng-rod-web" d="M-2.4 -10 L-1.7 -${L - 11} L1.7 -${L - 11} L2.4 -10 Z"/>
      <circle class="eng-bigend" cx="0" cy="0" r="10.5"/>
      <circle class="eng-bigend-in" cx="0" cy="0" r="5.8"/>
      <path class="eng-capline" d="M-8.6 -2.6 L8.6 2.6"/>
      <circle class="eng-rodbolt" cx="-7.2" cy="-2.2" r="2.1"/>
      <circle class="eng-rodbolt" cx="7.2" cy="2.2" r="2.1"/>
      <circle class="eng-smallend" cx="0" cy="-${L}" r="7"/>
      <circle class="eng-smallend-in" cx="0" cy="-${L}" r="3.5"/>
    </g>`;
  }

  function throwMarkup(i, x, ang) {
    const y = G.crankY, r = G.r;
    return `<g class="eng-throw-g" id="engThrow${i}" data-x="${f1(x)}" data-y="${y}" transform="rotate(${f2(ang)} ${f1(x)} ${y})">
      <path class="eng-cw" d="M${f1(x - 15)} ${y + 4} Q${f1(x - 17)} ${y + 27} ${f1(x)} ${y + 30} Q${f1(x + 17)} ${y + 27} ${f1(x + 15)} ${y + 4} Z"/>
      <path class="eng-web" d="M${f1(x - 10)} ${y + 2} L${f1(x - 8)} ${y - r + 3} L${f1(x + 8)} ${y - r + 3} L${f1(x + 10)} ${y + 2} Z"/>
      <circle class="eng-journal" cx="${f1(x)}" cy="${y - r}" r="9"/>
      <circle class="eng-journal-in" cx="${f1(x)}" cy="${y - r}" r="4.2"/>
    </g>`;
  }

  function camMarkup(id, stem, camR, rotDeg) {
    return `<g class="eng-cam-g" id="${id}" data-cx="${f1(stem)}" data-cy="${G.camY}" transform="rotate(${f2(rotDeg)} ${f1(stem)} ${G.camY})">
      <circle class="eng-cam" cx="${f1(stem)}" cy="${G.camY}" r="${f1(camR)}"/>
      <ellipse class="eng-lobe" cx="${f1(stem)}" cy="${f1(G.camY - camR * 1.3)}" rx="${f1(camR * 0.56)}" ry="${f1(camR * 0.82)}"/>
    </g>`;
  }

  function valveMarkup(id, stem, seatX, lift) {
    const sy = 246;
    return `<g class="eng-valve-g" id="${id}" transform="translate(0 ${f2(lift)})">
      <path class="eng-valve-head" d="M${f1(seatX - 5)} ${f1(sy + 1.5)} L${f1(seatX - 2.6)} ${f1(sy - 5)} L${f1(seatX + 2.6)} ${f1(sy - 5)} L${f1(seatX + 5)} ${f1(sy + 1.5)} Z"/>
      <line class="eng-valve-stem" x1="${f1(seatX)}" y1="${f1(sy - 3)}" x2="${f1(stem)}" y2="218"/>
      <path class="eng-retainer" d="M${f1(stem - 4.6)} 219.5 L${f1(stem - 2.4)} 213.5 L${f1(stem + 2.4)} 213.5 L${f1(stem + 4.6)} 219.5 Z"/>
      <rect class="eng-bucket" x="${f1(stem - 5.6)}" y="205" width="11.2" height="10" rx="1.6"/>
    </g>`;
  }

  /* one cylinder bank: bore, piston, rod, head, valvetrain */
  function bankMarkup(x, i, bw, inner, alpha, th, thDeg) {
    const hw = bw / 2 + 7;
    const seatIn = x - Math.min(16, inner * 0.30);
    const seatEx = x + Math.min(16, inner * 0.30);
    const stemIn = x - Math.min(13, inner * 0.24);
    const stemEx = x + Math.min(13, inner * 0.24);
    const camR = Math.min(9.5, inner * 0.21);
    const pw = Math.max(9, inner - 2.5);
    const s = Math.sin(th), c = Math.cos(th);
    const jx = x + G.r * s, jy = G.crankY - G.r * c;
    const pinY = G.crankY - (G.r * c + Math.sqrt(Math.max(1, G.rod * G.rod - G.r * G.r * s * s)));
    const dy = pinY - G.pinTdc;
    const phi = Math.atan2(x - jx, jy - pinY);
    const liftIn = valveLift(thDeg, 350, 230) * G.valveLift;
    const liftEx = valveLift(thDeg, 130, 360) * G.valveLift;
    const rot = alpha ? ` transform="rotate(${alpha} ${f1(x)} ${G.crankY})"` : '';

    const chamber = `M${f1(seatIn - 6)} ${G.deck} L${f1(x)} ${G.chamberY} L${f1(seatEx + 6)} ${G.deck} Z`;
    const headShape = `M${f1(x - hw)} ${G.deck} V${G.headTop + 9} Q${f1(x - hw)} ${G.headTop} ${f1(x - hw + 9)} ${G.headTop} H${f1(x + hw - 9)} Q${f1(x + hw)} ${G.headTop} ${f1(x + hw)} ${G.headTop + 9} V${G.deck} Z`;

    return `<g class="eng-bank"${rot}>
      <!-- water jacket + bore -->
      <rect class="eng-jacket" x="${f1(x - hw + 2)}" y="${G.deck + 10}" width="${f1(bw * 0.18)}" height="${G.boreBot - G.deck - 22}" rx="4"/>
      <rect class="eng-jacket" x="${f1(x + hw - 2 - bw * 0.18)}" y="${G.deck + 10}" width="${f1(bw * 0.18)}" height="${G.boreBot - G.deck - 22}" rx="4"/>
      <rect class="eng-bore" x="${f1(x - inner / 2)}" y="${G.deck}" width="${f1(inner)}" height="${G.boreBot - G.deck}" rx="3"/>
      <line class="eng-borewall" x1="${f1(x - inner / 2 + 1.5)}" y1="${G.deck + 2}" x2="${f1(x - inner / 2 + 1.5)}" y2="${G.boreBot - 4}"/>
      <line class="eng-borewall" x1="${f1(x + inner / 2 - 1.5)}" y1="${G.deck + 2}" x2="${f1(x + inner / 2 - 1.5)}" y2="${G.boreBot - 4}"/>

      ${pistonMarkup(i, x, pw, dy)}
      ${rodMarkup(i, jx, jy, phi)}

      <!-- cylinder head -->
      <g data-p="head">
        <path class="eng-head" d="${headShape}"/>
        <path class="eng-head-cut" d="${headShape}"/>
        <path class="eng-flange" d="M${f1(x - hw - 6)} ${G.deck - 7} H${f1(x + hw + 6)} V${G.deck} H${f1(x - hw - 6)} Z"/>
        <path class="eng-chamber" d="${chamber}"/>
        <path class="eng-port" d="M${f1(x - hw + 1)} 219 Q${f1(x - inner * 0.46)} 232 ${f1(seatIn)} 245"/>
        <path class="eng-port" d="M${f1(seatEx)} 245 Q${f1(x + hw - 4)} 249 ${f1(x + hw - 1)} 258"/>
        <path class="eng-deckline" d="M${f1(x - hw - 6)} ${G.deck} H${f1(x + hw + 6)}"/>
      </g>

      <!-- valvetrain -->
      <g data-p="valves">
        <path class="eng-spring" d="${springPath(stemIn, 241, 219, 3.1, 5)}"/>
        <path class="eng-spring" d="${springPath(stemEx, 241, 219, 3.1, 5)}"/>
        <path class="eng-valve-seat" d="M${f1(seatIn - 6)} 249 L${f1(seatIn + 6)} 249"/>
        <path class="eng-valve-seat" d="M${f1(seatEx - 6)} 249 L${f1(seatEx + 6)} 249"/>
        ${valveMarkup('engValveIn' + i, stemIn, seatIn, liftIn)}
        ${valveMarkup('engValveEx' + i, stemEx, seatEx, liftEx)}
      </g>
      <g data-p="camshaft">
        ${camMarkup('engCamIn' + i, stemIn, camR, 180 + (thDeg - G.camBaseIn) / 2)}
        ${camMarkup('engCamEx' + i, stemEx, camR, 180 + (thDeg - G.camBaseEx) / 2)}
      </g>

      <!-- combustion flash -->
      <circle class="eng-flame" id="engFire${i}" cx="${f1(x)}" cy="${G.chamberY + 2}" r="${f1(inner * 0.52)}" opacity="${f2(fireGlow(thDeg))}"/>

      <!-- spark plug + ignition coil -->
      <g data-p="coil">
        <path class="eng-plugwire" d="M${f1(x)} 160 Q${f1(x + 3)} 182 ${f1(x)} 205"/>
        <rect class="eng-plug" x="${f1(x - 3.4)}" y="205" width="6.8" height="30" rx="1.5"/>
        <path class="eng-plug-hex" d="M${f1(x - 5.4)} 212 H${f1(x + 5.4)} V220 H${f1(x - 5.4)} Z"/>
        <path class="eng-plug-tip" d="M${f1(x)} 235 L${f1(x)} 243"/>
        <rect class="eng-coil" x="${f1(x - 9)}" y="138" width="18" height="24" rx="3"/>
        <rect class="eng-coil-top" x="${f1(x - 5)}" y="134" width="10" height="6" rx="2"/>
      </g>

      <!-- injector + intake runner -->
      <g data-p="injector">
        <rect class="eng-injector" x="${f1(x - 23.5)}" y="134" width="7" height="15" rx="2"/>
        <path class="eng-injector-tip" d="M${f1(x - 20)} 149 V152"/>
      </g>
      <path class="eng-runner" data-p="intake" d="M${f1(x - 20)} 124 C${f1(x - 20)} 158 ${f1(x - hw - 3)} 176 ${f1(x - hw + 1)} 219"/>

      <!-- cam cover -->
      <g data-p="camcover">
        <path class="eng-cover" d="M${f1(x - hw - 2)} ${G.headTop} V${G.coverTop + 8} Q${f1(x - hw - 2)} ${G.coverTop} ${f1(x - hw + 7)} ${G.coverTop} H${f1(x + hw - 7)} Q${f1(x + hw + 2)} ${G.coverTop} ${f1(x + hw + 2)} ${G.coverTop + 8} V${G.headTop} Z"/>
        <path class="eng-cover-line" d="M${f1(x - hw - 2)} ${G.headTop + 4} H${f1(x + hw + 2)}"/>
      </g>
    </g>`;
  }

  /* ---------------- main builder ---------------- */

  function svg(layout, cyl, phase) {
    const n = Math.max(1, Math.min(12, Math.round(cyl || 4)));
    const ph = phase || 0;
    const xs = cylXs(n);
    const step = n > 1 ? 470 / (n - 1) : 470;
    const bw = Math.max(26, Math.min(layout === 'v' ? 58 : 66, step * 0.78));
    const inner = Math.max(15, bw - 13);
    const offs = crankOffsets(layout, n);
    const th0 = ph * 180 / Math.PI;

    const banks = xs.map((x, i) => {
      const alpha = bankAngle(layout, n, i);
      const th = ph + (offs[i] || 0) * Math.PI / 180;
      return bankMarkup(x, i, bw, inner, alpha, th, th * 180 / Math.PI);
    }).join('');

    /* main bearing positions: block ends + midpoints between cylinders */
    const mains = [236];
    for (let i = 1; i < n; i++) mains.push((xs[i - 1] + xs[i]) / 2);
    mains.push(804);

    const bulkheads = mains.map(x => `
      <path class="eng-bulkhead" d="M${f1(x - 11)} ${G.deck + 2} H${f1(x + 11)} V${G.crankY + 26} H${f1(x + 16)} V${G.crankY + 40} H${f1(x - 16)} V${G.crankY + 26} H${f1(x - 11)} Z"/>
      <circle class="eng-mainbearing" cx="${f1(x)}" cy="${G.crankY}" r="11"/>
      <circle class="eng-mainbearing-in" cx="${f1(x)}" cy="${G.crankY}" r="6.5"/>`).join('');

    const throws = xs.map((x, i) => {
      const alpha = bankAngle(layout, n, i);
      const th = ph + (offs[i] || 0) * Math.PI / 180;
      return throwMarkup(i, x, th * 180 / Math.PI + alpha);
    }).join('');

    /* cam shafts, one row per bank side */
    const camShaftIn = `<line class="eng-camshaft" x1="${f1(xs[0] - 13)}" y1="${G.camY}" x2="${f1(xs[n - 1] - 13)}" y2="${G.camY}"/>`;
    const camShaftEx = `<line class="eng-camshaft" x1="${f1(xs[0] + 13)}" y1="${G.camY}" x2="${f1(xs[n - 1] + 13)}" y2="${G.camY}"/>`;

    const headBoltXs = xs.map(x => x);

    const defs = `<defs>
      <linearGradient id="engAlu" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" style="stop-color:var(--card-hi)"/>
        <stop offset=".5" style="stop-color:var(--bg3)"/>
        <stop offset="1" style="stop-color:var(--bg2)"/>
      </linearGradient>
      <linearGradient id="engHead" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" style="stop-color:var(--bg2)"/>
        <stop offset=".45" style="stop-color:var(--bg3)"/>
        <stop offset="1" style="stop-color:var(--card-hi)"/>
      </linearGradient>
      <linearGradient id="engSteel" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" style="stop-color:var(--bg2)"/>
        <stop offset=".26" style="stop-color:var(--text3)"/>
        <stop offset=".46" style="stop-color:var(--card-hi)"/>
        <stop offset=".62" style="stop-color:var(--text3)"/>
        <stop offset="1" style="stop-color:var(--bg3)"/>
      </linearGradient>
      <linearGradient id="engChrome" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" style="stop-color:var(--bg3)"/>
        <stop offset=".32" style="stop-color:var(--text2)"/>
        <stop offset=".5" style="stop-color:var(--card-hi)"/>
        <stop offset=".74" style="stop-color:var(--text3)"/>
        <stop offset="1" style="stop-color:var(--bg2)"/>
      </linearGradient>
      <linearGradient id="engCoverG" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" style="stop-color:var(--accent)" stop-opacity=".22"/>
        <stop offset="1" style="stop-color:var(--accent)" stop-opacity=".05"/>
      </linearGradient>
      <linearGradient id="engPipeG" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" style="stop-color:var(--bg3)"/>
        <stop offset=".4" style="stop-color:var(--card-hi)"/>
        <stop offset="1" style="stop-color:var(--bg2)"/>
      </linearGradient>
      <radialGradient id="engFlameG" cx="50%" cy="55%" r="55%">
        <stop offset="0" style="stop-color:#fff6d0"/>
        <stop offset=".3" style="stop-color:var(--yellow)"/>
        <stop offset=".62" style="stop-color:var(--red)" stop-opacity=".7"/>
        <stop offset="1" style="stop-color:var(--red)" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="engGlow" cx="50%" cy="18%" r="80%">
        <stop offset="0" style="stop-color:var(--accent);stop-opacity:.10"/>
        <stop offset="1" style="stop-color:var(--accent);stop-opacity:0"/>
      </radialGradient>
      <radialGradient id="engHeatG" cx="50%" cy="50%" r="50%">
        <stop offset="0" style="stop-color:var(--red)" stop-opacity=".8"/>
        <stop offset="1" style="stop-color:var(--red)" stop-opacity="0"/>
      </radialGradient>
      <pattern id="engHatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <line x1="0" y1="0" x2="0" y2="7" stroke="var(--text3)" stroke-width="1.1" opacity=".38"/>
      </pattern>
      <filter id="engDrop" x="-40%" y="-40%" width="180%" height="180%">
        <feDropShadow dx="0" dy="3" stdDeviation="3.2" flood-color="#000" flood-opacity=".42"/>
      </filter>
    </defs>`;

    return `<svg class="engine-svg" viewBox="0 0 1000 520" role="img" aria-label="Engine cutaway">
      ${defs}
      <rect x="0" y="0" width="1000" height="520" fill="url(#engGlow)"/>
      <ellipse class="eng-floor" cx="520" cy="508" rx="330" ry="14"/>

      <!-- ================= intake tract ================= -->
      <g data-p="airfilter">
        <rect class="eng-airfilter" x="42" y="70" width="118" height="52" rx="10"/>
        ${[0, 1, 2, 3, 4, 5].map(k => `<line class="eng-airfilter-line" x1="${58 + k * 17}" y1="80" x2="${58 + k * 17}" y2="112"/>`).join('')}
        <rect class="eng-airfilter-lid" x="46" y="64" width="110" height="8" rx="4"/>
      </g>
      <path class="eng-pipe" data-p="intake" d="M160 96 H182"/>
      <g data-p="throttle">
        <rect class="eng-throttle" x="182" y="83" width="60" height="28" rx="8"/>
        <circle class="eng-throttle-disc" cx="212" cy="97" r="9"/>
        <line class="eng-throttle-plate" x1="204" y1="97" x2="220" y2="97"/>
        <rect class="eng-throttle-clamp" x="186" y="79" width="5" height="36" rx="2"/>
      </g>
      <path class="eng-pipe" data-p="intake" d="M242 97 H262"/>
      <g data-p="intake">
        <rect class="eng-plenum" x="262" y="88" width="520" height="36" rx="16"/>
        <path class="eng-plenum-line" d="M270 94 H774"/>
      </g>
      <g data-p="fuelrail">
        <rect class="eng-rail" x="${f1(xs[0] - 52)}" y="126" width="${f1(xs[n - 1] - xs[0] + 104)}" height="9" rx="4"/>
        <path class="eng-railfeed" d="M${f1(xs[0] - 52)} 130 H186"/>
        <circle class="eng-railfeed-end" cx="186" cy="130" r="4"/>
      </g>
      <path class="eng-chargepipe" data-p="intake" d="M158 84 Q168 62 186 62 H962 Q978 62 978 78 V196 Q978 208 966 208 H936"/>

      <!-- ================= turbo / exhaust ================= -->
      <g data-p="exhaust">
        <rect class="eng-header" x="${f1(xs[0] - 34)}" y="258" width="${f1(xs[n - 1] - xs[0] + 90)}" height="17" rx="8"/>
        ${xs.map(x => `<path class="eng-header-branch" d="M${f1(x + 26)} 258 V268"/>`).join('')}
        <path class="eng-header-pipe" d="M${f1(xs[n - 1] + 56)} 266 H846 Q872 266 872 248"/>
      </g>
      <g data-p="turbo">
        <circle class="eng-turbo-case" cx="900" cy="204" r="31"/>
        <circle class="eng-turbo-case-2" cx="900" cy="256" r="26"/>
        <path class="eng-turbo-hub" d="M884 226 H916 V234 H884 Z"/>
        <circle class="eng-turbo-wheel" id="engTurboWheel" cx="900" cy="204" r="19"/>
        <path class="eng-turbo-blades" d="${bladesPath(900, 204, 5, 18, 11, 0)}"/>
        <circle class="eng-turbo-impeller" cx="900" cy="256" r="14"/>
        <path class="eng-turbo-blades" d="${bladesPath(900, 256, 4, 13, 9, 20)}"/>
        <circle class="eng-turbo-nut" cx="900" cy="204" r="4.5"/>
        <circle class="eng-turbo-nut" cx="900" cy="256" r="4"/>
        <rect class="eng-wastegate" x="926" y="176" width="26" height="12" rx="5" transform="rotate(-24 939 182)"/>
        <path class="eng-turbo-oil" d="M884 230 Q868 214 856 216"/>
        <circle class="eng-turbo-oilh" cx="856" cy="216" r="3"/>
      </g>
      <path class="eng-exhaust" data-p="exhaust" d="M900 282 V312"/>
      <g data-p="cat">
        <rect class="eng-cat" x="884" y="312" width="46" height="28" rx="7"/>
        <line class="eng-cat-line" x1="892" y1="312" x2="892" y2="340"/>
        <line class="eng-cat-line" x1="906" y1="312" x2="906" y2="340"/>
        <line class="eng-cat-line" x1="920" y1="312" x2="920" y2="340"/>
        <circle class="eng-cat-glow" cx="907" cy="326" r="16"/>
      </g>
      <path class="eng-exhaust" data-p="exhaust" d="M907 340 V362 Q907 384 929 384 H952 V440"/>
      <g data-p="muffler">
        <rect class="eng-muffler" x="922" y="440" width="58" height="42" rx="11"/>
        <line class="eng-muffler-line" x1="930" y1="451" x2="972" y2="451"/>
        <line class="eng-muffler-line" x1="930" y1="462" x2="972" y2="462"/>
        <line class="eng-muffler-line" x1="930" y1="473" x2="972" y2="473"/>
        <circle class="eng-tip" cx="951" cy="482" r="6"/>
      </g>
      <g data-p="intercooler">
        <rect class="eng-intercooler" x="852" y="124" width="122" height="46" rx="10"/>
        ${[0, 1, 2, 3, 4, 5, 6, 7].map(k => `<line class="eng-intercooler-line" x1="${862 + k * 15}" y1="132" x2="${862 + k * 15}" y2="162"/>`).join('')}
        <path class="eng-pipe" d="M900 170 V196"/>
      </g>
      <path class="eng-pipe" data-p="intake" d="M852 140 H824 Q800 140 782 116"/>

      <!-- ================= block ================= -->
      <g data-p="block">
        <path class="eng-block" d="M236 ${G.deck} H804 V396 Q804 430 770 430 H270 Q236 430 236 396 Z"/>
        <path class="eng-block-cut" d="M236 ${G.deck} H804 V396 Q804 430 770 430 H270 Q236 430 236 396 Z"/>
        <rect class="eng-crankvoid" x="240" y="336" width="560" height="90"/>
        ${bulkheads}
        <path class="eng-oilgallery" d="M246 344 H790"/>
        <circle class="eng-oilpump" cx="246" cy="344" r="7"/>
        <path class="eng-deckline" d="M232 ${G.deck} H808"/>
        ${headBoltXs.map(x => `<circle class="eng-headbolt" cx="${f1(x)}" cy="${G.deck - 3}" r="3.4"/>`).join('')}
      </g>

      <!-- oil pan -->
      <g data-p="oilpan">
        <path class="eng-pan" d="M266 428 H774 L744 486 Q738 498 722 498 H318 Q302 498 296 486 Z"/>
        <path class="eng-pan-cut" d="M266 428 H774 L744 486 Q738 498 722 498 H318 Q302 498 296 486 Z"/>
        <path class="eng-oil" d="M296 468 Q300 480 318 480 H722 Q740 480 744 468 Z"/>
        <path class="eng-pickup" d="M420 496 V470 Q420 458 432 458 H486 V448"/>
        <rect class="eng-strainer" x="476" y="442" width="36" height="10" rx="4"/>
        <circle class="eng-drain" cx="330" cy="492" r="5"/>
      </g>

      <!-- ================= crankshaft ================= -->
      <g data-p="crank">
        <line class="eng-crankshaft" x1="236" y1="${G.crankY}" x2="806" y2="${G.crankY}"/>
        ${mains.map(x => `<circle class="eng-mainjournal" cx="${f1(x)}" cy="${G.crankY}" r="7"/>`).join('')}
        ${throws}
        <circle class="eng-crank-flange" cx="232" cy="${G.crankY}" r="11"/>
        <circle class="eng-crank-snout" cx="206" cy="${G.crankY}" r="6"/>
      </g>

      <!-- flywheel + clutch -->
      <g data-p="flywheel gearbox">
        <path class="eng-bellhousing" d="M878 336 Q918 358 918 398 Q918 430 878 452"/>
        <g id="engFly" transform="rotate(0 858 ${G.crankY})">
          <path class="eng-fly-teeth" d="${teethPath(858, G.crankY, 38, 46, 52)}"/>
          <circle class="eng-flywheel" cx="858" cy="${G.crankY}" r="38"/>
          <circle class="eng-flywheel-face" cx="858" cy="${G.crankY}" r="27"/>
          <circle class="eng-flywheel-in" cx="858" cy="${G.crankY}" r="12"/>
        </g>
        <path class="eng-clutch" d="M812 348 A38 38 0 0 1 826 414"/>
      </g>

      <!-- ================= timing drive ================= -->
      <g data-p="timing">
        <circle class="eng-sprocket" cx="196" cy="196" r="34"/>
        <path class="eng-sprocket-teeth" d="${teethPath(196, 196, 34, 40, 34)}"/>
        <circle class="eng-sprocket-in" cx="196" cy="196" r="24"/>
        <g id="engSprocket" transform="rotate(0 196 ${G.crankY})">
          <circle class="eng-sprocket" cx="196" cy="${G.crankY}" r="17"/>
          <path class="eng-sprocket-teeth" d="${teethPath(196, G.crankY, 17, 21, 17)}"/>
          <circle class="eng-sprocket-in" cx="196" cy="${G.crankY}" r="9"/>
        </g>
        <path class="eng-belt" d="M162 196 A34 34 0 0 1 230 196 L213 380 A17 17 0 0 1 179 380 Z"/>
        <circle class="eng-tensioner" cx="231" cy="290" r="10"/>
        <circle class="eng-tensioner-in" cx="231" cy="290" r="4"/>
      </g>
      <g data-p="waterpump">
        <circle class="eng-pump" cx="184" cy="292" r="13"/>
        <circle class="eng-pump-in" cx="184" cy="292" r="7"/>
        <path class="eng-pump-blades" d="${bladesPath(184, 292, 3, 12, 6, 0)}"/>
        <path class="eng-pump-body" d="M184 279 L196 236 L232 236 L232 246 L200 246 L188 282 Z"/>
      </g>

      <!-- ================= cylinders ================= -->
      ${camShaftIn}
      ${camShaftEx}
      ${banks}

      <!-- ================= cooling ================= -->
      <g data-p="radiator">
        <rect class="eng-radiator" x="38" y="196" width="46" height="136" rx="8"/>
        ${[0, 1, 2, 3, 4, 5].map(k => `<line class="eng-radiator-line" x1="46" y1="${208 + k * 20}" x2="76" y2="${208 + k * 20}"/>`).join('')}
        <rect class="eng-radiator-tank" x="38" y="196" width="46" height="14" rx="7"/>
        <rect class="eng-radiator-tank" x="38" y="318" width="46" height="14" rx="7"/>
        <g id="engFan" transform="rotate(0 118 264)">
          <circle class="eng-fan-hub" cx="118" cy="264" r="9"/>
          <path class="eng-fan-blades" d="${bladesPath(118, 264, 8, 26, 7, 0)}"/>
        </g>
        <circle class="eng-fan-ring" cx="118" cy="264" r="28"/>
      </g>
      <path class="eng-hose" d="M84 210 Q150 200 234 234"/>
      <path class="eng-hose" d="M84 322 Q130 342 172 306"/>
      <rect class="eng-thermostat" x="226" y="222" width="22" height="20" rx="5"/>
      <circle class="eng-thermostat-in" cx="237" cy="232" r="6"/>

      <!-- ================= electronics ================= -->
      <g data-p="ecu">
        <rect class="eng-ecu" x="30" y="390" width="92" height="58" rx="8"/>
        <line class="eng-ecu-line" x1="44" y1="404" x2="108" y2="404"/>
        <line class="eng-ecu-line" x1="44" y1="418" x2="108" y2="418"/>
        <line class="eng-ecu-line" x1="44" y1="432" x2="108" y2="432"/>
        <circle class="eng-ecu-led" cx="40" cy="398" r="2.6"/>
        <rect class="eng-ecu-plug" x="104" y="404" width="12" height="28" rx="3"/>
      </g>
      <g data-p="battery">
        <rect class="eng-battery" x="132" y="392" width="76" height="56" rx="6"/>
        <rect class="eng-battery-post" x="146" y="384" width="12" height="9" rx="2"/>
        <rect class="eng-battery-post" x="180" y="384" width="12" height="9" rx="2"/>
        <text class="eng-volt" x="170" y="426" text-anchor="middle">12V</text>
      </g>
      <path class="eng-harness" d="M122 418 H132"/>
      <path class="eng-harness" d="M122 432 Q150 470 214 452"/>
      <path class="eng-harness" d="M208 396 Q260 300 250 240"/>
      <g data-p="sensors">
        <circle class="eng-sensor" cx="220" cy="380" r="5"/>
        <circle class="eng-sensor" cx="196" cy="154" r="5"/>
        <circle class="eng-sensor" cx="782" cy="107" r="5"/>
        <circle class="eng-sensor" cx="908" cy="300" r="5"/>
        <path class="eng-sensor-lead" d="M220 380 L214 366"/>
        <path class="eng-sensor-lead" d="M196 154 L196 146"/>
      </g>

      <!-- ================= labels ================= -->
      <text class="eng-tag" x="101" y="58" text-anchor="middle" data-i18n="eng.part.airfilter"></text>
      <text class="eng-tag" x="500" y="84" text-anchor="middle" data-i18n="eng.part.intake"></text>
      <text class="eng-tag" x="913" y="112" text-anchor="middle" data-i18n="eng.part.intercooler"></text>
      <text class="eng-tag" x="962" y="292" text-anchor="middle" data-i18n="eng.part.turbo"></text>
      <text class="eng-tag" x="61" y="184" text-anchor="middle" data-i18n="eng.part.radiator"></text>
      <text class="eng-tag" x="118" y="346" text-anchor="middle" data-i18n="eng.part.timing"></text>
      <line class="eng-leader" x1="120" y1="352" x2="166" y2="336"/>
      <text class="eng-tag" x="318" y="150" text-anchor="middle" data-i18n="eng.cam"></text>
      <line class="eng-leader" x1="318" y1="156" x2="304" y2="182"/>
      <text class="eng-tag" x="850" y="204" text-anchor="middle" data-i18n="eng.valves"></text>
      <line class="eng-leader" x1="850" y1="210" x2="782" y2="238"/>
      <text class="eng-tag" x="860" y="92" text-anchor="middle" data-i18n="eng.part.sensors"></text>
      <line class="eng-leader" x1="848" y1="96" x2="790" y2="102"/>
      <text class="eng-tag" x="948" y="398" text-anchor="middle" data-i18n="eng.part.gearbox"></text>
      <line class="eng-leader" x1="936" y1="400" x2="916" y2="400"/>
      <text class="eng-tag" x="74" y="478" text-anchor="middle" data-i18n="eng.part.ecu"></text>
      <text class="eng-tag" x="170" y="478" text-anchor="middle" data-i18n="eng.part.battery"></text>
      <text class="eng-tag" x="510" y="512" text-anchor="middle" data-i18n="eng.part.oilpan"></text>
      <text class="eng-tag" x="858" y="446" text-anchor="middle" data-i18n="eng.part.flywheel"></text>
      <text class="eng-tag" x="952" y="498" text-anchor="middle" data-i18n="eng.part.muffler"></text>
    </svg>`;
  }

  global.BFEngineArt = {
    G, svg, kin, crankOffsets, cylXs, bankAngle, valveLift, fireGlow,
  };
})(typeof window !== 'undefined' ? window : globalThis);
