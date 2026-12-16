import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { site } from "@/config/site";
import { INTRO_STORAGE_KEY } from "@/lib/utils";
import { Header } from "@/components/navigation/Header";
import { Footer } from "@/components/navigation/Footer";
import { StickyWhatsApp } from "@/components/navigation/StickyWhatsApp";
import "./globals.css";

// Self-hosted (OFL) so builds and first paint never depend on Google Fonts.
const serif = localFont({
  src: [
    { path: "../fonts/dm-serif-display-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../fonts/dm-serif-display-latin-400-italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-dm-serif",
  display: "swap",
});
const sans = localFont({ src: "../fonts/dm-sans-latin-wght-normal.woff2", weight: "100 1000", variable: "--font-dm-sans", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Hi Greens | Fresh Hydroponic Vegetables in Rajahmundry", template: "%s | Hi Greens" },
  description: site.description,
  applicationName: site.name,
  openGraph: {
    type: "website",
    locale: site.locale,
    siteName: site.name,
    title: "Hi Greens | Fresh Hydroponic Vegetables in Rajahmundry",
    description: site.description,
    images: [{ url: "/images/brand/og-image.jpg", width: 1200, height: 630, alt: "Hi Greens — Fresh Greens. Grown Better." }],
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#073E19",
  width: "device-width",
  initialScale: 1,
};

/**
 * Runs before first paint. Plays the intro only on a first visit to "/" in this
 * browser session, never with reduced motion. Append ?intro to replay it.
 * If the intro component fails to mount, the page is released after 4s.
 */
const introGate = `(function(){try{var d=document.documentElement,s=location.search.indexOf('intro')>-1;
if(location.pathname==='/'&&(s||!sessionStorage.getItem('${INTRO_STORAGE_KEY}'))&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
d.setAttribute('data-intro','play');setTimeout(function(){if(!window.__hgIntroMounted)d.removeAttribute('data-intro')},4000)}}catch(e){}})();`;

const localBusiness = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: site.name,
  description: site.description,
  url: site.url,
  telephone: "+919059955499",
  image: `${site.url}/images/brand/og-image.jpg`,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Brahmana Agraharam, Katheru",
    addressLocality: site.address.locality,
    addressRegion: site.address.region,
    addressCountry: site.address.country,
  },
  openingHours: site.hours.schema,
  sameAs: [site.instagram.url],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${serif.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introGate }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }} />
      </head>
      <body>
        <a href="#main" className="sr-only z-[90] rounded-full bg-forest px-5 py-3 text-ivory focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <StickyWhatsApp />
      </body>
    </html>
  );
}
