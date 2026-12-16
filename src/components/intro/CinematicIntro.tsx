"use client";

import { useCallback, useRef, useState } from "react";
import { Play } from "lucide-react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { introFilm } from "@/data/videos";
import { site } from "@/config/site";
import { INTRO_STORAGE_KEY } from "@/lib/utils";

declare global {
  interface Window {
    __hgIntroMounted?: boolean;
  }
}

/** Seconds before the end of the film at which the hand-over begins, so it never freezes on a last frame. */
const HANDOVER_LEAD = 0.9;
/** If the film has not started, or stalls, for this long, go to the homepage. */
const STALL_MS = 8000;

/**
 * First-visit opening: black → film 1 → wordmark on forest green → homepage hero.
 *
 * One GSAP timeline at a time controls every layer. Hidden by CSS unless the
 * inline head script set html[data-intro="play"], so it never flashes for
 * return visitors. data-intro="exit" releases the page (scroll, header, hero
 * copy) while the last layer dissolves.
 */
export function CinematicIntro() {
  const root = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const started = useRef(false);
  const leaving = useRef(false);
  const stall = useRef(0);
  const [blocked, setBlocked] = useState(false);

  const leave = useCallback((mode: "handover" | "skip") => {
    if (leaving.current || !root.current) return;
    leaving.current = true;
    window.clearTimeout(stall.current);
    try {
      sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
    } catch {
      /* storage unavailable — the intro may play again */
    }
    const html = document.documentElement;
    const q = gsap.utils.selector(root);
    const release = () => {
      html.setAttribute("data-intro", "exit");
      window.scrollTo(0, 0);
    };
    const done = () => {
      video.current?.pause();
      html.removeAttribute("data-intro");
      ScrollTrigger.refresh();
    };

    tl.current?.kill();
    const out = gsap.timeline({ onComplete: done });
    tl.current = out;
    if (mode === "skip") {
      out.call(release).to(root.current, { autoAlpha: 0, duration: 0.7, ease: "power2.inOut" }, 0.02);
      return;
    }
    out
      .to(q("[data-ui]"), { autoAlpha: 0, duration: 0.4 }, 0)
      .to(q("[data-green]"), { autoAlpha: 1, duration: 0.9, ease: "power2.inOut" }, 0)
      .fromTo(q("[data-logo]"), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 1, ease: "power3.out" }, 0.55)
      .fromTo(q("[data-tagline]"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8 }, 0.95)
      .set(q("[data-film], [data-black]"), { autoAlpha: 0 }, 1.2)
      .to(q("[data-logo], [data-tagline]"), { autoAlpha: 0, duration: 0.6, ease: "power2.in" }, 2.3)
      .call(release, undefined, 2.7)
      .to(q("[data-green]"), { autoAlpha: 0, duration: 1.1, ease: "power2.inOut" }, 2.72);
  }, []);

  const armStall = useCallback(() => {
    window.clearTimeout(stall.current);
    stall.current = window.setTimeout(() => leave("handover"), STALL_MS);
  }, [leave]);

  const play = useCallback(() => {
    video.current
      ?.play()
      .then(() => setBlocked(false))
      .catch((err: DOMException) => {
        // Autoplay refused (e.g. iOS Low Power Mode): offer a play button instead of waiting.
        if (err?.name !== "NotAllowedError") return;
        window.clearTimeout(stall.current);
        setBlocked(true);
      });
  }, []);

  const onPlaying = () => {
    window.clearTimeout(stall.current);
    if (started.current || leaving.current) return;
    started.current = true;
    const q = gsap.utils.selector(root);
    tl.current = gsap
      .timeline()
      .to(q("[data-film]"), { autoAlpha: 1, duration: 1.4, ease: "power1.inOut" }, 0)
      .fromTo(q("[data-caption]"), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 1.1, ease: "power3.out" }, 1.2);
  };

  const onTime = () => {
    const v = video.current;
    if (!v?.duration) return;
    if (bar.current) bar.current.style.transform = `scaleX(${v.currentTime / v.duration})`;
    if (v.duration - v.currentTime <= HANDOVER_LEAD) leave("handover");
  };

  useGSAP(
    () => {
      window.__hgIntroMounted = true;
      if (document.documentElement.dataset.intro !== "play") return;
      const v = video.current;
      const fail = () => leave("handover");
      const last = v?.querySelector("source:last-of-type");
      last?.addEventListener("error", fail);
      armStall();
      if (v && (v.error || v.networkState === HTMLMediaElement.NETWORK_NO_SOURCE)) fail();
      else if (v && !v.paused && v.readyState > 2) onPlaying();
      else play();
      const onKey = (e: KeyboardEvent) => e.key === "Escape" && leave("skip");
      window.addEventListener("keydown", onKey);
      return () => {
        window.clearTimeout(stall.current);
        window.removeEventListener("keydown", onKey);
        last?.removeEventListener("error", fail);
      };
    },
    { scope: root }
  );

  return (
    <div ref={root} className="intro-root fixed inset-0 z-[80] overflow-hidden text-ivory" role="region" aria-label="Hi Greens introduction film">
      <div data-black className="absolute inset-0 bg-black" />
      <div data-film className="invisible absolute inset-0 opacity-0">
        <video
          ref={video}
          className="absolute inset-0 h-full w-full object-cover object-center"
          muted
          playsInline
          preload="none"
          poster={introFilm.poster}
          aria-label={introFilm.alt}
          onPlaying={onPlaying}
          onWaiting={armStall}
          onTimeUpdate={onTime}
          onEnded={() => leave("handover")}
        >
          <source src={introFilm.mobileSrc} type="video/mp4" media="(max-width: 767px)" />
          <source src={introFilm.src} type="video/mp4" />
        </video>
      </div>

      <div data-green className="invisible absolute inset-0 flex flex-col items-center justify-center bg-forest px-6 text-center opacity-0">
        <p data-logo className="font-serif text-[clamp(3rem,10vw,8rem)] leading-none tracking-[0.06em]">{site.wordmark}</p>
        <p data-tagline className="mt-5 text-[clamp(1rem,1.6vw,1.3rem)] text-sage">{site.tagline}</p>
      </div>

      <div data-ui>
        <p data-caption className="invisible absolute bottom-12 left-5 right-5 max-w-xl font-serif text-[clamp(1.6rem,3.2vw,2.75rem)] leading-[1.1] opacity-0 sm:left-8 md:bottom-14 lg:left-14">
          From a single seed to fresh greens.
        </p>
        {blocked && (
          <button type="button" onClick={play} className="absolute left-1/2 top-1/2 inline-flex min-h-14 -translate-x-1/2 -translate-y-1/2 items-center gap-3 whitespace-nowrap rounded-full bg-cream px-7 font-semibold text-forest">
            <Play className="h-5 w-5" fill="currentColor" aria-hidden="true" /> Play the film
          </button>
        )}
        <button
          type="button"
          data-skip
          onClick={() => leave("skip")}
          className="absolute right-5 top-5 inline-flex min-h-11 items-center rounded-full border border-ivory/50 bg-black/40 px-5 text-sm font-medium transition-colors hover:border-cream hover:bg-cream hover:text-forest sm:right-8 lg:right-14"
        >
          Skip intro
        </button>
        <div className="absolute inset-x-0 bottom-0 h-[3px] bg-ivory/15" aria-hidden="true">
          <div ref={bar} className="h-full origin-left scale-x-0 bg-cream" />
        </div>
      </div>
    </div>
  );
}
