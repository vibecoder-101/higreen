/**
 * Single source of truth for Hi Greens business details.
 * Only verified information lives here. Anything unconfirmed is `null`
 * and is never rendered as a real contact detail.
 */
export const site = {
  name: "Hi Greens",
  wordmark: "HI GREENS",
  tagline: "Fresh Greens. Grown Better.",
  description:
    "Discover fresh, pesticide-free hydroponic vegetables from Hi Greens in Rajahmundry. Explore our produce, contact us on WhatsApp and enquire about business opportunities.",
  /** Set to the production domain before launch (used for canonical URLs, sitemap, OG). */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://higreens.example",
  locale: "en_IN",

  phone: {
    display: "+91 90599 55499",
    href: "tel:+919059955499",
  },
  whatsapp: {
    display: "+91 90599 55499",
    /** International format without "+" — used by wa.me */
    number: "919059955499",
  },
  address: {
    lines: ["Brahmana Agraharam, Katheru", "Rajahmundry, Andhra Pradesh, India"],
    full: "Brahmana Agraharam, Katheru, Rajahmundry, Andhra Pradesh, India",
    locality: "Rajahmundry",
    region: "Andhra Pradesh",
    country: "IN",
  },
  hours: {
    days: "Monday – Sunday",
    time: "7:00 AM – 8:00 PM",
    /** schema.org openingHours format */
    schema: "Mo-Su 07:00-20:00",
  },
  instagram: {
    handle: "@higreenfarms",
    url: "https://www.instagram.com/higreenfarms/",
  },

  /** Unconfirmed — keep null until the business supplies it. Never rendered when null. */
  email: null as string | null,
  /**
   * Directions link. Defaults to a text search for the written address.
   * Replace with the verified Google Maps place URL once confirmed.
   */
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("Brahmana Agraharam, Katheru, Rajahmundry, Andhra Pradesh"),
  /** Paste a verified Google Maps embed URL here to show an embedded map on /contact. */
  mapEmbedUrl: null as string | null,
} as const;

/** Primary header navigation. */
export const mainNav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Our Farming", href: "/why-hydroponics" },
  { label: "Our Produce", href: "/what-we-grow" },
  { label: "How to Order", href: "/how-to-order" },
  {
    label: "Business",
    href: "/business-franchise",
    children: [
      { label: "B2B Supply", href: "/business-franchise#b2b", description: "Fresh produce for restaurants, hotels & retail" },
      { label: "Franchise", href: "/business-franchise#franchise", description: "Build a hydroponic farm with Hi Greens" },
    ],
  },
  { label: "Contact", href: "/contact" },
] as const;

/** Every route — used by the footer and sitemap. */
export const nav = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Why Hydroponics", href: "/why-hydroponics" },
  { label: "What We Grow", href: "/what-we-grow" },
  { label: "How To Order", href: "/how-to-order" },
  { label: "Business & Franchise", href: "/business-franchise" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
] as const;
