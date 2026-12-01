export const BRAND = {
  name: "FORMA LIVING",
  short: "Forma Living",
  tagline: "Make Space Beautiful.",
  description:
    "Discover thoughtfully designed furniture and beautiful home essentials that bring comfort, character, and elegance to every space.",
};

/** Owner contact — exact number requested by the client. */
export const OWNER_WA_NUMBER = "918287442290";
export const OWNER_PHONE_DISPLAY = "+91 82874 42290";
export const WA_BASE = `https://wa.me/${OWNER_WA_NUMBER}`;
export const TEL_HREF = "tel:+918287442290";

export function waLink(text?: string): string {
  return text ? `${WA_BASE}?text=${encodeURIComponent(text)}` : WA_BASE;
}

export const WA_GENERAL = "Hello FORMA LIVING, I would like to know more about your furniture collection.";
export const WA_CHECKOUT_HELP = "Hello FORMA LIVING, I need help with placing my order.";

export function waProductEnquiry(name: string, id: string): string {
  return `Hello FORMA LIVING, I would like to enquire about "${name}" (Product ID: ${id}). Is it available?`;
}

export const SHIPPING = {
  freeAbove: 50000,
  flat: 1499,
};

export const MAX_QTY_PER_LINE = 10;

export const NAV = [
  { label: "Home", href: "/" },
  {
    label: "Shop",
    href: "/shop",
    children: [
      { label: "Shop All", href: "/shop" },
      { label: "New Arrivals", href: "/new-arrivals" },
      { label: "Living Room", href: "/living-room" },
      { label: "Bedroom", href: "/bedroom" },
      { label: "Dining Room", href: "/dining-room" },
      { label: "Office Furniture", href: "/office" },
      { label: "Outdoor Furniture", href: "/outdoor" },
      { label: "Home Décor", href: "/home-decor" },
      { label: "Collections", href: "/collections" },
    ],
  },
  {
    label: "Living Room",
    href: "/living-room",
    children: [
      { label: "Sofas", href: "/shop?category=sofas" },
      { label: "Sectional Sofas", href: "/shop?category=sectional-sofas" },
      { label: "Armchairs", href: "/shop?category=armchairs" },
      { label: "Coffee Tables", href: "/shop?category=coffee-tables" },
      { label: "TV Units", href: "/shop?category=tv-units" },
      { label: "All Living Room", href: "/living-room" },
    ],
  },
  {
    label: "Bedroom",
    href: "/bedroom",
    children: [
      { label: "Beds", href: "/shop?category=beds" },
      { label: "Bedside Tables", href: "/shop?category=bedside-tables" },
      { label: "Wardrobes", href: "/shop?category=wardrobes" },
      { label: "All Bedroom", href: "/bedroom" },
    ],
  },
  {
    label: "Dining",
    href: "/dining-room",
    children: [
      { label: "Dining Tables", href: "/shop?category=dining-tables" },
      { label: "Dining Chairs", href: "/shop?category=dining-chairs" },
      { label: "All Dining", href: "/dining-room" },
    ],
  },
  { label: "Inspiration", href: "/inspiration" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;
