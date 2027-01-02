"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { ScrollTrigger } from "@/lib/gsap";
import { CHAPTERS, clamp01 } from "./scene/plan";
import type { GrowhouseScene } from "./scene";

declare global {
  interface Window {
    /** Development only: freeze or time the build from the console. */
    __growhouse?: { hold(q: number | null): void; draw(q: number): void; info(): object | undefined; ready: boolean };
  }
}

/** The pinned version needs motion, height to work with, and scripting. Keep in step with globals.css. */
const LIVE = "(prefers-reduced-motion: no-preference) and (min-height: 540px)";
/** The building is finished slightly before the section lets go, so the last view can rest. */
const REST = 0.93;

/**
 * Pins the section and builds the growhouse as it is scrolled through: a 3D model drawn on
 * the canvas, forwards and backwards with the scroll. The model loads only when the section
 * is near, and draws only when something changed. Without WebGL, or with reduced motion, the
 * section is an ordinary one with a picture of the finished building.
 */
export function GrowhouseStage({ children }: { children: ReactNode }) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = root.current;
    const stage = section?.querySelector<HTMLElement>("[data-stage]");
    const canvas = section?.querySelector("canvas");
    const heading = section?.querySelector<HTMLElement>("[data-heading]");
    const captions = section?.querySelector<HTMLElement>("[data-captions]");
    if (!section || !stage || !canvas || !heading || !captions) return;
    const media = matchMedia(LIVE);
    const lines = Array.from(section.querySelectorAll<HTMLElement>("[data-chapter]"));
    const fills = Array.from(section.querySelectorAll<HTMLElement>("[data-fill]"));
    let stop: (() => void) | undefined;

    const start = () => {
      let scene: GrowhouseScene | undefined;
      let gone = false;
      let asked = false;
      let frame = 0;
      let target = 0;
      let shown = 0;
      let sway = 0;
      let swayTarget = 0;
      let last = 0;
      let near = false;
      let held: number | null = null;
      let drawn = "";
      let chapter = -1;
      const filled: string[] = [];
      let pace = 16;
      let slow = 0;

      const caption = (q: number) => {
        let current = 0;
        CHAPTERS.forEach((end, i) => {
          const from = i ? CHAPTERS[i - 1] : 0;
          if (q >= from) current = i;
          const done = clamp01((q - from) / (end - from)).toFixed(4);
          if (done === filled[i]) return;
          filled[i] = done;
          for (const el of fills) if (Number(el.dataset.fill) === i) el.style.transform = `scaleX(${done})`;
        });
        if (current === chapter) return;
        chapter = current;
        lines.forEach((el) => {
          const i = Number(el.dataset.chapter);
          el.toggleAttribute("data-reached", i <= current);
          el.toggleAttribute("data-current", i === current);
        });
      };

      const tick = (now: number) => {
        frame = 0;
        const gap = now - last;
        const dt = Math.min(0.05, gap / 1000 || 0.016);
        last = now;
        // A slower machine gets a slightly softer picture rather than a stuttering one.
        if (scene && gap > 0 && gap < 250) {
          pace += (gap - pace) * 0.06;
          if (pace > 21.5 && ++slow > 8) {
            if (!scene.lighten()) slow = -Infinity;
            else { slow = 0; pace = 16; drawn = ""; }
          } else if (pace <= 21.5) slow = Math.min(slow, 0);
        }
        const ease = 1 - Math.exp(-dt * 8);
        shown += (target - shown) * ease;
        sway += (swayTarget - sway) * (1 - Math.exp(-dt * 3));
        if (Math.abs(target - shown) < 0.00015) shown = target;
        if (Math.abs(swayTarget - sway) < 0.002) sway = swayTarget;
        const q = held ?? shown;
        const key = `${q.toFixed(5)}|${sway.toFixed(3)}`;
        if (scene && key !== drawn) {
          drawn = key;
          caption(q);
          scene.render(q, held === null ? sway : 0);
        }
        if (near && (shown !== target || sway !== swayTarget)) frame = requestAnimationFrame(tick);
      };
      const wake = () => {
        if (!frame) {
          last = performance.now();
          frame = requestAnimationFrame(tick);
        }
      };

      const space = () => {
        const box = stage.getBoundingClientRect();
        return {
          width: box.width,
          height: box.height,
          top: heading.getBoundingClientRect().bottom - box.top,
          bottom: captions.getBoundingClientRect().top - box.top,
        };
      };
      const measure = () => {
        if (!scene) return;
        scene.resize(space());
        drawn = "";
        wake();
      };

      const fallBack = () => {
        section.dataset.still = "";
        stop?.();
        ScrollTrigger.refresh();
      };

      const load = async () => {
        asked = true;
        try {
          const { createGrowhouseScene } = await import("./scene");
          if (gone) return;
          const light = innerWidth < 1024 || (navigator.hardwareConcurrency ?? 8) <= 4;
          const made = await createGrowhouseScene(canvas, getComputedStyle(section).backgroundColor, light ? "low" : "high", space());
          if (gone) return made.dispose();
          scene = made;
          shown = target;
          measure();
          requestAnimationFrame(() => requestAnimationFrame(() => {
            canvas.dataset.ready = "";
            if (window.__growhouse) window.__growhouse.ready = true;
          }));
        } catch (error) {
          if (process.env.NODE_ENV !== "production") console.error(error);
          if (!gone) fallBack();
        }
      };

      section.dataset.live = "";
      caption(0);
      const scroll = ScrollTrigger.create({
        trigger: section,
        start: "top 35%",
        end: "bottom bottom",
        onUpdate: (s) => {
          target = clamp01(s.progress / REST);
          wake();
        },
        onRefresh: (s) => {
          target = clamp01(s.progress / REST);
          wake();
        },
      });
      const pinned = ScrollTrigger.create({
        trigger: section,
        start: "top 30%",
        end: "bottom 80%",
        onToggle: (s) => document.documentElement.toggleAttribute("data-growhouse", s.isActive),
      });
      // Never while the opening plays. After that: at once if the section is near, otherwise when the page is idle.
      const opening = () => document.documentElement.hasAttribute("data-intro");
      let close = false;
      const loader = new IntersectionObserver((seen) => {
        close = seen[seen.length - 1].isIntersecting;
        if (close && !asked && !opening()) load();
      }, { rootMargin: "150% 0px" });
      const saving = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
      let wait = 0;
      const settle = () => {
        window.clearTimeout(wait);
        if (asked || opening()) return;
        if (close && scrollY > 0) return void load();
        if (saving && !close) return;
        wait = window.setTimeout(() => {
          const go = () => !asked && !gone && load();
          if (window.requestIdleCallback) window.requestIdleCallback(go, { timeout: 2000 });
          else go();
        }, 1800);
      };
      const curtain = new MutationObserver(settle);
      curtain.observe(document.documentElement, { attributes: true, attributeFilter: ["data-intro"] });
      settle();
      const watcher = new IntersectionObserver((seen) => {
        // Changes can arrive together; only the latest one counts.
        near = seen[seen.length - 1].isIntersecting;
        if (near) wake();
        else shown = target;
      }, { rootMargin: "10% 0px" });
      loader.observe(section);
      watcher.observe(section);
      const sizes = new ResizeObserver(measure);
      sizes.observe(stage);
      sizes.observe(captions);
      const lean = (e: PointerEvent) => {
        if (e.pointerType !== "mouse" || !near) return;
        swayTarget = (e.clientX / innerWidth) * 2 - 1;
        wake();
      };
      addEventListener("pointermove", lean, { passive: true });
      const lost = (e: Event) => {
        e.preventDefault();
        fallBack();
      };
      canvas.addEventListener("webglcontextlost", lost);
      if (process.env.NODE_ENV !== "production") {
        window.__growhouse = { ready: false, hold: (q) => { held = q; drawn = ""; wake(); }, draw: (q) => scene?.render(q), info: () => scene?.info() };
      }

      stop = () => {
        gone = true;
        stop = undefined;
        cancelAnimationFrame(frame);
        scroll.kill();
        pinned.kill();
        document.documentElement.removeAttribute("data-growhouse");
        loader.disconnect();
        curtain.disconnect();
        window.clearTimeout(wait);
        watcher.disconnect();
        sizes.disconnect();
        removeEventListener("pointermove", lean);
        canvas.removeEventListener("webglcontextlost", lost);
        delete section.dataset.live;
        for (const el of fills) el.style.transform = "";
        delete canvas.dataset.ready;
        scene?.dispose();
      };
    };

    const choose = () => {
      if (media.matches && !("still" in section.dataset)) {
        if (!stop) start();
      } else stop?.();
    };
    choose();
    media.addEventListener("change", choose);
    return () => {
      media.removeEventListener("change", choose);
      stop?.();
    };
  }, []);

  return (
    <section ref={root} className="growhouse bg-forest text-ivory">
      {children}
    </section>
  );
}
