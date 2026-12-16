"use client";

import { useRef } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { MQ } from "@/lib/motion";

/** Large statement whose words fill in as it is scrolled through the reading area. */
export function ScrubText({ children, className }: { children: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.desktop, () => {
        const split = new SplitText(ref.current, { type: "words" });
        gsap.fromTo(split.words, { opacity: 0.28 }, { opacity: 1, ease: "none", stagger: 0.1, scrollTrigger: { trigger: ref.current, start: "top 82%", end: "bottom 52%", scrub: 0.4 } });
        return () => split.revert();
      });
      return () => mm.revert();
    },
    { scope: ref }
  );
  return <p ref={ref} className={className}>{children}</p>;
}
