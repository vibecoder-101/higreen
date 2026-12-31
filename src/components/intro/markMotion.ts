import { gsap } from "@/lib/gsap";
import { LOGO } from "@/components/shared/logoPaths";

/**
 * The official mark at any moment of its growth, in the logo's own units
 * (182 × 158, see shared/logoPaths.ts).
 *
 * It starts as one slim stem on the centre line and opens sideways from the top
 * down, the way a sprout parts. Every in-between is the real outline, only
 * narrower, so no shape other than the client's logo is ever on screen.
 */

const HEIGHT = 158;
export const CENTRE = 91;
/** How far the base trails the top while opening. */
const TRAIL = 0.42;
const ease = gsap.parseEase("power3.inOut");
const num = (v: number) => v.toFixed(2);

/** Width of the mark at height y: 0 is the bare stem, 1 the finished logo. */
export function spread(open: number, y: number) {
  return ease(Math.min(1, Math.max(0, open * (1 + TRAIL) - TRAIL * (y / HEIGHT))));
}

export const STEM_WIDTH = 2.6;
/** Height down to which the stem has already parted into two halves. */
export function splitPoint(open: number) {
  let y = 0;
  // The halves are 22 apart at top and foot, and far wider around the leaf.
  while (y < HEIGHT && spread(open, y) * (y > 26 && y < 131 ? 70 : 22) > STEM_WIDTH * 0.6) y += 1;
  return y;
}

/* ---- Outlines as dense point lists, so edges bend smoothly while opening. ---- */
type Point = readonly [number, number];

function outline(x: number, y: number) {
  const points: Point[] = [[x, y]];
  const api = {
    line: (toX: number, toY: number) => {
      const [fromX, fromY] = points[points.length - 1];
      const n = Math.max(1, Math.ceil(Math.abs(toY - fromY) / 5));
      for (let i = 1; i <= n; i++) points.push([fromX + ((toX - fromX) * i) / n, fromY + ((toY - fromY) * i) / n]);
      return api;
    },
    arc: (cx: number, cy: number, r: number, a: number, b: number) => {
      const n = Math.ceil(Math.abs(b - a) / 0.05);
      for (let i = 0; i <= n; i++) points.push([cx + r * Math.cos(a + ((b - a) * i) / n), cy + r * Math.sin(a + ((b - a) * i) / n)]);
      return api;
    },
    points: () => points,
  };
  return api;
}

const biteHalf = Math.acos((99.15 - 80) / 53.15);
const waistL = Math.asin(35.2 / 37.8);
const waistR = Math.asin(35.2 / 37.3);

const LEFT = outline(0, 0)
  .line(80, 0)
  .line(80, 78.85 - 53.15 * Math.sin(biteHalf))
  .arc(99.15, 78.85, 53.15, Math.PI + biteHalf, Math.PI - biteHalf)
  .line(80, HEIGHT)
  .line(0, HEIGHT)
  .line(0, 143.2)
  .arc(24 - 37.8, 108, 37.8, waistL, 0)
  .line(24, 50)
  .arc(24 - 37.8, 50, 37.8, 0, -waistL)
  .points();

const RIGHT = outline(102, 0)
  .line(182, 0)
  .line(182, 14.8)
  .arc(157 + 37.3, 50, 37.3, Math.PI + waistR, Math.PI)
  .line(157, 108)
  .arc(157 + 37.3, 108, 37.3, Math.PI, Math.PI - waistR)
  .line(182, HEIGHT)
  .line(102, HEIGHT)
  .line(102, 131.3)
  .line(135, 131.3)
  .line(135, 26)
  .line(102, 26)
  .points();

/** top: the height the stem has reached so far; the halves never rise above it. */
const trace = (points: Point[], open: number, top: number) =>
  `M${points.map(([x, y]) => `${num(CENTRE + (x - CENTRE) * spread(open, y))} ${num(Math.max(y, top))}`).join("L")}Z`;

export const leftHalf = (open: number, top: number) => (open >= 1 ? LOGO.mark.left : trace(LEFT, open, top));
export const rightHalf = (open: number, top: number) => (open >= 1 ? LOGO.mark.right : trace(RIGHT, open, top));

/** A drop of water, its lowest point on the origin. */
export const DROP = "M0 -19C4.6 -12.4 6.6 -8.9 6.6 -5.9C6.6 -2.5 3.7 0 0 0C-3.7 0 -6.6 -2.5 -6.6 -5.9C-6.6 -8.9 -4.6 -12.4 0 -19Z";

/** The leaf hinges where it meets the right half, travels with it, and grows along its own axis. */
const LEAF = { x: 137, y: 90, axis: -145.6 };
export function leafTransform(open: number, length: number, width: number, swing: number) {
  const { x, y, axis } = LEAF;
  const hinge = CENTRE + (x - CENTRE) * spread(open, y);
  return `translate(${num(hinge)} ${y}) rotate(${num(swing + axis)}) scale(${length.toFixed(4)} ${width.toFixed(4)}) rotate(${-axis}) translate(${-x} ${-y})`;
}
