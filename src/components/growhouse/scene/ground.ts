import { BufferAttribute, BufferGeometry, Color, DoubleSide, Group, IcosahedronGeometry, InstancedBufferAttribute, InstancedMesh, Matrix4, Mesh, MeshDepthMaterial, MeshLambertMaterial, MeshStandardMaterial, PlaneGeometry, Quaternion, RGBADepthPacking, RepeatWrapping, SRGBColorSpace, Vector3, type Texture, type WebGLProgramParametersWithUniforms } from "three";
import { mergeVertices } from "three/addons/utils/BufferGeometryUtils.js";
import { DOOR, HALF_WIDTH, LENGTH, clamp01, mix, seeded, smooth, step } from "./plan";

const PLOT = { x: HALF_WIDTH + 1.1, z: LENGTH / 2 + 1.2 };
const REACH = 12.4;
/** The field melts into the page between these distances from the centre, in metres. */
export const FIELD = [7.4, 12.2] as const;

/** Smooth repeatable value noise for the lie of the land. */
const rough = (() => {
  const r = seeded(11);
  const grid = Array.from({ length: 64 * 64 }, r);
  const at = (x: number, y: number) => grid[(((y % 64) + 64) % 64) * 64 + (((x % 64) + 64) % 64)];
  return (x: number, y: number) => {
    const i = Math.floor(x);
    const j = Math.floor(y);
    const u = smooth(x - i);
    const v = smooth(y - j);
    return mix(mix(at(i, j), at(i + 1, j), u), mix(at(i, j + 1), at(i + 1, j + 1), u), v) * 2 - 1;
  };
})();
/** Distance outside the building's footprint, and outside the cleared plot. */
const outside = (x: number, z: number, hx: number, hz: number) => Math.hypot(Math.max(0, Math.abs(x) - hx), Math.max(0, Math.abs(z) - hz));

/** Heaps of soil left on the plot before it is levelled. */
const HEAPS = [[-2.3, 3.6, 1.5, 0.62], [1.7, 4.4, 1.25, 0.5], [2.6, 0.9, 1.6, 0.66], [-1.2, 0.2, 1.3, 0.42], [-3, -2.6, 1.7, 0.6], [1.1, -2.8, 1.5, 0.55], [3.1, -4.6, 1.3, 0.5], [-0.8, -5, 1.4, 0.45]];

/** The page's own green, a little lit where the sun comes up behind the building (display values, dithered). */
export const PAGE_GLSL = /* glsl */ `
  uniform vec3 uPage; uniform vec4 uGlow;
  vec3 pageAt(vec2 px) { vec2 d = (px - uGlow.xy) / (uGlow.z * vec2(1.25, .74)); float g = exp(-dot(d, d) * 2.2) * uGlow.w;
    float n = fract(52.9829189 * fract(dot(px, vec2(.06711056, .00583715)))) - .5;
    return uPage + vec3(.12, .125, .07) * g + n / 255.; }`;
/** Every ground material ends by dissolving into the page, so the field has no edge. */
export const FADE = /* glsl */ `
  { float away = length(vField.xz / vec2(1., 1.16)); float melt = max(smoothstep(uFade.x, uFade.y, away), 1. - smoothstep(uFade.z, uFade.w, gl_FragCoord.y));
    gl_FragColor.rgb = mix(gl_FragColor.rgb, pageAt(gl_FragCoord.xy), melt); }`;
export interface PageBlend {
  uPage: { value: Color };
  /** Where the field melts away: from and to, in metres from the centre, then in px above the captions. */
  uFade: { value: [number, number, number, number] };
  /** Centre x, y, spread (drawing-buffer px) and strength of the light behind the building. */
  uGlow: { value: [number, number, number, number] };
  [key: string]: { value: unknown };
}

export async function createGround(detail: "high" | "low", page: PageBlend, load: (src: string) => Texture, breathe: () => Promise<unknown>) {
  const group = new Group();
  const level = { value: 0 };
  const built = { value: 0 };

  const cells = detail === "high" ? 170 : 100;
  const g = new PlaneGeometry(REACH * 2, REACH * 2 * 1.16, cells, cells).rotateX(-Math.PI / 2);
  const p = g.getAttribute("position") as BufferAttribute;
  const before = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i);
    const z = p.getZ(i);
    const off = smooth(clamp01((outside(x, z, HALF_WIDTH + 0.15, LENGTH / 2 + 0.15) - 0.05) / 0.7));
    const field = rough(x * 0.9, z * 0.9) * 0.05 + rough(x * 2.3 + 9, z * 2.3) * 0.03;
    const finished = field * off + off * 0.03 - 0.01;
    let heap = rough(x * 1.3 + 4, z * 1.3) * 0.06 + rough(x * 3.1, z * 3.1 + 7) * 0.035;
    for (const [hx, hz, r, h] of HEAPS) {
      const d = Math.hypot(x - hx + rough(x * 1.7, z * 1.7) * 0.25, z - hz + rough(z * 1.7, x * 1.7) * 0.25) / r;
      if (d < 1) heap += h * (1 - d * d) ** 2;
    }
    p.setY(i, finished);
    before.set([x, mix(heap, finished, off), z], i * 3);
  }
  await breathe();
  // Leave out the corners, which have already melted away.
  const all = g.index!;
  const kept: number[] = [];
  for (let i = 0; i < all.count; i += 3) {
    const tri = [all.getX(i), all.getX(i + 1), all.getX(i + 2)];
    if (tri.some((v) => Math.hypot(p.getX(v), p.getZ(v) / 1.16) < FIELD[1])) kept.push(...tri);
  }
  g.setIndex(kept);
  g.computeVertexNormals();
  const heaped = new BufferGeometry();
  heaped.setAttribute("position", new BufferAttribute(before, 3));
  heaped.setIndex(g.index);
  heaped.computeVertexNormals();
  g.setAttribute("aHeap", new BufferAttribute(before, 3));
  g.setAttribute("aHeapNormal", heaped.getAttribute("normal"));

  await breathe();
  const map = load("/models/growhouse/soil-color.webp");
  map.colorSpace = SRGBColorSpace;
  const normalMap = load("/models/growhouse/soil-normal.webp");
  for (const t of [map, normalMap]) t.wrapS = t.wrapT = RepeatWrapping;
  const soil = new MeshStandardMaterial({ map, normalMap, roughness: 0.96, metalness: 0 });
  soil.onBeforeCompile = (s: WebGLProgramParametersWithUniforms) => {
    Object.assign(s.uniforms, page, { uLevel: level, uBuilt: built });
    s.vertexShader = s.vertexShader
      .replace("#include <common>", "#include <common>\nattribute vec3 aHeap; attribute vec3 aHeapNormal; uniform float uLevel; varying vec3 vField; varying float vHeap;")
      .replace("#include <beginnormal_vertex>", "#include <beginnormal_vertex>\nfloat lv = smoothstep(0., 1., clamp(uLevel * 1.7 - (6.5 - position.z) / 13. * .7, 0., 1.)); objectNormal = normalize(mix(aHeapNormal, objectNormal, lv));")
      .replace("#include <begin_vertex>", "vec3 transformed = mix(aHeap, position, lv); vField = position; vHeap = 1. - lv;");
    s.fragmentShader = s.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
        ${PAGE_GLSL} uniform vec4 uFade; uniform float uBuilt; varying vec3 vField; varying float vHeap;
        vec2 soilA() { return vField.xz * .3; }
        vec2 soilB() { return mat2(.79, -.61, .61, .79) * vField.xz * .23 + .37; }
        float patchy() { return smoothstep(.32, .68, .5 + .28*sin(vField.x*.83 + 1.3*sin(vField.z*.57)) + .22*sin(vField.z*1.21 - vField.x*.6)); }
        // 1 on the levelled, compacted floor inside the frame.
        float packed() { vec2 d = abs(vField.xz) - vec2(${HALF_WIDTH.toFixed(2)}, ${(LENGTH / 2).toFixed(2)}); return (1. - smoothstep(-.12, .2, max(d.x, d.y))) * (1. - vHeap); }`
      )
      .replace("#include <map_fragment>", `{ vec3 c = mix(texture2D(map, soilA()).rgb, texture2D(map, soilB()).rgb, patchy());
        float flat_ = packed(); float l = dot(c, vec3(.33)); c = mix(c, mix(vec3(.118,.075,.046), c, .45), flat_ * .8);
        vec2 d = abs(vField.xz) - vec2(${HALF_WIDTH.toFixed(2)}, ${(LENGTH / 2).toFixed(2)}); float edge = max(d.x, d.y);
        c *= 1. - uBuilt * (.34 * (1. - smoothstep(0., .5, abs(edge))) + .22 * (1. - smoothstep(-.4, .1, edge)));
        diffuseColor.rgb *= c * vec3(.74, .8, .88); }`)
      .replace("#include <normal_fragment_maps>", `{ vec3 a = texture2D(normalMap, soilA()).xyz * 2. - 1.; vec3 b = texture2D(normalMap, soilB()).xyz * 2. - 1.;
        b.xy = mat2(.79, .61, -.61, .79) * b.xy; vec3 m = mix(a, b, patchy()); m.xy *= mix(.72, .34, packed());
        vec3 N = normal; vec3 X = normalize((viewMatrix * vec4(1., 0., 0., 0.)).xyz); X = normalize(X - N * dot(N, X)); vec3 Z = cross(X, N);
        normal = normalize(X * m.x - Z * m.y + N * m.z); }`)
      .replace("#include <dithering_fragment>", FADE);
  };
  const land = new Mesh(g, soil);
  land.receiveShadow = true;
  land.renderOrder = 1;
  group.add(land);

  // Chalk lines: the footprint marked out on the levelled soil.
  const chalk = new MeshLambertMaterial({ color: "#f3efe2", transparent: true });
  const lines = [
    { from: [-HALF_WIDTH, LENGTH / 2], to: [HALF_WIDTH, LENGTH / 2] },
    { from: [HALF_WIDTH, LENGTH / 2], to: [HALF_WIDTH, -LENGTH / 2] },
    { from: [HALF_WIDTH, -LENGTH / 2], to: [-HALF_WIDTH, -LENGTH / 2] },
    { from: [-HALF_WIDTH, -LENGTH / 2], to: [-HALF_WIDTH, LENGTH / 2] },
  ].map(({ from, to }) => {
    const dx = to[0] - from[0];
    const dz = to[1] - from[1];
    const length = Math.hypot(dx, dz);
    const strip = new PlaneGeometry(1, 0.05).translate(0.5, 0, 0).rotateX(-Math.PI / 2);
    const m = new Mesh(strip, chalk);
    m.position.set(from[0], 0.022, from[1]);
    m.rotation.y = -Math.atan2(dz, dx);
    m.receiveShadow = true;
    group.add(m);
    return { m, length };
  });
  const perimeter = lines.reduce((a, l) => a + l.length, 0);

  await breathe();
  group.add(createClods(detail, page, level));
  await breathe();
  group.add(createGrass(detail, page));

  return {
    group,
    textures: [map, normalMap],
    update(q: number) {
      level.value = clamp01((q - 0.004) / 0.085);
      built.value = step(q, 0.18, 0.5);
      let done = step(q, 0.045, 0.13) * perimeter;
      chalk.opacity = 0.85 * (1 - step(q, 0.24, 0.3));
      for (const { m, length } of lines) {
        const shown = clamp01(done / length);
        m.visible = shown > 0 && chalk.opacity > 0;
        m.scale.x = Math.max(0.0001, shown * length);
        done -= length;
      }
    },
  };
}

/** Lumps of turned earth. Those on the building's footprint are worked in as it is levelled. */
function createClods(detail: "high" | "low", page: PageBlend, level: { value: number }) {
  const random = seeded(77);
  const g = new IcosahedronGeometry(1, 1);
  const p = g.getAttribute("position");
  for (let i = 0; i < p.count; i++) {
    const [x, y, z] = [p.getX(i), p.getY(i), p.getZ(i)];
    const k = 1 + rough(x * 1.9 + 7, y * 1.9 + z * 1.3) * 0.55 + rough(z * 3.1, x * 3.1 + y * 2) * 0.3;
    p.setXYZ(i, x * k, y * k * 0.62, z * k);
  }
  g.deleteAttribute("uv");
  g.deleteAttribute("normal");
  const lump = mergeVertices(g);
  lump.computeVertexNormals();
  const count = detail === "high" ? 1700 : 500;
  const material = new MeshLambertMaterial();
  const worked = (s: WebGLProgramParametersWithUniforms) => {
    Object.assign(s.uniforms, page, { uLevel: level });
    s.vertexShader = s.vertexShader
      .replace("#include <common>", "#include <common>\nattribute float aLoose; uniform float uLevel; varying vec3 vField;")
      .replace("#include <begin_vertex>", "vec3 transformed = position * (1. - aLoose * smoothstep(.25, .85, uLevel)); vField = (instanceMatrix * vec4(0., 0., 0., 1.)).xyz;");
  };
  material.onBeforeCompile = (s: WebGLProgramParametersWithUniforms) => {
    worked(s);
    s.fragmentShader = s.fragmentShader
      .replace("#include <common>", `#include <common>\n${PAGE_GLSL} uniform vec4 uFade; varying vec3 vField;`)
      .replace("#include <dithering_fragment>", FADE);
  };
  const mesh = new InstancedMesh(lump, material, count);
  const loose = new Float32Array(count);
  const m = new Matrix4();
  const turn = new Quaternion();
  const axis = new Vector3();
  const colour = new Color();
  for (let i = 0; i < count; ) {
    const x = (random() * 2 - 1) * (PLOT.x + 1.6);
    const z = (random() * 2 - 1) * (PLOT.z + 1.8);
    const off = outside(x, z, HALF_WIDTH + 0.16, LENGTH / 2 + 0.16);
    if (off > 0 && random() < clamp01((outside(x, z, PLOT.x, PLOT.z) - 0.2) / 1.4)) continue;
    if (off === 0 && random() < 0.45) continue;
    const size = 0.016 + random() ** 3.4 * 0.075;
    loose[i] = off > 0 ? 0 : 1;
    axis.set(random() - 0.5, random() - 0.5, random() - 0.5).normalize();
    mesh.setMatrixAt(i, m.compose(new Vector3(x, size * 0.25 + 0.01, z), turn.setFromAxisAngle(axis, random() * 6.28), new Vector3(size, size, size)));
    mesh.setColorAt(i, random() < 0.035 ? colour.setRGB(0.2, 0.175, 0.14) : colour.setRGB(0.1, 0.058, 0.035).multiplyScalar(0.75 + random() * 0.7));
    i++;
  }
  lump.setAttribute("aLoose", new InstancedBufferAttribute(loose, 1));
  mesh.castShadow = mesh.receiveShadow = true;
  mesh.frustumCulled = false;
  const depth = new MeshDepthMaterial({ depthPacking: RGBADepthPacking });
  depth.onBeforeCompile = worked;
  mesh.customDepthMaterial = depth;
  return mesh;
}

/** Field grass around the plot, thinning towards the soil and melting into the page. */
function createGrass(detail: "high" | "low", page: PageBlend) {
  const random = seeded(23);
  const blades = 7;
  const pos: number[] = [];
  const nor: number[] = [];
  const tip: number[] = [];
  const index: number[] = [];
  for (let b = 0; b < blades; b++) {
    const turn = random() * Math.PI * 2;
    const ox = (random() - 0.5) * 0.24;
    const oz = (random() - 0.5) * 0.24;
    const h = 0.55 + random() * 0.6;
    const lean = 0.12 + random() * 0.38;
    const w = 0.016 + random() * 0.01;
    const c = Math.cos(turn);
    const s = Math.sin(turn);
    const at = pos.length / 3;
    for (let k = 0; k < 3; k++) {
      const t = k / 2;
      const half = w * (1 - t ** 1.6);
      const out = lean * t * t * h;
      for (const side of k === 2 ? [0] : [-1, 1]) {
        pos.push(ox + c * out - s * half * side, h * t * (1 - 0.18 * t), oz + s * out + c * half * side);
        nor.push(-c * 0.35, 1, -s * 0.35);
        tip.push(t);
      }
    }
    index.push(at, at + 2, at + 1, at + 1, at + 2, at + 3, at + 2, at + 4, at + 3);
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new BufferAttribute(new Float32Array(pos), 3));
  g.setAttribute("normal", new BufferAttribute(new Float32Array(nor), 3));
  g.setAttribute("aTip", new BufferAttribute(new Float32Array(tip), 1));
  g.setIndex(index);

  const wanted = detail === "high" ? 9000 : 3200;
  const places: { x: number; z: number; near: number }[] = [];
  while (places.length < wanted) {
    const a = random() * Math.PI * 2;
    const r = Math.sqrt(random()) * REACH;
    const x = Math.cos(a) * r;
    const z = Math.sin(a) * r * 1.16;
    const edge = outside(x, z, PLOT.x, PLOT.z) + rough(x * 0.8, z * 0.8) * 0.55 + rough(x * 2.6, z * 2.6) * 0.3;
    // Keep the path to the door clear.
    const path = z > 0 ? clamp01((Math.abs(x + rough(z * 0.7, 3) * 0.5) - DOOR * 1.3) / 0.9) : 1;
    const near = clamp01(edge / 1.5) * path;
    if (Math.hypot(x, z / 1.16) < FIELD[1] - 0.7 && random() < near * near && outside(x, z, HALF_WIDTH, LENGTH / 2) > 0.7) places.push({ x, z, near });
  }
  const material = new MeshLambertMaterial({ side: DoubleSide });
  material.onBeforeCompile = (s: WebGLProgramParametersWithUniforms) => {
    Object.assign(s.uniforms, page);
    s.vertexShader = s.vertexShader
      .replace("#include <common>", "#include <common>\nattribute float aTip; attribute float aShade; varying vec3 vField; varying float vTip; varying float vShade;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvTip = aTip; vShade = aShade; vField = (instanceMatrix * vec4(position, 1.)).xyz;");
    s.fragmentShader = s.fragmentShader
      .replace("#include <common>", `#include <common>\n${PAGE_GLSL} uniform vec4 uFade; varying vec3 vField; varying float vTip; varying float vShade;`)
      .replace("#include <color_fragment>", "#include <color_fragment>\ndiffuseColor.rgb = mix(vec3(.006,.018,.008), mix(vec3(.04,.115,.03), vec3(.13,.19,.045), vShade), vTip * (.45 + .55 * vTip));")
      .replace("#include <normal_fragment_begin>", "#include <normal_fragment_begin>\nnormal = normalize(vNormal);")
      .replace("#include <dithering_fragment>", FADE);
  };
  const grass = new InstancedMesh(g, material, wanted);
  const shade = new Float32Array(wanted);
  const m = new Matrix4();
  const q = new Quaternion();
  places.forEach(({ x, z, near }, i) => {
    const h = (0.16 + random() * 0.2) * (0.55 + near * 0.6) * (1 + rough(x * 0.5, z * 0.5) * 0.35);
    shade[i] = clamp01(0.35 + rough(x * 0.4 + 20, z * 0.4) * 0.5 + (random() - 0.5) * 0.5);
    grass.setMatrixAt(i, m.compose(new Vector3(x, 0, z), q.setFromAxisAngle(new Vector3(0, 1, 0), random() * 6.28), new Vector3(0.9, h, 0.9)));
  });
  g.setAttribute("aShade", new InstancedBufferAttribute(shade, 1));
  grass.receiveShadow = true;
  grass.frustumCulled = false;
  return grass;
}
