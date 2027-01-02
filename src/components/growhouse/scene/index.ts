import { ACESFilmicToneMapping, Color, DirectionalLight, HemisphereLight, Mesh, PCFShadowMap, PerspectiveCamera, PlaneGeometry, SRGBColorSpace, Scene, ShaderMaterial, Texture, Vector3, WebGLRenderer } from "three";
import { createCover } from "./cover";
import { createFrame } from "./frame";
import { createGreens } from "./greens";
import { FIELD, PAGE_GLSL, createGround, type PageBlend } from "./ground";
import { clamp01, mix, smooth } from "./plan";
import { loadSky } from "./sky";

/** Camera moves, as on a film set: [moment, angle°, height°, distance, look-at x, y, z]. */
type Shot = [number, number, number, number, number, number, number];
const WIDE: Shot[] = [
  [0, -6, 11, 24, 0, 1.1, 0],
  [0.2, -5, 9, 23.5, 0, 1.45, 0],
  [0.42, -13, 7.5, 24, 0, 1.75, 0],
  [0.62, -40, 7.5, 27, 0, 1.7, 0],
  [0.8, -46, 8, 26.5, 0, 1.65, 0],
  [1, -49, 7, 25.5, 0, 1.7, 0],
];
const TALL: Shot[] = [
  [0, -4, 15, 23, 0, 1, 0],
  [0.2, -4, 12, 23, 0, 1.4, 0],
  [0.42, -12, 10, 23.5, 0, 1.7, 0],
  [0.62, -28, 10, 26.5, 0.2, 1.6, 0],
  [0.8, -32, 10, 27, 0.25, 1.6, 0],
  [1, -34, 9, 26.6, 0.25, 1.7, 0],
];

/** Passes through every shot without stopping. */
function shotAt(shots: Shot[], q: number) {
  let i = 0;
  while (i < shots.length - 2 && q > shots[i + 1][0]) i++;
  const [a, b] = [shots[i], shots[i + 1]];
  const before = shots[i - 1] ?? a;
  const after = shots[i + 2] ?? b;
  const span = b[0] - a[0];
  const t = clamp01((q - a[0]) / span);
  return a.slice(1).map((v, k) => {
    const n = k + 1;
    const ma = i === 0 ? 0 : ((b[n] - before[n]) / (b[0] - before[0])) * span;
    const mb = i === shots.length - 2 ? 0 : ((after[n] - v) / (after[0] - a[0])) * span;
    const t2 = t * t;
    const t3 = t2 * t;
    return (2 * t3 - 3 * t2 + 1) * v + (t3 - 2 * t2 + t) * ma + (-2 * t3 + 3 * t2) * b[n] + (t3 - t2) * mb;
  });
}

export interface StageBox {
  width: number;
  height: number;
  /** Where the building should sit: the free band between heading and captions, in px. */
  top: number;
  bottom: number;
}
export interface GrowhouseScene {
  resize(box: StageBox): void;
  /** Draw the build at `q` (0 bare ground, 1 finished and planted); `sway` turns the camera slightly (-1..1). */
  render(q: number, sway?: number): void;
  /** Trade a little sharpness for speed. False once there is nothing left to give. */
  lighten(): boolean;
  info(): object;
  dispose(): void;
}

export async function createGrowhouseScene(canvas: HTMLCanvasElement, page: string, detail: "high" | "low", size: StageBox): Promise<GrowhouseScene> {
  // Everything is prepared piece by piece, letting the page breathe in between, so scrolling never catches.
  const breathe = () => new Promise<void>((r) => requestAnimationFrame(() => setTimeout(r)));
  await breathe();
  const renderer = new WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;

  const scene = new Scene();
  const pageColor = new Color(page);
  scene.background = pageColor;
  // Blending to the page happens after tone mapping, in display values, so the two greens match exactly.
  const blend: PageBlend = { uPage: { value: pageColor.clone().convertLinearToSRGB() }, uFade: { value: [...FIELD, -2, -1] }, uGlow: { value: [0.5, 0.5, 1, 0] } };

  await breathe();
  const environment = await loadSky();
  scene.environment = environment;
  scene.environmentIntensity = 0.5;
  await breathe();

  const sun = new Vector3(-0.66, 0.5, -0.62).normalize();
  const key = new DirectionalLight("#ffd29a", 6.2);
  key.position.copy(sun).multiplyScalar(24);
  key.castShadow = true;
  const map = detail === "high" ? 2048 : 1024;
  key.shadow.mapSize.set(map, map);
  Object.assign(key.shadow.camera, { left: -10, right: 10, top: 9, bottom: -9, near: 6, far: 44 });
  key.shadow.bias = -0.0004;
  key.shadow.normalBias = 0.02;
  key.shadow.radius = 2.4;
  key.shadow.autoUpdate = false;
  scene.add(key, new HemisphereLight("#cfe0d6", "#1c2a1c", 0.3));

  const loading: Promise<unknown>[] = [];
  /** Pictures are decoded away from the page's own thread. */
  const load = (src: string) => {
    const t = new Texture();
    t.flipY = false;
    t.anisotropy = Math.min(detail === "high" ? 6 : 4, renderer.capabilities.getMaxAnisotropy());
    loading.push(
      fetch(src)
        .then((r) => r.blob())
        .then((b) => createImageBitmap(b, { imageOrientation: "flipY", colorSpaceConversion: "none", premultiplyAlpha: "none" }))
        .then((picture) => {
          t.image = picture;
          t.needsUpdate = true;
        })
    );
    return t;
  };
  const ground = await createGround(detail, blend, load, breathe);
  await breathe();
  const frame = createFrame(detail);
  await breathe();
  const cover = createCover(detail, sun);
  await breathe();
  const greens = createGreens(detail, sun);
  await breathe();
  const backdrop = new Mesh(
    new PlaneGeometry(2, 2),
    new ShaderMaterial({
      uniforms: blend,
      depthWrite: false,
      toneMapped: false,
      vertexShader: "void main(){ gl_Position = vec4(position.xy, 1., 1.); }",
      fragmentShader: `${PAGE_GLSL} void main(){ gl_FragColor = vec4(pageAt(gl_FragCoord.xy), 1.); }`,
    })
  );
  backdrop.frustumCulled = false;
  // Drawn after the solid parts, and the soil before it, so nothing hidden is ever shaded.
  backdrop.renderOrder = 2;
  scene.add(backdrop, ground.group, frame.group, cover.group, greens.mesh);

  const camera = new PerspectiveCamera(26, 1, 1, 90);
  let box: StageBox = { width: 1, height: 1, top: 0, bottom: 1 };
  let sharpness = 1;
  let shadowed = -1;
  const toView = (v: Vector3) => v.transformDirection(camera.matrixWorldInverse);

  const render = (q: number, sway = 0) => {
    const aspect = box.width / box.height;
    const tall = clamp01((1.25 - aspect) / 0.45);
    const wide = shotAt(WIDE, q);
    const high = shotAt(TALL, q);
    const [az, el, dist, x, y, z] = wide.map((v, i) => mix(v, high[i], smooth(tall)));
    const a = ((az + sway * 2.2) * Math.PI) / 180;
    const e = (el * Math.PI) / 180;
    // Keep the building inside the free band whatever the window's shape.
    const band = Math.max(120, box.bottom - box.top);
    const fit = Math.max((1.5 * box.height) / box.width / mix(1, 1.33, tall), (0.545 * box.height) / band, 0.62);
    const d = dist * fit;
    camera.position.set(x + Math.sin(a) * Math.cos(e) * d, y + Math.sin(e) * d, z + Math.cos(a) * Math.cos(e) * d);
    camera.lookAt(x, y, z);
    camera.updateMatrixWorld();
    const dawn = smooth(clamp01(q));
    key.intensity = mix(5.2, 7.4, dawn);
    blend.uGlow.value[3] = mix(0.35, 1, dawn);
    ground.update(q);
    frame.update(q);
    cover.update(q, toView);
    greens.update(q, toView);
    // Shadows change with the build, not with the camera.
    if (q !== shadowed) key.shadow.needsUpdate = true;
    shadowed = q;
    renderer.render(scene, camera);
  };

  const resize = (next: StageBox) => {
    box = next;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, detail === "high" ? 2 : 1.75) * sharpness);
    renderer.setSize(box.width, box.height, false);
    camera.aspect = box.width / box.height;
    const centre = (box.top + box.bottom) / 2 - box.height * 0.004;
    camera.setViewOffset(box.width, box.height, 0, box.height / 2 - centre, box.width, box.height);
    camera.updateProjectionMatrix();
    const ratio = renderer.getPixelRatio();
    const captions = (box.height - box.bottom) * ratio;
    blend.uFade.value = [...FIELD, captions - 64 * ratio, captions + 14 * ratio];
    // Where the light comes up behind the building, and how far it spreads, in drawing-buffer px.
    blend.uGlow.value = [box.width * ratio * 0.4, (box.height - (box.top * 0.42 + box.bottom * 0.58)) * ratio, Math.min(box.width * 0.5, box.height * 0.8) * ratio, blend.uGlow.value[3]];
  };

  await Promise.all(loading);
  // Prepare every material and send every shape to the graphics card before anything is shown.
  resize(size);
  await breathe();
  await renderer.compileAsync(scene, camera);
  for (const t of [environment, ...ground.textures]) {
    await breathe();
    renderer.initTexture(t);
  }
  const parts = [ground.group, frame.group, cover.group, greens.mesh];
  for (const part of parts) {
    await breathe();
    for (const other of parts) other.visible = other === part;
    render(part === cover.group ? 0.56 : part === ground.group ? 0.16 : 1);
  }
  for (const part of parts) part.visible = true;
  shadowed = -1;
  return {
    resize,
    render,
    info: () => ({ calls: renderer.info.render.calls, triangles: renderer.info.render.triangles }),
    lighten() {
      const floor = Math.min(window.devicePixelRatio, detail === "high" ? 0.79 : 1.25);
      if (renderer.getPixelRatio() * 0.8 < floor) return false;
      sharpness *= 0.8;
      resize(box);
      return true;
    },
    dispose() {
      scene.traverse((o) => {
        const m = o as Mesh;
        m.geometry?.dispose();
        for (const k of [m.material ?? []].flat()) k.dispose();
      });
      environment.dispose();
      renderer.dispose();
    },
  };
}
