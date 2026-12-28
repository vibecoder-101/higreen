/**
 * The two approved films. Both are used exactly as supplied.
 */

/**
 * Opening film: the two supplied brand films joined with a 0.9 s crossfade.
 * 0–9 s: a seed grows into the Hi Greens logo. 10–19 s: the polyhouse is built.
 * 16:9, 1280×720 (sources are 848×478), 24 fps, 19 s.
 */
export const introFilm = {
  src: "/videos/intro-hi-greens.mp4",
  /** Same edit at source resolution for phones: ~2.6 MB instead of ~12 MB. */
  mobileSrc: "/videos/intro-hi-greens-mobile.mp4",
  poster: "/images/video-posters/intro-hi-greens-poster.jpg",
  alt: "A seed grows into the Hi Greens logo, then a Hi Greens polyhouse is built on open farmland",
  /** Captions shown over each chapter, in seconds of the film. Hidden while the logo forms. */
  chapters: [
    { label: "The seed", start: 0, end: 9.1, caption: "Every harvest begins with a single seed.", from: 1.4, to: 5.2 },
    { label: "The farm", start: 9.1, end: 19.08, caption: "Then we build the place it grows best.", from: 11, to: 16.2 },
  ],
} as const;

/** Film 2 — business showcase, also the moving background of the About page. 16:9, 1280×720, 24 fps, 15 s. */
export const businessFilm = {
  src: "/videos/b2b-polyhouse-showcase.mp4",
  /** Same footage, lighter encode (no audio) for phones. */
  mobileSrc: "/videos/b2b-polyhouse-showcase-mobile.mp4",
  poster: "/images/video-posters/b2b-polyhouse-showcase-poster.jpg",
  alt: "A Hi Greens polyhouse surrounded by green fields in morning light",
} as const;
