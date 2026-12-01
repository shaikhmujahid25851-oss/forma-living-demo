import { img } from "@/lib/format";

export type CategorySlug =
  | "sofas"
  | "sectional-sofas"
  | "armchairs"
  | "beds"
  | "bedside-tables"
  | "wardrobes"
  | "dining-tables"
  | "dining-chairs"
  | "coffee-tables"
  | "side-tables"
  | "tv-units"
  | "bookshelves"
  | "office-desks"
  | "office-chairs"
  | "outdoor-furniture"
  | "lamps"
  | "mirrors"
  | "rugs"
  | "home-decor";

export type GroupSlug = "living-room" | "bedroom" | "dining-room" | "office" | "outdoor" | "home-decor";

export const CATEGORIES: { slug: CategorySlug; label: string; group: GroupSlug; prefix: string }[] = [
  { slug: "sofas", label: "Sofas", group: "living-room", prefix: "SOF" },
  { slug: "sectional-sofas", label: "Sectional Sofas", group: "living-room", prefix: "SEC" },
  { slug: "armchairs", label: "Armchairs", group: "living-room", prefix: "ARM" },
  { slug: "coffee-tables", label: "Coffee Tables", group: "living-room", prefix: "COF" },
  { slug: "side-tables", label: "Side Tables", group: "living-room", prefix: "SDT" },
  { slug: "tv-units", label: "TV Units", group: "living-room", prefix: "TVU" },
  { slug: "bookshelves", label: "Bookshelves", group: "living-room", prefix: "BKS" },
  { slug: "beds", label: "Beds", group: "bedroom", prefix: "BED" },
  { slug: "bedside-tables", label: "Bedside Tables", group: "bedroom", prefix: "BST" },
  { slug: "wardrobes", label: "Wardrobes", group: "bedroom", prefix: "WRD" },
  { slug: "dining-tables", label: "Dining Tables", group: "dining-room", prefix: "DTB" },
  { slug: "dining-chairs", label: "Dining Chairs", group: "dining-room", prefix: "DCH" },
  { slug: "office-desks", label: "Office Desks", group: "office", prefix: "DSK" },
  { slug: "office-chairs", label: "Office Chairs", group: "office", prefix: "OCH" },
  { slug: "outdoor-furniture", label: "Outdoor Furniture", group: "outdoor", prefix: "OUT" },
  { slug: "lamps", label: "Lamps", group: "home-decor", prefix: "LMP" },
  { slug: "mirrors", label: "Mirrors", group: "home-decor", prefix: "MIR" },
  { slug: "rugs", label: "Rugs", group: "home-decor", prefix: "RUG" },
  { slug: "home-decor", label: "Home Décor", group: "home-decor", prefix: "DEC" },
];

export const categoryLabel = (slug: string) => CATEGORIES.find((c) => c.slug === slug)?.label ?? slug;

export const GROUPS: Record<
  GroupSlug,
  { slug: GroupSlug; label: string; href: string; eyebrow: string; description: string; image: string; imageAlt: string }
> = {
  "living-room": {
    slug: "living-room",
    label: "Living Room",
    href: "/living-room",
    eyebrow: "Living Room",
    description:
      "Sofas, armchairs, coffee tables and storage — pieces to gather around, settle into and live with every day.",
    image: img(20653874),
    imageAlt: "A bright modern living room with a sofa, soft textiles and warm natural light",
  },
  bedroom: {
    slug: "bedroom",
    label: "Bedroom",
    href: "/bedroom",
    eyebrow: "Bedroom",
    description: "Beds, bedside tables and wardrobes designed to turn your bedroom into a calm, restful retreat.",
    image: img(33312398),
    imageAlt: "A softly lit bedroom with an unmade bed and layered white linen",
  },
  "dining-room": {
    slug: "dining-room",
    label: "Dining Room",
    href: "/dining-room",
    eyebrow: "Dining Room",
    description: "Tables and chairs for slow breakfasts, family dinners and long conversations.",
    image: img(3935326),
    imageAlt: "A sunlit dining room with a wooden table and woven chairs",
  },
  office: {
    slug: "office",
    label: "Office Furniture",
    href: "/office",
    eyebrow: "Home Office",
    description: "Desks and chairs that keep your workspace focused, comfortable and quietly beautiful.",
    image: img(13075330),
    imageAlt: "A sleek home office with a wooden desk and glass top",
  },
  outdoor: {
    slug: "outdoor",
    label: "Outdoor Furniture",
    href: "/outdoor",
    eyebrow: "Outdoor",
    description: "Lounge sets, dining sets and benches for balconies, terraces and gardens.",
    image: img(12715508),
    imageAlt: "Outdoor lounge chairs and sofa beside a pool",
  },
  "home-decor": {
    slug: "home-decor",
    label: "Home Décor",
    href: "/home-decor",
    eyebrow: "Home Décor",
    description: "Lamps, mirrors, rugs and accessories — the finishing touches that make a room feel like yours.",
    image: img(32684360),
    imageAlt: "A warm minimalist room with a glowing floor lamp beside a wooden table",
  },
};

export const groupCategories = (g: GroupSlug) => CATEGORIES.filter((c) => c.group === g).map((c) => c.slug);

export const FEATURED_CATEGORY_CARDS = [
  {
    label: "Sofas & Sectionals",
    href: "/shop?category=sofas,sectional-sofas",
    image: img(8987432),
    alt: "A beige sofa against a white wall",
  },
  { label: "Beds & Bedroom", href: "/bedroom", image: img(9893931), alt: "A bed with white pillows and a crumpled duvet" },
  {
    label: "Dining Tables",
    href: "/shop?category=dining-tables",
    image: img(12119318),
    alt: "A wooden dining table with white chairs and a chandelier",
  },
  {
    label: "Chairs",
    href: "/shop?category=armchairs,dining-chairs,office-chairs",
    image: img(33740273),
    alt: "A minimalist lounge with modern chairs",
  },
  {
    label: "Coffee Tables",
    href: "/shop?category=coffee-tables",
    image: img(7607461),
    alt: "A minimalist wooden coffee table with a vase and candle holder",
  },
  {
    label: "Storage & Cabinets",
    href: "/shop?category=wardrobes,tv-units,bookshelves",
    image: img(17390716),
    alt: "A bookshelf in a room corner with art and plants",
  },
  { label: "Office Furniture", href: "/office", image: img(1957477), alt: "An office chair and desk in soft natural light" },
  { label: "Home Décor", href: "/home-decor", image: img(19341648), alt: "A contemporary ceramic vase on a shelf" },
];
