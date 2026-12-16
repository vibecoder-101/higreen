import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "light" | "outline" | "outline-light" | "ghost";

const base =
  "group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-6 py-3 text-[0.95rem] font-medium tracking-[0.01em] transition-[background-color,color,border-color,transform] duration-300 ease-[var(--ease-premium)] active:scale-[0.98] text-center";

const variants: Record<Variant, string> = {
  primary: "bg-forest text-ivory hover:bg-botanical",
  light: "bg-cream text-forest hover:bg-white",
  outline: "border border-forest/25 text-forest hover:border-forest hover:bg-forest hover:text-ivory",
  "outline-light": "border border-ivory/35 text-ivory hover:border-ivory hover:bg-ivory hover:text-forest",
  ghost: "px-0 text-forest underline-offset-[6px] hover:underline min-h-0",
};

interface Props {
  href: string;
  children: ReactNode;
  variant?: Variant;
  icon?: ReactNode;
  external?: boolean;
  className?: string;
  ariaLabel?: string;
}

export function Button({ href, children, variant = "primary", icon, external, className, ariaLabel }: Props) {
  const classes = cn(base, variants[variant], className);
  const content = (
    <>
      {icon && <span className="text-[1.15em] transition-transform duration-300 group-hover:-translate-y-px">{icon}</span>}
      <span>{children}</span>
    </>
  );
  const isExternal = external ?? /^(https?:|tel:|mailto:)/.test(href);
  if (isExternal) {
    const newTab = href.startsWith("http");
    return (
      <a href={href} className={classes} aria-label={ariaLabel} {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} aria-label={ariaLabel}>
      {content}
    </Link>
  );
}
