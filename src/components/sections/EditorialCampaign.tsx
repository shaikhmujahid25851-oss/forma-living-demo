import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { img } from "@/lib/format";

export function EditorialCampaign() {
  return (
    <section className="relative isolate overflow-hidden bg-espresso" aria-labelledby="campaign-h">
      <Image src={img(28542161)} alt="A warm living room with a rattan armchair, sofa and modern art" fill sizes="100vw" className="-z-10 object-cover opacity-70" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-espresso/90 via-espresso/60 to-espresso/10" />
      <div className="container-x flex min-h-[520px] items-center py-20 sm:min-h-[600px]">
        <div className="max-w-xl">
          <p className="eyebrow !text-sand">The Campaign · Warm Minimal</p>
          <h2 id="campaign-h" className="h-display mt-4 text-[2.4rem] !text-white sm:text-6xl">The Quiet Luxury of Living Well</h2>
          <p className="mt-5 text-base leading-relaxed text-ivory/90 sm:text-lg">
            Rattan, soft upholstery and golden-hour light. This season’s campaign explores rooms layered with texture and calm — a look you can recreate piece by piece.
          </p>
          <Link href="/shop?collection=warm-minimal" className="btn btn-light mt-8">Shop the Look <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  );
}
