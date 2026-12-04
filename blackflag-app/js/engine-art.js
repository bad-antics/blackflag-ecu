/* ============================================================
   Engine cutaway artwork — realistic four-stroke cross-section
   ------------------------------------------------------------
   Pure SVG builder plus a small paint() that moves the parts.
   The calculator page owns the state and drives it.

   Realism model
     • 720° four-stroke cycle per cylinder, firing-order aware
     • slider-crank piston kinematics, rod angle, crank throws
     • valve events with overlap (10° BTDC … 40° ABDC)
     • one combustion event per cycle, spark ~13° BTDC
     • intake / exhaust / coolant / oil flow animations
     • inactive subsystems are flagged so the UI can dim them

   Public API
     BFEngineArt.svg(layout, cyl)              -> SVG string
     BFEngineArt.paint(crank, layout, n, env)  -> update the DOM
     BFEngineArt.activity(env)                 -> { active, idle }
     BFEngineArt.parts                         -> all part keys
     BFEngineArt.offsets(n)                    -> per-cyl cycle offset
     BFEngineArt.cylXs(layout, n)              -> cylinder centres
   ============================================================ */
(function (global) {
  'use strict';

  const RAD = Math.PI / 180;

  /* ---------- geometry, in SVG user units ---------- */
  const G = {
    W: 1000, H: 560,
    crankY: 402,
    r: 30,                 // crank throw → 60u stroke
    rod: 102,              // connecting rod centre to centre
    deck: 252,
    headTop: 188,
    coverTop: 160,
    camY: 198,
    boreBot: 360,
    chamberY: 246,
    pistonH: 30,
    valveLift: 8.6,
    inCenter: 105, inDur: 232,   // peak intake lift / duration
    exCenter: 615, exDur: 232,   // peak exhaust lift / duration
    sparkAt: 347,                 // 13° BTDC of the power stroke
    springTop: 214,
  };
  G.pinTdc = G.crankY - G.r - G.rod;              // 270
  G.pistonTop = G.pinTdc - G.pistonH / 2;         // 255

  /* ---------- firing order (1-based cylinder numbers) ---------- */
  const FIRE = {
    1: [1],
    2: [1, 2],
    3: [1, 2, 3],
    4: [1, 3, 4, 2],
    5: [1, 2, 4, 5, 3],
    6: [1, 5, 3, 6, 2, 4],
    7: [1, 3, 5, 7, 2, 4, 6],
    8: [1, 8, 4, 3, 6, 5, 7, 2],
    9: [1, 9, 5, 3, 7, 2, 8, 4, 6],
    10: [1, 10, 9, 4, 3, 6, 5, 8, 7, 2],
    11: [1, 9, 5, 11, 3, 7, 2, 10, 6, 4, 8],
    12: [1, 12, 5, 8, 3, 10, 6, 7, 2, 11, 4, 9],
  };

  const PARTS = [
    'block', 'head', 'camcover', 'camshaft', 'valves', 'piston', 'rod', 'crank',
    'oilpan', 'oilpump', 'timing', 'flywheel', 'gearbox',
    'intake', 'throttle', 'fuelrail', 'injector', 'coil',
    'exhaust', 'turbo', 'wastegate', 'intercooler', 'airfilter',
    'radiator', 'fan', 'waterpump', 'thermostat',
    'cat', 'muffler', 'ecu', 'battery', 'sensors',
  ];

  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const mod = (v, m) => ((v % m) + m) % m;
  const f1 = v => (+v).toFixed(1);
  const f2 = v => (+v).toFixed(2);

  /* ---------- cycle geometry ---------- */

  function offsets(n) {
    const order = FIRE[n] || FIRE[4];
    const step = 720 / n;
    const out = new Array(n).fill(0);
    order.forEach((cyl, k) => { if (cyl - 1 < n) out[cyl - 1] = k * step; });
    return out;
  }

  function cylXs(layout, n) {
    const mid = 520;
    const span = Math.min(440, 118 * (n - 1));
    if (layout === 'v') {
      const pairs = Math.ceil(n / 2);
      const pspan = Math.min(440, 118 * (pairs - 1));
      const px = pairs <= 1 ? [mid] : Array.from({ length: pairs }, (_, j) => mid - pspan / 2 + j * pspan / (pairs - 1));
      return Array.from({ length: n }, (_, i) => px[Math.floor(i / 2)] + (i % 2 ? 8 : -8));
    }
    if (n <= 1) return [mid];
    return Array.from({ length: n }, (_, i) => mid - span / 2 + i * span / (n - 1));
  }

  function bankAngle(layout, n, i) {
    if (layout !== 'v' || n < 2) return 0;
    const pairs = Math.ceil(n / 2);
    const phi = pairs <= 2 ? 22 : pairs === 3 ? 20 : pairs === 4 ? 16 : pairs === 5 ? 12 : 10;
    return i % 2 ? phi : -phi;
  }

  function liftAt(A, center, dur) {
    let d = ((A - center + 720 + 360) % 720) - 360;
    if (Math.abs(d) > dur / 2) return 0;
    return Math.pow(Math.cos(Math.PI * d / dur), 0.85);
  }

  function flameAt(A) {
    if (A < 350 || A > 500) return 0;
    if (A < 372) return (A - 350) / 22;
    return Math.max(0, 1 - (A - 372) / 118);
  }

  function sparkAt(A) {
    return A > 341 && A < 354 ? 1 : 0;
  }

  function sprayAt(A) {
    return A < 175 ? Math.sin(Math.PI * A / 180) : 0;
  }

  function strokeIndex(A) {
    return Math.floor(mod(A, 720) / 180); // 0 intake 1 compression 2 power 3 exhaust
  }

  /* ---------- small builders ---------- */

  function springPath(cx, y0, y1, r, coils) {
    const h = (y1 - y0) / coils;
    let d = `M ${f1(cx - r)} ${f1(y0)}`;
    for (let i = 0; i < coils; i++) {
      d += ` q ${r} ${f1(h / 2)} ${f1(2 * r)} 0`;
      d += ` q ${-r} ${f1(h / 2)} ${f1(-2 * r)} 0`;
    }
    return d;
  }

  function teethPath(cx, cy, r0, r1, count) {
    let d = '';
    for (let k = 0; k < count; k++) {
      const a = (k * 360 / count) * RAD;
      const c = Math.cos(a), s = Math.sin(a);
      d += `M ${f1(cx + c * r0)} ${f1(cy + s * r0)} L ${f1(cx + c * r1)} ${f1(cy + s * r1)} `;
    }
    return d;
  }

  function bladesPath(cx, cy, r0, r1, count, phase) {
    let d = '';
    for (let k = 0; k < count; k++) {
      const a = (k * 360 / count + (phase || 0)) * RAD;
      const c = Math.cos(a), s = Math.sin(a);
      const b = a + 0.55;
      d += `M ${f1(cx + c * r0)} ${f1(cy + s * r0)} L ${f1(cx + Math.cos(b) * r1)} ${f1(cy + Math.sin(b) * r1)} `;
    }
    return d;
  }

  function honing(x, inner) {
    let d = '';
    const n = 4;
    for (let k = 1; k <= n; k++) {
      const hx = x - inner / 2 + (inner * k / (n + 1));
      d += `M ${f1(hx)} ${G.deck + 4} V ${G.boreBot - 6} `;
    }
    return d;
  }


  /* ---------- per-cylinder markup ---------- */

  function pistonMarkup(i, x, pw, dy) {
    const top = G.pistonTop, bot = top + G.pistonH;
    const l = x - pw / 2, r = x + pw / 2;
    const pin = G.pinTdc;
    return `<g class="eng-piston-g" data-p="piston" id="engPiston${i}" transform="translate(0 ${f2(dy)})">
      <path class="eng-piston" d="M${f1(l)} ${f1(top + 3)} L${f1(r)} ${f1(top + 3)} L${f1(r)} ${f1(bot - 5)} Q${f1(r)} ${f1(bot)} ${f1(r - 5)} ${f1(bot)} L${f1(l + 5)} ${f1(bot)} Q${f1(l)} ${f1(bot)} ${f1(l)} ${f1(bot - 5)} Z"/>
      <path class="eng-piston-crown" d="M${f1(l)} ${f1(top + 3)} Q${f1(x)} ${f1(top - 2)} ${f1(r)} ${f1(top + 3)} L${f1(r)} ${f1(top + 9)} Q${f1(x)} ${f1(top + 4)} ${f1(l)} ${f1(top + 9)} Z"/>
      <path class="eng-ring" d="M${f1(l + 1.5)} ${f1(top + 11)} H${f1(r - 1.5)}"/>
      <path class="eng-ring" d="M${f1(l + 1.5)} ${f1(top + 15)} H${f1(r - 1.5)}"/>
      <path class="eng-ring" d="M${f1(l + 1.5)} ${f1(top + 20)} H${f1(r - 1.5)}"/>
      <path class="eng-skirt" d="M${f1(l + 1)} ${f1(bot - 8)} L${f1(l + 4)} ${f1(bot)} M${f1(r - 1)} ${f1(bot - 8)} L${f1(r - 4)} ${f1(bot)}"/>
      <circle class="eng-pin" cx="${f1(x)}" cy="${f1(pin)}" r="${f1(Math.max(2.2, pw * 0.17))}"/>
    </g>`;
  }

  function rodMarkup(i, jx, jy, phi) {
    const L = G.rod;
    return `<g class="eng-rod-g" data-p="rod" id="engRod${i}" transform="translate(${f2(jx)} ${f2(jy)}) rotate(${f2(phi / RAD)})">
      <path class="eng-rod" d="M-8.6 -5 L-4.4 -${f1(L - 9)} L4.4 -${f1(L - 9)} L8.6 -5 Z"/>
      <path class="eng-rod-web" d="M-2.2 -12 L-1.5 -${f1(L - 12)} L1.5 -${f1(L - 12)} L2.2 -12 Z"/>
      <circle class="eng-bigend" cx="0" cy="0" r="10.6"/>
      <circle class="eng-bigend-in" cx="0" cy="0" r="5.9"/>
      <path class="eng-capline" d="M-8.8 -2.8 L8.8 2.8"/>
      <circle class="eng-rodbolt" cx="-7.2" cy="-2.4" r="2.1"/>
      <circle class="eng-rodbolt" cx="7.2" cy="2.4" r="2.1"/>
      <circle class="eng-smallend" cx="0" cy="-${L}" r="7.2"/>
      <circle class="eng-smallend-in" cx="0" cy="-${L}" r="3.6"/>
    </g>`;
  }

  function throwMarkup(i, x, ang) {
    const y = G.crankY, r = G.r;
    return `<g class="eng-throw-g" id="engThrow${i}" data-x="${f1(x)}" data-y="${y}" transform="rotate(${f2(ang)} ${f1(x)} ${y})">
      <path class="eng-cw" d="M${f1(x - 16)} ${y + 5} Q${f1(x - 18)} ${y + 29} ${f1(x)} ${y + 33} Q${f1(x + 18)} ${y + 29} ${f1(x + 16)} ${y + 5} Z"/>
      <path class="eng-web" d="M${f1(x - 10)} ${y + 3} L${f1(x - 8)} ${y - r + 3} L${f1(x + 8)} ${y - r + 3} L${f1(x + 10)} ${y + 3} Z"/>
      <circle class="eng-journal" cx="${f1(x)}" cy="${y - r}" r="9.4"/>
      <circle class="eng-journal-in" cx="${f1(x)}" cy="${y - r}" r="4.4"/>
      <circle class="eng-oilhole" cx="${f1(x)}" cy="${y - r - 4.5}" r="1.3"/>
    </g>`;
  }

  function valveMarkup(id, stem, seatX, lift, side) {
    const sy = 247;
    return `<g class="eng-valve-g ${side}" id="${id}" transform="translate(0 ${f2(lift)})">
      <path class="eng-valve-head ${side}" d="M${f1(seatX - 5.4)} ${f1(sy + 1.5)} L${f1(seatX - 2.7)} ${f1(sy - 5)} L${f1(seatX + 2.7)} ${f1(sy - 5)} L${f1(seatX + 5.4)} ${f1(sy + 1.5)} Z"/>
      <line class="eng-valve-stem" x1="${f1(seatX)}" y1="${f1(sy - 4)}" x2="${f1(stem)}" y2="214"/>
      <path class="eng-retainer" d="M${f1(stem - 4.4)} 215 L${f1(stem - 2.2)} 209 H${f1(stem + 2.2)} L${f1(stem + 4.4)} 215 Z"/>
      <rect class="eng-bucket" x="${f1(stem - 5.4)}" y="201" width="10.8" height="10" rx="1.6"/>
    </g>`;
  }

  function camMarkup(id, stem, camR, rotDeg) {
    return `<g class="eng-cam-g" id="${id}" data-cx="${f1(stem)}" data-cy="${G.camY}" transform="rotate(${f2(rotDeg)} ${f1(stem)} ${G.camY})">
      <circle class="eng-cam" cx="${f1(stem)}" cy="${G.camY}" r="${f1(camR)}"/>
      <ellipse class="eng-lobe" cx="${f1(stem)}" cy="${f1(G.camY - camR * 0.9)}" rx="${f1(camR * 0.54)}" ry="${f1(camR * 0.96)}"/>
      <circle class="eng-cam-bolt" cx="${f1(stem)}" cy="${G.camY}" r="1.5"/>
    </g>`;
  }

  /* one cylinder bank: bore, piston, rod, head, valvetrain, cover */
  function bankMarkup(i, x, bw, inner, alpha, A) {
    const hw = bw / 2 + 7;
    const seatIn = x - Math.max(5, Math.min(15, inner * 0.32));
    const seatEx = x + Math.max(5, Math.min(15, inner * 0.32));
    const camR = Math.max(5, Math.min(9.5, inner * 0.22));
    const pw = Math.max(10, inner - 3);
    const th = mod(A, 360) * RAD;
    const s = Math.sin(th), c = Math.cos(th);
    const jx = x + G.r * s, jy = G.crankY - G.r * c;
    const pinY = G.crankY - (G.r * c + Math.sqrt(Math.max(1, G.rod * G.rod - G.r * G.r * s * s)));
    const dy = pinY - G.pinTdc;
    const phi = Math.atan2(x - jx, jy - pinY);
    const liftIn = liftAt(A, G.inCenter, G.inDur) * G.valveLift;
    const liftEx = liftAt(A, G.exCenter, G.exDur) * G.valveLift;
    const rot = alpha ? ` transform="rotate(${f1(alpha)} ${f1(x)} ${G.crankY})"` : '';

    const chamber = `M${f1(seatIn)} ${G.deck} L${f1(x)} ${G.chamberY} L${f1(seatEx)} ${G.deck} Z`;
    const headShape = `M${f1(x - hw)} ${G.deck} V${G.headTop + 9} Q${f1(x - hw)} ${G.headTop} ${f1(x - hw + 9)} ${G.headTop} H${f1(x + hw - 9)} Q${f1(x + hw)} ${G.headTop} ${f1(x + hw)} ${G.headTop + 9} V${G.deck} Z`;

    return `<g class="eng-bank"${rot}>
      <!-- water jacket + bore -->
      <g data-p="block">
        <rect class="eng-jacket" x="${f1(x - hw + 2)}" y="${G.deck + 8}" width="${f1(bw * 0.19)}" height="${G.boreBot - G.deck - 20}" rx="4"/>
        <rect class="eng-jacket" x="${f1(x + hw - 2 - bw * 0.19)}" y="${G.deck + 8}" width="${f1(bw * 0.19)}" height="${G.boreBot - G.deck - 20}" rx="4"/>
        <rect class="eng-bore" x="${f1(x - inner / 2)}" y="${G.deck}" width="${f1(inner)}" height="${G.boreBot - G.deck}" rx="3"/>
        <path class="eng-hone" d="${honing(x, inner)}"/>
        <line class="eng-borewall" x1="${f1(x - inner / 2 + 1.5)}" y1="${G.deck + 2}" x2="${f1(x - inner / 2 + 1.5)}" y2="${G.boreBot - 4}"/>
        <line class="eng-borewall" x1="${f1(x + inner / 2 - 1.5)}" y1="${G.deck + 2}" x2="${f1(x + inner / 2 - 1.5)}" y2="${G.boreBot - 4}"/>
      </g>

      ${pistonMarkup(i, x, pw, dy)}
      ${rodMarkup(i, jx, jy, phi)}

      <!-- cylinder head -->
      <g data-p="head">
        <path class="eng-head" d="${headShape}"/>
        <path class="eng-head-cut" d="${headShape}"/>
        <path class="eng-gasket" d="M${f1(x - hw - 5)} ${G.deck - 1} H${f1(x + hw + 5)}"/>
        <path class="eng-chamber" d="${chamber}"/>
        <path class="eng-port in" d="M${f1(x - hw + 1)} 218 Q${f1(x - inner * 0.52)} 232 ${f1(seatIn)} 245"/>
        <path class="eng-port ex" d="M${f1(seatEx)} 245 Q${f1(x + inner * 0.5)} 236 ${f1(x + hw - 1)} 222"/>
        <circle class="eng-valve-seat-dot in" cx="${f1(seatIn)}" cy="${G.deck + 1}" r="1.4"/>
        <circle class="eng-valve-seat-dot ex" cx="${f1(seatEx)}" cy="${G.deck + 1}" r="1.4"/>
        <circle class="eng-headbolt" cx="${f1(x - hw + 2)}" cy="${G.deck - 3}" r="3.2"/>
        <circle class="eng-headbolt" cx="${f1(x + hw - 2)}" cy="${G.deck - 3}" r="3.2"/>
      </g>

      <!-- valvetrain -->
      <g data-p="valves">
        <g class="eng-spring-g" id="engSpringIn${i}"><path class="eng-spring" d="${springPath(seatIn, G.springTop, 242, 3, 5)}"/></g>
        <g class="eng-spring-g" id="engSpringEx${i}"><path class="eng-spring" d="${springPath(seatEx, G.springTop, 242, 3, 5)}"/></g>
        <path class="eng-valve-seat in" d="M${f1(seatIn - 6)} 249 H${f1(seatIn + 6)}"/>
        <path class="eng-valve-seat ex" d="M${f1(seatEx - 6)} 249 H${f1(seatEx + 6)}"/>
        ${valveMarkup('engValveIn' + i, seatIn, seatIn, liftIn, 'in')}
        ${valveMarkup('engValveEx' + i, seatEx, seatEx, liftEx, 'ex')}
      </g>
      <g data-p="camshaft">
        <line class="eng-camshaft" x1="${f1(x - hw + 1)}" y1="${G.camY}" x2="${f1(x + hw - 1)}" y2="${G.camY}"/>
        ${camMarkup('engCamIn' + i, seatIn, camR, 180 + (A - G.inCenter) / 2)}
        ${camMarkup('engCamEx' + i, seatEx, camR, 180 + (A - G.exCenter) / 2)}
      </g>

      <!-- combustion flash + spark + spray -->
      <ellipse class="eng-flame" id="engFlame${i}" cx="${f1(x)}" cy="${G.chamberY + 3}" rx="${f1(inner * 0.54)}" ry="${f1(Math.max(5, inner * 0.16))}" opacity="${f2(flameAt(A))}"/>
      <circle class="eng-flame-glow" id="engFlameGlow${i}" cx="${f1(x)}" cy="${G.chamberY + 2}" r="${f1(inner * 0.62)}" opacity="${f2(flameAt(A) * 0.8)}"/>
      <path class="eng-spark" id="engSpark${i}" d="M${f1(x)} 236 l-3 5 h4 l-2 5" opacity="${f2(sparkAt(A))}"/>
      <path class="eng-spray" id="engSpray${i}" d="M${f1(x - 21)} 160 L${f1(x - 12)} 183 M${f1(x - 19)} 161 L${f1(x - 8)} 180 M${f1(x - 23)} 161 L${f1(x - 15)} 184" opacity="${f2(sprayAt(A) * 0.9)}"/>

      <!-- spark plug + coil -->
      <g data-p="coil">
        <path class="eng-plugwire" d="M${f1(x)} 136 Q${f1(x + 3)} 150 ${f1(x)} 160"/>
        <rect class="eng-plug" x="${f1(x - 3.2)}" y="160" width="6.4" height="78" rx="1.5"/>
        <path class="eng-plug-hex" d="M${f1(x - 5.2)} 226 H${f1(x + 5.2)} V234 H${f1(x - 5.2)} Z"/>
        <path class="eng-plug-tip" d="M${f1(x)} 238 V245"/>
        <rect class="eng-coil" x="${f1(x - 8.5)}" y="118" width="17" height="22" rx="3"/>
        <rect class="eng-coil-top" x="${f1(x - 4.6)}" y="114" width="9.2" height="5" rx="2"/>
      </g>

      <!-- port injector + intake runner -->
      <g data-p="injector">
        <rect class="eng-injector" x="${f1(x - 25)}" y="140" width="6.5" height="16" rx="2"/>
        <path class="eng-injector-tip" d="M${f1(x - 21.7)} 156 V161"/>
        <path class="eng-injector-clip" d="M${f1(x - 26)} 144 h7"/>
      </g>
      <g data-p="intake">
        <path class="eng-runner" d="M${f1(x - 17)} 108 C${f1(x - 17)} 150 ${f1(x - hw - 3)} 176 ${f1(x - hw + 1)} 221"/>
        <path class="eng-runner-core eng-flow eng-flow-air" id="engRunnerFlow${i}" d="M${f1(x - 17)} 112 C${f1(x - 17)} 150 ${f1(x - hw - 1)} 178 ${f1(x - hw + 3)} 216"/>
      </g>
      <g data-p="exhaust">
        <path class="eng-header-branch" d="M${f1(x + hw - 2)} 226 V270"/>
        <path class="eng-header-core eng-flow eng-flow-ex" id="engBranchFlow${i}" d="M${f1(x + hw - 2)} 230 V266"/>
      </g>

      <!-- cam cover -->
      <g data-p="camcover">
        <path class="eng-cover" d="M${f1(x - hw - 2)} ${G.headTop} V${G.coverTop + 8} Q${f1(x - hw - 2)} ${G.coverTop} ${f1(x - hw + 7)} ${G.coverTop} H${f1(x + hw - 7)} Q${f1(x + hw + 2)} ${G.coverTop} ${f1(x + hw + 2)} ${G.coverTop + 8} V${G.headTop} Z"/>
        <path class="eng-cover-line" d="M${f1(x - hw - 2)} ${G.headTop + 4} H${f1(x + hw + 2)}"/>
        <path class="eng-cover-bolt" d="M${f1(x - hw + 4)} ${G.headTop + 2} v4 M${f1(x + hw - 4)} ${G.headTop + 2} v4"/>
      </g>
      <circle class="eng-stroke s${strokeIndex(A)}" id="engStroke${i}" cx="${f1(x)}" cy="176" r="3.1"/>
    </g>`;
  }


  /* ---------- main builder ---------- */

  function svg(layout, cyl) {
    const n = clamp(Math.round(cyl || 4), 1, 12);
    const isV = layout === 'v';
    const xs = cylXs(layout, n);
    const pairs = isV ? Math.ceil(n / 2) : n;
    const span = Math.abs(xs[xs.length - 1] - xs[0]);
    const spacing = pairs > 1 ? span / (isV ? pairs - 1 : n - 1) : 440;
    const bw = clamp(spacing * (isV ? 0.55 : 0.8), 24, isV ? 46 : 64);
    const inner = Math.max(14, bw - 13);
    const x0 = xs[0], x1 = xs[xs.length - 1];
    const plenumL = x0 - 46, plenumR = x1 + 46;
    const thrX = plenumR + 2, thrW = 38, thrCx = thrX + thrW / 2;
    const offs = offsets(n);
    const A0 = i => mod(-offs[i], 720);
    const headerY = isV ? 276 : 270;
    const deckFlat = isV ? 260 : G.deck;

    const banks = xs.map((x, i) => {
      const alpha = bankAngle(layout, n, i);
      return bankMarkup(i, x, bw, inner, alpha, A0(i));
    }).join('');

    const mains = [236];
    if (isV) {
      const pc = Math.ceil(n / 2);
      const pspan = Math.min(440, 118 * (pc - 1));
      for (let j = 0; j < pc; j++) mains.push(pc <= 1 ? 520 : 520 - pspan / 2 + j * pspan / (pc - 1));
    } else {
      xs.forEach(x => mains.push(x));
    }
    mains.push(804);

    const bulkheads = mains.map(x => `
      <path class="eng-bulkhead" d="M${f1(x - 11)} ${deckFlat + 2} H${f1(x + 11)} V${G.crankY + 26} H${f1(x + 16)} V${G.crankY + 42} H${f1(x - 16)} V${G.crankY + 26} H${f1(x - 11)} Z"/>
      <circle class="eng-mainbearing" cx="${f1(x)}" cy="${G.crankY}" r="11"/>
      <circle class="eng-mainbearing-in" cx="${f1(x)}" cy="${G.crankY}" r="6.5"/>`).join('');

    const throws = xs.map((x, i) => throwMarkup(i, x, A0(i) + bankAngle(layout, n, i))).join('');

    const wedges = isV ? xs.map((x, i) => {
      const a = bankAngle(layout, n, i);
      if (!a) return '';
      const p1 = rotPt(x - inner / 2, G.deck, x, G.crankY, a);
      const p2 = rotPt(x + inner / 2, G.deck, x, G.crankY, a);
      return `<path class="eng-wedge" d="M${f1(p1[0])} ${f1(p1[1])} L${f1(p2[0])} ${f1(p2[1])} L${f1(p2[0])} ${deckFlat + 6} L${f1(p1[0])} ${deckFlat + 6} Z"/>`;
    }).join('') : '';

    const defs = `<defs>
      <linearGradient id="engAlu" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" style="stop-color:var(--card-hi)"/>
        <stop offset=".22" style="stop-color:var(--card-hi)"/>
        <stop offset=".64" style="stop-color:var(--bg3)"/>
        <stop offset="1" style="stop-color:var(--bg2)"/>
      </linearGradient>
      <linearGradient id="engHead" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" style="stop-color:var(--bg2)"/>
        <stop offset=".42" style="stop-color:var(--bg3)"/>
        <stop offset=".86" style="stop-color:var(--card-hi)"/>
        <stop offset="1" style="stop-color:#ffffff;stop-opacity:.13"/>
      </linearGradient>
      <linearGradient id="engSteel" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" style="stop-color:var(--bg2)"/>
        <stop offset=".2" style="stop-color:var(--text3)"/>
        <stop offset=".38" style="stop-color:#ffffff;stop-opacity:.5"/>
        <stop offset=".54" style="stop-color:var(--text2)"/>
        <stop offset=".78" style="stop-color:var(--bg3)"/>
        <stop offset="1" style="stop-color:var(--bg2)"/>
      </linearGradient>
      <linearGradient id="engChrome" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" style="stop-color:var(--bg3)"/>
        <stop offset=".16" style="stop-color:var(--text3)"/>
        <stop offset=".34" style="stop-color:#ffffff;stop-opacity:.88"/>
        <stop offset=".5" style="stop-color:var(--text2)"/>
        <stop offset=".72" style="stop-color:var(--text3)"/>
        <stop offset="1" style="stop-color:var(--bg2)"/>
      </linearGradient>
      <linearGradient id="engBore" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" style="stop-color:#2b3745"/>
        <stop offset="1" style="stop-color:#0d131a"/>
      </linearGradient>
      <linearGradient id="engCoverG" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" style="stop-color:#ffffff;stop-opacity:.16"/>
        <stop offset="1" style="stop-color:var(--accent);stop-opacity:.07"/>
      </linearGradient>
      <linearGradient id="engPipeG" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" style="stop-color:#ffffff;stop-opacity:.2"/>
        <stop offset=".22" style="stop-color:var(--card-hi)"/>
        <stop offset=".7" style="stop-color:var(--bg3)"/>
        <stop offset="1" style="stop-color:var(--bg2)"/>
      </linearGradient>
      <linearGradient id="engVoidG" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" style="stop-color:#1b2632;stop-opacity:.25"/>
        <stop offset=".45" style="stop-color:#16202b;stop-opacity:.8"/>
        <stop offset="1" style="stop-color:#0d131a;stop-opacity:.95"/>
      </linearGradient>
      <radialGradient id="engFlameG" cx="50%" cy="55%" r="55%">
        <stop offset="0" style="stop-color:#fff6d0"/>
        <stop offset=".3" style="stop-color:var(--yellow)"/>
        <stop offset=".62" style="stop-color:var(--red);stop-opacity:.7"/>
        <stop offset="1" style="stop-color:var(--red);stop-opacity:0"/>
      </radialGradient>
      <radialGradient id="engFlameGlowG" cx="50%" cy="50%" r="50%">
        <stop offset="0" style="stop-color:var(--yellow);stop-opacity:.5"/>
        <stop offset="1" style="stop-color:var(--yellow);stop-opacity:0"/>
      </radialGradient>
      <radialGradient id="engGlow" cx="50%" cy="18%" r="80%">
        <stop offset="0" style="stop-color:var(--accent);stop-opacity:.10"/>
        <stop offset="1" style="stop-color:var(--accent);stop-opacity:0"/>
      </radialGradient>
      <radialGradient id="engHeatG" cx="50%" cy="50%" r="50%">
        <stop offset="0" style="stop-color:var(--red);stop-opacity:.8"/>
        <stop offset="1" style="stop-color:var(--red);stop-opacity:0"/>
      </radialGradient>
      <linearGradient id="engCast" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" style="stop-color:var(--text3);stop-opacity:.9"/>
        <stop offset="1" style="stop-color:var(--bg3)"/>
      </linearGradient>
      <pattern id="engHatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <line x1="0" y1="0" x2="0" y2="7" stroke="var(--text3)" stroke-width="1.1" opacity=".38"/>
      </pattern>
      <filter id="engDrop" x="-40%" y="-40%" width="180%" height="180%">
        <feDropShadow dx="0" dy="3" stdDeviation="3.2" flood-color="#000" flood-opacity=".42"/>
      </filter>
    </defs>`;

    return `<svg class="engine-svg" viewBox="0 0 1000 560" role="img" aria-label="Engine cutaway">
      ${defs}
      <rect x="0" y="0" width="1000" height="560" fill="url(#engGlow)"/>
      <ellipse class="eng-floor" cx="520" cy="548" rx="350" ry="12"/>

      <!-- ================= air intake ================= -->
      <g data-p="airfilter">
        <rect class="eng-airfilter" x="40" y="64" width="124" height="50" rx="10"/>
        ${[0, 1, 2, 3, 4, 5, 6].map(k => `<line class="eng-airfilter-line" x1="${54 + k * 16}" y1="74" x2="${54 + k * 16}" y2="104"/>`).join('')}
        <rect class="eng-airfilter-lid" x="44" y="58" width="116" height="8" rx="4"/>
        <circle class="eng-airfilter-bolt" cx="52" cy="62" r="1.8"/>
        <circle class="eng-airfilter-bolt" cx="152" cy="62" r="1.8"/>
      </g>

      <!-- forced-induction plumbing (dimmed / hidden for NA) -->
      <g class="eng-fi" data-p="intake">
        <path class="eng-chargepipe" d="M164 70 V42 Q164 34 172 34 H982 Q992 34 992 44 V188 Q992 196 984 196 H918"/>
        <path class="eng-chargepipe" d="M900 166 V156"/>
        <path class="eng-chargepipe" d="M846 136 H838 Q828 136 828 124 V104 Q828 92 816 92 H${f1(thrX + thrW)}"/>
      </g>
      <!-- naturally-aspirated intake -->
      <path class="eng-chargepipe eng-na-only" data-p="intake" d="M100 64 V56 Q100 50 108 50 H${f1(thrCx - 8)} Q${f1(thrCx)} 50 ${f1(thrCx)} 58 V84"/>

      <g data-p="throttle">
        <rect class="eng-throttle" x="${f1(thrX)}" y="84" width="${thrW}" height="30" rx="8"/>
        <circle class="eng-throttle-disc" cx="${f1(thrCx)}" cy="99" r="9"/>
        <g id="engThrottlePlate" transform="rotate(16 ${f1(thrCx)} 99)">
          <line class="eng-throttle-plate" x1="${f1(thrCx - 8)}" y1="99" x2="${f1(thrCx + 8)}" y2="99"/>
        </g>
        <rect class="eng-throttle-clamp" x="${f1(thrX + 4)}" y="80" width="5" height="38" rx="2"/>
        <circle class="eng-throttle-motor" cx="${f1(thrX + 10)}" cy="118" r="4.5"/>
      </g>

      <g data-p="intake">
        <rect class="eng-plenum" x="${f1(plenumL)}" y="78" width="${f1(plenumR - plenumL)}" height="30" rx="15"/>
        <path class="eng-plenum-line" d="M${f1(plenumL + 12)} 84 H${f1(plenumR - 12)}"/>
        <circle class="eng-map-sensor" cx="${f1(plenumL + 62)}" cy="78" r="4" data-p="sensors"/>
        <path class="eng-map-lead" d="M${f1(plenumL + 62)} 74 V64 H${f1(plenumL + 92)}"/>
      </g>

      <g data-p="fuelrail">
        <rect class="eng-rail" x="${f1(x0 - 40)}" y="146" width="${f1(x1 - x0 + 80)}" height="7" rx="3.5"/>
        <path class="eng-railfeed" d="M${f1(x0 - 40)} 149 H${f1(x0 - 60)} V198"/>
        <circle class="eng-railfeed-end" cx="${f1(x0 - 60)}" cy="202" r="4"/>
      </g>

      <!-- ================= turbo + intercooler ================= -->
      <g data-p="intercooler">
        <rect class="eng-intercooler" x="846" y="116" width="138" height="40" rx="9"/>
        ${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(k => `<line class="eng-intercooler-line" x1="${856 + k * 14}" y1="123" x2="${856 + k * 14}" y2="149"/>`).join('')}
        <rect class="eng-intercooler-tank" x="840" y="114" width="10" height="44" rx="4"/>
        <rect class="eng-intercooler-tank" x="980" y="114" width="10" height="44" rx="4"/>
      </g>

      <g data-p="turbo">
        <circle class="eng-turbo-case" cx="900" cy="196" r="30"/>
        <circle class="eng-turbo-case-2" cx="900" cy="252" r="27"/>
        <path class="eng-turbo-hub" d="M884 214 H916 V234 H884 Z"/>
        <g id="engTurboC" transform="rotate(0 900 196)">
          <circle class="eng-turbo-wheel" cx="900" cy="196" r="18"/>
          <path class="eng-turbo-blades" d="${bladesPath(900, 196, 5, 17, 11, 0)}"/>
          <circle class="eng-turbo-nut" cx="900" cy="196" r="4.2"/>
        </g>
        <g id="engTurboT" transform="rotate(0 900 252)">
          <circle class="eng-turbo-wheel" cx="900" cy="252" r="15"/>
          <path class="eng-turbo-blades" d="${bladesPath(900, 252, 4.5, 14, 9, 20)}"/>
          <circle class="eng-turbo-nut" cx="900" cy="252" r="3.6"/>
        </g>
        <path class="eng-turbo-oil" d="M884 216 Q864 204 856 206"/>
        <circle class="eng-turbo-oilh" cx="856" cy="206" r="3"/>
        <path class="eng-turbo-oil" d="M884 232 Q866 248 858 250"/>
      </g>
      <g data-p="wastegate">
        <rect class="eng-wastegate" x="934" y="206" width="28" height="13" rx="6" transform="rotate(-22 948 212)"/>
        <path class="eng-wastegate-rod" d="M936 214 Q926 222 916 226"/>
        <path class="eng-wastegate-hose" d="M960 212 Q976 218 976 232 V248"/>
      </g>


      <!-- ================= exhaust ================= -->
      <g data-p="exhaust">
        <rect class="eng-header" x="${f1(x0 - 24)}" y="${headerY}" width="${f1(x1 - x0 + 64)}" height="15" rx="7"/>
        <path class="eng-header-pipe" d="M${f1(x1 + 40)} ${headerY + 7} H846 Q868 ${headerY + 7} 868 260 V252 H878"/>
        <path class="eng-header-core eng-flow eng-flow-ex" d="M${f1(x1 + 44)} ${headerY + 7} H846 Q864 ${headerY + 7} 864 258 V252"/>
      </g>
      <path class="eng-exhaust" d="M900 279 V300"/>
      <g data-p="cat">
        <rect class="eng-cat" x="878" y="300" width="50" height="34" rx="7"/>
        <line class="eng-cat-line" x1="888" y1="300" x2="888" y2="334"/>
        <line class="eng-cat-line" x1="903" y1="300" x2="903" y2="334"/>
        <line class="eng-cat-line" x1="918" y1="300" x2="918" y2="334"/>
        <circle class="eng-cat-glow" cx="903" cy="317" r="18"/>
      </g>
      <path class="eng-exhaust" d="M903 334 V358 Q903 368 913 368 H950 V420"/>
      <g data-p="muffler">
        <rect class="eng-muffler" x="938" y="420" width="54" height="46" rx="11"/>
        <line class="eng-muffler-line" x1="946" y1="431" x2="984" y2="431"/>
        <line class="eng-muffler-line" x1="946" y1="443" x2="984" y2="443"/>
        <line class="eng-muffler-line" x1="946" y1="455" x2="984" y2="455"/>
        <circle class="eng-tip" cx="965" cy="466" r="5"/>
      </g>

      <!-- ================= cooling ================= -->
      <g data-p="radiator">
        <rect class="eng-radiator" x="34" y="210" width="46" height="142" rx="8"/>
        ${[0, 1, 2, 3, 4, 5, 6].map(k => `<line class="eng-radiator-line" x1="42" y1="${220 + k * 18}" x2="72" y2="${220 + k * 18}"/>`).join('')}
        <rect class="eng-radiator-tank" x="34" y="210" width="46" height="14" rx="7"/>
        <rect class="eng-radiator-tank" x="34" y="338" width="46" height="14" rx="7"/>
        <circle class="eng-radiator-cap" cx="57" cy="210" r="5"/>
      </g>
      <g data-p="fan">
        <circle class="eng-fan-ring" cx="118" cy="282" r="30"/>
        <g id="engFan" transform="rotate(0 118 282)">
          <circle class="eng-fan-hub" cx="118" cy="282" r="9"/>
          <path class="eng-fan-blades" d="${bladesPath(118, 282, 8, 27, 7, 0)}"/>
        </g>
      </g>
      <path class="eng-hose" d="M80 220 C124 204 176 200 228 218"/>
      <path class="eng-hose" d="M80 342 C120 352 160 330 186 306"/>
      <path class="eng-hose-core eng-flow eng-flow-cool rev" d="M84 221 C124 207 176 203 224 219"/>
      <path class="eng-hose-core eng-flow eng-flow-cool" d="M84 341 C120 350 158 330 184 308"/>
      <g data-p="thermostat">
        <rect class="eng-thermostat" x="226" y="212" width="28" height="24" rx="6"/>
        <circle class="eng-thermostat-in" cx="240" cy="224" r="6"/>
      </g>
      <g data-p="waterpump">
        <circle class="eng-pump" cx="196" cy="292" r="13"/>
        <circle class="eng-pump-in" cx="196" cy="292" r="7"/>
        <g id="engPump" transform="rotate(0 196 292)">
          <path class="eng-pump-blades" d="${bladesPath(196, 292, 3, 12, 6, 0)}"/>
        </g>
        <path class="eng-pump-body" d="M196 279 L206 246 H232 V256 H212 L200 284 Z"/>
      </g>

      <!-- ================= timing drive ================= -->
      <g data-p="timing">
        <path class="eng-timing-cover" d="M166 170 Q166 158 178 158 H238 Q250 158 250 170 V420 Q250 436 236 436 H180 Q166 436 166 420 Z"/>
        <circle class="eng-sprocket" cx="205" cy="198" r="29"/>
        <path class="eng-sprocket-teeth" d="${teethPath(205, 198, 29, 34, 30)}"/>
        <g id="engCamSprocket" transform="rotate(0 205 198)">
          <circle class="eng-sprocket-in" cx="205" cy="198" r="20"/>
          <path class="eng-sprocket-spoke" d="M205 178 V218 M185 198 H225"/>
          <circle class="eng-cam-bolt" cx="205" cy="198" r="4"/>
        </g>
        <g id="engCrankSprocket" transform="rotate(0 205 402)">
          <circle class="eng-sprocket" cx="205" cy="402" r="20"/>
          <path class="eng-sprocket-teeth" d="${teethPath(205, 402, 20, 24, 20)}"/>
          <circle class="eng-sprocket-in" cx="205" cy="402" r="12"/>
        </g>
        <path class="eng-chain" id="engChain" d="M176 198 A29 29 0 0 1 234 198 L225 402 A20 20 0 0 1 185 402 Z"/>
        <circle class="eng-tensioner" cx="240" cy="306" r="10"/>
        <circle class="eng-tensioner-in" cx="240" cy="306" r="4"/>
        <path class="eng-chain-guide" d="M172 230 V370"/>
        <circle class="eng-cover-bolt" cx="176" cy="176" r="2"/>
        <circle class="eng-cover-bolt" cx="240" cy="176" r="2"/>
        <circle class="eng-cover-bolt" cx="176" cy="418" r="2"/>
        <circle class="eng-cover-bolt" cx="240" cy="418" r="2"/>
      </g>

      <!-- ================= block ================= -->
      <g data-p="block">
        <path class="eng-block" d="M260 ${deckFlat} H780 V400 Q780 444 740 444 H300 Q260 444 260 400 Z"/>
        <path class="eng-block-cut" d="M260 ${deckFlat} H780 V400 Q780 444 740 444 H300 Q260 444 260 400 Z"/>
        ${wedges}
        <rect class="eng-crankvoid" x="268" y="338" width="504" height="94" rx="10"/>
        ${bulkheads}
        <path class="eng-oilgallery" d="M270 350 H770"/>
        <path class="eng-rib" d="M270 300 H770"/>
        <path class="eng-rib" d="M270 322 H770"/>
        <circle class="eng-freeze" cx="268" cy="284" r="4.5"/>
        <circle class="eng-freeze" cx="772" cy="284" r="4.5"/>
        <path class="eng-deckline" d="M256 ${deckFlat} H784"/>
      </g>

      <!-- ================= oil pan + pump ================= -->
      <g data-p="oilpan">
        <path class="eng-pan" d="M280 444 H760 L730 510 Q724 522 708 522 H332 Q316 522 310 510 Z"/>
        <path class="eng-pan-cut" d="M280 444 H760 L730 510 Q724 522 708 522 H332 Q316 522 310 510 Z"/>
        <path class="eng-oil" d="M310 490 Q316 504 332 504 H708 Q724 504 730 490 Z"/>
        <path class="eng-pickup" d="M404 514 V484 Q404 472 416 472 H468 V462"/>
        <rect class="eng-strainer" x="458" y="456" width="34" height="10" rx="4"/>
        <circle class="eng-drain" cx="342" cy="514" r="4.5"/>
        <circle class="eng-drainbolt" cx="742" cy="462" r="4"/>
      </g>
      <g data-p="oilpump">
        <circle class="eng-oilpump" cx="286" cy="352" r="9"/>
        <g id="engOilPump" transform="rotate(0 286 352)">
          <path class="eng-oilpump-gear" d="M286 343 V361 M277 352 H295 M279.6 345.6 L292.4 358.4 M292.4 345.6 L279.6 358.4"/>
        </g>
        <rect class="eng-oilfilter" x="786" y="440" width="30" height="34" rx="6"/>
        <path class="eng-oilfilter-line" d="M790 450 H812 M790 458 H812"/>
      </g>

      <!-- ================= crankshaft ================= -->
      <g data-p="crank">
        <line class="eng-crankshaft" x1="236" y1="${G.crankY}" x2="806" y2="${G.crankY}"/>
        ${mains.map(x => `<circle class="eng-mainjournal" cx="${f1(x)}" cy="${G.crankY}" r="7"/>`).join('')}
        ${throws}
        <circle class="eng-crank-flange" cx="232" cy="${G.crankY}" r="11"/>
        <circle class="eng-crank-snout" cx="206" cy="${G.crankY}" r="6"/>
      </g>

      <!-- ================= cylinders ================= -->
      ${banks}

      <!-- ================= driveline ================= -->
      <g data-p="flywheel">
        <path class="eng-bellhousing" d="M874 356 Q922 372 922 402 Q922 432 874 448"/>
        <g id="engFly" transform="rotate(0 846 ${G.crankY})">
          <path class="eng-fly-teeth" d="${teethPath(846, G.crankY, 40, 47, 46)}"/>
          <circle class="eng-flywheel" cx="846" cy="${G.crankY}" r="40"/>
          <circle class="eng-flywheel-face" cx="846" cy="${G.crankY}" r="28"/>
          <circle class="eng-flywheel-in" cx="846" cy="${G.crankY}" r="12"/>
          <circle class="eng-flywheel-bolt" cx="846" cy="384" r="2"/>
          <circle class="eng-flywheel-bolt" cx="864" cy="396" r="2"/>
          <circle class="eng-flywheel-bolt" cx="858" cy="418" r="2"/>
          <circle class="eng-flywheel-bolt" cx="834" cy="418" r="2"/>
          <circle class="eng-flywheel-bolt" cx="828" cy="396" r="2"/>
        </g>
        <path class="eng-clutch" d="M806 376 A38 38 0 0 1 806 428"/>
      </g>
      <g data-p="gearbox">
        <rect class="eng-gearbox" x="900" y="374" width="42" height="56" rx="8"/>
        <path class="eng-gearbox-line" d="M910 374 V430 M922 374 V430"/>
        <path class="eng-driveshaft" d="M942 402 H978"/>
      </g>

      <!-- ================= electronics ================= -->
      <g data-p="ecu">
        <rect class="eng-ecu" x="28" y="430" width="92" height="64" rx="8"/>
        <line class="eng-ecu-line" x1="42" y1="446" x2="106" y2="446"/>
        <line class="eng-ecu-line" x1="42" y1="460" x2="106" y2="460"/>
        <line class="eng-ecu-line" x1="42" y1="474" x2="106" y2="474"/>
        <circle class="eng-ecu-led" id="engEcuLed" cx="38" cy="438" r="2.6"/>
        <rect class="eng-ecu-plug" x="104" y="442" width="12" height="34" rx="3"/>
        <path class="eng-ecu-plugpin" d="M108 448 h6 M108 454 h6 M108 460 h6 M108 466 h6"/>
      </g>
      <g data-p="battery">
        <rect class="eng-battery" x="132" y="434" width="76" height="58" rx="6"/>
        <rect class="eng-battery-post" x="146" y="426" width="12" height="9" rx="2"/>
        <rect class="eng-battery-post" x="180" y="426" width="12" height="9" rx="2"/>
        <path class="eng-battery-line" d="M142 446 H198 M142 452 H198"/>
        <text class="eng-volt" x="170" y="475" text-anchor="middle">12V</text>
      </g>
      <path class="eng-harness" d="M122 458 H132"/>
      <path class="eng-harness" d="M122 474 Q150 512 232 470 Q290 440 300 380"/>
      <path class="eng-harness" d="M208 434 Q250 320 250 250"/>
      <g data-p="sensors">
        <circle class="eng-sensor" cx="232" cy="382" r="4.5"/>
        <circle class="eng-sensor" cx="205" cy="164" r="4.5"/>
        <circle class="eng-sensor" cx="784" cy="108" r="4.5"/>
        <circle class="eng-sensor" cx="918" cy="294" r="4.5"/>
        <circle class="eng-sensor" cx="302" cy="316" r="4.5"/>
        <path class="eng-sensor-lead" d="M232 382 L222 366"/>
        <path class="eng-sensor-lead" d="M205 164 V156"/>
        <path class="eng-sensor-lead" d="M784 108 V100"/>
        <path class="eng-sensor-lead" d="M918 294 V286"/>
        <path class="eng-sensor-lead" d="M302 316 H314"/>
      </g>

      <!-- ================= labels ================= -->
      <text class="eng-tag" x="102" y="52" text-anchor="middle" data-i18n="eng.part.airfilter"></text>
      <text class="eng-tag" x="520" y="72" text-anchor="middle" data-i18n="eng.part.intake"></text>
      <text class="eng-tag" x="915" y="108" text-anchor="middle" data-i18n="eng.part.intercooler"></text>
      <text class="eng-tag" x="958" y="292" text-anchor="middle" data-i18n="eng.part.turbo"></text>
      <line class="eng-leader" x1="946" y1="286" x2="924" y2="264"/>
      <text class="eng-tag" x="57" y="198" text-anchor="middle" data-i18n="eng.part.radiator"></text>
      <text class="eng-tag" x="206" y="150" text-anchor="middle" data-i18n="eng.part.timing"></text>
      <line class="eng-leader" x1="206" y1="156" x2="206" y2="168"/>
      <text class="eng-tag" x="${f1(x1 + 74)}" y="170" text-anchor="middle" data-i18n="eng.cam"></text>
      <line class="eng-leader" x1="${f1(x1 + 60)}" y1="174" x2="${f1(x1 + 30)}" y2="188"/>
      <text class="eng-tag" x="${f1(x1 + 74)}" y="202" text-anchor="middle" data-i18n="eng.valves"></text>
      <line class="eng-leader" x1="${f1(x1 + 60)}" y1="206" x2="${f1(x1 + 26)}" y2="224"/>
      <text class="eng-tag" x="862" y="74" text-anchor="middle" data-i18n="eng.part.sensors"></text>
      <line class="eng-leader" x1="848" y1="78" x2="812" y2="92"/>
      <text class="eng-tag" x="936" y="384" text-anchor="middle" data-i18n="eng.part.gearbox"></text>
      <line class="eng-leader" x1="924" y1="388" x2="910" y2="398"/>
      <text class="eng-tag" x="74" y="512" text-anchor="middle" data-i18n="eng.part.ecu"></text>
      <text class="eng-tag" x="170" y="512" text-anchor="middle" data-i18n="eng.part.battery"></text>
      <text class="eng-tag" x="520" y="548" text-anchor="middle" data-i18n="eng.part.oilpan"></text>
      <text class="eng-tag" x="846" y="466" text-anchor="middle" data-i18n="eng.part.flywheel"></text>
      <text class="eng-tag" x="966" y="494" text-anchor="middle" data-i18n="eng.part.muffler"></text>
      <text class="eng-na-tag" x="966" y="176" text-anchor="middle" data-i18n="eng.na"></text>
      <line class="eng-na-leader" x1="952" y1="180" x2="930" y2="192"/>
    </svg>`;
  }


  /* ---------- runtime painting ---------- */

  function rotPt(px, py, cx, cy, deg) {
    const r = deg * RAD, c = Math.cos(r), s = Math.sin(r);
    const dx = px - cx, dy = py - cy;
    return [cx + dx * c - dy * s, cy + dx * s + dy * c];
  }

  const $ = id => document.getElementById(id);

  function setT(id, val) { const el = $(id); if (el) el.setAttribute('transform', val); }
  function setO(id, val) { const el = $(id); if (el) el.setAttribute('opacity', val); }
  function setClass(id, val) { const el = $(id); if (el) el.setAttribute('class', val); }

  function paint(crank, layout, cyl, env) {
    const e = env || {};
    const n = clamp(Math.round(cyl || 4), 1, 12);
    const isV = layout === 'v';
    const xs = cylXs(layout, n);
    const pairs = isV ? Math.ceil(n / 2) : n;
    const span = Math.abs(xs[xs.length - 1] - xs[0]);
    const spacing = pairs > 1 ? span / (isV ? pairs - 1 : n - 1) : 440;
    const bw = clamp(spacing * (isV ? 0.55 : 0.8), 24, isV ? 46 : 64);
    const inner = Math.max(14, bw - 13);
    const offs = offsets(n);
    const C = mod(crank, 720);
    const moving = e.running !== false;

    for (let i = 0; i < n; i++) {
      const A = mod(C - offs[i], 720);
      const th = mod(A, 360) * RAD;
      const s = Math.sin(th), c = Math.cos(th);
      const x = xs[i];
      const jx = x + G.r * s, jy = G.crankY - G.r * c;
      const pinY = G.crankY - (G.r * c + Math.sqrt(Math.max(1, G.rod * G.rod - G.r * G.r * s * s)));
      const dy = pinY - G.pinTdc;
      const phi = Math.atan2(x - jx, jy - pinY) / RAD;

      setT('engPiston' + i, `translate(0 ${f2(dy)})`);
      setT('engRod' + i, `translate(${f2(jx)} ${f2(jy)}) rotate(${f2(phi)})`);
      setT('engThrow' + i, `rotate(${f2(A + bankAngle(layout, n, i))} ${f1(x)} ${G.crankY})`);

      const li = liftAt(A, G.inCenter, G.inDur);
      const le = liftAt(A, G.exCenter, G.exDur);
      setT('engValveIn' + i, `translate(0 ${f2(li * G.valveLift)})`);
      setT('engValveEx' + i, `translate(0 ${f2(le * G.valveLift)})`);
      const si = 1 - (li * G.valveLift) / (242 - G.springTop);
      const se = 1 - (le * G.valveLift) / (242 - G.springTop);
      setT('engSpringIn' + i, `translate(0 ${G.springTop}) scale(1 ${f2(si)}) translate(0 ${-G.springTop})`);
      setT('engSpringEx' + i, `translate(0 ${G.springTop}) scale(1 ${f2(se)}) translate(0 ${-G.springTop})`);

      const camIn = $('engCamIn' + i), camEx = $('engCamEx' + i);
      if (camIn) setT('engCamIn' + i, `rotate(${f2(180 + (A - G.inCenter) / 2)} ${camIn.getAttribute('data-cx')} ${G.camY})`);
      if (camEx) setT('engCamEx' + i, `rotate(${f2(180 + (A - G.exCenter) / 2)} ${camEx.getAttribute('data-cx')} ${G.camY})`);

      const fl = moving ? flameAt(A) : 0;
      setO('engFlame' + i, f2(fl));
      setO('engFlameGlow' + i, f2(fl * 0.75));
      setO('engSpark' + i, f2(moving ? sparkAt(A) : 0));
      setO('engSpray' + i, f2(moving ? sprayAt(A) * 0.9 : 0));
      setO('engRunnerFlow' + i, f2(li * 0.75));
      setO('engBranchFlow' + i, f2(le * 0.75));
      setClass('engStroke' + i, 'eng-stroke s' + strokeIndex(A));
    }

    /* accessories */
    const deg = C;
    setT('engFly', `rotate(${f2(deg)} 846 ${G.crankY})`);
    setT('engCrankSprocket', `rotate(${f2(deg)} 205 ${G.crankY})`);
    setT('engCamSprocket', `rotate(${f2(deg / 2)} 205 198)`);
    const chain = $('engChain');
    if (chain) chain.setAttribute('stroke-dashoffset', f2(-deg * 0.9));
    setT('engPump', `rotate(${f2(deg * 0.6)} 196 292)`);
    setT('engOilPump', `rotate(${f2(deg * 0.35)} 286 352)`);

    const fanOn = moving && (e.coolant == null ? 88 : e.coolant) >= 92;
    setT('engFan', `rotate(${f2(fanOn ? deg * 2.4 : 0)} 118 282)`);

    const turbOn = moving && !e.na;
    setT('engTurboC', `rotate(${f2(turbOn ? deg * 3.2 : 0)} 900 196)`);
    setT('engTurboT', `rotate(${f2(turbOn ? -deg * 3.2 : 0)} 900 252)`);

    const load = clamp((e.rpm || 0) / 7000, 0, 1);
    const plenumR = xs[xs.length - 1] + 46;
    const thrCx = plenumR + 2 + 19;
    setT('engThrottlePlate', `rotate(${f2(8 + load * 56)} ${f1(thrCx)} 99)`);

    const led = $('engEcuLed');
    if (led) led.setAttribute('opacity', moving ? (Math.sin(deg / 9) > 0 ? '1' : '.18') : '.18');
  }

  /* ---------- activity map ---------- */

  function activity(env) {
    const e = env || {};
    if (e.running === false) return { active: [], idle: PARTS.slice() };
    const idle = [];
    if (e.na) idle.push('turbo', 'wastegate', 'intercooler');
    const cool = e.coolant == null ? 88 : e.coolant;
    if (cool < 92) idle.push('fan');
    if (cool < 80) idle.push('thermostat');
    if ((e.speed == null ? 0 : e.speed) < 1) idle.push('gearbox');
    return { active: PARTS.filter(k => idle.indexOf(k) < 0), idle };
  }

  global.BFEngineArt = {
    G, svg, paint, activity, parts: PARTS,
    offsets, cylXs, bankAngle, liftAt, flameAt, sparkAt, strokeIndex, rotPt,
  };
})(typeof window !== 'undefined' ? window : globalThis);
