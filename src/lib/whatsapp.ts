import { site } from "@/config/site";

/** Build a wa.me link with a safely encoded, prefilled message. */
export function whatsappUrl(message?: string): string {
  const base = `https://wa.me/${site.whatsapp.number}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const waMessages = {
  general: "Hello Hi Greens, I would like to know more about your fresh hydroponic vegetables.",
  order: "Hello Hi Greens, I would like to place an order. Please share today's availability and prices.",
  b2b: "Hello Hi Greens, I am interested in B2B supply for my business.",
  franchise: "Hello Hi Greens, I would like to know more about your franchise opportunities.",
  contact: "Hello Hi Greens, I would like to get in touch with your team.",
  subscription:
    "Hello Hi Greens, I would like to know whether daily or weekly produce subscriptions are available.",
  product: (name: string) =>
    `Hello Hi Greens, I am interested in ordering ${name}. Please share availability and price.`,
} as const;

export const wa = {
  general: whatsappUrl(waMessages.general),
  order: whatsappUrl(waMessages.order),
  b2b: whatsappUrl(waMessages.b2b),
  franchise: whatsappUrl(waMessages.franchise),
  contact: whatsappUrl(waMessages.contact),
  subscription: whatsappUrl(waMessages.subscription),
  product: (name: string) => whatsappUrl(waMessages.product(name)),
};

/**
 * Open WhatsApp in a new tab with the prefilled message.
 * Falls back to same-tab navigation when a popup blocker intervenes.
 */
export function openWhatsApp(message: string): void {
  const url = whatsappUrl(message);
  const win = window.open(url, "_blank");
  if (win) {
    win.opener = null;
    return;
  }
  window.location.href = url;
}
