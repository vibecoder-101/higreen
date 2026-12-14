import type { SVGProps } from "react";

/** Line-style WhatsApp glyph sized like Lucide icons. */
export function WhatsAppIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M3.5 20.5l1.3-4.1A8.5 8.5 0 1 1 8 19.4z" />
      <path d="M9.1 8.3c.2-.5.4-.5.7-.5h.5c.2 0 .4 0 .5.4l.7 1.6c.1.2 0 .4-.1.6l-.5.6c-.1.1-.2.3 0 .5.4.7 1 1.4 1.7 1.9.6.4 1.1.6 1.3.7.2.1.4 0 .5-.1l.6-.8c.1-.2.3-.2.5-.1l1.6.8c.2.1.3.2.3.4 0 .6-.2 1.2-.7 1.5-.5.4-1.2.6-2 .4-1.3-.3-2.6-1-3.7-2s-1.9-2.2-2.3-3.4c-.2-.7-.1-1.3.4-1.7z" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Line-style Instagram glyph (Lucide no longer ships brand icons). */
export function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  );
}
