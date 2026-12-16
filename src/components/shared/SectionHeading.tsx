import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

interface Props {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
  as?: "h1" | "h2";
}

export function SectionHeading({ eyebrow, title, intro, align = "left", tone = "dark", className, as: H = "h2" }: Props) {
  const light = tone === "light";
  return (
    <Reveal stagger={0.1} className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && <p className={cn("eyebrow mb-5", light ? "text-sage" : "text-earth")}>{eyebrow}</p>}
      <H className={cn("h-section", light ? "text-ivory" : "text-forest")}>{title}</H>
      {intro && <p className={cn("lede mt-6", light ? "text-ivory/75" : "text-muted")}>{intro}</p>}
    </Reveal>
  );
}
