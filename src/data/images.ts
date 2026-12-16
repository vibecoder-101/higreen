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
  greensCloseup: { src: "/images/farm/leafy-greens-closeup.jpg", alt: "Close-up of fresh leafy greens" },
  harvesting: { src: "/images/farm/farm-harvesting.jpg", alt: "Gloved hands harvesting lettuce from hydroponic channels" },
  packing: { src: "/images/farm/vegetable-packing.jpg", alt: "Gloved hands packing fresh greens into bags" },
  seedlings: { src: "/images/farm/seedling-trays.jpg", alt: "Young seedlings growing in hydroponic channels" },
  seedlingCloseup: { src: "/images/farm/seedling-closeup.jpg", alt: "A young seedling with dew drops rising from dark soil" },
  greenhouseRows: { src: "/images/farm/greenhouse-rows.jpg", alt: "Rows of green and red lettuce under a greenhouse roof at sunrise" },
  homeBasket: { src: "/images/farm/home-basket.jpg", alt: "A basket of fresh herbs, lettuce and spinach in a home kitchen" },
  sunrise: { src: "/images/farm/farm-sunrise.jpg", alt: "The sun rising over green fields and coconut palms" },
  produceHero: { src: "/images/farm/produce-hero.jpg", alt: "Leafy greens growing in rows" },
  finalCta: { src: "/images/farm/final-cta.jpg", alt: "Hydroponic growing channels in warm evening light" },
  pathwayHome: { src: "/images/farm/pathway-home.jpg", alt: "A wicker basket of spinach, kale, chard and bok choy on a wooden kitchen counter in warm daylight" },
  aboutApproach: { src: "/images/farm/about-approach.jpg", alt: "Looking down a row of hydroponic growing channels" },
  orderHero: { src: "/images/farm/order-hero.jpg", alt: "Fresh greens served in a bowl" },
  contactHero: { src: "/images/farm/contact-hero.jpg", alt: "Evening light over the farm" },
  pathwayBusiness: { src: "/images/business/pathway-business.jpg", alt: "A chef in a restaurant kitchen holding a crate of fresh leafy greens beside racks of growing lettuce" },
  businessHero: { src: "/images/business/business-hero.jpg", alt: "Rows of green and red lettuce in a sunlit hydroponic greenhouse" },
  b2bChef: { src: "/images/business/b2b-supply-chef.jpg", alt: "A chef sorting fresh lettuce from a crate in a restaurant kitchen" },
  enquiryLettuce: { src: "/images/business/enquiry-lettuce.png", alt: "" },
  franchise: { src: "/images/business/franchise.jpg", alt: "A long aisle between hydroponic channels of green and red lettuce under a polyhouse roof" },
  processHarvest: { src: "/images/process/harvest.jpg", alt: "A freshly harvested plant with roots" },
  processDeliver: { src: "/images/process/deliver.jpg", alt: "Packed crates of greens ready for delivery" },
} as const;

/** Square tiles prepared for real Instagram farm photos. */
export const instagramTiles = [1, 2, 3, 4, 5, 6].map((n) => ({
  src: `/images/instagram/farm-update-${n}.jpg`,
  alt: `Hi Greens farm update ${n}`,
}));
