import { cn } from "@/lib/utils";

/**
 * Hi Greens mark as seen in the brand film: a serif H whose crossbar holds a
 * green leaf, set beside the name. Swap for the official vector file
 * (public/logo/) when supplied.
 */
export function HMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <g fill="currentColor">
        <path d="M8 10h34v6h-8v68h8v6H8v-6h8V16H8z" />
        <path d="M58 10h34v6h-8v68h8v6H58v-6h8V16h-8z" />
        <path d="M34 46h9v8h-9zM57 46h9v8h-9z" />
      </g>
      <path d="M50 22c12 9 15 26 6 40-3 5-5 9-6 14-1-5-3-9-6-14-9-14-6-31 6-40Z" fill="#6FA545" />
      <path d="M50 26v50" stroke="#3E7A2A" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M50 40l6-5M50 50l7-6M50 60l6-5M50 45l-6-5M50 55l-6-5" stroke="#3E7A2A" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function Wordmark({ className, tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 leading-none", tone === "light" ? "text-ivory" : "text-forest", className)}>
      <HMark className="h-[1.7em] w-[1.7em]" />
      <span className="font-serif text-[1.4em] tracking-[0.01em]">Hi Greens</span>
    </span>
  );
}
