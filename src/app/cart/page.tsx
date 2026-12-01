import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { CartView } from "@/components/cart/CartView";

export const metadata: Metadata = {
  title: "Shopping Bag",
  description: "Review the items in your FORMA LIVING shopping bag, update colours and quantities, and proceed to checkout.",
};

export default function CartPage() {
  return (
    <>
      <PageHero eyebrow="Your Selection" title="Shopping Bag" crumbs={[{ label: "Home", href: "/" }, { label: "Shopping Bag" }]} />
      <CartView />
    </>
  );
}
