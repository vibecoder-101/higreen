import "server-only";
import { existsSync, statSync } from "node:fs";
import { join } from "node:path";
import { introFilm } from "@/data/videos";

const exists = (src: string) => {
  const file = join(process.cwd(), "public", src);
  return existsSync(file) && statSync(file).size > 10_000;
};

/** Whether the opening film is present in /public (checked at build time). */
export const hasIntroFilm = () => exists(introFilm.src);
