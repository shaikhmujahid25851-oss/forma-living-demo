import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { FeaturedCategories } from "@/components/sections/FeaturedCategories";
import { ProductShowcase } from "@/components/sections/ProductShowcase";
import { BrandStory } from "@/components/sections/BrandStory";
import { RoomInspiration } from "@/components/sections/RoomInspiration";
import { DesignPhilosophy } from "@/components/sections/DesignPhilosophy";
import { EditorialCampaign } from "@/components/sections/EditorialCampaign";
import { Reviews } from "@/components/sections/Reviews";
import { FinalCta, Newsletter } from "@/components/sections/NewsletterAndCta";
import { bestSellers, featuredProducts } from "@/lib/catalog";
import { BRAND } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: `${BRAND.name} — Premium Furniture & Home Décor | ${BRAND.tagline}` },
  description: "FORMA LIVING — thoughtfully designed furniture and beautiful home essentials that bring comfort, character and elegance to every space. A NEXORA demo store.",
  openGraph: { title: `${BRAND.name} — ${BRAND.tagline}`, description: BRAND.description },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedCategories />
      <ProductShowcase
        id="featured-h"
        eyebrow="Featured Products"
        title="Pieces We Love"
        description="A curated selection from the collection. Prices and stock are illustrative demo data."
        products={featuredProducts().slice(0, 12)}
        cta={{ label: "View All Products", href: "/shop" }}
      />
      <BrandStory />
      <RoomInspiration />
      <ProductShowcase
        id="best-h"
        tone="paper"
        eyebrow="Best Sellers"
        title="Customer Favourites"
        description="A showcase of demo products selected for illustration."
        note="Illustrative demo products — this section does not represent actual sales records."
        products={bestSellers().slice(0, 8)}
        cta={{ label: "Shop Best Sellers", href: "/shop" }}
      />
      <DesignPhilosophy />
      <EditorialCampaign />
      <Reviews />
      <Newsletter />
      <FinalCta />
    </>
  );
}
