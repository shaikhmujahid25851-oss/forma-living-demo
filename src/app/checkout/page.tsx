import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { CheckoutView } from "@/components/checkout/CheckoutView";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Enter your delivery details and send your FORMA LIVING order request to the store via WhatsApp.",
  robots: { index: false },
};

export default function CheckoutPage() {
  return (
    <>
      <PageHero eyebrow="Almost There" title="Checkout" crumbs={[{ label: "Home", href: "/" }, { label: "Bag", href: "/cart" }, { label: "Checkout" }]} />
      <CheckoutView />
    </>
  );
}
