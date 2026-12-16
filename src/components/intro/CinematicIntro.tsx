"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { videos, type VideoClip } from "@/data/videos";
import { images } from "@/data/images";
import { site } from "@/config/site";
import { INTRO_STORAGE_KEY } from "@/lib/utils";
import { SceneMedia } from "./SceneMedia";

declare global {
  interface Window {
    __hgIntroMounted?: boolean;
  }
}

type Side = "left" | "right";

interface SplitScene {
  id: string;
  clip: VideoClip;
  side: Side; // where the media sits
  title: string;
  copy?: string;
}

const splitScenes: SplitScene[] = [
  {
    id: "seed",
    clip: videos.seed,
    side: "left",
    title: "Freshness begins long before harvest.",
    copy: "At Hi Greens, we believe the way food is grown matters. Our hydroponic growing approach gives us greater control over the growing environment.",
  },
  {
    id: "polyhouse",
    clip: videos.polyhouse,
    side: "right",
    title: "Where innovation meets nature.",
    copy: "Controlled growing environments help us grow fresh greens with care and consistency.",
  },
  {
    id: "harvesting",
    clip: videos.harvesting,
    side: "left",
    title: "Harvested with care.",
    copy: "Fresh produce, handled carefully from farm to customer.",
  },
  {
    id: "packing",
    clip: videos.packing,
    side: "right",
    title: "Packed fresh. Ready for your kitchen.",
  },
];

/**
 * First-visit cinematic opening for the homepage.
 * Rendered on the server but hidden by CSS unless the inline head script set
 * html[data-intro="play"], so it never flashes for return visitors.
 */
export type VideoAvailability = Partial<Record<VideoClip["id"], boolean>>;

export function CinematicIntro({ available = {} }: { available?: VideoAvailability }) {
  const [blocked, setBlocked] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});
  const finished = useRef(false);

  const finish = useCallback(() => {
    if (finished.current) return;
    finished.current = true;
    try {
      sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
    } catch {
      /* storage unavailable — intro simply may replay */
    }
    Object.values(videoRefs.current).forEach((v) => v?.pause());
    const el = root.current;
    const done = () => {
      document.documentElement.removeAttribute("data-intro");
      window.scrollTo(0, 0);
      ScrollTrigger.refresh();
      window.dispatchEvent(new Event("hg:intro-complete"));
    };
    if (el && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.to(el, { autoAlpha: 0, duration: 0.9, ease: "power2.inOut", onComplete: done });
    } else {
      done();
    }
  }, []);

  const resume = useCallback(() => {
    setBlocked(false);
    Object.values(videoRefs.current).forEach((v) => {
      if (v && v.closest("[data-layer]") && getComputedStyle(v.closest("[data-layer]")!).visibility !== "hidden") v.play().catch(() => undefined);
    });
    tlRef.current?.resume();
  }, []);

  const skip = useCallback(() => {
    tlRef.current?.kill();
    finish();
  }, [finish]);

  useEffect(() => {
    window.__hgIntroMounted = true;
  }, []);

  useGSAP(
    () => {
      if (document.documentElement.dataset.intro !== "play") return;
      const q = gsap.utils.selector(root);
      // Autoplay where the browser allows; if it is refused, pause the
      // sequence and hand control to the visitor ("Explore the farm").
      const play = (id: string) => {
        const v = videoRefs.current[id];
        if (!v) return;
        v.play().catch((err: DOMException) => {
          if (err?.name === "NotAllowedError") {
            tlRef.current?.pause();
            setBlocked(true);
          }
        });
      };
      const pause = (id: string) => videoRefs.current[id]?.pause();

      root.current?.querySelector<HTMLButtonElement>("[data-skip]")?.focus({ preventScroll: true });

      const mm = gsap.matchMedia();
      mm.add({ desktop: "(min-width: 768px)", mobile: "(max-width: 767px)" }, (ctx) => {
        const desktop = Boolean(ctx.conditions?.desktop);
        // Clip states. Mobile stacks media on top and text below instead of split-screen.
        const C = desktop
          ? {
              full: "inset(0% 0% 0% 0%)",
              left: "inset(0% 50% 0% 0%)",
              right: "inset(0% 0% 0% 50%)",
              offLeft: "inset(0% 100% 0% 0%)",
              offRight: "inset(0% 0% 0% 100%)",
            }
          : {
              full: "inset(0% 0% 0% 0%)",
              left: "inset(0% 0% 46% 0%)",
              right: "inset(0% 0% 46% 0%)",
              offLeft: "inset(0% 0% 100% 0%)",
              offRight: "inset(0% 0% 100% 0%)",
            };
        // Shift the inner media so its centre sits inside the visible half.
        const shift = (side: Side) => (desktop ? { xPercent: side === "left" ? -25 : 25, yPercent: 0 } : { xPercent: 0, yPercent: -23 });
        const home = { xPercent: 0, yPercent: 0 };

        gsap.set(q("[data-layer]"), { autoAlpha: 0 });
        gsap.set(q("[data-split-text]"), { autoAlpha: 0 });
        gsap.set(q("[data-line]"), { autoAlpha: 0, y: 24 });

        const tl = gsap.timeline({
          defaults: { ease: "power3.inOut" },
          // Authored at a relaxed pace, played slightly faster (~24s total).
          onUpdate: () => gsap.set(q("[data-progress]"), { scaleX: tl.progress() }),
          onComplete: finish,
        });
        tlRef.current = tl;

        // Scene 1 — black opening
        tl.to(q("[data-line='s1']"), { autoAlpha: 1, y: 0, duration: 1.4, ease: "power2.out" }, 0.4)
          .to(q("[data-line='s1']"), { autoAlpha: 0, y: -16, duration: 0.9 }, 3.1);

        // Scene 2 — sunrise
        tl.call(() => play("sunrise"), [], 3.2)
          .fromTo(q("[data-layer='sunrise']"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.6, ease: "power2.out" }, 3.4)
          .fromTo(q("[data-layer='sunrise'] [data-media-inner]"), { scale: 1.14 }, { scale: 1, duration: 6, ease: "none" }, 3.4)
          .to(q("[data-line='s2']"), { autoAlpha: 1, y: 0, duration: 1.2, ease: "power2.out" }, 4.2)
          .to(q("[data-line='s2']"), { autoAlpha: 0, y: -16, duration: 0.8 }, 6.4);

        // Scene 3 — seed germination (slow zoom)
        tl.call(() => play("seed"), [], 6.4)
          .fromTo(q("[data-layer='seed']"), { autoAlpha: 0, clipPath: C.full }, { autoAlpha: 1, duration: 1.3, ease: "power2.inOut" }, 6.6)
          .fromTo(q("[data-layer='seed'] [data-media-inner]"), { scale: 1.2 }, { scale: 1.04, duration: 4.6, ease: "none" }, 6.6)
          .call(() => pause("sunrise"), [], 8)
          .to(q("[data-line='s3']"), { autoAlpha: 1, y: 0, duration: 1.1, ease: "power2.out" }, 7.4)
          .to(q("[data-line='s3']"), { autoAlpha: 0, y: -16, duration: 0.7 }, 9.3);

        // Scenes 4–7 — split-screen storytelling
        let t = 9.8;
        splitScenes.forEach((scene, i) => {
          const layer = q(`[data-layer='${scene.id}']`);
          const inner = q(`[data-layer='${scene.id}'] [data-media-inner]`);
          const text = q(`[data-split-text='${scene.id}']`);
          const textKids = q(`[data-split-text='${scene.id}'] > *`);
          if (i === 0) {
            // Seed video glides to its side
            tl.to(layer, { clipPath: C[scene.side], duration: 1.4 }, t)
              .to(inner, { ...shift(scene.side), scale: 1, duration: 1.4 }, t)
              .to(q("[data-layer='sunrise']"), { autoAlpha: 0, duration: 0.8 }, t);
          } else {
            tl.call(() => play(scene.clip.id), [], t - 0.4)
              .fromTo(layer, { autoAlpha: 1, clipPath: scene.side === "left" ? C.offLeft : C.offRight }, { clipPath: C[scene.side], duration: 1.3 }, t)
              .fromTo(inner, { ...shift(scene.side), scale: 1.12 }, { scale: 1, duration: 2.6, ease: "power2.out" }, t);
          }
          tl.set(text, { autoAlpha: 1 }, t + 0.5).fromTo(textKids, { autoAlpha: 0, y: 26 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.14, ease: "power3.out" }, t + 0.5);

          const hold = scene.copy ? 2.3 : 1.5;
          const out = t + 1.4 + hold;
          tl.to(textKids, { autoAlpha: 0, y: -14, duration: 0.5, stagger: 0.05, ease: "power2.in" }, out).set(text, { autoAlpha: 0 }, out + 0.6);

          const next = splitScenes[i + 1];
          if (next) {
            // Current media wipes off towards its own edge as the next arrives.
            tl.to(layer, { clipPath: scene.side === "left" ? C.offLeft : C.offRight, duration: 1.3 }, out + 0.3).call(() => pause(scene.clip.id), [], out + 1.7);
          } else {
            // Scene 8 — final media opens to full screen, then the farm and the logo.
            tl.to(layer, { clipPath: C.full, duration: 1.3 }, out + 0.3).to(inner, { ...home, duration: 1.3 }, out + 0.3);
          }
          t = out + 0.3;
        });

        const s8 = t + 1.4;
        tl.fromTo(q("[data-layer='farm']"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.4, ease: "power2.inOut" }, s8)
          .fromTo(q("[data-layer='farm'] [data-media-inner]"), { scale: 1.08 }, { scale: 1, duration: 5, ease: "none" }, s8)
          .call(() => pause("packing"), [], s8 + 1.4)
          .fromTo(q("[data-glow]"), { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: 2.2, ease: "power2.out" }, s8 + 0.8)
          .fromTo(q("[data-logo]"), { autoAlpha: 0, scale: 0.94, letterSpacing: "0.32em" }, { autoAlpha: 1, scale: 1, letterSpacing: "0.12em", duration: 1.8, ease: "power3.out" }, s8 + 1.0)
          .fromTo(q("[data-sweep]"), { xPercent: -120 }, { xPercent: 120, duration: 1.8, ease: "power2.inOut" }, s8 + 1.4)
          .fromTo(q("[data-tagline]"), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 1.1, ease: "power2.out" }, s8 + 1.9)
          .to({}, { duration: 1.6 }); // Scene 9 — hold, then hand over to the homepage
        tl.timeScale(1.28);
      });

      const onKey = (e: KeyboardEvent) => {
        if (e.key === "Escape") skip();
      };
      window.addEventListener("keydown", onKey);
      // Safety net: never let the intro trap the page.
      const safety = window.setTimeout(finish, 45000);
      return () => {
        window.removeEventListener("keydown", onKey);
        window.clearTimeout(safety);
        mm.revert();
      };
    },
    { scope: root }
  );

  return (
    <div ref={root} className="intro-root fixed inset-0 z-[80] overflow-hidden bg-[#050b06] text-ivory" role="region" aria-label="Hi Greens introduction">
      {/* Full-screen layers */}
      <div data-layer="sunrise" className="invisible absolute inset-0">
        <SceneMedia clip={videos.sunrise} available={!!available.sunrise} preload="auto" priority ref={(v) => { videoRefs.current.sunrise = v; }} />
        <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/20 to-black/60" />
      </div>
      <div data-layer="seed" className="invisible absolute inset-0">
        <SceneMedia clip={videos.seed} available={!!available.seed} preload="auto" priority ref={(v) => { videoRefs.current.seed = v; }} />
        <div className="absolute inset-0 bg-black/30" />
      </div>
      {splitScenes.slice(1).map((s) => (
        <div key={s.id} data-layer={s.id} className="invisible absolute inset-0">
          <SceneMedia clip={s.clip} available={!!available[s.clip.id]} ref={(v) => { videoRefs.current[s.id] = v; }} />
          <div className="absolute inset-0 bg-black/15" />
        </div>
      ))}
      <div data-layer="farm" className="invisible absolute inset-0">
        <div className="absolute inset-0" data-media-inner>
          <Image src={images.hero.src} alt="" fill sizes="100vw" quality={80} className="object-cover" />
        </div>
        <div className="absolute inset-0 bg-forest/70" />
      </div>

      {/* Full-screen lines (scenes 1–3) */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-6 text-center">
        <p data-line="s1" className="invisible absolute max-w-3xl font-serif text-[clamp(1.75rem,4.2vw,3.5rem)] leading-tight text-ivory/90">
          Every great harvest begins with a seed.
        </p>
        <p data-line="s2" className="invisible absolute max-w-4xl font-serif text-[clamp(2.4rem,7vw,6.5rem)] leading-[1.02]">
          Nature has a better way.
        </p>
        <p data-line="s3" className="invisible absolute max-w-4xl font-serif text-[clamp(2.2rem,6.4vw,6rem)] leading-[1.02]">
          Small beginnings. Better growing.
        </p>
      </div>

      {/* Split-screen copy (scenes 4–7): desktop opposite the media, mobile beneath it */}
      {splitScenes.map((s) => {
        const textSide = s.side === "left" ? "md:left-1/2" : "md:left-0";
        return (
          <div
            key={s.id}
            data-split-text={s.id}
            className={`invisible absolute inset-x-0 bottom-0 flex h-[46%] flex-col justify-center px-6 pb-10 sm:px-10 md:inset-y-0 md:h-auto md:w-1/2 md:px-14 md:pb-0 lg:px-20 ${textSide}`}
          >
            <p className="eyebrow mb-4 text-sage md:mb-6">{s.clip.label}</p>
            <h2 className="font-serif text-[clamp(1.9rem,4.4vw,4.4rem)] leading-[1.04] text-ivory">{s.title}</h2>
            {s.copy && <p className="mt-4 max-w-md text-[0.98rem] leading-relaxed text-ivory/70 md:mt-6 md:text-lg">{s.copy}</p>}
          </div>
        );
      })}

      {/* Scene 8 — logo reveal */}
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
        <div data-glow className="invisible absolute h-[60vmin] w-[60vmin] rounded-full bg-[radial-gradient(circle,rgba(244,242,221,0.22),transparent_65%)]" />
        <div className="relative overflow-hidden">
          <p data-logo className="invisible font-serif text-[clamp(3rem,11vw,9rem)] leading-none tracking-[0.12em] text-ivory">
            {site.wordmark}
          </p>
          <span data-sweep className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-ivory/25 to-transparent mix-blend-overlay" aria-hidden="true" />
        </div>
        <p data-tagline className="invisible mt-6 text-[clamp(1rem,2vw,1.4rem)] tracking-[0.06em] text-sage">{site.tagline}</p>
      </div>

      {/* Autoplay refused by the browser: visitor starts the film */}
      {blocked && (
        <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/40 backdrop-blur-[2px]">
          <button type="button" onClick={resume} className="group inline-flex min-h-14 items-center gap-3 rounded-full bg-ivory px-7 text-base font-semibold text-forest shadow-xl transition-colors hover:bg-white">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-forest text-ivory transition-transform group-hover:scale-105">
              <Play className="h-4 w-4 translate-x-px" fill="currentColor" aria-hidden="true" />
            </span>
            Explore the farm
          </button>
        </div>
      )}

      {/* Controls */}
      <button
        type="button"
        data-skip
        onClick={skip}
        className="absolute right-4 top-4 z-10 inline-flex min-h-11 items-center gap-2 rounded-full border border-ivory/30 bg-black/20 px-5 text-sm font-medium text-ivory backdrop-blur-sm transition-colors hover:bg-ivory hover:text-forest sm:right-8 sm:top-7"
      >
        Skip intro
      </button>
      <div className="absolute inset-x-0 bottom-0 h-[3px] bg-ivory/10" aria-hidden="true">
        <div data-progress className="h-full origin-left scale-x-0 bg-sage" />
      </div>
    </div>
  );
}
