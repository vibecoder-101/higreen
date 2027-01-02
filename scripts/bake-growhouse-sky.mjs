/**
 * Evening sky reflected by the steel and film of the 3D growhouse (components/growhouse).
 * Blurred here for each roughness level, because doing it in the visitor's browser holds up
 * scrolling. Change the sky below, then run: npm run bake:sky
 *
 * Picture layout: six cube faces side by side (+x -x +y -y +z -z), one row per level
 * (64, 32, 16, 8 px). Values are stored as sqrt(value / 8).
 */
import sharp from "sharp";

const OUT = "public/models/growhouse/sky.png";
const SIZES = [64, 32, 16, 8];
const PEAK = 8;
const SAMPLES = 384;

const norm = (v) => { const l = Math.hypot(...v); return v.map((c) => c / l); };
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const mix = (a, b, t) => a.map((c, i) => c + (b[i] - c) * t);
const smoothstep = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

const SUN = norm([-0.62, 0.36, -0.7]);
/** Long soft lights that give the steel its clean highlights: position, width, height, brightness. */
const STRIPS = [
  { at: [14, 15, 12], w: 20, h: 1, v: 5 },
  { at: [-20, 9, 10], w: 1, h: 9, v: 1.6 },
].map((s) => {
  const far = Math.hypot(...s.at);
  const n = norm(s.at);
  const x = norm(cross([0, 1, 0], n));
  return { ...s, far, n, x, y: cross(n, x) };
});

function sky(d) {
  let c = mix([0.82, 0.84, 0.8], [0.34, 0.48, 0.58], smoothstep(-0.02, 0.6, d[1]));
  const sun = Math.max(0, dot(d, SUN)) ** 10;
  c = [c[0] + 3.2 * sun, c[1] + 2.4 * sun, c[2] + 1.5 * sun];
  c = mix(c, [0.035, 0.06, 0.035], 1 - smoothstep(-0.1, 0.03, d[1]));
  for (const s of STRIPS) {
    const k = dot(d, s.n);
    if (k <= 0) continue;
    const u = Math.abs((dot(d, s.x) / k) * s.far) - s.w / 2;
    const v = Math.abs((dot(d, s.y) / k) * s.far) - s.h / 2;
    c = mix(c, [s.v, s.v, s.v * 0.95], 1 - smoothstep(-0.15, 0.15, Math.max(u, v)));
  }
  return c;
}

/** World direction of a texel. three mirrors x when it reads an ordinary cube texture. */
function direction(face, u, v) {
  const d = [[1, -v, -u], [-1, -v, u], [u, 1, v], [u, -1, -v], [u, -v, 1], [-u, -v, -1]][face];
  return norm([-d[0], d[1], d[2]]);
}

/** Average of the sky as seen by a surface of this roughness (GGX, viewed straight on). */
function blurred(n, roughness) {
  if (roughness === 0) return sky(n);
  const a2 = roughness ** 4;
  const t = norm(cross(Math.abs(n[1]) < 0.99 ? [0, 1, 0] : [1, 0, 0], n));
  const b = cross(n, t);
  const sum = [0, 0, 0];
  let weight = 0;
  for (let i = 0; i < SAMPLES; i++) {
    const x = (i + 0.5) / SAMPLES;
    const phi = i * 2.399963229728653;
    const cos = Math.sqrt((1 - x) / (1 + (a2 - 1) * x));
    const sin = Math.sqrt(1 - cos * cos);
    const h = [0, 1, 2].map((k) => t[k] * sin * Math.cos(phi) + b[k] * sin * Math.sin(phi) + n[k] * cos);
    const light = h.map((c, k) => 2 * cos * c - n[k]);
    const facing = dot(light, n);
    if (facing <= 0) continue;
    const c = sky(light);
    for (let k = 0; k < 3; k++) sum[k] += c[k] * facing;
    weight += facing;
  }
  return sum.map((c) => c / weight);
}

const width = SIZES[0] * 6;
const height = SIZES.reduce((a, b) => a + b, 0);
const out = Buffer.alloc(width * height * 3);
let top = 0;
SIZES.forEach((size, level) => {
  const roughness = 1 - Math.sqrt(1 - level / (SIZES.length - 1));
  for (let face = 0; face < 6; face++)
    for (let y = 0; y < size; y++)
      for (let x = 0; x < size; x++) {
        const c = blurred(direction(face, ((x + 0.5) / size) * 2 - 1, ((y + 0.5) / size) * 2 - 1), roughness);
        const at = ((top + y) * width + face * size + x) * 3;
        for (let k = 0; k < 3; k++) out[at + k] = Math.round(Math.sqrt(Math.min(1, c[k] / PEAK)) * 255);
      }
  top += size;
});
const info = await sharp(out, { raw: { width, height, channels: 3 } }).png({ compressionLevel: 9 }).toFile(OUT);
console.log(`${OUT}: ${info.width}×${info.height}, ${Math.round(info.size / 1024)} KB`);
