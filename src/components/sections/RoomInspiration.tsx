import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ROOMS } from "@/data/content";
import { PRODUCTS } from "@/data/products";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/PageHero";
import { formatINR } from "@/lib/format";

export function RoomInspiration({ showProducts = false, heading = true }: { showProducts?: boolean; heading?: boolean }) {
  return (
    <section className="container-x py-16 sm:py-24" aria-label="Room inspiration">
      {heading && <SectionHeading eyebrow="Room Inspiration" title="Spaces to Imagine Yourself In" description="Four rooms, four moods. Explore how FORMA LIVING pieces come together." />}
      <div className={`${heading ? "mt-12" : ""} space-y-12 sm:space-y-20`}>
        {ROOMS.map((r, i) => {
          const picks = showProducts ? PRODUCTS.filter((p) => p.room === r.room).slice(0, 3) : [];
          return (
            <Reveal key={r.slug} as="article" className="grid items-center gap-6 lg:grid-cols-12 lg:gap-12">
              <div className={`relative aspect-[4/3] overflow-hidden bg-sand/40 lg:col-span-7 ${i % 2 ? "lg:order-last" : ""}`}>
                <Image src={r.image} alt={r.alt} fill sizes="(min-width:1024px) 58vw, 100vw" className="object-cover transition-transform duration-1000 hover:scale-[1.03]" />
              </div>
              <div className="lg:col-span-5">
                <p className="eyebrow">{String(i + 1).padStart(2, "0")} — {r.room}</p>
                <h3 className="h-display mt-3 text-[2rem] sm:text-5xl">{r.title}</h3>
                <p className="mt-4 text-base leading-relaxed text-muted">{r.copy}</p>
                {picks.length > 0 && (
                  <ul className="mt-5 divide-y divide-sand/70 border-y border-sand/70 text-sm">
                    {picks.map((p) => (
                      <li key={p.id}>
                        <Link href={`/product/${p.slug}`} className="flex items-center justify-between gap-3 py-3 hover:text-oak-deep">
                          <span className="min-w-0 truncate">{p.name}</span>
                          <span className="shrink-0 font-semibold">{formatINR(p.price)}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
                <Link href={r.href} className="btn btn-primary mt-7">Explore Collection <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
