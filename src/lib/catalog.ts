import { PRODUCTS, stockStatus, type MaterialType, type Product, type RoomType, type StockStatus } from "@/data/products";
import { categoryLabel, type CategorySlug } from "@/data/categories";

export type SortKey = "featured" | "newest" | "price-asc" | "price-desc";

export type Filters = {
  q: string;
  categories: CategorySlug[];
  colours: string[];
  materials: MaterialType[];
  rooms: RoomType[];
  availability: StockStatus[];
  min: number | null;
  max: number | null;
  collection: string;
  sort: SortKey;
};

export const EMPTY_FILTERS: Filters = {
  q: "",
  categories: [],
  colours: [],
  materials: [],
  rooms: [],
  availability: [],
  min: null,
  max: null,
  collection: "",
  sort: "featured",
};

function haystack(p: Product): string {
  return [
    p.name,
    p.id,
    categoryLabel(p.category),
    p.description,
    p.tags.join(" "),
    p.colours.join(" "),
    p.materialTypes.join(" "),
    p.material,
    p.room,
  ]
    .join(" ")
    .toLowerCase();
}

export function matchesQuery(p: Product, q: string): boolean {
  const tokens = q
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);
  if (tokens.length === 0) return true;
  const h = haystack(p);
  return tokens.every((t) => h.includes(t));
}

export function applyFilters(list: Product[], f: Filters): Product[] {
  const out = list.filter((p) => {
    if (!matchesQuery(p, f.q)) return false;
    if (f.categories.length && !f.categories.includes(p.category)) return false;
    if (f.colours.length && !p.colours.some((c) => f.colours.includes(c))) return false;
    if (f.materials.length && !p.materialTypes.some((m) => f.materials.includes(m))) return false;
    if (f.rooms.length && !f.rooms.includes(p.room)) return false;
    if (f.availability.length && !f.availability.includes(stockStatus(p))) return false;
    if (f.min !== null && p.price < f.min) return false;
    if (f.max !== null && p.price > f.max) return false;
    if (f.collection && !p.tags.includes(f.collection)) return false;
    return true;
  });
  const sorted = [...out];
  switch (f.sort) {
    case "price-asc":
      sorted.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      sorted.sort((a, b) => b.price - a.price);
      break;
    case "newest":
      sorted.sort((a, b) => Number(b.newArrival) - Number(a.newArrival) || b.order - a.order);
      break;
    default:
      sorted.sort((a, b) => Number(b.featured) - Number(a.featured) || a.order - b.order);
  }
  return sorted;
}

export function parseList<T extends string>(v: string | string[] | undefined): T[] {
  if (!v) return [];
  const s = Array.isArray(v) ? v.join(",") : v;
  return s.split(",").map((x) => x.trim()).filter(Boolean) as T[];
}

export const featuredProducts = () => PRODUCTS.filter((p) => p.featured);
export const bestSellers = () => PRODUCTS.filter((p) => p.bestSeller);
export const newArrivals = () => PRODUCTS.filter((p) => p.newArrival);

export function relatedProducts(p: Product, n = 4): Product[] {
  const same = PRODUCTS.filter((x) => x.id !== p.id && x.category === p.category);
  const room = PRODUCTS.filter((x) => x.id !== p.id && x.category !== p.category && x.room === p.room);
  return [...same, ...room].slice(0, n);
}

export const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
];
