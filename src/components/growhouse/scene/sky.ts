import { CubeTexture, DataTexture, DataUtils, HalfFloatType, LinearFilter, LinearMipmapLinearFilter, RGBAFormat } from "three";

/** Written by scripts/bake-growhouse-sky.mjs, which also describes the layout. */
const FILE = "/models/growhouse/sky.png";
const SIZES = [64, 32, 16, 8];
const PEAK = 8;

/**
 * The evening sky that the steel and film reflect, already blurred for every roughness.
 * Preparing it live would hold up scrolling for a third of a second.
 */
export async function loadSky() {
  const blob = await (await fetch(FILE)).blob();
  const picture = await createImageBitmap(blob, { colorSpaceConversion: "none", premultiplyAlpha: "none" });
  const canvas = document.createElement("canvas");
  canvas.width = picture.width;
  canvas.height = picture.height;
  const board = canvas.getContext("2d", { willReadFrequently: true });
  if (!board) throw new Error("No 2D canvas");
  board.drawImage(picture, 0, 0);
  const { data, width } = board.getImageData(0, 0, picture.width, picture.height);
  const value = Uint16Array.from({ length: 256 }, (_, v) => DataUtils.toHalfFloat((v / 255) ** 2 * PEAK));
  const opaque = DataUtils.toHalfFloat(1);

  let top = 0;
  const levels = SIZES.map((size) => {
    const faces = Array.from({ length: 6 }, (_, face) => {
      const light = new Uint16Array(size * size * 4);
      for (let y = 0; y < size; y++)
        for (let x = 0; x < size; x++) {
          const from = ((top + y) * width + face * size + x) * 4;
          const to = (y * size + x) * 4;
          for (let k = 0; k < 3; k++) light[to + k] = value[data[from + k]];
          light[to + 3] = opaque;
        }
      return new DataTexture(light, size, size, RGBAFormat, HalfFloatType);
    });
    top += size;
    return faces;
  });

  const t = new CubeTexture(levels[0]);
  t.format = RGBAFormat;
  t.type = HalfFloatType;
  t.magFilter = LinearFilter;
  t.minFilter = LinearMipmapLinearFilter;
  t.generateMipmaps = false;
  // three counts one level fewer than it is given here, so the last is repeated to close the chain.
  const last = Array.from({ length: 6 }, () => new DataTexture(new Uint16Array(4 * 4 * 4), 4, 4, RGBAFormat, HalfFloatType));
  const smaller = [...levels.slice(1), last].map((image) => ({ image, width: SIZES[0], height: SIZES[0] }));
  Object.assign(t, { mipmaps: smaller, isPMREMTexture: true });
  t.needsUpdate = true;
  return t;
}
