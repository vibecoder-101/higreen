import { BufferAttribute, BufferGeometry, DoubleSide, InstancedBufferAttribute, InstancedMesh, Matrix4, MeshStandardMaterial, Quaternion, Vector3, type WebGLProgramParametersWithUniforms } from "three";
import { BENCHES, CHANNELS, CHANNEL_GAP, CHANNEL_Y, CROP_BACK, CROP_FRONT } from "./frame";
import { clamp01, seeded } from "./plan";

/** One head of leafy greens: three tiers of ruffled leaves opening from the heart. */
function head(detail: "high" | "low") {
  const random = seeded(5);
  const tiers = detail === "high" ? [[6, 1, 0.3], [6, 0.82, 0.72], [5, 0.56, 1.12]] : [[5, 1, 0.32], [5, 0.72, 0.85]];
  const rows = detail === "high" ? 4 : 3;
  const cols = 2;
  const pos: number[] = [];
  const tone: number[] = [];
  const index: number[] = [];
  tiers.forEach(([n, size, lift], tier) => {
    for (let l = 0; l < n; l++) {
      const turn = ((l + tier * 0.5 + (random() - 0.5) * 0.35) / n) * Math.PI * 2;
      const scale = size * (0.88 + random() * 0.24);
      const up = lift + (random() - 0.5) * 0.18;
      const at = pos.length / 3;
      for (let r = 0; r <= rows; r++) {
        const t = r / rows;
        const width = 0.34 * Math.sin(Math.PI * Math.min(1, 0.1 + t * 0.78)) ** 0.8 * (0.35 + t * 0.75);
        const bend = up - t * 0.55;
        const along = t * scale;
        for (let c = 0; c <= cols; c++) {
          const s = (c / cols) * 2 - 1;
          const ruffle = Math.sin(t * 9 + s * 5 + l * 2.1) * 0.05 * Math.abs(s) * t;
          const x = along * Math.cos(bend);
          const y = along * Math.sin(bend) + Math.abs(s) * width * 0.34 + ruffle + 0.02;
          const z = s * width * scale;
          pos.push(x * Math.cos(turn) - z * Math.sin(turn), y, x * Math.sin(turn) + z * Math.cos(turn));
          tone.push(clamp01(0.15 + t * 0.6 + Math.abs(s) * 0.2 + tier * 0.1));
        }
      }
      for (let r = 0; r < rows; r++)
        for (let c = 0; c < cols; c++) {
          const a = at + r * (cols + 1) + c;
          index.push(a, a + 1, a + cols + 1, a + 1, a + cols + 2, a + cols + 1);
        }
    }
  });
  const g = new BufferGeometry();
  g.setAttribute("position", new BufferAttribute(new Float32Array(pos), 3));
  g.setAttribute("aTone", new BufferAttribute(new Float32Array(tone), 1));
  g.setIndex(index);
  g.computeVertexNormals();
  return g;
}

/** Rows of greens in the channels. They come on from the door to the far end. */
export function createGreens(detail: "high" | "low", sun: Vector3) {
  const random = seeded(41);
  const geometry = head(detail);
  const spacing = detail === "high" ? 0.27 : 0.33;
  const rows = Math.floor((CROP_FRONT - CROP_BACK) / spacing);
  const total = BENCHES.length * CHANNELS * rows;
  const grow = { value: 0 };
  const sunView = { value: new Vector3() };
  const material = new MeshStandardMaterial({ roughness: 0.55, side: DoubleSide });
  material.onBeforeCompile = (s: WebGLProgramParametersWithUniforms) => {
    Object.assign(s.uniforms, { uGrow: grow, uSunView: sunView });
    s.vertexShader = s.vertexShader
      .replace("#include <common>", "#include <common>\nattribute float aTone; attribute vec2 aPlant; uniform float uGrow; varying float vTone; varying float vKind;")
      .replace("#include <begin_vertex>", `float age = clamp(uGrow * 1.9 - aPlant.x * .9, 0., 1.); age = age * age * (3. - 2. * age);
        vec3 transformed = position * vec3(.25 + .75*age, .15 + .85*age, .25 + .75*age) * step(.002, age) * (.12 + .88 * age); vTone = aTone; vKind = aPlant.y;`);
    s.fragmentShader = s.fragmentShader
      .replace("#include <common>", "#include <common>\nvarying float vTone; varying float vKind; uniform vec3 uSunView;")
      .replace("#include <color_fragment>", `#include <color_fragment>
        vec3 green = mix(vec3(.012,.06,.008), vec3(.17,.38,.035), vTone * vTone); vec3 red = mix(vec3(.1,.16,.03), vec3(.24,.05,.05), smoothstep(.35, .95, vTone));
        diffuseColor.rgb = mix(green, red, step(.5, vKind)) * (.82 + .36 * fract(vKind * 2.));`)
      .replace("#include <opaque_fragment>", "outgoingLight += diffuseColor.rgb * vec3(1., .92, .6) * (.12 + max(0., dot(-normal, uSunView))) * 1.5;\n#include <opaque_fragment>");
  };
  const mesh = new InstancedMesh(geometry, material, total);
  const plant = new Float32Array(total * 2);
  const m = new Matrix4();
  const q = new Quaternion();
  const up = new Vector3(0, 1, 0);
  let i = 0;
  BENCHES.forEach((x, b) => {
    for (let k = 0; k < CHANNELS; k++)
      for (let r = 0; r < rows; r++, i++) {
        const cx = x + (k - (CHANNELS - 1) / 2) * CHANNEL_GAP;
        const z = CROP_FRONT - (r + 0.5 + (k % 2) * 0.35 - 0.2) * spacing;
        const size = 0.2 * (0.85 + random() * 0.32);
        mesh.setMatrixAt(i, m.compose(new Vector3(cx, CHANNEL_Y + 0.03, z), q.setFromAxisAngle(up, random() * 6.28), new Vector3(size, size * (1 + random() * 0.25), size)));
        plant[i * 2] = clamp01(r / rows + (random() - 0.5) * 0.16);
        // A band of red leaf along each bench, as growers plant it.
        plant[i * 2 + 1] = (r % 12 > 8 && b % 3 !== 1 ? 0.5 : 0) + random() * 0.49;
      }
  });
  geometry.setAttribute("aPlant", new InstancedBufferAttribute(plant, 2));
  mesh.frustumCulled = false;
  mesh.receiveShadow = true;
  const view = new Vector3();
  return {
    mesh,
    update(q2: number, toView: (v: Vector3) => Vector3) {
      grow.value = clamp01((q2 - 0.785) / 0.185);
      mesh.visible = grow.value > 0;
      sunView.value.copy(toView(view.copy(sun))).normalize();
    },
  };
}
