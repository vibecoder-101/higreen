import "server-only";
import { existsSync, statSync } from "node:fs";
import { join } from "node:path";
import { videos, type VideoClip } from "@/data/videos";

/** Which intro clips actually exist in /public (checked at build/render time). */
export function getVideoAvailability(): Partial<Record<VideoClip["id"], boolean>> {
  const out: Partial<Record<VideoClip["id"], boolean>> = {};
  for (const clip of Object.values(videos)) {
    const file = join(process.cwd(), "public", clip.src);
    out[clip.id] = existsSync(file) && statSync(file).size > 10_000;
  }
  return out;
}
