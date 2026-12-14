/**
 * Generates art-directed placeholder imagery for Hi Greens.
 *
 * These are temporary, illustrative compositions (not photographs, not the
 * Hi Greens farm). Replace each file with a licensed photograph at the same
 * path — no code changes are needed. See public/ASSETS.md.
 *
 * Run: npm run generate:placeholders
 */
import sharp from "sharp";
import { mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "public", "images");

/* ---------- utilities ---------- */
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const lerp = (a, b, t) => a + (b - a) * t;

function shell(w, h, body, { grain = 0.09, vignette = 0.45 } = {}) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <defs>
    <filter id="grain" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="7" stitchTiles="stitch"/>
      <feColorMatrix type="saturate" values="0"/>
    </filter>
    <filter id="blur8"><feGaussianBlur stdDeviation="8"/></filter>
    <filter id="blur20"><feGaussianBlur stdDeviation="20"/></filter>
    <filter id="blur60"><feGaussianBlur stdDeviation="60"/></filter>
    <radialGradient id="vig" cx="50%" cy="50%" r="75%">
      <stop offset="55%" stop-color="#000" stop-opacity="0"/>
      <stop offset="100%" stop-color="#000" stop-opacity="${vignette}"/>
    </radialGradient>
  </defs>
  ${body}
  <rect width="${w}" height="${h}" fill="url(#vig)"/>
  <rect width="${w}" height="${h}" filter="url(#grain)" opacity="${grain}" style="mix-blend-mode:overlay"/>
</svg>`;
}

/** Leaf path pointing up from (0,0). shape: spade | lance | round | heart */
function leafPath(L, W, shape = "spade") {
  const k = { spade: [1.15, 0.2, 0.75, 0.75], lance: [0.7, 0.3, 0.45, 0.85], round: [1.25, 0.3, 1.05, 0.7], heart: [1.35, 0.1, 0.9, 0.7] }[shape];
  const [a, b, c, d] = k;
  return `M0,0 C${W * a},${-L * b} ${W * c},${-L * d} 0,${-L} C${-W * c},${-L * d} ${-W * a},${-L * b} 0,0 Z`;
}

function leaf({ x, y, L, W, rot, fill, vein = "rgba(255,255,255,0.28)", shape = "spade", stroke = "none", opacity = 1 }) {
  const veins = [0.25, 0.45, 0.65]
    .map((t) => {
      const yy = -L * t;
      const s = W * 0.55 * (1 - t * 0.6);
      return `<path d="M0,${yy} Q${s * 0.5},${yy - L * 0.06} ${s},${yy - L * 0.14} M0,${yy} Q${-s * 0.5},${yy - L * 0.06} ${-s},${yy - L * 0.14}" stroke="${vein}" stroke-width="${Math.max(1, L / 110)}" fill="none"/>`;
    })
    .join("");
  return `<g transform="translate(${x},${y}) rotate(${rot})" opacity="${opacity}">
    <path d="${leafPath(L, W, shape)}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>
    <path d="M0,0 L0,${-L * 0.92}" stroke="${vein}" stroke-width="${Math.max(1.2, L / 70)}" fill="none"/>
    ${veins}
  </g>`;
}

function rosette({ x, y, r, n = 9, colors, shape = "round", seed = 1, scaleY = 0.75 }) {
  const R = rng(seed);
  let out = `<g transform="translate(${x},${y}) scale(1,${scaleY})">`;
  const layers = [
    { k: 1, c: colors[0] },
    { k: 0.75, c: colors[1] },
    { k: 0.5, c: colors[2] },
  ];
  for (const layer of layers) {
    for (let i = 0; i < n; i++) {
      const rot = (360 / n) * i + R() * 25 + layer.k * 40;
      out += leaf({ x: 0, y: 0, L: r * layer.k * (0.85 + R() * 0.25), W: r * layer.k * 0.45, rot, fill: layer.c, shape, vein: "rgba(255,255,255,0.18)" });
    }
  }
  return out + "</g>";
}

function bokeh(w, h, n, seed, color = "#F4F2DD", maxR = 60, op = 0.12) {
  const R = rng(seed);
  let s = "";
  for (let i = 0; i < n; i++) s += `<circle cx="${R() * w}" cy="${R() * h}" r="${10 + R() * maxR}" fill="${color}" opacity="${R() * op}" filter="url(#blur8)"/>`;
  return s;
}

/* ---------- scene generators ---------- */
function field({ w, h, sky, sun, hills, seed = 1, greenhouses = 0, sunY = 0.5 }) {
  const R = rng(seed);
  let b = `<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="${sky[0]}"/><stop offset="0.55" stop-color="${sky[1]}"/><stop offset="1" stop-color="${sky[2]}"/></linearGradient>
    <radialGradient id="sun" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="${sun}" stop-opacity="1"/><stop offset="0.25" stop-color="${sun}" stop-opacity="0.65"/><stop offset="1" stop-color="${sun}" stop-opacity="0"/></radialGradient></defs>
    <rect width="${w}" height="${h}" fill="url(#sky)"/>
    <ellipse cx="${w * (0.35 + R() * 0.3)}" cy="${h * sunY}" rx="${w * 0.45}" ry="${h * 0.42}" fill="url(#sun)"/>`;
  const horizon = h * (sunY + 0.04);
  if (greenhouses) {
    for (let i = 0; i < greenhouses; i++) {
      const gx = w * (0.08 + i * (0.84 / greenhouses)) + R() * 30;
      const gw = w * (0.12 + R() * 0.05);
      const gh = h * 0.07;
      b += `<path d="M${gx},${horizon} L${gx},${horizon - gh * 0.55} Q${gx + gw / 2},${horizon - gh * 1.5} ${gx + gw},${horizon - gh * 0.55} L${gx + gw},${horizon} Z" fill="${hills[0]}" opacity="0.85"/>`;
      for (let j = 1; j < 6; j++) b += `<line x1="${gx + (gw * j) / 6}" y1="${horizon}" x2="${gx + (gw * j) / 6}" y2="${horizon - gh * 0.95}" stroke="rgba(255,240,200,0.18)" stroke-width="2"/>`;
    }
  }
  hills.forEach((c, i) => {
    const t = i / (hills.length - 1 || 1);
    const base = lerp(horizon, h * 1.02, t);
    const amp = h * (0.03 + t * 0.05);
    let d = `M0,${h} L0,${base}`;
    const steps = 8;
    for (let s = 1; s <= steps; s++) {
      const x = (w / steps) * s;
      d += ` Q${x - w / steps / 2},${base - amp * (0.4 + R())} ${x},${base - amp * R() * 0.6}`;
    }
    d += ` L${w},${h} Z`;
    b += `<path d="${d}" fill="${c}"/>`;
  });
  // crop rows on nearest hill
  const vpX = w * 0.5;
  for (let i = -14; i <= 14; i++) {
    b += `<line x1="${vpX + i * 12}" y1="${horizon + h * 0.1}" x2="${vpX + i * w * 0.09}" y2="${h}" stroke="rgba(10,40,15,0.35)" stroke-width="${3 + Math.abs(i) * 0.4}"/>`;
  }
  b += `<rect y="${horizon - h * 0.1}" width="${w}" height="${h * 0.25}" fill="${sun}" opacity="0.10" filter="url(#blur60)"/>`;
  return shell(w, h, b);
}

function greenhouse({ w, h, bg, light, floor, rosette: rc, seed = 2, vpX = 0.5, vpY = 0.42, rows = 4, arches = 9, tone = 0 }) {
  const R = rng(seed);
  const vx = w * vpX, vy = h * vpY;
  let b = `<defs><linearGradient id="gh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${bg[0]}"/><stop offset="0.6" stop-color="${bg[1]}"/><stop offset="1" stop-color="${floor}"/></linearGradient>
  <radialGradient id="glow" cx="${vpX * 100}%" cy="${vpY * 100}%" r="45%"><stop offset="0" stop-color="${light}" stop-opacity="0.95"/><stop offset="1" stop-color="${light}" stop-opacity="0"/></radialGradient></defs>
  <rect width="${w}" height="${h}" fill="url(#gh)"/><rect width="${w}" height="${h}" fill="url(#glow)"/>`;
  // arched frames converging
  for (let i = 0; i < arches; i++) {
    const t = Math.pow(i / arches, 1.6);
    const aw = lerp(w * 1.5, w * 0.08, t);
    const ah = lerp(h * 1.25, h * 0.12, t);
    const cx = lerp(w / 2, vx, t);
    const by = lerp(h * 1.05, vy + h * 0.04, t);
    b += `<path d="M${cx - aw / 2},${by} L${cx - aw / 2},${by - ah * 0.55} Q${cx},${by - ah * 1.25} ${cx + aw / 2},${by - ah * 0.55} L${cx + aw / 2},${by}" fill="none" stroke="rgba(235,240,220,${0.32 - t * 0.2})" stroke-width="${lerp(10, 1.5, t)}"/>`;
  }
  // ridge lines
  for (const sx of [-0.6, -0.25, 0.25, 0.6]) b += `<line x1="${w / 2 + sx * w}" y1="${-h * 0.1}" x2="${vx}" y2="${vy - h * 0.06}" stroke="rgba(235,240,220,0.16)" stroke-width="4"/>`;
  // growing channels
  const half = Math.floor(rows / 2);
  for (let r = 0; r < rows; r++) {
    const side = r < half ? -1 : 1;
    const idx = r < half ? half - r : r - half + 1;
    const xNear = w / 2 + side * (w * 0.16 * idx - w * 0.04);
    const width = w * 0.11;
    const yNear = h * 1.02;
    const yTopNear = h * 0.78;
    b += `<path d="M${xNear - width / 2},${yNear} L${vx + side * idx * 6 - 3},${vy + h * 0.06} L${vx + side * idx * 6 + 3},${vy + h * 0.06} L${xNear + width / 2},${yNear} Z" fill="rgba(240,240,232,${0.55 + tone})"/>`;
    // plants along channel
    for (let k = 0; k < 22; k++) {
      const t = Math.pow(k / 22, 0.62);
      const px = lerp(xNear, vx + side * idx * 6, t);
      const py = lerp(yTopNear + h * 0.08, vy + h * 0.05, t);
      const pr = lerp(w * 0.055, w * 0.004, t);
      if (pr < 2) continue;
      b += rosette({ x: px, y: py, r: pr, n: 7, colors: rc, seed: seed * 100 + r * 30 + k, scaleY: 0.6 });
    }
  }
  b += bokeh(w, h * 0.5, 18, seed + 9, light, 50, 0.18);
  return shell(w, h, b, { vignette: 0.55 });
}

function sprout({ w, h, seed = 3 }) {
  const cx = w * 0.5, gy = h * 0.72;
  let b = `<defs><radialGradient id="sg" cx="50%" cy="40%" r="70%"><stop offset="0" stop-color="#2e4a22"/><stop offset="0.5" stop-color="#132a12"/><stop offset="1" stop-color="#050c06"/></radialGradient>
  <linearGradient id="stem" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#cfd9a3"/><stop offset="1" stop-color="#7fae4c"/></linearGradient></defs>
  <rect width="${w}" height="${h}" fill="url(#sg)"/>${bokeh(w, h * 0.6, 26, seed, "#e9f0c8", 70, 0.16)}
  <ellipse cx="${cx}" cy="${gy + h * 0.2}" rx="${w * 0.7}" ry="${h * 0.26}" fill="#2a1d12"/>
  <ellipse cx="${cx}" cy="${gy + h * 0.17}" rx="${w * 0.62}" ry="${h * 0.2}" fill="#3b2a1a"/>`;
  const R = rng(seed);
  for (let i = 0; i < 140; i++) b += `<circle cx="${cx + (R() - 0.5) * w * 1.1}" cy="${gy + R() * h * 0.3}" r="${1 + R() * 5}" fill="#5a4129" opacity="${0.4 + R() * 0.4}"/>`;
  b += `<ellipse cx="${cx - w * 0.02}" cy="${gy + 6}" rx="${w * 0.022}" ry="${w * 0.014}" fill="#8a6a3e" transform="rotate(-20 ${cx} ${gy})"/>
  <path d="M${cx},${gy} C${cx + w * 0.01},${gy - h * 0.15} ${cx - w * 0.03},${gy - h * 0.24} ${cx},${gy - h * 0.34}" stroke="url(#stem)" stroke-width="${w * 0.008}" fill="none" stroke-linecap="round"/>
  ${leaf({ x: cx, y: gy - h * 0.33, L: h * 0.17, W: h * 0.09, rot: -62, fill: "#86b850", shape: "round" })}
  ${leaf({ x: cx, y: gy - h * 0.33, L: h * 0.15, W: h * 0.08, rot: 58, fill: "#6e9f3f", shape: "round" })}
  <ellipse cx="${cx}" cy="${gy - h * 0.38}" rx="${w * 0.2}" ry="${h * 0.18}" fill="#f4f2dd" opacity="0.06" filter="url(#blur60)"/>`;
  return shell(w, h, b, { vignette: 0.6 });
}

function rootsHarvest({ w, h, seed = 4, bg = ["#0e2a14", "#05110a"], head = ["#3f7f32", "#5e9e43", "#9bc96a"] }) {
  const R = rng(seed);
  const cx = w * 0.5, cy = h * 0.4;
  let b = `<defs><radialGradient id="rb" cx="50%" cy="35%" r="70%"><stop offset="0" stop-color="${bg[0]}"/><stop offset="1" stop-color="${bg[1]}"/></radialGradient></defs>
  <rect width="${w}" height="${h}" fill="url(#rb)"/>${bokeh(w, h, 22, seed, "#dfe8c0", 80, 0.12)}`;
  for (let i = 0; i < 46; i++) {
    const sx = cx + (R() - 0.5) * w * 0.08;
    const ex = cx + (R() - 0.5) * w * 0.34;
    const ey = cy + h * (0.35 + R() * 0.32);
    b += `<path d="M${sx},${cy + h * 0.04} C${sx + (R() - 0.5) * 80},${cy + h * 0.2} ${ex - (R() - 0.5) * 120},${ey - h * 0.12} ${ex},${ey}" stroke="rgba(242,236,210,${0.35 + R() * 0.45})" stroke-width="${1 + R() * 2.5}" fill="none"/>`;
  }
  b += `<rect x="${cx - w * 0.05}" y="${cy - h * 0.005}" width="${w * 0.1}" height="${h * 0.06}" rx="8" fill="#2b2b28"/>
  ${rosette({ x: cx, y: cy, r: h * 0.3, n: 11, colors: head, shape: "round", seed, scaleY: 0.55 })}`;
  return shell(w, h, b, { vignette: 0.55 });
}

function bundle({ x, y, r, colors, seed, shape = "spade", stem = "#d8dcb0" }) {
  const R = rng(seed);
  let s = "";
  for (let i = 0; i < 12; i++) {
    const a = -50 + (100 / 12) * i + (R() - 0.5) * 10;
    s += `<path d="M${x},${y} L${x + Math.sin((a * Math.PI) / 180) * r * 0.55},${y - Math.cos((a * Math.PI) / 180) * r * 0.55}" stroke="${stem}" stroke-width="${r / 40}"/>`;
    s += leaf({ x: x + Math.sin((a * Math.PI) / 180) * r * 0.45, y: y - Math.cos((a * Math.PI) / 180) * r * 0.45, L: r * (0.55 + R() * 0.2), W: r * 0.26, rot: a, fill: colors[i % colors.length], shape });
  }
  s += `<rect x="${x - r * 0.09}" y="${y - r * 0.12}" width="${r * 0.18}" height="${r * 0.08}" fill="#6D4D2D" rx="4"/>`;
  return s;
}

function crates({ w, h, seed = 5, surface = ["#c8b48e", "#a48a62"], layout = "grid", produce }) {
  const R = rng(seed);
  let b = `<defs><linearGradient id="sf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${surface[0]}"/><stop offset="1" stop-color="${surface[1]}"/></linearGradient></defs>
  <rect width="${w}" height="${h}" fill="url(#sf)"/>`;
  for (let i = 0; i < 40; i++) b += `<line x1="0" y1="${(h / 40) * i + R() * 6}" x2="${w}" y2="${(h / 40) * i + R() * 6}" stroke="rgba(80,55,30,0.08)" stroke-width="${2 + R() * 3}"/>`;
  const cols = layout === "grid" ? 3 : 2;
  const rowsN = layout === "grid" ? 2 : 2;
  const cw = w / (cols + 0.6), chh = h / (rowsN + 0.4);
  for (let i = 0; i < cols; i++)
    for (let j = 0; j < rowsN; j++) {
      const x = w * 0.08 + i * cw * 1.05 + (R() - 0.5) * 20;
      const y = h * 0.08 + j * chh * 1.05 + (R() - 0.5) * 20;
      b += `<rect x="${x + 14}" y="${y + 18}" width="${cw * 0.92}" height="${chh * 0.88}" rx="10" fill="rgba(40,25,10,0.35)" filter="url(#blur20)"/>
      <rect x="${x}" y="${y}" width="${cw * 0.92}" height="${chh * 0.88}" rx="10" fill="#d9c49b" stroke="#a88a5c" stroke-width="6"/>
      <rect x="${x + 18}" y="${y + 18}" width="${cw * 0.92 - 36}" height="${chh * 0.88 - 36}" rx="6" fill="#b89a6b"/>`;
      const p = produce[(i + j * cols) % produce.length];
      for (let k = 0; k < 3; k++)
        b += rosette({ x: x + cw * (0.22 + k * 0.24), y: y + chh * (0.42 + (k % 2) * 0.12), r: Math.min(cw, chh) * 0.24, n: 8, colors: p, shape: "round", seed: seed * 50 + i * 7 + j * 3 + k, scaleY: 0.9 });
    }
  return shell(w, h, b, { vignette: 0.35 });
}

function bowl({ w, h, seed = 6, surface = "#e9e1c6", bowlC = "#f7f5ec", greens }) {
  const R = rng(seed);
  const cx = w * 0.56, cy = h * 0.52, r = Math.min(w, h) * 0.36;
  let b = `<rect width="${w}" height="${h}" fill="${surface}"/>`;
  for (let i = 0; i < 60; i++) b += `<line x1="${R() * w}" y1="0" x2="${R() * w}" y2="${h}" stroke="rgba(110,90,60,0.05)" stroke-width="${1 + R() * 3}"/>`;
  b += `<rect x="${w * 0.04}" y="${h * 0.1}" width="${w * 0.22}" height="${h * 0.8}" rx="6" fill="#d8ccab" opacity="0.8" transform="rotate(-6 ${w * 0.15} ${h * 0.5})"/>
  <circle cx="${cx + 20}" cy="${cy + 30}" r="${r * 1.04}" fill="rgba(60,40,20,0.3)" filter="url(#blur20)"/>
  <circle cx="${cx}" cy="${cy}" r="${r}" fill="${bowlC}"/><circle cx="${cx}" cy="${cy}" r="${r * 0.86}" fill="#ece7d4"/>`;
  for (let i = 0; i < 26; i++) {
    const a = R() * Math.PI * 2, d = R() * r * 0.6;
    b += leaf({ x: cx + Math.cos(a) * d, y: cy + Math.sin(a) * d, L: r * (0.35 + R() * 0.25), W: r * 0.2, rot: R() * 360, fill: greens[i % greens.length], shape: i % 3 ? "spade" : "round" });
  }
  // loose leaves on surface
  for (let i = 0; i < 5; i++) b += leaf({ x: w * (0.1 + R() * 0.2), y: h * (0.2 + R() * 0.7), L: r * 0.3, W: r * 0.14, rot: R() * 360, fill: greens[i % greens.length], shape: "lance" });
  return shell(w, h, b, { vignette: 0.3, grain: 0.07 });
}

function trays({ w, h, seed = 7 }) {
  const R = rng(seed);
  let b = `<rect width="${w}" height="${h}" fill="#1b1f1a"/>`;
  const cols = 9, rowsN = 6, cell = Math.min(w / (cols + 1), h / (rowsN + 1));
  const ox = (w - cols * cell) / 2, oy = (h - rowsN * cell) / 2;
  b += `<rect x="${ox - 20}" y="${oy - 20}" width="${cols * cell + 40}" height="${rowsN * cell + 40}" rx="14" fill="#262b25"/>`;
  for (let i = 0; i < cols; i++)
    for (let j = 0; j < rowsN; j++) {
      const x = ox + i * cell + cell / 2, y = oy + j * cell + cell / 2;
      b += `<rect x="${x - cell * 0.44}" y="${y - cell * 0.44}" width="${cell * 0.88}" height="${cell * 0.88}" rx="8" fill="#3d2d1f"/>`;
      const s = 0.6 + R() * 0.5;
      b += leaf({ x, y, L: cell * 0.42 * s, W: cell * 0.2 * s, rot: -40 + R() * 20, fill: "#8cbf55", shape: "round" });
      b += leaf({ x, y, L: cell * 0.4 * s, W: cell * 0.2 * s, rot: 140 + R() * 20, fill: "#79ab47", shape: "round" });
    }
  b += `<rect width="${w}" height="${h * 0.5}" fill="#fff6d8" opacity="0.08" filter="url(#blur60)"/>`;
  return shell(w, h, b, { vignette: 0.6 });
}

function texture({ w, h, seed, base, leafC, vein = "rgba(255,255,255,0.35)", shape = "spade" }) {
  const R = rng(seed);
  let b = `<rect width="${w}" height="${h}" fill="${base}"/>`;
  for (let i = 0; i < 9; i++)
    b += leaf({ x: R() * w, y: h * (0.6 + R() * 0.7), L: h * (0.7 + R() * 0.5), W: w * (0.28 + R() * 0.18), rot: -40 + R() * 80, fill: leafC[i % leafC.length], vein, shape });
  b += `<rect width="${w}" height="${h}" fill="#fff8dc" opacity="0.07"/>`;
  return shell(w, h, b, { vignette: 0.45 });
}

/* ---------- products (portrait, cream backdrop) ---------- */
function productPlate(w, h, inner, accent = "#e9e5c8") {
  return shell(
    w,
    h,
    `<defs><radialGradient id="pb" cx="50%" cy="42%" r="70%"><stop offset="0" stop-color="#FAF9F0"/><stop offset="1" stop-color="${accent}"/></radialGradient></defs>
    <rect width="${w}" height="${h}" fill="url(#pb)"/>
    <ellipse cx="${w / 2}" cy="${h * 0.86}" rx="${w * 0.34}" ry="${h * 0.035}" fill="rgba(40,35,20,0.22)" filter="url(#blur20)"/>${inner}`,
    { vignette: 0.18, grain: 0.06 }
  );
}

function productBunch(w, h, seed, { colors, stem, shape, count = 14, spread = 70, L = 0.42, W = 0.17 }) {
  const R = rng(seed);
  const bx = w / 2, by = h * 0.84;
  let s = "";
  for (let i = 0; i < count; i++) {
    const a = -spread / 2 + (spread / (count - 1)) * i + (R() - 0.5) * 8;
    const len = h * (0.22 + R() * 0.12);
    const rad = (a * Math.PI) / 180;
    const ex = bx + Math.sin(rad) * len, ey = by - Math.cos(rad) * len;
    s += `<path d="M${bx},${by} Q${bx + Math.sin(rad) * len * 0.4},${by - len * 0.6} ${ex},${ey}" stroke="${stem}" stroke-width="${w * 0.008}" fill="none" stroke-linecap="round"/>`;
    s += leaf({ x: ex, y: ey, L: h * L * (0.75 + R() * 0.3), W: w * W * (0.8 + R() * 0.3), rot: a * 1.1, fill: colors[i % colors.length], shape });
  }
  s += `<path d="M${bx - w * 0.04},${by - h * 0.03} L${bx + w * 0.04},${by - h * 0.03} L${bx + w * 0.03},${by + h * 0.01} L${bx - w * 0.03},${by + h * 0.01} Z" fill="#6D4D2D"/>`;
  return s;
}

function coriander(w, h, seed) {
  const R = rng(seed);
  const bx = w / 2, by = h * 0.84;
  let s = "";
  for (let i = 0; i < 16; i++) {
    const a = -40 + (80 / 15) * i + (R() - 0.5) * 6;
    const rad = (a * Math.PI) / 180;
    const len = h * (0.4 + R() * 0.2);
    const ex = bx + Math.sin(rad) * len, ey = by - Math.cos(rad) * len;
    s += `<path d="M${bx},${by} Q${bx + Math.sin(rad) * len * 0.3},${by - len * 0.5} ${ex},${ey}" stroke="#7fa856" stroke-width="${w * 0.005}" fill="none"/>`;
    for (let k = 0; k < 3; k++) {
      const lx = ex + (R() - 0.5) * w * 0.08, ly = ey + (R() - 0.5) * h * 0.05;
      for (let p = 0; p < 3; p++) {
        const pa = p * 120 + R() * 40;
        s += `<g transform="translate(${lx},${ly}) rotate(${pa})"><path d="M0,0 C${w * 0.035},-${h * 0.01} ${w * 0.04},-${h * 0.045} 0,-${h * 0.05} C-${w * 0.04},-${h * 0.045} -${w * 0.035},-${h * 0.01} 0,0Z" fill="${["#3f7d2e", "#4f8a3c", "#5f9c45"][p]}"/><path d="M0,-${h * 0.05} l${w * 0.012},-${h * 0.006} M0,-${h * 0.05} l-${w * 0.012},-${h * 0.006}" stroke="#3f7d2e" stroke-width="4"/></g>`;
      }
    }
  }
  return s;
}

function lettuceHead(w, h, seed, colors) {
  const R = rng(seed);
  const cx = w / 2, cy = h * 0.6;
  let s = "";
  const rings = [
    { r: w * 0.36, c: colors[0], n: 13 },
    { r: w * 0.29, c: colors[1], n: 11 },
    { r: w * 0.2, c: colors[2], n: 9 },
    { r: w * 0.12, c: colors[3], n: 7 },
  ];
  for (const ring of rings)
    for (let i = 0; i < ring.n; i++) {
      const a = (360 / ring.n) * i + R() * 20;
      s += `<g transform="translate(${cx},${cy}) rotate(${a})">`;
      // ruffled leaf: chain of circles
      for (let k = 0; k < 6; k++) s += `<circle cx="${(R() - 0.5) * ring.r * 0.25}" cy="${-ring.r * (0.35 + k * 0.11)}" r="${ring.r * (0.26 - k * 0.02)}" fill="${ring.c}" opacity="0.92"/>`;
      s += `<path d="M0,0 L0,${-ring.r * 0.9}" stroke="rgba(255,255,230,0.45)" stroke-width="5"/></g>`;
    }
  return s;
}

function cabbage(w, h) {
  const cx = w / 2, cy = h * 0.56, r = w * 0.33;
  let s = `<defs><radialGradient id="cab" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#9b5c9c"/><stop offset="0.6" stop-color="#5e2f68"/><stop offset="1" stop-color="#3a1b43"/></radialGradient></defs>`;
  // outer leaves
  for (let i = 0; i < 7; i++) s += leaf({ x: cx, y: cy + r * 0.3, L: r * 1.45, W: r * 0.9, rot: -75 + i * 25, fill: i % 2 ? "#6f3f7a" : "#7d4d88", shape: "round", vein: "rgba(230,210,240,0.55)" });
  s += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#cab)"/>`;
  for (let i = 0; i < 7; i++) s += `<path d="M${cx - r * 0.1 + i * 6},${cy + r * 0.95} C${cx - r + i * r * 0.3},${cy + r * 0.2} ${cx - r * 0.6 + i * r * 0.25},${cy - r * 0.7} ${cx + r * 0.05 + i * 4},${cy - r * 0.95}" stroke="rgba(235,215,245,0.4)" stroke-width="5" fill="none"/>`;
  s += `<ellipse cx="${cx - r * 0.35}" cy="${cy - r * 0.4}" rx="${r * 0.3}" ry="${r * 0.18}" fill="#fff" opacity="0.12" filter="url(#blur20)"/>`;
  return s;
}

function bokChoy(w, h, seed) {
  const R = rng(seed);
  const cx = w / 2, by = h * 0.86;
  let s = "";
  for (let i = 0; i < 9; i++) {
    const a = -28 + i * 7 + (R() - 0.5) * 4;
    s += `<g transform="translate(${cx},${by}) rotate(${a})">
      <path d="M-${w * 0.04},0 C-${w * 0.05},-${h * 0.2} -${w * 0.03},-${h * 0.35} 0,-${h * 0.38} C${w * 0.03},-${h * 0.35} ${w * 0.05},-${h * 0.2} ${w * 0.04},0 Z" fill="${i % 2 ? "#eef2d6" : "#e2ead0"}" stroke="#cdd8b0" stroke-width="3"/>
      ${leaf({ x: 0, y: -h * 0.3, L: h * 0.42, W: w * 0.2, rot: 0, fill: ["#2f6b2a", "#3b7a31", "#2a5f25"][i % 3], shape: "round", vein: "rgba(240,245,220,0.6)" })}
    </g>`;
  }
  return s;
}

const products = {
  spinach: (w, h) => productBunch(w, h, 11, { colors: ["#1f5a22", "#2b6a2a", "#245f25"], stem: "#8fb46a", shape: "spade", count: 13 }),
  "green-sorrel": (w, h) => productBunch(w, h, 12, { colors: ["#5f9a3e", "#6ea848", "#7ab552"], stem: "#9a6b5a", shape: "lance", count: 15, W: 0.12, L: 0.4 }),
  "bok-choy": (w, h) => bokChoy(w, h, 13),
  "italian-basil": (w, h) => productBunch(w, h, 14, { colors: ["#3d8a2f", "#4c9a38", "#36802b"], stem: "#5f8f3a", shape: "round", count: 18, W: 0.15, L: 0.26, spread: 90 }),
  coriander: (w, h) => coriander(w, h, 15),
  lettuce: (w, h) => lettuceHead(w, h, 16, ["#6fae3f", "#86c04f", "#a9d46f", "#cfe59a"]),
  "red-amaranthus": (w, h) => productBunch(w, h, 17, { colors: ["#8d1f3a", "#a32a48", "#7a2a2a"], stem: "#b2405a", shape: "spade", count: 14, W: 0.15 }),
  "purple-cabbage": (w, h) => cabbage(w, h),
};

/* ---------- manifest ---------- */
const W = 2400, H = 1350, PW = 1920, PH = 1080;
const jobs = {
  // farm / editorial
  "farm/hero-greenhouse.jpg": () => greenhouse({ w: W, h: H, bg: ["#d9c48c", "#7d8a52"], light: "#fff1c4", floor: "#3c4a2a", rosette: ["#3f7f32", "#5e9e43", "#a7cf73"], seed: 21, rows: 4 }),
  "farm/produce-hero.jpg": () => greenhouse({ w: W, h: H, bg: ["#b9c79a", "#5d7240"], light: "#fffbe6", floor: "#26341c", rosette: ["#1f5a22", "#4f8a3c", "#cfe59a"], seed: 35, rows: 6, vpX: 0.3, vpY: 0.36, arches: 7 }),
  "farm/story-rajahmundry.jpg": () => field({ w: W, h: H, sky: ["#f2d9a0", "#f6c47a", "#c98b4a"], sun: "#fff3cf", hills: ["#6f7d3c", "#4f6a2c", "#355423", "#1f3d16"], seed: 22, greenhouses: 4, sunY: 0.46 }),
  "farm/final-cta.jpg": () => greenhouse({ w: W, h: H, bg: ["#1d3b22", "#0f2a16"], light: "#f6d98d", floor: "#0a1a0d", rosette: ["#2d6a2a", "#4f8a3c", "#8fc062"], seed: 23, rows: 6, vpX: 0.62, vpY: 0.4 }),
  "farm/pathway-home.jpg": () => bowl({ w: 1600, h: 2000, seed: 24, greens: ["#2b6a2a", "#4f8a3c", "#7ab552", "#8d1f3a"] }),
  "farm/pathway-business.jpg": () => crates({ w: 1600, h: 2000, seed: 25, layout: "stack", produce: [["#2b6a2a", "#4f8a3c", "#9bc96a"], ["#6f3f7a", "#8a5a95", "#b98ac0"], ["#5f9a3e", "#7ab552", "#cfe59a"]] }),
  "farm/about-hero.jpg": () => field({ w: W, h: H, sky: ["#a9b9c4", "#e8d2a8", "#f0b878"], sun: "#fff6dc", hills: ["#7b8b52", "#5a7438", "#3c5a27", "#22401a"], seed: 26, greenhouses: 3, sunY: 0.5 }),
  "farm/about-approach.jpg": () => greenhouse({ w: 1800, h: 2200, bg: ["#cfd8c0", "#879a6c"], light: "#ffffff", floor: "#46583a", rosette: ["#4a8a34", "#6aa84a", "#b6d98a"], seed: 27, rows: 2, vpX: 0.5, vpY: 0.32 }),
  "farm/about-community.jpg": () => crates({ w: 1800, h: 2200, seed: 28, surface: ["#bda784", "#8f7552"], produce: [["#1f5a22", "#2b6a2a", "#4f8a3c"], ["#8d1f3a", "#a32a48", "#5f9a3e"], ["#6fae3f", "#86c04f", "#cfe59a"]] }),
  "farm/hydroponics-hero.jpg": () => rootsHarvest({ w: W, h: H, seed: 29, bg: ["#173a22", "#061409"], head: ["#3a7a2e", "#5a9a40", "#9cc86a"] }),
  "farm/hydro-environment.jpg": () => greenhouse({ w: W, h: H, bg: ["#c7d3cf", "#748a7a"], light: "#f2fbff", floor: "#2c3a30", rosette: ["#2f6b2a", "#4f8a3c", "#9cc86a"], seed: 30, rows: 4, vpX: 0.42, vpY: 0.45, arches: 12 }),
  "farm/order-hero.jpg": () => bowl({ w: W, h: H, seed: 31, surface: "#efe7cf", greens: ["#1f5a22", "#3d8a2f", "#86c04f", "#a32a48"] }),
  "farm/business-hero.jpg": () => crates({ w: W, h: H, seed: 32, surface: ["#a99272", "#7c6447"], produce: [["#2b6a2a", "#4f8a3c", "#9bc96a"], ["#6fae3f", "#86c04f", "#cfe59a"], ["#3d8a2f", "#4c9a38", "#8fc062"]] }),
  "farm/franchise.jpg": () => field({ w: W, h: H, sky: ["#8fa6a8", "#d7d8b8", "#e9cf98"], sun: "#ffffff", hills: ["#7d8c58", "#5d7540", "#41602d", "#29481d"], seed: 33, greenhouses: 5, sunY: 0.42 }),
  "farm/contact-hero.jpg": () => field({ w: W, h: H, sky: ["#2b3b4a", "#c27a52", "#e8a35e"], sun: "#ffd9a0", hills: ["#3e4a2a", "#2d3d1f", "#1e2f15", "#11200c"], seed: 34, greenhouses: 2, sunY: 0.55 }),
  "farm/faq-hero.jpg": () => texture({ w: W, h: H, seed: 36, base: "#1d4a24", leafC: ["#2b6a2a", "#4f8a3c", "#6fae3f", "#14532D"], shape: "round" }),
  // process
  "process/grow.jpg": () => trays({ w: 1600, h: 1200, seed: 41 }),
  "process/harvest.jpg": () => rootsHarvest({ w: 1600, h: 1200, seed: 42, bg: ["#2a3d25", "#0c160b"], head: ["#5c9a3c", "#7fb84f", "#c3e08e"] }),
  "process/deliver.jpg": () => crates({ w: 1600, h: 1200, seed: 43, surface: ["#d6c7a3", "#b39d73"], produce: [["#2b6a2a", "#4f8a3c", "#9bc96a"], ["#8d1f3a", "#a32a48", "#5f9a3e"], ["#6f3f7a", "#8a5a95", "#b98ac0"]] }),
  // video posters (16:9)
  "video-posters/sunrise-poster.jpg": () => field({ w: PW, h: PH, sky: ["#1d2a3a", "#d98a4e", "#f6c06a"], sun: "#fff0c0", hills: ["#4a5a30", "#34492a", "#22391b", "#122510"], seed: 51, sunY: 0.52 }),
  "video-posters/seed-poster.jpg": () => sprout({ w: PW, h: PH, seed: 52 }),
  "video-posters/polyhouse-poster.jpg": () => greenhouse({ w: PW, h: PH, bg: ["#e0e6d2", "#9aaa7c"], light: "#ffffff", floor: "#4a5c3a", rosette: ["#2f6b2a", "#4f8a3c", "#a7cf73"], seed: 53, rows: 6, vpY: 0.4 }),
  "video-posters/harvesting-poster.jpg": () => rootsHarvest({ w: PW, h: PH, seed: 54, bg: ["#3a4b2e", "#121a0e"], head: ["#4f8a3c", "#6fae3f", "#b9dc84"] }),
  "video-posters/packing-poster.jpg": () => crates({ w: PW, h: PH, seed: 55, surface: ["#e4dcc4", "#c2b393"], produce: [["#1f5a22", "#2b6a2a", "#4f8a3c"], ["#6fae3f", "#86c04f", "#cfe59a"], ["#8d1f3a", "#a32a48", "#5f9a3e"]] }),
  // instagram-ready grid (square)
  "instagram/farm-update-1.jpg": () => texture({ w: 1200, h: 1200, seed: 61, base: "#173d1c", leafC: ["#2b6a2a", "#3e7f33", "#4f8a3c"] }),
  "instagram/farm-update-2.jpg": () => texture({ w: 1200, h: 1200, seed: 62, base: "#4a1426", leafC: ["#8d1f3a", "#a32a48", "#6a8f3a"], shape: "spade" }),
  "instagram/farm-update-3.jpg": () => trays({ w: 1200, h: 1200, seed: 63 }),
  "instagram/farm-update-4.jpg": () => texture({ w: 1200, h: 1200, seed: 64, base: "#5e8a34", leafC: ["#86c04f", "#a9d46f", "#cfe59a"], shape: "round", vein: "rgba(255,255,230,0.5)" }),
  "instagram/farm-update-5.jpg": () => texture({ w: 1200, h: 1200, seed: 65, base: "#2c1633", leafC: ["#5e2f68", "#7d4d88", "#9b5c9c"], shape: "round", vein: "rgba(240,220,250,0.5)" }),
  "instagram/farm-update-6.jpg": () => texture({ w: 1200, h: 1200, seed: 66, base: "#22401a", leafC: ["#3d8a2f", "#4c9a38", "#5fae45"], shape: "lance" }),
};
for (const [slug, fn] of Object.entries(products)) jobs[`products/${slug}.jpg`] = () => productPlate(1000, 1250, fn(1000, 1250));

jobs["brand/og-image.jpg"] = () =>
  shell(
    1200,
    630,
    `<rect width="1200" height="630" fill="#073E19"/>
    ${leaf({ x: 980, y: 700, L: 520, W: 220, rot: -25, fill: "#14532D", vein: "rgba(244,242,221,0.12)" })}
    ${leaf({ x: 1110, y: 680, L: 420, W: 170, rot: 18, fill: "#0e4a22", vein: "rgba(244,242,221,0.12)" })}
    <text x="90" y="300" font-family="DejaVu Serif, Georgia, serif" font-size="104" fill="#F4F2DD" letter-spacing="6">HI GREENS</text>
    <text x="94" y="380" font-family="DejaVu Sans, Arial, sans-serif" font-size="38" fill="#A8B99A">Fresh Greens. Grown Better.</text>
    <text x="94" y="520" font-family="DejaVu Sans, Arial, sans-serif" font-size="26" fill="#F4F2DD" opacity="0.7">Hydroponic farm · Rajahmundry, Andhra Pradesh</text>`,
    { vignette: 0.3, grain: 0.05 }
  );

const only = process.argv[2];
for (const [path, fn] of Object.entries(jobs)) {
  if (only && !path.includes(only)) continue;
  const out = join(root, path);
  mkdirSync(dirname(out), { recursive: true });
  await sharp(Buffer.from(fn())).jpeg({ quality: 80, mozjpeg: true, progressive: true }).toFile(out);
  console.log("✓", path);
}
