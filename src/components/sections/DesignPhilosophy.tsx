import { PHILOSOPHY } from "@/data/content";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/PageHero";
import { LogoMark } from "@/components/ui/Logo";

export function DesignPhilosophy() {
  return (
    <section className="bg-espresso text-ivory" aria-labelledby="phil-h">
      <div className="container-x py-16 sm:py-24">
        <div className="[&_h2]:!text-white"><SectionHeading eyebrow="Design Philosophy" title="Five Principles We Design By" light /></div>
        <span id="phil-h" className="sr-only">Design philosophy</span>
        <ul className="mt-12 grid gap-px bg-ivory/15 sm:grid-cols-2 lg:grid-cols-5">
          {PHILOSOPHY.map((p, i) => (
            <li key={p.title} className="bg-espresso">
              <Reveal delay={i * 70} className="h-full p-6 sm:p-8">
                <LogoMark className="h-7 w-7 text-sand" />
                <h3 className="mt-5 font-serif text-2xl font-medium !text-white">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ivory/75">{p.text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
