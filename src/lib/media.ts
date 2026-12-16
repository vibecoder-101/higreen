import "server-only";
import { existsSync, statSync } from "node:fs";
import { join } from "node:path";
import { introFilm, videos, type VideoClip } from "@/data/videos";

const exists = (src: string) => {
  const file = join(process.cwd(), "public", src);
  return existsSync(file) && statSync(file).size > 10_000;
};

/** Whether the approved opening film is present in /public. */
export const hasIntroFilm = () => exists(introFilm.src);

/** Which story clips actually exist in /public (checked at build/render time). */
export function getVideoAvailability(): Partial<Record<VideoClip["id"], boolean>> {
  const out: Partial<Record<VideoClip["id"], boolean>> = {};
  for (const clip of Object.values(videos)) {
    out[clip.id] = exists(clip.src);
  }
  return out;
}
