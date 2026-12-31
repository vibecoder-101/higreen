"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { introFilm } from "@/data/videos";
import { INTRO_STORAGE_KEY } from "@/lib/utils";
import { LOGO } from "@/components/shared/logoPaths";
import { CENTRE, DROP, leafTransform, leftHalf, rightHalf, splitPoint, STEM_WIDTH } from "./markMotion";
import { TAGLINE } from "./tagline";

declare global {
  interface Window {
    __hgIntroMounted?: boolean;
  }
}

/** No film progress for this long: carry on without it, so nobody waits on a slow network. */
const STALL_MS = 3000;
/** The film generator's watermark, in px of the wide film. The skip button sits over it. */
const WATERMARK = { x: 1740, y: 900, size: 96 };

/**
 * Photographed leaves from the client's brand artwork, laid out as they are there.
 * x/y: centre in % of the viewport. w: width in px on a 1360px-wide screen.
 * out: the way each one leaves, so none ever crosses the logo.
 */
const LEAVES = [
  { src: "leaf-2", x: 38, y: 7, w: 350, turn: 62, out: [0.1, -0.45], small: true },
  { src: "leaf-3", x: 71, y: 20, w: 150, turn: 0, out: [0.3, -0.5], small: true },
  { src: "leaf-4", x: 93, y: 24, w: 118, turn: 0, out: [0.25, -0.2], small: false },
  { src: "leaf-1", x: 27, y: 84, w: 262, turn: 0, out: [-0.2, 0.45], small: true },
  { src: "leaf-2", x: 75, y: 83, w: 262, turn: 0, out: [0.3, 0.5], small: true },
  { src: "soft-1", x: 5, y: 52, w: 700, turn: -14, out: [-0.5, 0.2], small: false },
  { src: "soft-2", x: 97, y: 58, w: 430, turn: -48, out: [0.35, 0.1], small: false },
  { src: "soft-3", x: 11, y: 96, w: 260, turn: 24, out: [-0.2, 0.45], small: true },
] as const;

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
/** Scale changes read as constant speed when interpolated geometrically. */
const zoom = (a: number, b: number, t: number) => a * Math.pow(b / a, t);

type Pose = { x: number; y: number; scale: number };
const between = (a: Pose, b: Pose, t: number): Pose => ({ x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t), scale: zoom(a.scale, b.scale, t) });

/** Images ease in when they arrive, so a slow connection never makes one pop. */
const reveal = (e: React.SyntheticEvent<HTMLImageElement>) => e.currentTarget.setAttribute("data-ready", "");

const subscribe = () => () => undefined;
const isArmed = () => document.documentElement.hasAttribute("data-intro");

/**
 * First-visit opening, about six seconds. The film: sun on dark soil, seedlings
 * push out of the land, and the client's logo rises with them. Its last frame is
 * the plain logo, which the page takes over exactly there: the name arrives, and
 * the finished logo flies into the navbar while the page is unveiled beneath it.
 *
 * If the film cannot play (autoplay refused, slow or missing), the logo grows
 * from a drop of water instead, drawn entirely in code.
 *
 * Hidden by CSS unless the inline script in layout.tsx set html[data-intro].
 * data-intro="exit" releases the page (header, hero entrance).
 */
export function CinematicIntro() {
  const [done, setDone] = useState(false);
  const armed = useSyncExternalStore(subscribe, isArmed, () => false);
  return (
    <div className="intro-root fixed inset-0 z-[80] overflow-hidden" role="region" aria-label="Hi Greens introduction">
      {!done && <div className="intro-backdrop absolute inset-0" style={{ background: "#050403" }} />}
      {armed && !done && <IntroStage onDone={() => setDone(true)} />}
    </div>
  );
}

function IntroStage({ onDone }: { onDone: () => void }) {
  const scope = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const skip = useRef<() => void>(() => undefined);

  useGSAP(
    () => {
      window.__hgIntroMounted = true;
      const root = scope.current;
      const film = video.current;
      if (!root || !film) return;

      const html = document.documentElement;
      const $ = <T extends Element>(sel: string) => root.querySelector<T>(sel)!;
      const $$ = <T extends Element>(sel: string) => Array.from(root.querySelectorAll<T>(sel));
      const el = {
        backdrop: root.parentElement!.querySelector<HTMLElement>(".intro-backdrop")!,
        film: $<HTMLElement>("[data-film]"),
        skip: $<HTMLElement>("[data-skip]"),
        ring: $<SVGCircleElement>("[data-ring]"),
        shade: $$<HTMLElement>("[data-shade]"),
        light: $<SVGGElement>("[data-light]"),
        curtain: $<SVGPathElement>("[data-curtain]"),
        curtainClip: $<SVGPathElement>("[data-curtain-clip]"),
        marks: $$<SVGGElement>("[data-mark]"),
        names: $$<SVGGElement>("[data-name]"),
        drop: $<SVGPathElement>("[data-drop]"),
        ripples: $$<SVGEllipseElement>("[data-ripple]"),
        stem: $<SVGLineElement>("[data-stem]"),
        leaf: $<SVGPathElement>("[data-leaf]"),
        left: $<SVGPathElement>("[data-left]"),
        right: $<SVGPathElement>("[data-right]"),
        letters: $$<SVGPathElement>("[data-letter]"),
        tagline: $<SVGGElement>("[data-tagline]"),
        leaves: $$<HTMLElement>("[data-drift]"),
      };

      /* ---- Geometry: everything is derived from the viewport, so resizing mid-way is safe. ---- */
      const { mark, name, lockup, color } = LOGO;
      let vw = 0;
      let vh = 0;
      let onFilm = true;
      let stage: Pose, markLock: Pose, nameLock: Pose, markNav: Pose, nameNav: Pose;

      const navPose = (selector: string, width: number, height: number): Pose => {
        const r = document.querySelector(`.site-header ${selector}`)?.getBoundingClientRect();
        if (!r?.height) return { x: 40 + width * 0.1, y: 40, scale: 0.2 };
        return { x: r.left + r.width / 2, y: r.top + r.height / 2, scale: r.height / height };
      };
      const aim = () => {
        markNav = navPose("[data-logo-mark]", mark.width, mark.height);
        nameNav = navPose("[data-logo-name]", name.width, name.height);
      };

      const layout = () => {
        // Fixed to the full window width, so nothing shifts when the page's scrollbar comes back.
        vw = window.innerWidth;
        vh = root.parentElement!.clientHeight;
        root.style.width = `${vw}px`;
        // The film covers the screen, kept centred on the logo where there is room to choose.
        const tall = vw / vh < introFilm.tallBelow;
        const cut = tall ? introFilm.tall : introFilm.wide;
        const f = Math.max(vw / cut.width, vh / cut.height);
        const left = (vw - cut.width * f) / 2;
        const top = Math.min(0, Math.max(vh - cut.height * f, vh / 2 - cut.mark.y * f));
        gsap.set(film, { left, top, width: cut.width * f, height: cut.height * f });
        const size = tall ? 68 : Math.max(64, WATERMARK.size * f);
        const edge = 18 + size / 2;
        gsap.set(el.skip, {
          width: size,
          height: size,
          left: (tall ? vw - edge : Math.min(left + WATERMARK.x * f, vw - edge)) - size / 2,
          top: (tall ? vh - edge - 8 : Math.min(top + WATERMARK.y * f, vh - edge)) - size / 2,
        });

        // The mark starts where the film leaves it (or grows large and centred), then settles into the stacked logo.
        stage = onFilm ? { x: left + cut.mark.x * f, y: top + cut.mark.y * f, scale: cut.mark.scale * f } : { x: vw / 2, y: vh * 0.5, scale: Math.min((vh * 0.42) / mark.height, (vw * 0.56) / mark.width) };
        const k = Math.min(Math.max(vw * 0.36, Math.min(vw * 0.76, 400)) / lockup.width, (vh * 0.46) / lockup.height);
        const at = (o: { x: number; y: number }, width: number, height: number): Pose => ({ x: vw / 2 + (o.x + width / 2) * k, y: vh / 2 + (o.y + height / 2) * k, scale: k });
        markLock = at(lockup.mark, mark.width, mark.height);
        nameLock = at(lockup.name, name.width, name.height);
        aim();
        el.tagline.setAttribute("transform", `translate(${vw / 2 + lockup.tagline.x * k} ${vh / 2 + lockup.tagline.y * k}) scale(${k})`);
      };

      /* ---- One state object; the timeline only changes numbers and render() draws them. ---- */
      const s = {
        fall: 0, land: 0, ripples: [0, 0], stem: 0, open: 0, ink: 0,
        leafLength: 0, leafWidth: 0, leafSwing: 58,
        camera: 0, lock: 0, tagline: 0, markNav: 0, nameNav: 0, lift: 0,
        letters: name.letters.map(() => 0),
      };
      const tint = gsap.utils.interpolate(color.leaf, color.ink);
      const show = (n: SVGElement, on: boolean) => n.setAttribute("visibility", on ? "visible" : "hidden");
      const place = (n: SVGGElement, p: Pose, width: number, height: number) =>
        n.setAttribute("transform", `translate(${(p.x - (width / 2) * p.scale).toFixed(3)} ${(p.y - (height / 2) * p.scale).toFixed(3)}) scale(${p.scale.toFixed(5)})`);

      let drawn = "";
      const render = () => {
        // A slow push out from the first frame, so the camera never stands still.
        const near = onFilm ? stage : { ...stage, scale: stage.scale * lerp(1.16, 1, s.camera) };
        const m = between(between(near, markLock, s.lock), markNav, s.markNav);
        const n = between(nameLock, nameNav, s.nameNav);
        el.marks.forEach((g) => place(g, m, mark.width, mark.height));
        el.names.forEach((g) => place(g, n, name.width, name.height));

        // The drop stretches with speed, then flattens into the ripples.
        show(el.drop, s.land < 1);
        if (s.land < 1) {
          const from = mark.height / 2 - m.y / m.scale - 4;
          const speed = s.fall * (1 - s.land);
          el.drop.setAttribute("transform", `translate(${CENTRE} ${lerp(from, mark.height, s.fall).toFixed(2)}) scale(${(1 - 0.2 * speed + s.land * 1.9).toFixed(3)} ${((1 + 0.45 * speed) * (1 - s.land)).toFixed(3)})`);
        }
        el.ripples.forEach((e, i) => {
          const t = s.ripples[i];
          show(e, t > 0 && t < 1);
          e.setAttribute("rx", (5 + (118 - i * 44) * t).toFixed(2));
          e.setAttribute("ry", (0.5 + (11 - i * 4) * t).toFixed(2));
          e.style.opacity = String(0.8 * (1 - t));
        });

        const pose = `${s.stem}|${s.open}|${s.ink}`;
        if (pose !== drawn) {
          drawn = pose;
          const body = tint(s.ink);
          // The stem is used up from the top as it parts into the two halves.
          const parted = splitPoint(s.open);
          const top = mark.height * (1 - s.stem);
          show(el.stem, s.stem > 0 && parted < mark.height);
          el.stem.setAttribute("y2", Math.max(parted, top + STEM_WIDTH / 2).toFixed(2));
          el.stem.setAttribute("stroke", body);
          for (const [half, d] of [[el.left, leftHalf(s.open, top)], [el.right, rightHalf(s.open, top)]] as const) {
            show(half, s.open > 0);
            half.setAttribute("d", d);
            half.setAttribute("fill", body);
          }
        }
        show(el.leaf, s.leafLength > 0.01);
        el.leaf.setAttribute("transform", leafTransform(s.open, s.leafLength, s.leafWidth, s.leafSwing));

        el.tagline.style.opacity = String(s.tagline);
        const middle = (s.letters.length - 1) / 2;
        el.letters.forEach((l, i) => l.setAttribute("transform", `translate(${((i - middle) * 9 * (1 - s.letters[i])).toFixed(2)} ${((1 - s.letters[i]) * 108).toFixed(2)})`));

        // The paper lifts like a blind with a soft belly; the logo turns light exactly where its edge passes.
        const belly = Math.sin(Math.PI * s.lift) * vh * 0.16;
        const y = (vh + 2) * (1 - s.lift);
        const d = `M0 0H${vw}V${y.toFixed(1)}Q${vw / 2} ${(y + belly).toFixed(1)} 0 ${y.toFixed(1)}Z`;
        el.curtain.setAttribute("d", d);
        el.curtainClip.setAttribute("d", d);
      };

      /* ---- Ending ---- */
      let ended = false;
      let leaving: gsap.core.Tween | null = null;
      /** Give the page its scrollbar back while the logo rests, then re-aim at the navbar, which may have moved with it. */
      const unlock = () => {
        html.setAttribute("data-intro-unlocked", "");
        aim();
      };
      const release = (mode: "exit" | "skip") => {
        try {
          sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
        } catch {
          /* storage unavailable: the intro may play again */
        }
        html.setAttribute("data-intro", mode);
        window.scrollTo(0, 0);
      };
      const finish = () => {
        if (ended) return;
        ended = true;
        film.pause();
        html.removeAttribute("data-intro");
        html.removeAttribute("data-intro-unlocked");
        onDone();
        ScrollTrigger.refresh();
      };

      const tl = gsap.timeline({ paused: true, onUpdate: render, onComplete: finish });

      /** Without the film: drop → stem → sprout → logo. Each move hands its energy to the next. */
      const grow = () => {
        tl.to(s, { camera: 1, duration: 1.8, ease: "sine.out" }, 0)
          .to(s, { fall: 1, duration: 0.5, ease: "power2.in" }, 0)
          .to(s, { land: 1, duration: 0.14, ease: "power2.out" }, 0.5)
          .to(s.ripples, { 0: 1, duration: 1.05, ease: "power3.out" }, 0.5)
          .to(s.ripples, { 1: 1, duration: 0.95, ease: "power3.out" }, 0.62)
          .to(s, { stem: 1, duration: 0.62, ease: "power3.out" }, 0.53)
          // The stem parts from the top down, darkening from leaf green to the brand ink.
          .to(s, { open: 1, duration: 0.92, ease: "none" }, 0.8)
          .to(s, { ink: 1, duration: 0.5, ease: "power1.inOut" }, 0.98)
          .to(s, { leafLength: 1, duration: 0.7, ease: "power3.out" }, 1.22)
          .to(s, { leafWidth: 1, duration: 0.95, ease: "back.out(1.6)" }, 1.27)
          .to(s, { leafSwing: 0, duration: 1.05, ease: "back.out(1.4)" }, 1.22);
        return 1.5;
      };

      /** The finished mark → name → navbar. t0: when the mark is ready to settle. */
      const brand = (t0: number) => {
        // The mark settles; leaves drift in from the edges, never across it; the name rises.
        tl.to(s, { lock: 1, duration: 0.95, ease: "power4.inOut" }, t0)
          .fromTo(
            el.leaves,
            { x: (i: number) => LEAVES[i].out[0] * vw * 0.85, y: (i: number) => LEAVES[i].out[1] * vh * 0.85, rotation: (i: number) => (i % 2 ? 64 : -64) },
            { x: 0, y: 0, rotation: 0, duration: 1.3, ease: "expo.out", stagger: 0.03 },
            t0 + 0.14
          )
          .set(el.leaves, { autoAlpha: 1 }, t0 + 0.14)
          .to(s, { tagline: 1, duration: 0.55, ease: "power2.out" }, t0 + 0.84)
          .call(unlock, undefined, t0 + 1.24);
        s.letters.forEach((_, i) => tl.to(s.letters, { [i]: 1, duration: 0.8, ease: "expo.out" }, t0 + 0.4 + i * 0.032));

        // The leaves part, the logo leads the paper upwards and lands in the navbar.
        const go = t0 + 1.6;
        tl.to(s, { tagline: 0, duration: 0.26, ease: "power2.in" }, go - 0.1)
          .to(el.skip, { autoAlpha: 0, duration: 0.25 }, go - 0.1)
          .to(el.shade, { opacity: 0, duration: 0.4, ease: "power1.in" }, go - 0.2)
          .to(el.leaves, { x: (i: number) => LEAVES[i].out[0] * vw * 1.4, y: (i: number) => LEAVES[i].out[1] * vh * 1.4, rotation: (i: number) => (i % 2 ? -50 : 50), duration: 0.8, ease: "power2.in", stagger: 0.01 }, go - 0.08)
          .set(el.leaves, { autoAlpha: 0 }, go + 0.88)
          .set(el.light, { autoAlpha: 1 }, go)
          .to(s, { markNav: 1, duration: 1.08, ease: "power4.inOut" }, go)
          .to(s, { nameNav: 1, duration: 1.08, ease: "power4.inOut" }, go + 0.045)
          .call(() => release("exit"), undefined, go + 0.28)
          .to(s, { lift: 1, duration: 1.08, ease: "power3.inOut" }, go + 0.16);
      };

      /** Leave the film: at its end the plain logo is already on paper, so the swap cannot be seen. */
      let started = false;
      const handOver = (filmDone: boolean) => {
        if (started || leaving || ended) return;
        started = true;
        window.clearInterval(watchdog);
        film.pause();
        onFilm = filmDone;
        layout();
        gsap.set(el.backdrop, { autoAlpha: 0 });
        el.ring.style.strokeDashoffset = "0";
        if (filmDone) Object.assign(s, { land: 1, stem: 1, open: 1, ink: 1, leafLength: 1, leafWidth: 1, leafSwing: 0, camera: 1 });
        tl.to(el.film, { autoAlpha: 0, duration: filmDone ? 0.22 : 0.4, ease: "none" }, 0).fromTo(el.shade, { opacity: 0.001 }, { opacity: 1, duration: filmDone ? 0.8 : 1.1, ease: "power1.out" }, 0);
        brand(filmDone ? 0.04 : grow());
        render();
        tl.play();
      };

      skip.current = () => {
        if (ended || leaving) return;
        window.clearInterval(watchdog);
        tl.pause();
        release("skip");
        leaving = gsap.to(root.parentElement, { autoAlpha: 0, duration: 0.5, ease: "power2.inOut", onComplete: finish });
      };

      const onResize = () => {
        layout();
        render();
      };
      const onKey = (e: KeyboardEvent) => {
        if (e.key === "Escape") skip.current();
      };
      window.addEventListener("resize", onResize);
      window.addEventListener("keydown", onKey);

      /* ---- The film ---- */
      let lastTime = -1;
      let lastMove = performance.now();
      const watchdog = window.setInterval(() => {
        // Browsers pause background tabs; wait for the visitor to come back.
        if (document.hidden || film.currentTime !== lastTime) {
          lastTime = film.currentTime;
          lastMove = performance.now();
        } else if (performance.now() - lastMove > STALL_MS) handOver(false);
      }, 200);
      const onEnded = () => handOver(true);
      const onFail = () => handOver(false);
      const play = () => {
        // Refused, for example in iOS Low Power Mode.
        film.play().catch((err: DOMException) => err?.name === "NotAllowedError" && handOver(false));
      };
      // The film opens on black: hold it there until the page has settled, so it never stutters.
      let ready = false;
      const begin = () => {
        if (ready || started || leaving || ended) return;
        ready = true;
        window.clearTimeout(latest);
        play();
      };
      const latest = window.setTimeout(begin, 1200);
      const canPlay = new Promise<void>((done) => {
        if (film.readyState >= 3) done();
        else film.addEventListener("canplay", () => done(), { once: true });
      });
      const pictures = Array.from(root.querySelectorAll("img"), (img) => img.decode().catch(() => undefined));
      Promise.all([canPlay, ...pictures]).then(() => {
        const settled = () => requestAnimationFrame(() => requestAnimationFrame(begin));
        if (window.requestIdleCallback) window.requestIdleCallback(settled, { timeout: 300 });
        else settled();
      });
      const onVisible = () => {
        if (!document.hidden && ready && !started && film.paused && !film.ended) play();
      };
      const progress = () => {
        if (!started && film.duration) el.ring.style.strokeDashoffset = String(1 - film.currentTime / film.duration);
      };
      const source = film.querySelector("source:last-of-type");

      layout();
      render();
      gsap.fromTo(el.skip, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6 });
      gsap.ticker.add(progress);
      film.addEventListener("ended", onEnded);
      source?.addEventListener("error", onFail);
      document.addEventListener("visibilitychange", onVisible);
      if (process.env.NODE_ENV !== "production") Object.assign(window, { __hgIntro: tl });

      return () => {
        ready = true;
        window.clearTimeout(latest);
        window.clearInterval(watchdog);
        tl.kill();
        leaving?.kill();
        gsap.ticker.remove(progress);
        film.removeEventListener("ended", onEnded);
        source?.removeEventListener("error", onFail);
        document.removeEventListener("visibilitychange", onVisible);
        window.removeEventListener("resize", onResize);
        window.removeEventListener("keydown", onKey);
      };
    },
    { scope }
  );

  const { mark, name, color } = LOGO;
  return (
    <div ref={scope} className="absolute inset-0">
      {/* Beneath: the logo as it looks in the navbar, then the paper that covers it. */}
      <svg className="absolute inset-0 h-full w-full" aria-hidden="true">
        <g data-light className="invisible" fill="var(--color-ivory)">
          <g data-mark>
            <path d={mark.leaf} fill={color.leafOnDark} />
            <path d={mark.left + mark.right} />
          </g>
          <g data-name fillRule="evenodd">
            <path d={name.letters.join("")} />
          </g>
        </g>
        <path data-curtain fill={color.paper} />
      </svg>

      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {/* Soft light behind the logo, and shadows of leaves on the paper: depth from the first frame. */}
        <div data-shade className="absolute will-change-[opacity] inset-0 opacity-[0.001]" style={{ background: "radial-gradient(58% 62% at 50% 46%, #fff, rgb(255 255 255 / 0.55) 45%, rgb(255 255 255 / 0))" }} />
        <div data-shade className="absolute will-change-[opacity] -left-[12vmax] -top-[14vmax] w-[62vmax] opacity-[0.001]">
          {/* eslint-disable-next-line @next/next/no-img-element -- decorative, already sized */}
          <img src="/images/intro/shade.webp" alt="" onLoad={reveal} className="intro-shade block h-auto w-full" />
        </div>
        <div data-shade className="absolute will-change-[opacity] -bottom-[16vmax] -right-[14vmax] w-[58vmax] opacity-[0.001]">
          {/* eslint-disable-next-line @next/next/no-img-element -- decorative, already sized */}
          <img src="/images/intro/shade.webp" alt="" onLoad={reveal} className="intro-shade block h-auto w-full [--turn:180deg] [animation-delay:-3s]" />
        </div>
        {LEAVES.map((l, i) => (
          <div
            key={i}
            data-drift
            className={`invisible absolute will-change-transform ${l.small ? "" : "max-md:hidden"}`}
            style={{ left: `${l.x}%`, top: `${l.y}%`, width: `max(${(l.w / 13.6).toFixed(2)}vw, ${Math.round(l.w * 0.5)}px)` }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- tiny decorative cut-outs, already sized */}
            <img
              src={`/images/intro/${l.src}.webp`}
              alt=""
              decoding="async"
              onLoad={reveal}
              className="intro-sway block h-auto w-full"
              style={{ "--turn": `${l.turn}deg`, animationDelay: `${-i * 0.9}s` } as React.CSSProperties}
            />
          </div>
        ))}
      </div>

      {/* On the paper: the logo growing in its brand colours. */}
      <svg className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <clipPath id="intro-curtain">
            <path data-curtain-clip />
          </clipPath>
          <clipPath id="intro-baseline">
            <rect x="-40" y="-6" width={name.width + 80} height={name.height + 7} />
          </clipPath>
        </defs>
        <g clipPath="url(#intro-curtain)" fill={color.ink}>
          <g data-mark>
            <ellipse data-ripple cx={CENTRE} cy={mark.height} fill="none" stroke={color.leaf} strokeWidth="1" />
            <ellipse data-ripple cx={CENTRE} cy={mark.height} fill="none" stroke={color.leaf} strokeWidth="1" />
            <line data-stem x1={CENTRE} x2={CENTRE} y1={mark.height} strokeWidth={STEM_WIDTH} strokeLinecap="round" />
            <path data-drop d={DROP} fill={color.leaf} />
            <path data-leaf d={mark.leaf} fill={color.leaf} />
            <path data-left />
            <path data-right />
          </g>
          <g data-name fillRule="evenodd">
            <g clipPath="url(#intro-baseline)">
              {name.letters.map((d, i) => (
                <path key={i} data-letter d={d} />
              ))}
            </g>
          </g>
          <g data-tagline style={{ opacity: 0 }}>
            <path d={TAGLINE} />
          </g>
        </g>
      </svg>

      <div data-film className="absolute inset-0 overflow-hidden bg-[#050403]">
        <video ref={video} className="absolute max-w-none" muted playsInline preload="auto" aria-hidden="true" tabIndex={-1}>
          <source src={introFilm.tall.src} type="video/mp4" media={`(max-aspect-ratio: ${Math.round(introFilm.tallBelow * 100)}/100)`} />
          <source src={introFilm.wide.src} type="video/mp4" />
        </video>
      </div>

      <button
        type="button"
        data-skip
        onClick={() => skip.current()}
        aria-label="Skip intro"
        className="invisible absolute flex items-center justify-center rounded-full bg-[#14110b] text-[0.8rem] font-medium tracking-[0.02em] text-ivory transition-colors hover:bg-cream hover:text-forest"
      >
        <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full -rotate-90" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <circle cx="50" cy="50" r="48" strokeOpacity="0.22" />
          <circle data-ring cx="50" cy="50" r="48" pathLength={1} strokeDasharray="1" strokeDashoffset="1" />
        </svg>
        Skip
      </button>
    </div>
  );
}
