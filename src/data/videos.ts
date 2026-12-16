/**
 * Video configuration: the homepage opening film and the How We Grow clips.
 *
 * To add footage, drop the MP4 into public/videos/ using the filename
 * below (or run `npm run fetch:assets`). Availability is detected at build
 * time (src/lib/media.ts) — nothing else needs to change. Until a file
 * exists, its poster image is shown, never a broken or empty video.
 *
 * Recommended: MP4 (H.264), 1920×1080, 24/30 fps, muted, ≤ 6 MB per clip.
 */
export interface VideoClip {
  id: "polyhouse" | "harvesting" | "packing";
  src: string;
  /** Optional lighter encode for small screens (e.g. 960×540). */
  mobileSrc?: string;
  poster: string;
  alt: string;
  /** Shown on footage that is illustrative rather than the Hi Greens farm. */
  label?: string;
}

export const videos: Record<VideoClip["id"], VideoClip> = {
  polyhouse: {
    id: "polyhouse",
    src: "/videos/polyhouse.mp4",
    poster: "/images/farm/hydroponic-channels.jpg",
    alt: "Rows of leafy greens growing in a hydroponic polyhouse",
    label: "Our approach",
  },
  harvesting: {
    id: "harvesting",
    src: "/videos/harvesting.mp4",
    poster: "/images/farm/farm-harvesting.jpg",
    alt: "Fresh leafy greens being harvested with roots intact",
    label: "Our approach",
  },
  packing: {
    id: "packing",
    src: "/videos/packing.mp4",
    poster: "/images/farm/vegetable-packing.jpg",
    alt: "Fresh greens packed in crates",
    label: "Our approach",
  },
};

/** Approved homepage opening film (owner-supplied, kept byte-for-byte). 16:9, 1280×720, 24 fps, ~19 s. */
export const introFilm = {
  src: "/videos/intro-seed-to-harvest.mp4",
  /** Same footage re-encoded (CRF 25, no audio) for phones: ~3 MB instead of ~9 MB. */
  mobileSrc: "/videos/intro-seed-to-harvest-mobile.mp4",
  poster: "/images/video-posters/intro-seed-to-harvest-poster.jpg",
  alt: "A seed germinating and growing into fresh leafy vegetables",
} as const;
