/**
 * Central image registry. Every editorial image used on the site is listed
 * here with its alt text. Replace files at the same paths with licensed
 * photography — see public/ASSETS.md for the sourcing brief per image.
 */
export const images = {
  heroGreenhouse: { src: "/images/farm/hero-greenhouse.jpg", alt: "Rows of leafy greens growing in a sunlit hydroponic greenhouse" },
  produceHero: { src: "/images/farm/produce-hero.jpg", alt: "Leafy greens growing along hydroponic channels" },
  farmStory: { src: "/images/farm/story-rajahmundry.jpg", alt: "Morning light over farmland with polyhouses on the horizon" },
  finalCta: { src: "/images/farm/final-cta.jpg", alt: "Hydroponic growing channels glowing in warm evening light" },
  pathwayHome: { src: "/images/farm/pathway-home.jpg", alt: "A bowl of fresh greens on a kitchen table" },
  pathwayBusiness: { src: "/images/farm/pathway-business.jpg", alt: "Crates of fresh produce ready for business supply" },
  aboutHero: { src: "/images/farm/about-hero.jpg", alt: "Dawn over fields and polyhouses near Rajahmundry" },
  aboutApproach: { src: "/images/farm/about-approach.jpg", alt: "Looking down a row of hydroponic growing channels" },
  aboutCommunity: { src: "/images/farm/about-community.jpg", alt: "Freshly packed greens in wooden crates" },
  hydroHero: { src: "/images/farm/hydroponics-hero.jpg", alt: "A lettuce plant lifted from water showing its roots" },
  hydroEnvironment: { src: "/images/farm/hydro-environment.jpg", alt: "Inside a controlled hydroponic growing environment" },
  orderHero: { src: "/images/farm/order-hero.jpg", alt: "Fresh greens served in a bowl" },
  businessHero: { src: "/images/farm/business-hero.jpg", alt: "Crates of hydroponic greens arranged for supply" },
  franchise: { src: "/images/farm/franchise.jpg", alt: "Polyhouses across open farmland" },
  faqHero: { src: "/images/farm/faq-hero.jpg", alt: "Young greens growing under soft light" },
  contactHero: { src: "/images/farm/contact-hero.jpg", alt: "Evening light over the farm" },
  processGrow: { src: "/images/process/grow.jpg", alt: "Seedlings growing in a germination tray" },
  processHarvest: { src: "/images/process/harvest.jpg", alt: "A freshly harvested plant with roots" },
  processDeliver: { src: "/images/process/deliver.jpg", alt: "Packed crates of greens ready for delivery" },
} as const;

/** Square tiles prepared for real Instagram farm photos. */
export const instagramTiles = [1, 2, 3, 4, 5, 6].map((n) => ({
  src: `/images/instagram/farm-update-${n}.jpg`,
  alt: `Hi Greens farm update ${n}`,
}));
