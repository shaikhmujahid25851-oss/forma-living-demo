import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { SocialPlaceholders } from "@/components/layout/SocialPlaceholders";
import { BRAND, OWNER_PHONE_DISPLAY, TEL_HREF, WA_GENERAL, waLink } from "@/lib/site";

const shop = [
  { label: "Shop All", href: "/shop" },
  { label: "New Arrivals", href: "/new-arrivals" },
  { label: "Living Room", href: "/living-room" },
  { label: "Bedroom", href: "/bedroom" },
  { label: "Dining Room", href: "/dining-room" },
  { label: "Office Furniture", href: "/office" },
  { label: "Outdoor Furniture", href: "/outdoor" },
  { label: "Home Décor", href: "/home-decor" },
  { label: "Collections", href: "/collections" },
  { label: "Room Inspiration", href: "/inspiration" },
];
const care = [
  { label: "Contact Us", href: "/contact" },
  { label: "FAQ", href: "/faq" },
  { label: "Order Instructions", href: "/order-instructions" },
  { label: "Shipping Policy", href: "/shipping" },
  { label: "Return Policy", href: "/returns" },
  { label: "Wishlist", href: "/wishlist" },
  { label: "Shopping Bag", href: "/cart" },
  { label: "About Us", href: "/about" },
];

export function Footer() {
  return (
    <footer className="bg-espresso pb-24 text-ivory/85 lg:pb-0">
      <div className="container-x grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr] lg:py-16">
        <div>
          <Logo light />
          <p className="mt-5 max-w-sm font-serif text-xl italic text-sand">{BRAND.tagline}</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-ivory/70">{BRAND.description}</p>
          <SocialPlaceholders />
        </div>
        <nav aria-label="Shop categories">
          <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.25em] text-sand">Shop</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {shop.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="inline-block py-0.5 text-ivory/80 transition-colors hover:text-white">{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Customer care">
          <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.25em] text-sand">Customer Care</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {care.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="inline-block py-0.5 text-ivory/80 transition-colors hover:text-white">{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.25em] text-sand">Contact</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-sand" aria-hidden="true" />
              <a href={TEL_HREF} className="hover:text-white">{OWNER_PHONE_DISPLAY}</a>
            </li>
            <li className="flex items-start gap-3">
              <WhatsAppIcon className="mt-0.5 h-4 w-4 shrink-0 text-sand" />
              <a href={waLink(WA_GENERAL)} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                Chat on WhatsApp
              </a>
            </li>
            <li className="flex items-start gap-3 text-ivory/60">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-sand" aria-hidden="true" />
              <span>Email address — placeholder</span>
            </li>
            <li className="flex items-start gap-3 text-ivory/60">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sand" aria-hidden="true" />
              <span>Store address — placeholder</span>
            </li>
            <li className="flex items-start gap-3 text-ivory/60">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-sand" aria-hidden="true" />
              <span>Business hours — placeholder</span>
            </li>
          </ul>
          <a href={waLink(WA_GENERAL)} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp btn-sm mt-5">
            <WhatsAppIcon className="h-4 w-4" /> WhatsApp the Store
          </a>
        </div>
      </div>
      <div className="border-t border-ivory/15">
        <div className="container-x flex flex-col gap-4 py-6 text-xs text-ivory/60 lg:flex-row lg:items-center lg:justify-between">
          <p>© {new Date().getFullYear()} FORMA LIVING. A fictional brand — NEXORA portfolio demonstration. Products, prices and stock are illustrative.</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            <li><Link href="/privacy" className="hover:text-white">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-white">Terms &amp; Conditions</Link></li>
            <li><Link href="/shipping" className="hover:text-white">Shipping</Link></li>
            <li><Link href="/returns" className="hover:text-white">Returns</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
