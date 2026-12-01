import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FEATURED_CATEGORY_CARDS } from "@/data/categories";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/PageHero";

export function FeaturedCategories() {
  return (
    <section className="container-x py-16 sm:py-24" aria-labelledby="cats-h">
      <SectionHeading eyebrow="Shop by Category" title="Furniture for Every Corner" description="From the sofa you sink into to the lamp that sets the mood — find your next favourite piece." />
      <h2 id="cats-h" className="sr-only">Featured categories</h2>
      <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        {FEATURED_CATEGORY_CARDS.map((c, i) => (
          <li key={c.label} className="min-w-0">
            <Reveal delay={(i % 4) * 80}>
              <Link href={c.href} className="group relative block aspect-[4/5] overflow-hidden bg-sand/40">
                <Image src={c.image} alt={c.alt} fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-espresso/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3 sm:p-5">
                  <h3 className="font-serif text-xl font-medium leading-tight !text-white sm:text-2xl">{c.label}</h3>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ivory text-espresso transition-transform group-hover:-translate-y-1 group-hover:translate-x-1">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
