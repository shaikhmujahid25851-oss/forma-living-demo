import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { img } from "@/lib/format";

export function Hero() {
  return (
    <section className="relative isolate flex min-h-[78svh] items-end overflow-hidden bg-espresso sm:min-h-[84svh] sm:items-center" aria-labelledby="hero-h">
      <Image
        src={img(29012619)}
        alt="A bright, sophisticated modern living room with soft white sofas and floor-length curtains"
        fill
        priority
        sizes="100vw"
        className="anim-zoom -z-10 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-espresso/90 via-espresso/55 to-espresso/25 sm:bg-gradient-to-r sm:from-espresso/85 sm:via-espresso/50 sm:to-transparent" />
      <div className="container-x w-full py-14 sm:py-24">
        <p className="eyebrow anim-fade-up !text-sand" style={{ animationDelay: "0.1s" }}>FORMA LIVING · Make Space Beautiful.</p>
        <h1 id="hero-h" className="h-display anim-fade-up mt-4 max-w-3xl text-[2.7rem] !text-white sm:text-6xl lg:text-[5.5rem]" style={{ animationDelay: "0.25s" }}>
          Create a Home That Feels Like You.
        </h1>
        <p className="anim-fade-up mt-5 max-w-xl text-base leading-relaxed text-ivory/90 sm:text-lg" style={{ animationDelay: "0.4s" }}>
          Explore thoughtfully designed furniture and timeless home essentials made to transform your everyday spaces.
        </p>
        <div className="anim-fade-up mt-8 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: "0.55s" }}>
          <Link href="/shop" className="btn btn-light">Shop Furniture <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
          <Link href="/collections" className="btn btn-ghost-light">Explore Collections</Link>
        </div>
      </div>
    </section>
  );
}
