/**
 * The two approved films. Both are used exactly as supplied.
 */

/** Film 1 — homepage opening. 16:9, 1280×720, 24 fps, 19 s. */
export const introFilm = {
  src: "/videos/intro-seed-to-harvest.mp4",
  /** Same footage, lighter encode (no audio) for phones: ~3 MB instead of ~9 MB. */
  mobileSrc: "/videos/intro-seed-to-harvest-mobile.mp4",
  poster: "/images/video-posters/intro-seed-to-harvest-poster.jpg",
  alt: "A seed germinating and growing into fresh leafy vegetables",
} as const;

/**
 * Film 2 — business showcase. Detected at build time (src/lib/media.ts): until
 * the file is in public/videos/, the poster photo is shown in its place.
 */
export const businessFilm = {
  src: "/videos/b2b-polyhouse-showcase.mp4",
  poster: "/images/business/franchise.jpg",
  alt: "Long rows of green and red lettuce growing inside a polyhouse",
} as const;
