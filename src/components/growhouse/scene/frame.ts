import { BufferAttribute, BufferGeometry, Color, DynamicDrawUsage, Group, InstancedMesh, Matrix4, Mesh, MeshStandardMaterial, Quaternion, Vector3 } from "three";
import { DOOR, EAVE, FRAMES, HALF_WIDTH, LENGTH, hoopHeight, hoopPoint, step } from "./plan";

type V3 = [number, number, number];
interface Member {
  from: V3;
  to: V3;
  /** Section across the member: width and depth. */
  w: number;
  d: number;
  start: number;
  end: number;
  /** `extend` runs out from its first end; `rise` comes up out of the ground at full length. */
  how: "extend" | "rise";
}

const UP = new Vector3(0, 1, 0);

/** A unit bar along +Y. Square sections get softened corners so their edges catch the light. */
function bar(round: boolean, detail: number) {
  const ring: { x: number; z: number; nx: number; nz: number }[] = [];
  if (round) {
    for (let i = 0; i <= detail; i++) {
      const a = (i / detail) * Math.PI * 2;
      ring.push({ x: Math.cos(a) * 0.5, z: Math.sin(a) * 0.5, nx: Math.cos(a), nz: Math.sin(a) });
    }
  } else {
    const r = 0.09;
    for (let c = 0; c <= 4; c++) {
      for (let k = 0; k < (c === 4 ? 1 : 3); k++) {
        const a = (c % 4) * (Math.PI / 2) + (k / 2) * (Math.PI / 2);
        const cx = [1, -1, -1, 1][c % 4] * (0.5 - r);
        const cz = [1, 1, -1, -1][c % 4] * (0.5 - r);
        ring.push({ x: cx + Math.cos(a) * r, z: cz + Math.sin(a) * r, nx: Math.cos(a), nz: Math.sin(a) });
      }
    }
  }
  const n = ring.length;
  const pos: number[] = [];
  const nor: number[] = [];
  const index: number[] = [];
  for (const y of [0, 1]) for (const p of ring) { pos.push(p.x, y, p.z); nor.push(p.nx, 0, p.nz); }
  for (let i = 0; i < n - 1; i++) index.push(i, n + i, i + 1, i + 1, n + i, n + i + 1);
  for (const y of [0, 1]) {
    const c = pos.length / 3;
    pos.push(0, y, 0); nor.push(0, y * 2 - 1, 0);
    for (const p of ring) { pos.push(p.x, y, p.z); nor.push(0, y * 2 - 1, 0); }
    for (let i = 1; i < n; i++) index.push(...(y ? [c, c + i + 1, c + i] : [c, c + i, c + i + 1]));
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new BufferAttribute(new Float32Array(pos), 3));
  g.setAttribute("normal", new BufferAttribute(new Float32Array(nor), 3));
  g.setIndex(index);
  return g;
}

/** One instanced set of straight members that share a material. */
class Members {
  readonly mesh: InstancedMesh;
  private readonly poses: { at: Vector3; dir: Vector3; turn: Quaternion; length: number }[];
  private readonly built: Float32Array;
  constructor(geometry: BufferGeometry, material: MeshStandardMaterial, private readonly list: Member[]) {
    this.mesh = new InstancedMesh(geometry, material, list.length);
    this.mesh.instanceMatrix.setUsage(DynamicDrawUsage);
    this.mesh.frustumCulled = false;
    this.mesh.castShadow = this.mesh.receiveShadow = true;
    this.built = new Float32Array(list.length).fill(-1);
    this.poses = list.map((m) => {
      const at = new Vector3(...m.from);
      const dir = new Vector3(...m.to).sub(at);
      const length = dir.length();
      dir.divideScalar(length);
      return { at, dir, length, turn: new Quaternion().setFromUnitVectors(UP, dir) };
    });
  }
  update(q: number) {
    let moved = false;
    const m = new Matrix4();
    const p = new Vector3();
    const s = new Vector3();
    this.list.forEach((b, i) => {
      const k = Math.fround(step(q, b.start, b.end));
      // Steel already in place is left alone.
      if (k === this.built[i]) return;
      this.built[i] = k;
      moved = true;
      const pose = this.poses[i];
      p.copy(pose.at);
      if (b.how === "rise") p.addScaledVector(pose.dir, (k - 1) * pose.length);
      const shown = k > 0.0005 ? 1 : 0;
      s.set(b.w * shown, pose.length * (b.how === "extend" ? k : 1) * shown, b.d * shown);
      this.mesh.setMatrixAt(i, m.compose(p, pose.turn, s));
    });
    if (moved) this.mesh.instanceMatrix.needsUpdate = true;
  }
}

/** The roof hoops: each half is swept from its eave until the two meet at the ridge. */
class Hoops {
  readonly mesh: Mesh;
  private readonly rings = 44;
  private readonly sides: number;
  private readonly pos: BufferAttribute;
  private readonly nor: BufferAttribute;
  private readonly swept = FRAMES.map(() => -1);
  constructor(material: MeshStandardMaterial, sides: number) {
    this.sides = sides;
    const halves = FRAMES.length * 2;
    const per = (this.rings + 1) * (sides + 1);
    const g = new BufferGeometry();
    this.pos = new BufferAttribute(new Float32Array(halves * per * 3), 3).setUsage(DynamicDrawUsage);
    this.nor = new BufferAttribute(new Float32Array(halves * per * 3), 3).setUsage(DynamicDrawUsage);
    const index: number[] = [];
    for (let h = 0; h < halves; h++)
      for (let r = 0; r < this.rings; r++)
        for (let s = 0; s < sides; s++) {
          const a = h * per + r * (sides + 1) + s;
          const b = a + sides + 1;
          if (h % 2) index.push(a, a + 1, b, b, a + 1, b + 1);
          else index.push(a, b, a + 1, a + 1, b, b + 1);
        }
    g.setAttribute("position", this.pos);
    g.setAttribute("normal", this.nor);
    g.setIndex(index);
    this.mesh = new Mesh(g, material);
    this.mesh.frustumCulled = false;
    this.mesh.castShadow = this.mesh.receiveShadow = true;
  }
  static window(i: number): [number, number] {
    return [0.255 + i * 0.015, 0.345 + i * 0.015];
  }
  update(q: number) {
    let moved = false;
    FRAMES.forEach((z, i) => {
      const grown = step(q, ...Hoops.window(i));
      if (grown === this.swept[i]) return;
      this.swept[i] = grown;
      moved = true;
      let v = i * 2 * (this.rings + 1) * (this.sides + 1);
      const radius = (i === 0 || i === FRAMES.length - 1 ? 0.042 : 0.034) * (grown > 0.001 ? 1 : 0);
      for (const side of [-1, 1]) {
        for (let r = 0; r <= this.rings; r++) {
          const t = 1 - grown * Math.min(1, r / (this.rings - 1));
          const p = hoopPoint(t);
          const ahead = hoopPoint(t + 0.01);
          const len = Math.hypot(ahead.x - p.x, ahead.y - p.y);
          const nx = (p.y - ahead.y) / len;
          const ny = (ahead.x - p.x) / len;
          const thick = r === this.rings ? 0 : radius;
          for (let s = 0; s <= this.sides; s++) {
            const a = (s / this.sides) * Math.PI * 2;
            const c = Math.cos(a);
            const n = Math.sin(a);
            this.nor.setXYZ(v, nx * c * side, ny * c, n);
            this.pos.setXYZ(v++, (p.x + nx * c * thick) * side, p.y + ny * c * thick, z + n * thick);
          }
        }
      }
    });
    if (moved) this.pos.needsUpdate = this.nor.needsUpdate = true;
  }
}

/** Galvanised frame, footings and the white growing channels inside. */
export function createFrame(detail: "high" | "low") {
  const group = new Group();
  const steel = new MeshStandardMaterial({ color: new Color("#aebbc2"), metalness: 0.9, roughness: 0.34 });
  const concrete = new MeshStandardMaterial({ color: new Color("#8b8a84"), roughness: 0.95 });
  const pvc = new MeshStandardMaterial({ color: new Color("#eef0ea"), roughness: 0.42 });

  const square: Member[] = [];
  const round: Member[] = [];
  const pads: Member[] = [];
  const white: Member[] = [];
  const W = HALF_WIDTH;
  const front = FRAMES[0];
  const back = FRAMES[FRAMES.length - 1];
  const beam = (list: Member[], from: V3, to: V3, w: number, d: number, start: number, end: number, how: Member["how"] = "extend") => list.push({ from, to, w, d, start, end, how });

  FRAMES.forEach((z, i) => {
    for (const s of [-1, 1]) {
      const at = 0.06 + i * 0.017 + (s > 0 ? 0.006 : 0);
      beam(pads, [s * W, -0.25, z], [s * W, 0.05, z], 0.34, 0.34, at, at + 0.035, "rise");
      beam(square, [s * W, -0.05, z], [s * W, EAVE + 0.02, z], 0.095, 0.095, at + 0.012, at + 0.09, "rise");
      beam(square, [s * W, 0.05, z], [s * W, 0.066, z], 0.2, 0.2, at + 0.05, at + 0.07);
      // Cap where column, eave beam and hoop meet.
      beam(square, [s * W, EAVE - 0.06, z], [s * W, EAVE + 0.1, z], 0.125, 0.125, 0.25 + i * 0.015, 0.275 + i * 0.015);
    }
    // Tie across the frame, with two struts up to the hoop.
    beam(round, [-W, EAVE, z], [W, EAVE, z], 0.055, 0.055, 0.225 + i * 0.013, 0.3 + i * 0.013);
    for (const s of [-1, 1]) {
      const top = hoopPoint(0.5);
      beam(round, [s * 0.95, EAVE, z], [s * top.x, top.y, z], 0.042, 0.042, 0.335 + i * 0.012, 0.38 + i * 0.012);
    }
  });

  for (const s of [-1, 1]) {
    beam(square, [s * W, EAVE, front + 0.06], [s * W, EAVE, back - 0.06], 0.07, 0.1, 0.19, 0.29);
    beam(square, [s * W, 0.1, front], [s * W, 0.1, back], 0.055, 0.055, 0.185, 0.27);
    for (const t of [0.36, 0.72]) {
      const p = hoopPoint(t);
      beam(round, [s * p.x, p.y - 0.045, front], [s * p.x, p.y - 0.045, back], 0.04, 0.04, 0.355, 0.43);
    }
    // Wind bracing in the two end bays.
    beam(round, [s * W, 0.12, FRAMES[1]], [s * W, EAVE - 0.08, front], 0.04, 0.04, 0.375, 0.425);
    beam(round, [s * W, 0.12, FRAMES[FRAMES.length - 2]], [s * W, EAVE - 0.08, back], 0.04, 0.04, 0.385, 0.435);
    for (const z of [front, back]) {
      const late = z === back ? 0.01 : 0;
      beam(square, [s * DOOR, 0, z], [s * DOOR, hoopHeight(DOOR), z], 0.07, 0.07, 0.34 + late, 0.405 + late);
      beam(square, [s * W, 0.1, z], [s * DOOR, 0.1, z], 0.055, 0.055, 0.25 + late, 0.3 + late);
      beam(round, [s * (DOOR + 0.03), 0.14, z], [s * (W - 0.05), EAVE - 0.1, z], 0.04, 0.04, 0.385 + late, 0.43 + late);
    }
  }
  beam(round, [0, EAVE + RISE_LINE(), front], [0, EAVE + RISE_LINE(), back], 0.05, 0.05, 0.345, 0.42);
  for (const [y, z] of [[1.02, front], [2.02, front], [3.2, front], [3.2, back]] as const) beam(square, [-DOOR, y, z], [DOOR, y, z], 0.055, 0.055, 0.39, 0.43);

  // Growing channels: four benches either side of a central walkway.
  BENCHES.forEach((x, b) => {
    for (let k = 0; k < CHANNELS; k++) {
      const cx = x + (k - (CHANNELS - 1) / 2) * CHANNEL_GAP;
      const t = 0.655 + b * 0.006 + k * 0.006;
      beam(white, [cx, CHANNEL_Y, CROP_FRONT + 0.16], [cx, CHANNEL_Y, CROP_BACK - 0.16], 0.13, 0.07, t, t + 0.1);
    }
    for (let j = 0; j < 5; j++) {
      const z = CROP_FRONT + 0.05 + (j / 4) * (CROP_BACK - CROP_FRONT - 0.1);
      const t = 0.635 + j * 0.006;
      for (const s of [-1, 1]) beam(round, [x + s * 0.44, 0, z], [x + s * 0.44, CHANNEL_Y - 0.03, z], 0.035, 0.035, t, t + 0.04, "rise");
      beam(round, [x - 0.5, CHANNEL_Y - 0.05, z], [x + 0.5, CHANNEL_Y - 0.05, z], 0.035, 0.035, t + 0.02, t + 0.05);
    }
    // Water supply along the head of each bench.
    beam(white, [x - 0.52, CHANNEL_Y + 0.02, CROP_FRONT + 0.2], [x + 0.52, CHANNEL_Y + 0.02, CROP_FRONT + 0.2], 0.06, 0.06, 0.75, 0.785);
  });

  const sides = detail === "high" ? 14 : 8;
  const sets = [new Members(bar(false, 0), steel, square), new Members(bar(true, sides), steel, round), new Members(bar(false, 0), concrete, pads), new Members(bar(false, 0), pvc, white)];
  const hoops = new Hoops(steel, sides);
  group.add(hoops.mesh, ...sets.map((s) => s.mesh));
  return {
    group,
    update(q: number) {
      for (const s of sets) s.update(q);
      hoops.update(q);
    },
  };
}

const RISE_LINE = () => hoopHeight(0) - EAVE - 0.05;

export const BENCHES = [-2.72, -1.4, 1.4, 2.72];
export const CHANNELS = 4;
export const CHANNEL_GAP = 0.27;
export const CHANNEL_Y = 0.78;
export const CROP_FRONT = LENGTH / 2 - 0.75;
export const CROP_BACK = -LENGTH / 2 + 0.75;
