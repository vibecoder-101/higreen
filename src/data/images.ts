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
  seedlings: { src: "/images/farm/seedling-trays.jpg", alt: "Young seedlings growing in hydroponic channels" },
  seedlingCloseup: { src: "/images/farm/seedling-closeup.jpg", alt: "A young seedling with dew drops rising from dark soil" },
  greenhouseRows: { src: "/images/farm/greenhouse-rows.jpg", alt: "Rows of green and red lettuce under a greenhouse roof at sunrise" },
  homeBasket: { src: "/images/farm/home-basket.jpg", alt: "A basket of fresh herbs, lettuce and spinach in a home kitchen" },
  farmStory: { src: "/images/farm/farm-story-greenhouse.jpg", alt: "Rows of green and red lettuce in hydroponic channels inside a greenhouse at sunset" },
  produceHero: { src: "/images/farm/produce-hero.jpg", alt: "Misting sprays over rows of lettuce inside a greenhouse" },
  finalCta: { src: "/images/farm/final-cta.jpg", alt: "A hand lifting a fresh lettuce with its roots from a hydroponic channel" },
  pathwayHome: { src: "/images/farm/pathway-home.jpg", alt: "A wicker basket of spinach, kale, chard and bok choy on a wooden kitchen counter in warm daylight" },
  aboutApproach: { src: "/images/farm/about-approach.jpg", alt: "Water splashing over fresh lettuce in a hydroponic tank" },
  orderHero: { src: "/images/farm/order-hero.jpg", alt: "Fresh greens packed in clear Hi Greens boxes" },
  contactHero: { src: "/images/farm/contact-hero.jpg", alt: "Polyhouses among coconut palms in early morning light" },
  pathwayBusiness: { src: "/images/business/pathway-business.jpg", alt: "A chef in a restaurant kitchen holding a crate of fresh leafy greens beside racks of growing lettuce" },
  businessHero: { src: "/images/business/business-hero.jpg", alt: "Rows of green and red lettuce in a sunlit hydroponic greenhouse" },
  b2bChef: { src: "/images/business/b2b-supply-chef.jpg", alt: "A chef sorting fresh lettuce from a crate in a restaurant kitchen" },
  enquiryLettuce: { src: "/images/business/enquiry-lettuce.png", alt: "" },
  franchise: { src: "/images/business/franchise.jpg", alt: "A long aisle between hydroponic channels of green and red lettuce under a polyhouse roof" },
} as const;

/** Square farm tiles for the Instagram section. */
export const instagramTiles = [
  { src: "/images/instagram/farm-update-1.jpg", alt: "Seedlings sprouting in black growing trays" },
  { src: "/images/instagram/farm-update-2.jpg", alt: "Lettuce growing along a hydroponic channel" },
  { src: "/images/instagram/farm-update-3.jpg", alt: "Gloved hands harvesting lettuce" },
  { src: "/images/instagram/farm-update-4.jpg", alt: "Fresh lettuce in a Hi Greens box" },
];
