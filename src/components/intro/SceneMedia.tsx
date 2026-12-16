"use client";

import Image from "next/image";
import { forwardRef, useState } from "react";
import type { VideoClip } from "@/data/videos";
import { cn } from "@/lib/utils";

interface Props {
  clip: VideoClip;
  /** True when the clip's file exists in public/videos (detected at build time). */
  available: boolean;
  className?: string;
  priority?: boolean;
  preload?: "auto" | "metadata" | "none";
  /** Let the browser start playback itself (used outside the scripted intro). */
  autoPlay?: boolean;
}

/**
 * Full-bleed media layer. The poster image is always rendered underneath; a
 * real <video> sits on top when the file exists. Until the video can play, a
 * subtle loading indicator shows; if it errors, the video is removed and the
 * poster remains — never a broken or black frame.
 */
export const SceneMedia = forwardRef<HTMLVideoElement, Props>(function SceneMedia(
  { clip, available, className, priority, preload = "metadata", autoPlay },
  ref
) {
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);
  const showVideo = available && !failed;
  return (
    <div className={cn("absolute inset-0 overflow-hidden bg-forest", className)} data-media-inner>
      <Image src={clip.poster} alt={showVideo ? "" : clip.alt} fill priority={priority} sizes="100vw" quality={80} className="object-cover" />
      {showVideo && (
        <>
          <video
            ref={ref}
            className={cn("absolute inset-0 h-full w-full object-cover transition-opacity duration-700", ready ? "opacity-100" : "opacity-0")}
            poster={clip.poster}
            muted
            playsInline
            loop
            autoPlay={autoPlay}
            preload={preload}
            aria-label={clip.alt}
            onCanPlay={() => setReady(true)}
            onError={() => setFailed(true)}
          >
            {clip.mobileSrc && <source src={clip.mobileSrc} type="video/mp4" media="(max-width: 767px)" />}
            <source src={clip.src} type="video/mp4" onError={() => setFailed(true)} />
          </video>
          {!ready && (
            <span className="absolute bottom-5 right-5 flex items-center gap-2 rounded-full bg-black/35 px-3 py-1.5 text-[0.7rem] uppercase tracking-[0.16em] text-ivory/80 backdrop-blur-sm" aria-hidden="true">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-sage" /> Loading
            </span>
          )}
        </>
      )}
      {clip.label && (
        <span className="absolute bottom-5 left-5 rounded-full bg-black/35 px-3 py-1 text-[0.66rem] font-medium uppercase tracking-[0.16em] text-ivory/85 backdrop-blur-sm">
          {clip.label}
        </span>
      )}
    </div>
  );
});
