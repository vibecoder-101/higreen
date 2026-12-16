"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { businessFilm } from "@/data/videos";
import { cn } from "@/lib/utils";

/**
 * Film 2 as a background layer. Plays only while on screen; its first frame
 * stays underneath until playback starts, and remains if the film fails or the
 * visitor prefers reduced motion.
 */
export function FilmLayer({ priority, buttonClassName }: { priority?: boolean; buttonClassName?: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const stopped = useRef(false);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) stopped.current = true;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !stopped.current) v.play().catch(() => undefined);
        else v.pause();
      },
      { threshold: 0.15 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    stopped.current = !v.paused;
    if (v.paused) v.play().catch(() => undefined);
    else v.pause();
  };

  return (
    <>
      <div data-media className="absolute inset-0 -z-10">
        <Image src={businessFilm.poster} alt={businessFilm.alt} fill priority={priority} sizes="100vw" quality={88} className="object-cover" />
        <video
          ref={video}
          aria-hidden="true"
          muted
          loop
          playsInline
          preload="none"
          onPlaying={() => { setReady(true); setPlaying(true); }}
          onPause={() => setPlaying(false)}
          className={cn("absolute inset-0 h-full w-full object-cover transition-opacity duration-700", ready ? "opacity-100" : "opacity-0")}
        >
          <source src={businessFilm.mobileSrc} type="video/mp4" media="(max-width: 767px)" />
          <source src={businessFilm.src} type="video/mp4" />
        </video>
      </div>
      <button type="button" onClick={toggle} aria-label={playing ? "Pause background film" : "Play background film"} className={cn("absolute z-10 flex h-11 w-11 items-center justify-center rounded-full bg-cream text-forest transition-colors hover:bg-white", buttonClassName)}>
        {playing ? <Pause className="h-4 w-4" strokeWidth={1.8} /> : <Play className="h-4 w-4 translate-x-px" strokeWidth={1.8} />}
      </button>
    </>
  );
}
