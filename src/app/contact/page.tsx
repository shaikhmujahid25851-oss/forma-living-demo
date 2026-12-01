import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { ContactForm } from "@/components/forms/ContactForm";
import { ContactSocials } from "@/components/forms/ContactSocials";
import { OWNER_PHONE_DISPLAY, TEL_HREF, WA_GENERAL, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact FORMA LIVING by WhatsApp or phone at +91 82874 42290. The contact form is a demo until a backend is connected.",
};

export default function ContactPage() {
  const card = "flex gap-4 border border-sand bg-paper p-5";
  return (
    <>
      <PageHero eyebrow="Get in Touch" title="Contact Us" description="Questions about a product, an order request or delivery? Reach the store directly." crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]} />
      <div className="container-x grid gap-10 py-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16 lg:py-16">
        <div className="space-y-4">
          <div className={card}>
            <WhatsAppIcon className="mt-1 h-6 w-6 shrink-0 text-[#1f7a4d]" />
            <div className="min-w-0">
              <h2 className="font-serif text-2xl">WhatsApp</h2>
              <p className="mt-1 text-sm text-muted">The fastest way to reach the store. We’ll pre-fill a message for you.</p>
              <a href={waLink(WA_GENERAL)} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp btn-sm mt-3">Chat on WhatsApp</a>
            </div>
          </div>
          <div className={card}>
            <Phone className="mt-1 h-6 w-6 shrink-0 text-oak-deep" aria-hidden="true" />
            <div className="min-w-0">
              <h2 className="font-serif text-2xl">Call the Store</h2>
              <p className="mt-1 text-sm text-muted">{OWNER_PHONE_DISPLAY}</p>
              <a href={TEL_HREF} className="btn btn-outline btn-sm mt-3">Tap to Call</a>
            </div>
          </div>
          <div className={card}>
            <Mail className="mt-1 h-6 w-6 shrink-0 text-oak-deep" aria-hidden="true" />
            <div><h2 className="font-serif text-2xl">Email</h2><p className="mt-1 text-sm text-muted">Email address placeholder — to be added by the business owner.</p></div>
          </div>
          <div className={card}>
            <MapPin className="mt-1 h-6 w-6 shrink-0 text-oak-deep" aria-hidden="true" />
            <div><h2 className="font-serif text-2xl">Showroom Address</h2><p className="mt-1 text-sm text-muted">Address placeholder — no real location is listed in this demo.</p></div>
          </div>
          <div className={card}>
            <Clock className="mt-1 h-6 w-6 shrink-0 text-oak-deep" aria-hidden="true" />
            <div><h2 className="font-serif text-2xl">Business Hours</h2><p className="mt-1 text-sm text-muted">Hours placeholder — to be confirmed by the business owner.</p></div>
          </div>
          <ContactSocials />
        </div>
        <div>
          <h2 className="font-serif text-4xl">Send a message</h2>
          <div className="mt-6"><ContactForm /></div>
        </div>
      </div>
    </>
  );
}
