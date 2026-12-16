"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { businessFilm } from "@/data/videos";
import { cn } from "@/lib/utils";

/**
 * Business showcase film. Loads and plays only while on screen; the poster
 * photo stays underneath until the first frame is ready, and remains if the
 * film is missing, fails, or the visitor prefers reduced motion.
 */
export function BusinessFilm({ available, className }: { available: boolean; className?: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const stopped = useRef(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [playing, setPlaying] = useState(false);
  const show = available && !failed;

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) stopped.current = true;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !stopped.current) v.play().catch(() => undefined);
        else v.pause();
      },
      { threshold: 0.25 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, [show]);

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    stopped.current = !v.paused;
    if (v.paused) v.play().catch(() => undefined);
    else v.pause();
  };

  return (
    <div className={cn("relative overflow-hidden bg-botanical", className)}>
      <Image src={businessFilm.poster} alt={show ? "" : businessFilm.alt} fill sizes="100vw" quality={88} className="object-cover" />
      {show && (
        <>
          <video
            ref={video}
            src={businessFilm.src}
            aria-label={businessFilm.alt}
            muted
            loop
            playsInline
            preload="none"
            onPlaying={() => { setReady(true); setPlaying(true); }}
            onPause={() => setPlaying(false)}
            onError={() => setFailed(true)}
            className={cn("absolute inset-0 h-full w-full object-cover transition-opacity duration-700", ready ? "opacity-100" : "opacity-0")}
          />
          <button type="button" onClick={toggle} aria-label={playing ? "Pause film" : "Play film"} className="absolute bottom-4 right-4 flex h-12 w-12 items-center justify-center rounded-full bg-cream text-forest transition-colors hover:bg-white">
            {playing ? <Pause className="h-5 w-5" strokeWidth={1.6} /> : <Play className="h-5 w-5 translate-x-px" strokeWidth={1.6} />}
          </button>
        </>
      )}
    </div>
  );
}
