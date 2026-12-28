"use client";

import { useCallback, useRef, useState } from "react";
import { Play } from "lucide-react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { introFilm } from "@/data/videos";
import { INTRO_STORAGE_KEY } from "@/lib/utils";

declare global {
  interface Window {
    __hgIntroMounted?: boolean;
  }
}

/** Seconds before the end of the film at which the hand-over begins, so it never freezes on a last frame. */
const HANDOVER_LEAD = 1.4;
/** If the film has not started, or stalls, for this long, go to the homepage. */
const STALL_MS = 8000;

/**
 * First-visit opening: black → seed-to-logo film → polyhouse film → homepage hero.
 * The film ends on the farm, so it dissolves straight into the hero.
 *
 * One GSAP timeline at a time controls every layer. Hidden by CSS unless the
 * inline head script set html[data-intro="play"], so it never flashes for
 * return visitors. data-intro="exit" releases the page (scroll, header, hero
 * copy) while the last layer dissolves.
 */
export function CinematicIntro() {
  const root = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const bars = useRef<(HTMLDivElement | null)[]>([]);
  const shown = useRef<boolean[]>([false, false]);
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
      .to(q("[data-ui]"), { autoAlpha: 0, duration: 0.5 }, 0)
      .call(release, undefined, 0.35)
      .to(root.current, { autoAlpha: 0, duration: 1.4, ease: "power2.inOut" }, 0.35);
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
      .fromTo(q("[data-chapters]"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1 }, 0.6);
  };

  const onTime = () => {
    const v = video.current;
    if (!v?.duration) return;
    const t = v.currentTime;
    introFilm.chapters.forEach((c, i) => {
      const fill = bars.current[i];
      if (fill) fill.style.transform = `scaleX(${Math.min(1, Math.max(0, (t - c.start) / (c.end - c.start)))})`;
      const on = t >= c.from && t < c.to;
      if (on !== shown.current[i] && root.current) {
        shown.current[i] = on;
        const el = root.current.querySelector(`[data-caption="${i}"]`);
        if (on) gsap.fromTo(el, { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 1.1, ease: "power3.out" });
        else gsap.to(el, { autoAlpha: 0, y: -10, duration: 0.6, ease: "power2.in" });
      }
    });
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
          className="absolute inset-0 h-full w-full object-cover object-center [@media(max-aspect-ratio:1/1)]:object-contain"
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

      <div data-ui>
        {introFilm.chapters.map((c, i) => (
          <p key={c.label} data-caption={i} className="invisible absolute bottom-24 left-5 right-5 max-w-2xl md:bottom-[30%] [@media(max-aspect-ratio:1/1)]:bottom-[12%] font-serif text-[clamp(1.75rem,3.6vw,3.25rem)] leading-[1.08] opacity-0 [text-shadow:0_2px_24px_rgb(0_0_0/0.45)] sm:left-8 lg:left-14">
            {c.caption}
          </p>
        ))}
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
        <div data-chapters className="invisible absolute inset-x-5 bottom-8 grid grid-cols-2 gap-3 opacity-0 sm:inset-x-8 md:bottom-10 lg:inset-x-14" aria-hidden="true">
          {introFilm.chapters.map((c, i) => (
            <div key={c.label}>
              <div className="h-[2px] overflow-hidden bg-ivory/25">
                <div ref={(el) => { bars.current[i] = el; }} className="h-full origin-left scale-x-0 bg-cream" />
              </div>
              <p className="mt-2.5 text-xs tracking-[0.04em] text-ivory/80">{String(i + 1).padStart(2, "0")} &nbsp;{c.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
