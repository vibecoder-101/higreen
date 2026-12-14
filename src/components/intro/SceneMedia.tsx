"use client";

import Image from "next/image";
import { forwardRef, useState } from "react";
import type { VideoClip } from "@/data/videos";
import { cn } from "@/lib/utils";

interface Props {
  clip: VideoClip;
  className?: string;
  priority?: boolean;
}

/**
 * Full-bleed media layer: always renders the poster image, and layers the
 * video on top only when the clip is marked available. If the video fails
 * to load it is removed, leaving the poster — never a black rectangle.
 */
export const SceneMedia = forwardRef<HTMLVideoElement, Props>(function SceneMedia({ clip, className, priority }, ref) {
  const [failed, setFailed] = useState(false);
  const showVideo = clip.available && !failed;
  return (
    <div className={cn("absolute inset-0 overflow-hidden", className)} data-media-inner>
      <Image src={clip.poster} alt={clip.alt} fill priority={priority} sizes="100vw" quality={80} className="object-cover" />
      {showVideo && (
        <video
          ref={ref}
          className="absolute inset-0 h-full w-full object-cover"
          poster={clip.poster}
          muted
          playsInline
          loop
          preload="none"
          aria-hidden="true"
          onError={() => setFailed(true)}
        >
          {clip.mobileSrc && <source src={clip.mobileSrc} type="video/mp4" media="(max-width: 767px)" />}
          <source src={clip.src} type="video/mp4" />
        </video>
      )}
    </div>
  );
});
