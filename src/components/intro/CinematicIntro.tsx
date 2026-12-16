"use client";

import { useCallback, useEffect, useRef, useState } from "react";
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

/** Seconds before the film ends at which the wordmark starts to rise. */
const LOGO_LEAD = 3.2;

/**
 * First-visit cinematic opening for the homepage: the approved
 * seed-to-harvest film, full screen, then a wordmark hand-over.
 *
 * Rendered on the server but hidden by CSS unless the inline head script set
 * html[data-intro="play"] (first visit to "/", reduced motion off), so it
 * never flashes for return visitors.
 */
export function CinematicIntro() {
  const root = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const finished = useRef(false);
  const logoShown = useRef(false);
  const [loading, setLoading] = useState(true);
  const [blocked, setBlocked] = useState(false);
  const [failed, setFailed] = useState(false);

  const finish = useCallback(() => {
    if (finished.current) return;
    finished.current = true;
    try {
      sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
    } catch {
      /* storage unavailable — intro may replay */
    }
    const el = root.current;
    const done = () => {
      video.current?.pause();
      document.documentElement.removeAttribute("data-intro");
      window.scrollTo(0, 0);
      ScrollTrigger.refresh();
      window.dispatchEvent(new Event("hg:intro-complete"));
    };
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return done();
    // Film gently pushes in and dissolves into the homepage hero.
    gsap
      .timeline({ onComplete: done })
      .to(el.querySelector("[data-film]"), { scale: 1.06, duration: 1.1, ease: "power2.inOut" }, 0)
      .to(el, { autoAlpha: 0, duration: 1.1, ease: "power2.inOut" }, 0.05);
  }, []);

  const showLogo = useCallback(() => {
    if (logoShown.current || !root.current) return;
    logoShown.current = true;
    const q = gsap.utils.selector(root);
    gsap
      .timeline()
      .to(q("[data-shade]"), { autoAlpha: 1, duration: 1.4, ease: "power2.inOut" }, 0)
      .to(q("[data-caption]"), { autoAlpha: 0, y: -10, duration: 0.6 }, 0)
      .fromTo(q("[data-logo]"), { autoAlpha: 0, y: 18, letterSpacing: "0.3em" }, { autoAlpha: 1, y: 0, letterSpacing: "0.12em", duration: 1.6, ease: "power3.out" }, 0.3)
      .fromTo(q("[data-tagline]"), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 1, ease: "power2.out" }, 0.9);
  }, []);

  // Video failed entirely: show the poster with the wordmark briefly, then continue.
  const failedRef = useRef(false);
  const fail = useCallback(() => {
    if (failedRef.current) return;
    failedRef.current = true;
    setFailed(true);
    setLoading(false);
    showLogo();
    window.setTimeout(finish, 3200);
  }, [finish, showLogo]);

  const play = useCallback(() => {
    const v = video.current;
    if (!v) return;
    v.play()
      .then(() => setBlocked(false))
      .catch((err: DOMException) => {
        if (err?.name === "NotAllowedError") setBlocked(true);
      });
  }, []);

  useEffect(() => {
    window.__hgIntroMounted = true;
  }, []);

  useGSAP(
    () => {
      if (document.documentElement.dataset.intro !== "play") return;
      const q = gsap.utils.selector(root);
      root.current?.querySelector<HTMLButtonElement>("[data-skip]")?.focus({ preventScroll: true });
      gsap.fromTo(q("[data-film]"), { autoAlpha: 0, scale: 1.04 }, { autoAlpha: 1, scale: 1, duration: 1.6, ease: "power2.out" });
      gsap.fromTo(q("[data-caption]"), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 1.2, delay: 1, ease: "power2.out" });
      play();
      // <source> errors don't bubble (and React doesn't wire them): listen natively on the last one.
      const sources = video.current?.querySelectorAll("source");
      const last = sources?.[sources.length - 1];
      last?.addEventListener("error", fail);
      // The error may already have fired before this listener existed.
      if (video.current && (video.current.error || video.current.networkState === HTMLMediaElement.NETWORK_NO_SOURCE)) fail();

      const onKey = (e: KeyboardEvent) => e.key === "Escape" && finish();
      window.addEventListener("keydown", onKey);
      // Never let the intro trap the page (slow network, stalled stream).
      const safety = window.setTimeout(finish, 40000);
      return () => {
        window.removeEventListener("keydown", onKey);
        window.clearTimeout(safety);
        last?.removeEventListener("error", fail);
      };
    },
    { scope: root }
  );

  const onTime = () => {
    const v = video.current;
    if (!v || !v.duration) return;
    if (v.currentTime > 0 && !v.paused) setLoading(false);
    const bar = root.current?.querySelector<HTMLElement>("[data-progress]");
    if (bar) bar.style.transform = `scaleX(${v.currentTime / v.duration})`;
    if (v.duration - v.currentTime <= LOGO_LEAD) showLogo();
  };

  return (
    <div ref={root} className="intro-root fixed inset-0 z-[80] overflow-hidden bg-[#050b06] text-ivory" role="region" aria-label="Hi Greens introduction film">
      <div data-film className="invisible absolute inset-0">
        {/* 16:9 film, never stretched: object-fit cover crops to fill any screen. */}
        <video
          ref={video}
          className="absolute inset-0 h-full w-full object-cover object-center"
          muted
          playsInline
          autoPlay
          preload="auto"
          poster={introFilm.poster}
          aria-label={introFilm.alt}
          onCanPlay={() => setLoading(false)}
          onPlaying={() => setLoading(false)}
          onWaiting={() => setLoading(true)}
          onTimeUpdate={onTime}
          onEnded={finish}
          onError={fail}
        >
          <source src={introFilm.mobileSrc} type="video/mp4" media="(max-width: 767px)" />
          <source src={introFilm.src} type="video/mp4" />
        </video>
        {/* Legibility: soft vignette + bottom fade, film stays clear in the centre. */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(0,0,0,0.45)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/60 to-transparent" />
        <div data-shade className="invisible absolute inset-0 bg-forest/80" />
      </div>

      {/* Opening caption */}
      <div data-caption className="invisible absolute inset-x-0 bottom-0 px-6 pb-14 sm:px-10 md:pb-16">
        <p className="eyebrow text-[#9fd66b]">{site.name} · Rajahmundry</p>
        <p className="mt-3 max-w-xl font-serif text-[clamp(1.6rem,3.6vw,3rem)] leading-[1.08]">From a single seed to fresh greens.</p>
      </div>

      {/* Closing wordmark */}
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
        <p data-logo className="invisible font-serif text-[clamp(3rem,11vw,9rem)] leading-none tracking-[0.12em] text-ivory">
          {site.wordmark}
        </p>
        <p data-tagline className="invisible mt-6 text-[clamp(1rem,2vw,1.4rem)] tracking-[0.06em] text-sage">{site.tagline}</p>
      </div>

      {/* Loading state (poster is already visible underneath) */}
      {loading && !blocked && !failed && (
        <div className="pointer-events-none absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-3 rounded-full bg-black/35 px-4 py-2 text-xs font-medium tracking-[0.18em] text-ivory/85 backdrop-blur-sm" role="status">
          <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-ivory/30 border-t-ivory" aria-hidden="true" />
          LOADING
        </div>
      )}

      {/* Autoplay refused by the browser: visitor starts the film */}
      {blocked && (
        <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/40 backdrop-blur-[2px]">
          <button type="button" onClick={play} className="group inline-flex min-h-14 items-center gap-3 rounded-full bg-ivory px-7 text-base font-semibold text-forest shadow-xl transition-colors hover:bg-white">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-forest text-ivory transition-transform group-hover:scale-105">
              <Play className="h-4 w-4 translate-x-px" fill="currentColor" aria-hidden="true" />
            </span>
            Explore the farm
          </button>
        </div>
      )}

      <button
        type="button"
        data-skip
        onClick={finish}
        className="absolute right-4 top-4 z-30 inline-flex min-h-11 items-center gap-2 rounded-full border border-ivory/30 bg-black/25 px-5 text-sm font-medium text-ivory backdrop-blur-sm transition-colors hover:bg-ivory hover:text-forest sm:right-8 sm:top-7"
      >
        Skip intro
      </button>
      <div className="absolute inset-x-0 bottom-0 h-[3px] bg-ivory/10" aria-hidden="true">
        <div data-progress className="h-full origin-left scale-x-0 bg-[#9fd66b] transition-transform duration-200 ease-linear" />
      </div>
    </div>
  );
}
