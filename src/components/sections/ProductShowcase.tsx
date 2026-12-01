import Link from "next/link";
import { ProductCard } from "@/components/products/ProductCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/PageHero";
import type { Product } from "@/data/products";

export function ProductShowcase({
  eyebrow,
  title,
  description,
  products,
  note,
  cta,
  tone = "light",
  id,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  products: Product[];
  note?: string;
  cta?: { label: string; href: string };
  tone?: "light" | "paper";
  id: string;
}) {
  return (
    <section className={tone === "paper" ? "bg-paper" : ""} aria-labelledby={id}>
      <div className="container-x py-16 sm:py-24">
        <div className="[&_h2]:scroll-mt-24">
          <SectionHeading eyebrow={eyebrow} title={title} description={description} />
        </div>
        <span id={id} className="sr-only">{title}</span>
        {note && <p className="mx-auto mt-4 max-w-2xl text-center text-xs text-muted">{note}</p>}
        <Reveal className="mt-12">
          <ul className="grid grid-cols-2 gap-x-3 gap-y-7 sm:gap-x-5 sm:gap-y-10 lg:grid-cols-4">
            {products.map((p) => (
              <li key={p.id} className="min-w-0"><ProductCard product={p} /></li>
            ))}
          </ul>
        </Reveal>
        {cta && (
          <div className="mt-12 text-center">
            <Link href={cta.href} className="btn btn-outline">{cta.label}</Link>
          </div>
        )}
      </div>
    </section>
  );
}
