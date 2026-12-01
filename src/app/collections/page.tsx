import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { COLLECTIONS } from "@/data/content";
import { PRODUCTS } from "@/data/products";

export const metadata: Metadata = {
  title: "Collections",
  description: "Explore FORMA LIVING collections — Warm Minimal, Scandi Calm, Urban Compact, Slow Dining, Work From Home and Terrace Living.",
};

export default function CollectionsPage() {
  return (
    <>
      <PageHero eyebrow="Curated Looks" title="Collections" description="Pieces that belong together, grouped by mood and way of living." crumbs={[{ label: "Home", href: "/" }, { label: "Collections" }]} />
      <section className="container-x py-12 lg:py-20" aria-label="Collections">
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {COLLECTIONS.map((c, i) => {
            const count = PRODUCTS.filter((p) => p.tags.includes(c.slug)).length;
            return (
              <li key={c.slug}>
                <Reveal delay={(i % 3) * 80}>
                  <Link href={`/shop?collection=${c.slug}`} className="group block">
                    <div className="relative aspect-[4/5] overflow-hidden bg-sand/40">
                      <Image src={c.image} alt={c.alt} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                      <div className="absolute inset-0 bg-gradient-to-t from-espresso/70 to-transparent" />
                      <p className="absolute left-4 top-4 bg-ivory px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-widest text-espresso">{count} pieces</p>
                    </div>
                    <h2 className="mt-4 font-serif text-3xl">{c.name}</h2>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{c.description}</p>
                    <span className="mt-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-oak-deep">
                      Shop the collection <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </span>
                  </Link>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}
