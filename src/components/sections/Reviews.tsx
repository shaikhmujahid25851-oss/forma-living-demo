import { Star } from "lucide-react";
import { REVIEWS } from "@/data/content";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/PageHero";

export function Reviews() {
  return (
    <section className="container-x py-16 sm:py-24" aria-labelledby="reviews-h">
      <SectionHeading eyebrow="Customer Reviews" title="Words From Our Demo Customers" description="These are fictional demo testimonials written for the NEXORA portfolio — they are not genuine customer feedback." />
      <span id="reviews-h" className="sr-only">Customer reviews</span>
      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        {REVIEWS.map((r, i) => (
          <li key={r.name}>
            <Reveal delay={i * 80} className="flex h-full flex-col border border-sand bg-paper p-6">
              <p className="w-fit bg-sand/60 px-2 py-1 text-[0.62rem] font-semibold uppercase tracking-widest text-espresso">Fictional demo testimonial</p>
              <div className="mt-4 flex gap-0.5" role="img" aria-label={`${r.rating} out of 5 stars (demo)`}>
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} className={`h-4 w-4 ${s < r.rating ? "fill-oak text-oak" : "text-sand"}`} aria-hidden="true" />
                ))}
              </div>
              <blockquote className="mt-4 flex-1 font-serif text-xl leading-snug text-espresso">“{r.text}”</blockquote>
              <footer className="mt-5 border-t border-sand pt-4 text-sm">
                <p className="font-semibold text-espresso">{r.name}</p>
                <p className="text-xs text-muted">{r.city} · {r.product}</p>
              </footer>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
