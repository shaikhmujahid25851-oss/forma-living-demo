import type { MetadataRoute } from "next";
import { PRODUCTS } from "@/data/products";

const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

const routes = [
  "", "/shop", "/new-arrivals", "/living-room", "/bedroom", "/dining-room", "/office", "/outdoor", "/home-decor",
  "/collections", "/inspiration", "/about", "/wishlist", "/cart", "/checkout", "/order-instructions", "/contact",
  "/faq", "/shipping", "/returns", "/privacy", "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    ...routes.map((r) => ({ url: `${base}${r}`, lastModified: now, changeFrequency: "weekly" as const, priority: r === "" ? 1 : 0.7 })),
    ...PRODUCTS.map((p) => ({ url: `${base}/product/${p.slug}`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.6 })),
  ];
}
