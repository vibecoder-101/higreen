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

/** Film 2 — business showcase, also the moving background of the About page. 16:9, 1280×720, 24 fps, 15 s. */
export const businessFilm = {
  src: "/videos/b2b-polyhouse-showcase.mp4",
  /** Same footage, lighter encode (no audio) for phones. */
  mobileSrc: "/videos/b2b-polyhouse-showcase-mobile.mp4",
  poster: "/images/video-posters/b2b-polyhouse-showcase-poster.jpg",
  alt: "A Hi Greens polyhouse surrounded by green fields in morning light",
} as const;
