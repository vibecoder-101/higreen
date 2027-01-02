import { BufferAttribute, BufferGeometry, Color, DoubleSide, DynamicDrawUsage, Group, Mesh, MeshDepthMaterial, MeshStandardMaterial, RGBADepthPacking, Shape, ShapeGeometry, Vector2, Vector3, type WebGLProgramParametersWithUniforms } from "three";
import { BAYS, EAVE, HALF_WIDTH, HOOP_ANGLE, HOOP_RADIUS, LENGTH, clamp01, hoopHeight, mix, smooth, step } from "./plan";

const OFFSET = 0.055;
/** The film reaches just past the first and last hoop, where roof and gable ends meet. */
const OVERHANG = 0.05;
const HOOP_LENGTH = HOOP_RADIUS * HOOP_ANGLE;
/** Ridge to ground along one side. */
const SIDE = HOOP_LENGTH + EAVE + 0.02;
const SAMPLES = 600;

/** Slope of the finished cover below horizontal at distance `s` from the ridge: hoop, soft shoulder, wall. */
const slope = (s: number) => {
  const turn = smooth(clamp01((s - HOOP_LENGTH + 0.2) / 0.38));
  return mix(Math.min(s, HOOP_LENGTH) / HOOP_RADIUS, Math.PI / 2, turn);
};
/** The finished cross-section as a table of points, walked down from the ridge. */
const profile = (() => {
  const pts = [{ x: 0, y: hoopHeight(0) + OFFSET }];
  const ds = SIDE / SAMPLES;
  for (let i = 1; i <= SAMPLES; i++) {
    const a = slope((i - 0.5) * ds);
    pts.push({ x: pts[i - 1].x + Math.cos(a) * ds, y: pts[i - 1].y - Math.sin(a) * ds });
  }
  // Land exactly outside the columns and on the ground.
  const fx = (HALF_WIDTH + 0.075) / pts[SAMPLES].x;
  const drop = pts[SAMPLES].y - 0.015;
  return pts.map((p, i) => ({ x: p.x * fx, y: p.y - drop * smooth(clamp01((i / SAMPLES) * SIDE - HOOP_LENGTH)) }));
})();
const onProfile = (s: number) => {
  const f = clamp01(s / SIDE) * SAMPLES;
  const i = Math.min(SAMPLES - 1, Math.floor(f));
  const t = f - i;
  return { x: mix(profile[i].x, profile[i + 1].x, t), y: mix(profile[i].y, profile[i + 1].y, t) };
};

/** Shared look of the film: clear when faced, milky at a glance, and lit through by the sun behind it. */
function filmMaterial(uniforms: Record<string, { value: unknown }>, reveal: boolean) {
  const m = new MeshStandardMaterial({ color: new Color("#f3f8f8"), roughness: 0.46, metalness: 0, transparent: true, side: DoubleSide, depthWrite: false });
  m.onBeforeCompile = (shader: WebGLProgramParametersWithUniforms) => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", "#include <common>\nattribute vec2 aFilm;\nvarying vec2 vFilm;\nvarying float vHeight;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvFilm = aFilm;\nvHeight = position.y;");
    shader.fragmentShader = shader.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
        uniform vec3 uSunView; uniform vec3 uSunTint; uniform vec2 uClear; uniform float uShow; uniform float uRaise;
        varying vec2 vFilm; varying float vHeight;
        float hash2(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
        float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
          return mix(mix(hash2(i), hash2(i+vec2(1,0)), f.x), mix(hash2(i+vec2(0,1)), hash2(i+vec2(1,1)), f.x), f.y); }
        // Tension creases: long and fine, running with the pull of the film.
        float crease(vec2 p){ return vnoise(vec2(p.x*2.3 + p.y*.5, p.y*.42 - p.x*.16))*.62 + vnoise(vec2(p.x*5.2 - p.y*.8, p.y*.75 + p.x*.3))*.2; }`
      )
      .replace("#include <clipping_planes_fragment>", `#include <clipping_planes_fragment>\n${reveal ? "if (vHeight > uRaise) discard;" : ""}`)
      .replace(
        "#include <normal_fragment_maps>",
        `#include <normal_fragment_maps>
        { float c = crease(vFilm); vec3 px = dFdx(-vViewPosition), py = dFdy(-vViewPosition);
          vec3 r1 = cross(py, normal), r2 = cross(normal, px); float det = dot(px, r1);
          normal = normalize(abs(det) * normal - sign(det) * (dFdx(c) * r1 + dFdy(c) * r2) * .075); }`
      )
      .replace(
        "#include <opaque_fragment>",
        `vec3 eye = normalize(vViewPosition);
        float facing = abs(dot(normal, eye));
        float glance = pow(1. - facing, 2.6);
        float through = max(0., dot(-normal, uSunView));
        float halo = pow(max(0., dot(-eye, uSunView)), 3.);
        outgoingLight += uSunTint * (through * 1.15 + halo * .7) * diffuseColor.rgb;
        float shine = dot(reflectedLight.directSpecular + reflectedLight.indirectSpecular, vec3(.33));
        diffuseColor.a = clamp(mix(mix(uClear.x, uClear.y, smoothstep(2.1, 2.75, vHeight)), .86, glance) + through * .1 + min(shine * .55, .45), 0., .94) * uShow;
        #include <opaque_fragment>`
      );
  };
  return m;
}

export function createCover(detail: "high" | "low", sun: Vector3) {
  const group = new Group();
  const shared = { uSunView: { value: new Vector3() }, uSunTint: { value: new Color("#ffe3b4") }, uClear: { value: new Vector2(0.4, 0.4) } };
  const roofUniforms = { ...shared, uShow: { value: 0 }, uRaise: { value: 99 } };
  const endUniforms = { ...shared, uShow: { value: 1 }, uRaise: { value: 0 } };

  const across = detail === "high" ? 112 : 72;
  const along = BAYS * (detail === "high" ? 14 : 9);
  const count = (across + 1) * (along + 1);
  const geometry = new BufferGeometry();
  const pos = new BufferAttribute(new Float32Array(count * 3), 3).setUsage(DynamicDrawUsage);
  const film = new Float32Array(count * 2);
  const index: number[] = [];
  for (let j = 0, v = 0; j <= along; j++)
    for (let i = 0; i <= across; i++, v++) {
      film[v * 2] = (j / along) * LENGTH;
      film[v * 2 + 1] = ((i / across) * 2 - 1) * SIDE;
      if (i < across && j < along) index.push(v, v + 1, v + across + 1, v + 1, v + across + 2, v + across + 1);
    }
  geometry.setAttribute("position", pos);
  geometry.setAttribute("aFilm", new BufferAttribute(film, 2));
  geometry.setIndex(index);
  const roof = new Mesh(geometry, filmMaterial(roofUniforms, false));
  roof.frustumCulled = false;
  roof.renderOrder = 3;
  roof.castShadow = true;
  // The film lets most of the light through: only part of its shadow is drawn, and the blur evens it out.
  const veil = new MeshDepthMaterial({ depthPacking: RGBADepthPacking, side: DoubleSide });
  veil.onBeforeCompile = (s: WebGLProgramParametersWithUniforms) => {
    s.fragmentShader = s.fragmentShader.replace("void main() {", "void main() {\nif (mod(floor(gl_FragCoord.x) + floor(gl_FragCoord.y) * 2., 5.) > .5) discard;");
  };
  roof.customDepthMaterial = veil;
  group.add(roof);

  // Gable ends.
  const end = new Shape();
  // Cut to the same outline as the roof film, so no bare steel shows at the join.
  const outline = Array.from({ length: 61 }, (_, i) => onProfile((i / 60) * SIDE));
  end.setFromPoints([...outline.slice(1).reverse().map((p) => new Vector2(-p.x, p.y)), ...outline.map((p) => new Vector2(p.x, p.y))]);
  const endGeometry = new ShapeGeometry(end);
  const flat = endGeometry.getAttribute("position");
  const endFilm = new Float32Array(flat.count * 2);
  for (let i = 0; i < flat.count; i++) { endFilm[i * 2] = flat.getX(i); endFilm[i * 2 + 1] = flat.getY(i); }
  endGeometry.setAttribute("aFilm", new BufferAttribute(endFilm, 2));
  const endMaterial = filmMaterial(endUniforms, true);
  const ends = [LENGTH / 2 + OVERHANG, -LENGTH / 2 - OVERHANG].map((z, i) => {
    const m = new Mesh(endGeometry, endMaterial);
    m.position.z = z;
    if (i) m.rotation.y = Math.PI;
    m.renderOrder = i ? 2 : 4;
    group.add(m);
    return m;
  });

  let last = -1;
  const drape = (q: number) => {
    const fall = clamp01((q - 0.44) / 0.075);
    const settle = step(q, 0.6, 0.655);
    const phase = q * 46;
    for (let j = 0, v = 0; j <= along; j++) {
      const z = LENGTH / 2 - (j / along) * LENGTH;
      // The far end touches down first, so the film rolls towards the viewer.
      const late = (1 - j / along) * 0.24;
      const down = smooth(clamp01((fall * 1.24 - late) / 1));
      const wrapped = clamp01(((q - 0.505) / 0.12) * 1.24 - late);
      const contact = SIDE * 1.02 * smooth(wrapped);
      const lift = (1 - down) * 1.35;
      const bay = ((j / along) * BAYS) % 1;
      const sag = Math.sin(bay * Math.PI) ** 2 * 0.035;
      for (let i = 0; i <= across; i++, v++) {
        const u = (i / across) * 2 - 1;
        const side = u < 0 ? -1 : 1;
        const s = Math.abs(u) * SIDE;
        const held = Math.min(s, contact);
        const p = onProfile(held);
        const a0 = slope(held);
        let x = p.x;
        let y = p.y + lift;
        let angle = a0;
        const free = s - held;
        if (free > 0) {
          // Loose film carries on from where it last touches, curving gently under its own weight.
          const k = mix(0.02, 0.62, smooth(wrapped)) / HOOP_RADIUS + 0.0001;
          angle = a0 + k * free;
          x += (Math.sin(angle) - Math.sin(a0)) / k;
          y += (Math.cos(angle) - Math.cos(a0)) / k;
        }
        const loose = (1 - settle) * (0.12 + 0.88 * clamp01(free / 2.2)) * mix(1, 0.75, down) * clamp01(free * 1.2 + (1 - down));
        const wave = (Math.sin(z * 0.95 + s * 0.62 * side + phase) * 0.17 + Math.sin(z * 2.1 - s * 1.05 + phase * 1.35) * 0.075 + Math.sin(s * 1.9 + z * 0.7 - phase * 0.8) * 0.05) * loose;
        // The frame is in the way, so the film can only billow outwards.
        const billow = (wave + Math.sqrt(wave * wave + 0.0012)) / 2;
        // Once down it is drawn tight, dipping very slightly between the hoops and columns.
        const panel = s < HOOP_LENGTH ? Math.sin((Math.PI * s) / HOOP_LENGTH) : Math.sin((Math.PI * (s - HOOP_LENGTH)) / (SIDE - HOOP_LENGTH)) * 0.5;
        const out = (loose > 0 ? billow * clamp01(loose * 12) : 0) - sag * clamp01((contact - s) * 1.4) * Math.max(0, panel);
        pos.setXYZ(v, (x + Math.sin(angle) * out) * side, Math.max(0.012, y + Math.cos(angle) * out), z * (1 + (2 * OVERHANG) / LENGTH + 0.004 * (1 - settle)));
      }
    }
    pos.needsUpdate = true;
    geometry.computeVertexNormals();
  };

  const view = new Vector3();
  return {
    group,
    update(q: number, toView: (v: Vector3) => Vector3) {
      shared.uSunView.value.copy(toView(view.copy(sun))).normalize();
      roofUniforms.uShow.value = step(q, 0.445, 0.495);
      roof.visible = roofUniforms.uShow.value > 0;
      // Walls and roof, in turn: as the crop comes on the walls clear, so the greens read through them.
      const clearing = step(q, 0.64, 0.76);
      shared.uClear.value.set(mix(0.5, 0.25, clearing), mix(0.54, 0.46, clearing));
      const key = Math.min(0.66, Math.max(0.43, q));
      if (roof.visible && key !== last) drape((last = key));
      const raise = step(q, 0.585, 0.655);
      endUniforms.uRaise.value = raise * (hoopHeight(0) + 0.1);
      for (const m of ends) m.visible = raise > 0;
    },
  };
}
