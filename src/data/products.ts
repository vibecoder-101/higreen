export const categories = ["All", "Leafy Greens", "Herbs", "Exotic Vegetables"] as const;
export type Category = Exclude<(typeof categories)[number], "All">;

/**
 * Availability is configurable per product. Leave as "Ask for availability"
 * unless the business has confirmed current stock.
 */
export type Availability = "Ask for availability" | "Available" | "Seasonal" | "Currently unavailable";

export interface Product {
  id: string;
  name: string;
  localName?: string;
  category: Category;
  image: string;
  imageAlt: string;
  description: string;
  availability: Availability;
}

export const products: Product[] = [
  {
    id: "spinach",
    name: "Spinach",
    localName: "Palakura",
    category: "Leafy Greens",
    image: "/images/products/spinach.jpg",
    imageAlt: "A bunch of fresh spinach leaves",
    description: "Tender, deep-green leaves for dal, curries, stir-fries and everyday cooking.",
    availability: "Ask for availability",
  },
  {
    id: "green-sorrel",
    name: "Green Sorrel",
    localName: "Chukkakura",
    category: "Leafy Greens",
    image: "/images/products/green-sorrel.jpg",
    imageAlt: "Fresh green sorrel leaves with slender stems",
    description: "Bright, tangy leaves loved in pappu, pachadi and traditional Andhra recipes.",
    availability: "Ask for availability",
  },
  {
    id: "bok-choy",
    name: "Bok Choy",
    category: "Exotic Vegetables",
    image: "/images/products/bok-choy.jpg",
    imageAlt: "Bok choy with crisp pale stems and dark green leaves",
    description: "Crisp stems and soft leaves — ideal for stir-fries, soups and quick sautés.",
    availability: "Ask for availability",
  },
  {
    id: "italian-basil",
    name: "Italian Basil",
    category: "Herbs",
    image: "/images/products/italian-basil.jpg",
    imageAlt: "A cluster of fresh Italian basil leaves",
    description: "Aromatic leaves for pasta, pesto, salads, pizzas and fresh garnishes.",
    availability: "Ask for availability",
  },
  {
    id: "coriander",
    name: "Coriander",
    localName: "Kottimera",
    category: "Herbs",
    image: "/images/products/coriander.jpg",
    imageAlt: "A bunch of fresh coriander with delicate leaves",
    description: "The everyday finishing herb — for chutneys, curries, rasam and garnishing.",
    availability: "Ask for availability",
  },
  {
    id: "lettuce",
    name: "Lettuce",
    category: "Exotic Vegetables",
    image: "/images/products/lettuce.jpg",
    imageAlt: "A whole head of fresh green lettuce",
    description: "Crisp, fresh leaves for salads, wraps, sandwiches and burgers.",
    availability: "Ask for availability",
  },
  {
    id: "red-amaranthus",
    name: "Red Amaranthus",
    localName: "Erra Thotakura",
    category: "Leafy Greens",
    image: "/images/products/red-amaranthus.jpg",
    imageAlt: "Red amaranthus leaves with crimson colouring",
    description: "Striking crimson leaves for fries, pappu and colourful home cooking.",
    availability: "Ask for availability",
  },
  {
    id: "purple-cabbage",
    name: "Purple Cabbage",
    category: "Exotic Vegetables",
    image: "/images/products/purple-cabbage.jpg",
    imageAlt: "A whole purple cabbage head",
    description: "Vibrant, crunchy leaves for slaws, salads, stir-fries and pickles.",
    availability: "Ask for availability",
  },
];
