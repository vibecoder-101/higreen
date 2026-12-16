import { cn } from "@/lib/utils";

/**
 * Temporary text wordmark. Replace with the official Hi Greens logo
 * (public/logo/) once supplied — do not redraw the logo.
 */
export function Wordmark({ className, tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 leading-none", tone === "light" ? "text-ivory" : "text-forest", className)}>
      <svg viewBox="0 0 32 32" className="h-[1.35em] w-[1.35em]" aria-hidden="true">
        <path d="M16 29V14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M16 16C16 9 11 4.5 4 4.5 4 11.5 8.5 16 16 16Z" fill="currentColor" opacity="0.9" />
        <path d="M16 20c0-6 4.4-10 10.5-10 0 6-4.5 10-10.5 10Z" fill="#A9B58A" />
      </svg>
      <span className="font-serif text-[1.35em] tracking-[0.08em]">HI GREENS</span>
    </span>
  );
}
