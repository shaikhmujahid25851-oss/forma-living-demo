import type { Metadata } from "next";
import Link from "next/link";
import { Phone, ShieldAlert } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { OWNER_PHONE_DISPLAY, TEL_HREF, WA_GENERAL, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Order Instructions",
  description: "How to place an order request with FORMA LIVING through WhatsApp — step by step.",
};

const steps = [
  { t: "Choose your pieces", d: "Browse the collection, pick your colour and quantity, and add items to your bag." },
  { t: "Review your bag", d: "Check colours, quantities and the illustrative shipping estimate. Your bag is saved in your browser." },
  { t: "Enter delivery details", d: "At checkout, fill in your name, mobile number, email and delivery address. We validate your mobile number and PIN code." },
  { t: "Press Place Order", d: "WhatsApp opens in a new tab with a pre-filled order summary addressed to the store. Nothing is sent automatically." },
  { t: "Send the message yourself", d: "Review the text and press Send in WhatsApp. If WhatsApp doesn’t open, use Copy Order Summary or Call Store." },
  { t: "Wait for the store to confirm", d: "The store reviews availability and accepts your request. Your order is not confirmed until then." },
];

export default function OrderInstructionsPage() {
  return (
    <>
      <PageHero eyebrow="How It Works" title="Order Instructions" description="Ordering with FORMA LIVING happens through WhatsApp — personal, simple and in your control." crumbs={[{ label: "Home", href: "/" }, { label: "Order Instructions" }]} />
      <div className="container-x py-12 lg:py-16">
        <div className="mx-auto max-w-3xl">
          <ol className="space-y-6">
            {steps.map((s, i) => (
              <li key={s.t} className="flex gap-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-espresso font-serif text-xl text-espresso">{i + 1}</span>
                <div>
                  <h2 className="font-serif text-2xl">{s.t}</h2>
                  <p className="mt-1 leading-relaxed text-muted">{s.d}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-10 flex gap-3 border border-oak/50 bg-sand/40 p-4 text-sm leading-relaxed text-espresso">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-oak-deep" aria-hidden="true" />
            Your order request will be shared with FORMA LIVING through WhatsApp. Your order is not confirmed until the store reviews and accepts it. This website never collects card details, CVV, UPI PIN or banking passwords.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/shop" className="btn btn-primary">Start Shopping</Link>
            <a href={waLink(WA_GENERAL)} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp"><WhatsAppIcon className="h-4 w-4" /> WhatsApp the Store</a>
            <a href={TEL_HREF} className="btn btn-outline"><Phone className="h-4 w-4" aria-hidden="true" /> {OWNER_PHONE_DISPLAY}</a>
          </div>
        </div>
      </div>
    </>
  );
}
