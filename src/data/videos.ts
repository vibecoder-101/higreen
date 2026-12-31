/**
 * Homepage opening: seedlings grow from the land and the client's logo rises with them.
 * The last frame is the flat logo on the brand's paper colour; `mark` says where it sits
 * in the frame (centre, and px per logo unit), so the page can take over from it exactly.
 */
export const introFilm = {
  wide: { src: "/videos/intro-land-to-logo.mp4", width: 1920, height: 1080, mark: { x: 960, y: 563.1, scale: 5.26 } },
  tall: { src: "/videos/intro-land-to-logo-tall.mp4", width: 900, height: 1950, mark: { x: 450, y: 897.4, scale: 3.50667 } },
  /** Screens narrower than this (width / height) get the tall film. Keep in step with its <source media>. */
  tallBelow: 1.1,
} as const;

/** Business showcase, also the moving background of the About page. 16:9, 1280×720, 24 fps, 15 s. */
export const businessFilm = {
  src: "/videos/b2b-polyhouse-showcase.mp4",
  /** Same footage, lighter encode (no audio) for phones. */
  mobileSrc: "/videos/b2b-polyhouse-showcase-mobile.mp4",
  poster: "/images/video-posters/b2b-polyhouse-showcase-poster.jpg",
  alt: "A Hi Greens polyhouse surrounded by green fields in morning light",
} as const;
