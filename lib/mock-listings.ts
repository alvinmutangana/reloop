/**
 * TEMP mock data for frontend work.
 * Shape mirrors what `getListingById` / `listListings` (actions/listings.ts)
 * return from the DB, so swapping this out for real queries later should
 * mostly mean deleting this file and changing the imports.
 */

export type MockSeller = {
  id: string;
  name: string;
  initials: string;
  rating: number; // 0-5
  reviewCount: number;
  memberSince: string;
  itemsListed: number;
  lastSeen: string;
};

export type MockListing = {
  id: string;
  title: string;
  description: string;
  price: number | null; // null when disposalType === 'donation'
  disposalType: "sale" | "donation";
  condition: "new" | "like_new" | "good" | "fair" | "poor";
  size: string | null;
  color: string | null;
  category: { name: string; slug: string; parent: string };
  charityPartner: string | null; // set when disposalType === 'donation'
  images: { url: string; gradient: string }[];
  seller: MockSeller;
  createdAt: string;
};

const sellers: Record<string, MockSeller> = {
  aline: {
    id: "aline",
    name: "Aline U.",
    initials: "AU",
    rating: 4.8,
    reviewCount: 36,
    memberSince: "Feb 2025",
    itemsListed: 22,
    lastSeen: "2 days ago",
  },
  eric: {
    id: "eric",
    name: "Eric N.",
    initials: "EN",
    rating: 4.6,
    reviewCount: 19,
    memberSince: "Sep 2024",
    itemsListed: 14,
    lastSeen: "Today",
  },
  divine: {
    id: "divine",
    name: "Divine K.",
    initials: "DK",
    rating: 5.0,
    reviewCount: 8,
    memberSince: "May 2025",
    itemsListed: 6,
    lastSeen: "5 hours ago",
  },
};

export const mockListings: MockListing[] = [
  {
    id: "1",
    title: "Ankara print blouse",
    description:
      "Bright ankara print blouse, worn a handful of times and always hand-washed. No stains, no snags on the fabric. Great for the office or a weekend outing — pairs well with plain trousers or a denim skirt.",
    price: 6500,
    disposalType: "sale",
    condition: "like_new",
    size: "M",
    color: "Multicolour",
    category: { name: "Blouses", slug: "blouses", parent: "Clothing" },
    charityPartner: null,
    images: [
      { url: "/images/ankara-print-blouse.jpg", gradient: "linear-gradient(150deg,#C9762E,#8C4A1F)" },
      { url: "/images/ankara-print-blouse-2.jpg", gradient: "linear-gradient(150deg,#D9874A,#7A3F1A)" },
      { url: "/images/ankara-print-blouse-3.jpg", gradient: "linear-gradient(150deg,#B9682A,#5C2D10)" },
    ],
    seller: sellers.aline,
    createdAt: "2 days ago",
  },
  {
    id: "2",
    title: "Children's rain boots",
    description:
      "Kids' rain boots, size 28. My daughter outgrew these after one rainy season — still in good shape with plenty of life left. Donating instead of selling since they're a small size and easy to pass on.",
    price: null,
    disposalType: "donation",
    condition: "good",
    size: "28",
    color: "Yellow",
    category: { name: "Kids shoes", slug: "kids-shoes", parent: "Shoes" },
    charityPartner: "Imbuto Foundation",
    images: [
      { url: "/images/children-s-rain-boots.jpg", gradient: "linear-gradient(150deg,#3C7466,#1F4238)" },
      { url: "/images/children-s-rain-boots-2.jpg", gradient: "linear-gradient(150deg,#4C8476,#2A5248)" },
    ],
    seller: sellers.eric,
    createdAt: "2 days ago",
  },
  {
    id: "3",
    title: "Leather sandals",
    description:
      "Genuine leather sandals, worn twice — a bit too big for me so they didn't get much use. Comfortable straps, sturdy sole, no scuffing on the leather.",
    price: 4200,
    disposalType: "sale",
    condition: "like_new",
    size: "41",
    color: "Brown",
    category: { name: "Sandals", slug: "sandals", parent: "Shoes" },
    charityPartner: null,
    images: [
      { url: "/images/leather-sandals.jpg", gradient: "linear-gradient(150deg,#2E4470,#182A4A)" },
      { url: "/images/leather-sandals-2.jpg", gradient: "linear-gradient(150deg,#3E5480,#28385A)" },
      { url: "/images/leather-sandals-3.jpg", gradient: "linear-gradient(150deg,#1E3460,#0A1A3A)" },
    ],
    seller: sellers.divine,
    createdAt: "4 days ago",
  },
  {
    id: "4",
    title: "Wooden dining chair",
    description:
      "Solid wood dining chair, minor scuffs on the legs but structurally sound — no wobble. Selling as a single piece, great as a spare or accent chair.",
    price: 9000,
    disposalType: "sale",
    condition: "fair",
    size: null,
    color: "Natural wood",
    category: { name: "Furniture", slug: "furniture", parent: "Home" },
    charityPartner: null,
    images: [
      { url: "/images/wooden-dining-chair.jpg", gradient: "linear-gradient(150deg,#B23A2E,#7A2721)" },
      { url: "/images/wooden-dining-chair-2.jpg", gradient: "linear-gradient(150deg,#C24A3E,#8A3731)" },
    ],
    seller: sellers.aline,
    createdAt: "1 week ago",
  },
  {
    id: "5",
    title: "Wool blankets (x3)",
    description:
      "Three warm wool blankets, freshly washed. Clearing out extras from a house move — all still cozy and in good condition, just more than we need.",
    price: null,
    disposalType: "donation",
    condition: "good",
    size: null,
    color: "Grey / Cream",
    category: { name: "Home textiles", slug: "home-textiles", parent: "Home" },
    charityPartner: "Caritas Rwanda",
    images: [
      { url: "/images/wool-blankets-x3.jpg", gradient: "linear-gradient(150deg,#D9A441,#A9791F)" },
      { url: "/images/wool-blankets-x3-2.jpg", gradient: "linear-gradient(150deg,#E9B451,#B9892F)" },
    ],
    seller: sellers.eric,
    createdAt: "3 days ago",
  },
  {
    id: "6",
    title: "Beaded necklace set",
    description:
      "Handmade beaded necklace set, brand new — never worn, tags still attached. Made locally, bright colours that go with both casual and dressy outfits.",
    price: 3000,
    disposalType: "sale",
    condition: "new",
    size: null,
    color: "Multicolour",
    category: { name: "Jewelry", slug: "jewelry", parent: "Accessories" },
    charityPartner: null,
    images: [
      { url: "/images/beaded-necklace-set.jpg", gradient: "linear-gradient(150deg,#5B4A8C,#332552)" },
      { url: "/images/beaded-necklace-set-2.jpg", gradient: "linear-gradient(150deg,#6B5A9C,#433562)" },
      { url: "/images/beaded-necklace-set-3.jpg", gradient: "linear-gradient(150deg,#4B3A7C,#231542)" },
    ],
    seller: sellers.divine,
    createdAt: "6 hours ago",
  },
  {
    id: "7",
    title: "Men's linen shirt",
    description:
      "Lightweight linen shirt, size L. Worn a few times, laundered and pressed. No tears or stains — breathable and perfect for Kigali's warmer days.",
    price: 5500,
    disposalType: "sale",
    condition: "like_new",
    size: "L",
    color: "Off-white",
    category: { name: "Shirts", slug: "shirts", parent: "Clothing" },
    charityPartner: null,
    images: [
      { url: "/images/men-s-linen-shirt.jpg", gradient: "linear-gradient(150deg,#4A7C4E,#2A4A2C)" },
      { url: "/images/men-s-linen-shirt-2.jpg", gradient: "linear-gradient(150deg,#5A8C5E,#3A5A3C)" },
    ],
    seller: sellers.eric,
    createdAt: "1 day ago",
  },
  {
    id: "8",
    title: "School bag",
    description:
      "Sturdy school bag with small wear on the base corners, straps and zips all fully functional. Great next chapter for a student who needs a reliable bag.",
    price: null,
    disposalType: "donation",
    condition: "good",
    size: null,
    color: "Navy",
    category: { name: "Bags", slug: "bags", parent: "Accessories" },
    charityPartner: "Rwanda Women's Network",
    images: [
      { url: "/images/school-bag.jpg", gradient: "linear-gradient(150deg,#8C5E2E,#5C3D1D)" },
      { url: "/images/school-bag-2.jpg", gradient: "linear-gradient(150deg,#9C6E3E,#6C4D2D)" },
    ],
    seller: sellers.aline,
    createdAt: "2 days ago",
  },
];

export function getMockListingById(id: string) {
  return mockListings.find((l) => l.id === id) ?? null;
}

export function getSimilarListings(listing: MockListing, limit = 4) {
  return mockListings
    .filter((l) => l.id !== listing.id && l.category.slug === listing.category.slug)
    .concat(mockListings.filter((l) => l.id !== listing.id && l.category.parent === listing.category.parent))
    .filter((l, i, arr) => arr.findIndex((x) => x.id === l.id) === i)
    .slice(0, limit);
}

export function getMoreFromSeller(listing: MockListing, limit = 4) {
  return mockListings
    .filter((l) => l.id !== listing.id && l.seller.id === listing.seller.id)
    .slice(0, limit);
}

export const conditionLabels: Record<MockListing["condition"], string> = {
  new: "New with tags",
  like_new: "Like new",
  good: "Good condition",
  fair: "Fair condition",
  poor: "Worn",
};
