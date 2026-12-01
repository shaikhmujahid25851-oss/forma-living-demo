import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { ShopBrowser } from "@/components/products/ShopBrowser";
import { img } from "@/lib/format";

export const metadata: Metadata = {
  title: "New Arrivals",
  description: "Discover the newest additions to the FORMA LIVING demo collection — fresh sofas, beds, tables, chairs and décor.",
};

export default function NewArrivalsPage() {
  return (
    <>
      <PageHero
        eyebrow="Just In"
        title="New Arrivals"
        description="The newest pieces from the collection, designed for better living."
        image={img(6980724)}
        imageAlt="A contemporary living room with sofa, console and statement lighting"
        crumbs={[{ label: "Home", href: "/" }, { label: "New Arrivals" }]}
      />
      <ShopBrowser newOnly initial={{ sort: "newest" }} />
    </>
  );
}
