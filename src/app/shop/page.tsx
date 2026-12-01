import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { ShopBrowser } from "@/components/products/ShopBrowser";
import { CATEGORIES, type CategorySlug } from "@/data/categories";
import { PRODUCTS } from "@/data/products";
import { parseList, type SortKey } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Shop All Furniture & Home Décor",
  description: "Browse the full FORMA LIVING demo catalogue — sofas, beds, dining tables, chairs, storage, lighting and home décor. Search, filter and sort to find your piece.",
  openGraph: { title: "Shop All Furniture & Home Décor | FORMA LIVING", description: "Browse sofas, beds, dining tables, chairs, storage and décor." },
};

type SP = Promise<Record<string, string | string[] | undefined>>;

export default async function ShopPage({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";
  const valid = new Set(CATEGORIES.map((c) => c.slug));
  const categories = parseList<CategorySlug>(sp.category).filter((c) => valid.has(c));
  const sort = one(sp.sort) as SortKey;
  const initial = {
    q: one(sp.q),
    categories,
    collection: one(sp.collection),
    sort: (["featured", "newest", "price-asc", "price-desc"] as string[]).includes(sort) ? sort : ("featured" as SortKey),
  };
  return (
    <>
      <PageHero
        eyebrow="The Collection"
        title="Shop All"
        description={`Explore ${PRODUCTS.length} thoughtfully designed demo pieces for every room of your home.`}
        crumbs={[{ label: "Home", href: "/" }, { label: "Shop" }]}
      />
      <ShopBrowser key={JSON.stringify(initial)} initial={initial} />
    </>
  );
}
