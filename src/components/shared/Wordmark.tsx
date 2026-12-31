import { cn } from "@/lib/utils";
import { LOGO } from "./logoPaths";

type Tone = "dark" | "light";

const { mark, name, color } = LOGO;

/** The H-and-leaf mark on its own. Sized by height; the H takes the text colour. */
export function LogoMark({ height = "2.2em", tone = "dark" }: { height?: string; tone?: Tone }) {
  return (
    <svg data-logo-mark viewBox={`0 0 ${mark.width} ${mark.height}`} style={{ height, aspectRatio: `${mark.width} / ${mark.height}` }} className="shrink-0" aria-hidden="true">
      <path d={mark.leaf} fill={tone === "light" ? color.leafOnDark : color.leaf} />
      <path d={mark.left + mark.right} fill="currentColor" />
    </svg>
  );
}

/**
 * Official Hi Greens logo, set on one line for the navbar and footer.
 * The opening animation flies its own copy onto the two data-logo-* elements,
 * so keep those attributes (see intro/CinematicIntro.tsx).
 */
export function Wordmark({ className, tone = "dark" }: { className?: string; tone?: Tone }) {
  return (
    <span data-logo className={cn("inline-flex items-center gap-[0.72em] leading-none", className)} style={{ color: tone === "light" ? "var(--color-ivory)" : color.ink }}>
      <LogoMark tone={tone} />
      <svg data-logo-name viewBox={`0 0 ${name.width} ${name.height}`} style={{ height: "1.24em", aspectRatio: `${name.width} / ${name.height}` }} className="shrink-0" fill="currentColor" fillRule="evenodd" aria-hidden="true">
        <path d={name.letters.join("")} />
      </svg>
    </span>
  );
}
