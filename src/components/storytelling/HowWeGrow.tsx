"use client";

import { useEffect, useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { videos, type VideoClip } from "@/data/videos";
import { SceneMedia } from "@/components/intro/SceneMedia";
import { cn } from "@/lib/utils";

type Availability = Partial<Record<VideoClip["id"], boolean>>;

const steps = [
  {
    n: "01",
    title: "Grow with Care",
    body: "Our greens grow hydroponically — their roots receive water and nutrients directly, in a carefully managed growing environment.",
    clip: videos.polyhouse,
  },
  {
    n: "02",
    title: "Harvest & Pack",
    body: "When the greens are ready, they are harvested with care and packed hygienically for their journey.",
    clip: videos.harvesting,
  },
  {
    n: "03",
    title: "Deliver Fresh",
    body: "Your order is confirmed on WhatsApp, and your greens make their way from our farm to your kitchen.",
    clip: videos.packing,
  },
];

/**
 * Desktop (≥1024px, motion allowed): the section pins for a short, scrubbed
 * sequence — the media panel glides between the left and right halves while
 * each scene's footage wipes in and the copy swaps sides.
 * Mobile / reduced motion: a normal stacked sequence; each clip plays only
 * while it is on screen. No pinning.
 */
export function HowWeGrow({ available = {} }: { available?: Availability }) {
  const root = useRef<HTMLElement>(null);
  const desktopVideos = useRef<(HTMLVideoElement | null)[]>([]);
  const mobileVideos = useRef<(HTMLVideoElement | null)[]>([]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const q = gsap.utils.selector(root);
        const stage = q("[data-stage]")[0];
        const panel = q("[data-panel]")[0];
        const layers = q("[data-layer]");
        const texts = q("[data-text]");
        let current = -1;
        const activate = (i: number) => {
          if (i === current) return;
          current = i;
          desktopVideos.current.forEach((v, k) => {
            if (!v) return;
            if (k === i) v.play().catch(() => undefined);
            else v.pause();
          });
          q("[data-dot]").forEach((d, k) => d.classList.toggle("is-active", k === i));
        };

        gsap.set(layers.slice(1), { clipPath: "inset(100% 0% 0% 0%)" });
        gsap.set(texts.slice(1), { autoAlpha: 0, y: 40 });

        const tl = gsap.timeline({
          defaults: { ease: "power2.inOut" },
          scrollTrigger: {
            trigger: stage,
            start: "top top",
            end: "+=220%",
            pin: true,
            scrub: 0.8,
            anticipatePin: 1,
            onUpdate: (self) => activate(Math.min(2, Math.floor(self.progress * 2.999))),
            onLeave: () => desktopVideos.current.forEach((v) => v?.pause()),
            onLeaveBack: () => desktopVideos.current.forEach((v) => v?.pause()),
            onEnter: () => activate(0),
            onEnterBack: () => activate(2),
          },
        });

        tl.to({}, { duration: 0.6 }); // let the first scene breathe before moving
        steps.forEach((_, i) => {
          if (i === 0) return;
          const toRight = i % 2 === 1;
          tl.to(texts[i - 1], { autoAlpha: 0, y: -30, duration: 0.35 })
            .to(panel, { xPercent: toRight ? 100 : 0, duration: 1 }, "<")
            .to(layers[i], { clipPath: "inset(0% 0% 0% 0%)", duration: 1 }, "<")
            .fromTo(layers[i].querySelector("[data-media-inner]"), { scale: 1.18 }, { scale: 1, duration: 1.2 }, "<")
            .to(texts[i], { autoAlpha: 1, y: 0, duration: 0.45 }, "-=0.35")
            .to({}, { duration: 0.5 }); // hold
        });
        tl.fromTo(q("[data-progress]"), { scaleX: 0 }, { scaleX: 1, ease: "none", duration: tl.duration() }, 0);
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  // Mobile: play each clip only while visible.
  useEffect(() => {
    const vids = mobileVideos.current.filter(Boolean) as HTMLVideoElement[];
    if (!vids.length) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        const v = e.target as HTMLVideoElement;
        if (e.isIntersecting) v.play().catch(() => undefined);
        else v.pause();
      }),
      { threshold: 0.4 }
    );
    vids.forEach((v) => io.observe(v));
    return () => io.disconnect();
  }, []);

  return (
    <section ref={root} className="bg-forest text-ivory">
      <div className="container-x pb-12 pt-[clamp(4.5rem,10vw,8rem)] lg:pb-16">
        <p className="eyebrow mb-5 text-sage">How we grow</p>
        <h2 className="h-section max-w-3xl">From seed to kitchen, with care at every step.</h2>
      </div>

      {/* Desktop pinned stage */}
      <div data-stage className="relative hidden h-svh overflow-hidden lg:block lg:motion-reduce:hidden">
        <div data-panel className="absolute inset-y-0 left-0 w-1/2 px-6 pb-20 pt-24 xl:px-10">
          <div className="relative h-full overflow-hidden rounded-[1.75rem] bg-botanical">
            {steps.map((s, i) => (
              <div key={s.n} data-layer className="absolute inset-0" style={{ zIndex: i }}>
                <SceneMedia clip={s.clip} available={!!available[s.clip.id]} ref={(v) => { desktopVideos.current[i] = v; }} />
              </div>
            ))}
          </div>
        </div>
        {steps.map((s, i) => (
          <div
            key={s.n}
            data-text
            className={cn("absolute inset-y-0 flex w-1/2 flex-col justify-center px-14 pt-16 xl:px-24", i % 2 === 1 ? "left-0" : "left-1/2")}
          >
            <span className="mb-8 flex h-11 w-11 items-center justify-center rounded-full border border-sage/50 font-serif text-sm text-sage">{s.n}</span>
            <h3 className="font-serif text-[clamp(2.6rem,4.2vw,4.4rem)] leading-[1.02]">{s.title}</h3>
            <p className="lede mt-6 max-w-md text-ivory/70">{s.body}</p>
          </div>
        ))}
        <div className="absolute bottom-8 left-1/2 flex w-[min(28rem,40vw)] -translate-x-1/2 items-center gap-4" aria-hidden="true">
          {steps.map((s) => (
            <span key={s.n} data-dot className="font-serif text-xs text-ivory/40 transition-colors [&.is-active]:text-sage">{s.n}</span>
          ))}
          <span className="relative h-px flex-1 bg-ivory/15">
            <span data-progress className="absolute inset-0 origin-left bg-sage" />
          </span>
        </div>
      </div>

      {/* Mobile / tablet / reduced-motion stack */}
      <ol className="container-x grid gap-14 pb-[clamp(4.5rem,10vw,8rem)] lg:hidden lg:motion-reduce:grid lg:motion-reduce:grid-cols-3 lg:motion-reduce:gap-8">
        {steps.map((s, i) => (
          <li key={s.n}>
            <div className="relative mb-7 aspect-[4/5] overflow-hidden rounded-[1.5rem] sm:aspect-[16/10]">
              <SceneMedia clip={s.clip} available={!!available[s.clip.id]} preload="none" ref={(v) => { mobileVideos.current[i] = v; }} />
            </div>
            <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-full border border-sage/50 font-serif text-sm text-sage">{s.n}</span>
            <h3 className="font-serif text-[2.1rem] leading-tight">{s.title}</h3>
            <p className="mt-3 max-w-md leading-relaxed text-ivory/70">{s.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
