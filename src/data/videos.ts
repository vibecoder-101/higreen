/**
 * Central video configuration for the cinematic intro.
 *
 * To add final footage:
 *   1. Drop the MP4 into public/videos/ using the filename below.
 *   2. Set `available: true` for that clip.
 * Nothing else needs to change. Until then the poster image is shown,
 * so the site never renders a broken or empty video.
 *
 * Recommended: MP4 (H.264), 1920×1080, 24/30 fps, muted, ≤ 6 MB per clip.
 */
export interface VideoClip {
  id: "sunrise" | "seed" | "polyhouse" | "harvesting" | "packing";
  src: string;
  /** Optional lighter encode for small screens (e.g. 960×540). */
  mobileSrc?: string;
  poster: string;
  alt: string;
  /** Flip to true once the file exists in public/videos/. */
  available: boolean;
  /** Shown on footage that is illustrative rather than the Hi Greens farm. */
  label?: string;
}

export const videos: Record<VideoClip["id"], VideoClip> = {
  sunrise: {
    id: "sunrise",
    src: "/videos/intro-sunrise.mp4",
    poster: "/images/video-posters/sunrise-poster.jpg",
    alt: "Sunrise over green agricultural fields",
    available: false,
    label: "Illustrative",
  },
  seed: {
    id: "seed",
    src: "/videos/seed-growth.mp4",
    poster: "/images/video-posters/seed-poster.jpg",
    alt: "A seed germinating into a small green seedling",
    available: false,
    label: "Illustrative",
  },
  polyhouse: {
    id: "polyhouse",
    src: "/videos/polyhouse.mp4",
    poster: "/images/video-posters/polyhouse-poster.jpg",
    alt: "Rows of leafy greens growing in a hydroponic polyhouse",
    available: false,
    label: "Our approach",
  },
  harvesting: {
    id: "harvesting",
    src: "/videos/harvesting.mp4",
    poster: "/images/video-posters/harvesting-poster.jpg",
    alt: "Fresh leafy greens being harvested with roots intact",
    available: false,
    label: "Our approach",
  },
  packing: {
    id: "packing",
    src: "/videos/packing.mp4",
    poster: "/images/video-posters/packing-poster.jpg",
    alt: "Fresh greens packed in crates",
    available: false,
    label: "Our approach",
  },
};
