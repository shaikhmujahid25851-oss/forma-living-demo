import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { img } from "@/lib/format";

export function BrandStory() {
  return (
    <section className="bg-paper" aria-labelledby="story-h">
      <div className="container-x grid items-center gap-10 py-16 sm:py-24 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative">
          <div className="relative aspect-[4/5] overflow-hidden bg-sand/40">
            <Image src={img(4857775)} alt="A cosy contemporary studio apartment with a soft grey sofa, bed and a potted plant" fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
          </div>
          <div className="absolute -bottom-6 -right-0 hidden w-2/5 border-8 border-paper sm:block lg:-right-8">
            <div className="relative aspect-square">
              <Image src={img(1239298)} alt="Two textured cushions on a grey couch" fill sizes="20vw" className="object-cover" />
            </div>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <p className="eyebrow">Our Story</p>
          <h2 id="story-h" className="h-display mt-3 text-[2.2rem] sm:text-5xl lg:text-6xl">Thoughtfully Designed. Beautifully Lived.</h2>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-muted">
            <p>FORMA LIVING began with a simple idea: a home should feel calm the moment you walk in. We imagine furniture the way an architect imagines a room — starting with proportion, light and the way people actually move through a space.</p>
            <p>Each piece in our collection is drawn from a handful of quiet principles: honest shapes, warm natural tones, and details that make everyday rituals — sitting, dining, resting, working — a little more comfortable.</p>
            <p>We design for real homes: apartments with tight corners, family rooms that host everyone, and bedrooms that are meant for slowing down. The result is furniture that feels at ease today and still feels right years from now.</p>
          </div>
          <p className="mt-4 text-xs text-muted">FORMA LIVING is a fictional brand created for a NEXORA portfolio demonstration.</p>
          <Link href="/about" className="btn btn-outline mt-8">Read Our Story</Link>
        </Reveal>
      </div>
    </section>
  );
}
