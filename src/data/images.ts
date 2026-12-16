/**
 * Central image registry. Every editorial image on the site is referenced
 * from here, with its alt text. To replace an image, overwrite the file at
 * the same path (or run `npm run fetch:assets` — see README). Sources and
 * licences are recorded in public/ASSETS.md.
 */
export const images = {
  /** Supplied by Hi Greens (cropped from the owner's hero mockup). */
  hero: { src: "/images/farm/hero-hydroponic-greenhouse.png", alt: "Rows of leafy greens growing in a sunlit hydroponic greenhouse" },
  farmWide: { src: "/images/farm/farm-wide-view.jpg", alt: "A row of polyhouses beside green fields and coconut palms" },
  channels: { src: "/images/farm/hydroponic-channels.jpg", alt: "Lettuce growing in white hydroponic channels" },
  greensCloseup: { src: "/images/farm/leafy-greens-closeup.jpg", alt: "Young lettuce plants growing in hydroponic channels" },
  harvesting: { src: "/images/farm/farm-harvesting.jpg", alt: "Gloved hands harvesting lettuce from hydroponic channels" },
  packing: { src: "/images/farm/vegetable-packing.jpg", alt: "Gloved hands packing fresh greens into bags" },
  seedlings: { src: "/images/farm/03_hydroponic_seedlings.jpg", alt: "Young leafy seedlings growing from net pots in a white hydroponic channel" },
  seedlingCloseup: { src: "/images/farm/seedling-closeup.jpg", alt: "A young seedling with dew drops rising from dark soil" },
  greenhouseRows: { src: "/images/farm/greenhouse-rows.jpg", alt: "Rows of green and red lettuce under a greenhouse roof at sunrise" },
  homeBasket: { src: "/images/farm/home-basket.jpg", alt: "A basket of fresh herbs, lettuce and spinach in a home kitchen" },
  farmStory: { src: "/images/farm/farm-story-greenhouse.jpg", alt: "Rows of green and red lettuce in hydroponic channels inside a greenhouse at sunset" },
  produceHero: { src: "/images/farm/produce-hero.jpg", alt: "Misting sprays over rows of lettuce inside a greenhouse" },
  finalCta: { src: "/images/farm/final-cta.jpg", alt: "A hand lifting a fresh lettuce with its roots from a hydroponic channel" },
  pathwayHome: { src: "/images/farm/pathway-home.jpg", alt: "A wicker basket of spinach, kale, chard and bok choy on a wooden kitchen counter in warm daylight" },
  aboutApproach: { src: "/images/farm/02_leafy_greens_water_system.jpg", alt: "Fresh lettuce growing over the circulating water of a hydroponic system" },
  orderHero: { src: "/images/farm/order-hero.jpg", alt: "Fresh greens packed in clear Hi Greens boxes" },
  contactHero: { src: "/images/farm/contact-hero.jpg", alt: "Polyhouses among coconut palms in early morning light" },
  pathwayBusiness: { src: "/images/business/pathway-business.jpg", alt: "A chef in a restaurant kitchen holding a crate of fresh leafy greens beside racks of growing lettuce" },
  businessHero: { src: "/images/farm/01_polyhouse_leafy_greens.jpg", alt: "Rows of green and red lettuce growing in hydroponic channels inside a sunlit polyhouse" },
  b2bChef: { src: "/images/farm/04_chef_fresh_greens.jpg", alt: "A chef handling fresh leafy greens in a commercial kitchen" },
  enquiryLettuce: { src: "/images/business/enquiry-lettuce.png", alt: "" },
  franchise: { src: "/images/farm/05_wide_polyhouse_franchise.jpg", alt: "A wide polyhouse with long rows of green and red lettuce in hydroponic channels" },
} as const;

/** Square farm tiles for the Instagram section. */
export const instagramTiles = [
  { src: "/images/instagram/farm-update-1.jpg", alt: "Seedlings sprouting in black growing trays" },
  { src: "/images/instagram/farm-update-2.jpg", alt: "Lettuce growing along a hydroponic channel" },
  { src: "/images/instagram/farm-update-3.jpg", alt: "Gloved hands harvesting lettuce" },
  { src: "/images/instagram/farm-update-4.jpg", alt: "Fresh lettuce in a Hi Greens box" },
];
