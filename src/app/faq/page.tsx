import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { Accordion } from "@/components/ui/Accordion";
import { FAQS } from "@/data/content";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { WA_GENERAL, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description: "Answers about ordering through WhatsApp, payments, delivery, returns and the FORMA LIVING demo store.",
};

export default function FaqPage() {
  return (
    <>
      <PageHero eyebrow="Help" title="Frequently Asked Questions" description="Everything you need to know about ordering with FORMA LIVING." crumbs={[{ label: "Home", href: "/" }, { label: "FAQ" }]} />
      <div className="container-x py-12 lg:py-16">
        <div className="mx-auto max-w-3xl">
          <Accordion items={FAQS} />
          <div className="mt-12 border border-sand bg-paper p-6 text-center sm:p-8">
            <h2 className="font-serif text-3xl">Still have a question?</h2>
            <p className="mt-2 text-muted">Message the store on WhatsApp or read how ordering works.</p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <a href={waLink(WA_GENERAL)} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp"><WhatsAppIcon className="h-4 w-4" /> WhatsApp Us</a>
              <Link href="/order-instructions" className="btn btn-outline">Order Instructions</Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
