import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { WishlistView } from "@/components/products/WishlistView";

export const metadata: Metadata = {
  title: "Wishlist",
  description: "Your saved FORMA LIVING furniture and home décor favourites, stored privately in your browser.",
};

export default function WishlistPage() {
  return (
    <>
      <PageHero eyebrow="Saved For Later" title="Your Wishlist" crumbs={[{ label: "Home", href: "/" }, { label: "Wishlist" }]} />
      <WishlistView />
    </>
  );
}
