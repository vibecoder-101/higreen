/** Shared motion settings: one easing family and one set of breakpoints for every section. */
export const EASE = "power3.out";
export const MQ = {
  /** Full storytelling: parallax, line reveals, scrubbed progress. */
  desktop: "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
  /** Phones: simple fade and slide only. */
  mobile: "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
} as const;
