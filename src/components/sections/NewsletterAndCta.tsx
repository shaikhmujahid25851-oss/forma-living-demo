import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { img } from "@/lib/format";

export function Newsletter() {
  return (
    <section className="bg-sand/50" aria-labelledby="news-h">
      <div className="container-x grid items-center gap-8 py-14 sm:py-20 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="eyebrow">Newsletter · Demo</p>
          <h2 id="news-h" className="h-display mt-3 text-[2rem] sm:text-5xl">Stay Inspired</h2>
          <p className="mt-4 max-w-md text-muted">Design stories, new arrivals and styling ideas for your home. This form is a demo until a genuine email service is connected.</p>
        </div>
        <NewsletterForm />
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section className="relative isolate overflow-hidden bg-espresso" aria-labelledby="cta-h">
      <Image src={img(3935326)} alt="A sunlit dining room with a wooden table and woven chairs" fill sizes="100vw" className="-z-10 object-cover opacity-60" />
      <div className="absolute inset-0 -z-10 bg-espresso/55" />
      <div className="container-x py-20 text-center sm:py-32">
        <h2 id="cta-h" className="h-display mx-auto max-w-3xl text-[2.5rem] !text-white sm:text-6xl lg:text-7xl">Bring Your Space to Life.</h2>
        <p className="mx-auto mt-5 max-w-lg text-ivory/90">Discover pieces designed to make every room feel considered, comfortable and yours.</p>
        <Link href="/shop" className="btn btn-light mt-9">Explore Furniture <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
      </div>
    </section>
  );
}
