/** The growhouse drawing: every dimension in metres, and the order it goes up in. */
export const HALF_WIDTH = 3.6;
export const EAVE = 2.3;
export const RISE = 1.85;
export const LENGTH = 11;
export const BAYS = 5;
export const DOOR = 0.66;

/** Hoops are rolled to one constant radius. */
export const HOOP_RADIUS = (HALF_WIDTH ** 2 + RISE ** 2) / (2 * RISE);
export const HOOP_ANGLE = Math.asin(HALF_WIDTH / HOOP_RADIUS);
const HOOP_CENTRE = EAVE + RISE - HOOP_RADIUS;

/** Front gable (towards the viewer) first. */
export const FRAMES = Array.from({ length: BAYS + 1 }, (_, i) => LENGTH / 2 - (i * LENGTH) / BAYS);

/** Height of the hoop above the ground at a distance `x` from the centre line. */
export const hoopHeight = (x: number) => HOOP_CENTRE + Math.sqrt(HOOP_RADIUS ** 2 - x * x);

/** Point on the hoop: t = 0 at the ridge, 1 at the eave. */
export const hoopPoint = (t: number) => {
  const a = t * HOOP_ANGLE;
  return { x: HOOP_RADIUS * Math.sin(a), y: HOOP_CENTRE + HOOP_RADIUS * Math.cos(a) };
};

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
export const smooth = (v: number) => v * v * (3 - 2 * v);
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
/** Eased 0..1 progress of one step between two moments of the build. */
export const step = (q: number, from: number, to: number) => smooth(clamp01((q - from) / (to - from)));

/** Repeatable randomness, so every visit shows the same field. */
export const seeded = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

/** When each of the four chapters of the build is complete (0..1 of the scroll). */
export const CHAPTERS = [0.44, 0.66, 0.8, 0.97] as const;
