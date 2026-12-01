import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { DesignPhilosophy } from "@/components/sections/DesignPhilosophy";
import { Reveal } from "@/components/ui/Reveal";
import { img } from "@/lib/format";

export const metadata: Metadata = {
  title: "About Us",
  description: "The story and design philosophy behind FORMA LIVING — a fictional premium furniture brand created for the NEXORA portfolio.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About FORMA LIVING"
        title="Make Space Beautiful."
        description="A contemporary furniture and home décor brand built on proportion, comfort and calm."
        image={img(4857775)}
        imageAlt="A cosy modern studio apartment with a grey sofa and bed"
        crumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
      />
      <section className="container-x grid items-center gap-10 py-16 sm:py-24 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <p className="eyebrow">Our Approach</p>
          <h2 className="h-display mt-3 text-[2.2rem] sm:text-5xl">Furniture designed like architecture.</h2>
          <div className="mt-6 space-y-4 leading-relaxed text-muted">
            <p>We think of every sofa, table and shelf as a small piece of architecture: it should have good bones, sit well in light, and make the room around it feel better.</p>
            <p>Our designs favour warm natural tones, soft geometry and tactile finishes. We keep silhouettes simple so that your life — your books, your plants, your people — remains the focal point.</p>
            <p>Our ordering experience is just as personal. Instead of an impersonal checkout, you send your order request straight to the store on WhatsApp, where a real person reviews and confirms it with you.</p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/shop" className="btn btn-primary">Shop the Collection</Link>
            <Link href="/contact" className="btn btn-outline">Get in Touch</Link>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <div className="relative aspect-[4/5] overflow-hidden bg-sand/40">
            <Image src={img(7546281)} alt="A calm, symmetrical beige bedroom with a quilted headboard" fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
          </div>
        </Reveal>
      </section>
      <DesignPhilosophy />
      <section className="container-x py-14 sm:py-20">
        <div className="mx-auto max-w-3xl border border-sand bg-paper p-6 text-sm leading-relaxed text-muted sm:p-8">
          <h2 className="font-serif text-3xl text-espresso">About this demo</h2>
          <p className="mt-3">FORMA LIVING is a fictional brand created as the sixth client demonstration for the NEXORA digital agency portfolio. Products, prices, stock levels, reviews and policies are illustrative. Photography is stock lifestyle imagery. No real inventory, payment gateway or delivery operation is configured.</p>
        </div>
      </section>
    </>
  );
}
