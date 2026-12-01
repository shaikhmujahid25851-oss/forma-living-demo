"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const [active, setActive] = useState(0);
  const go = (d: number) => setActive((a) => (a + d + images.length) % images.length);

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label={`${name} image gallery`}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
    >
      <div className="group relative aspect-[4/5] overflow-hidden bg-sand/40 sm:aspect-square lg:aspect-[4/5]">
        <Image
          key={images[active]}
          src={images[active]}
          alt={`${name} — illustrative product photo ${active + 1} of ${images.length}`}
          fill
          priority
          sizes="(min-width:1024px) 50vw, 100vw"
          className="anim-zoom object-cover"
        />
        {images.length > 1 && (
          <>
            <button type="button" onClick={() => go(-1)} aria-label="Previous image" className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-ivory/90 text-espresso shadow-soft hover:bg-white">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Next image" className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-ivory/90 text-espresso shadow-soft hover:bg-white">
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}
        <span className="absolute bottom-3 left-3 bg-ivory/90 px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-widest text-espresso">
          {active + 1} / {images.length}
        </span>
      </div>
      <ul className="mt-3 grid grid-cols-4 gap-2 sm:gap-3">
        {images.map((src, i) => (
          <li key={src + i}>
            <button
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Show image ${i + 1}`}
              aria-current={i === active}
              className={`relative block aspect-square w-full overflow-hidden border-2 transition-colors ${i === active ? "border-espresso" : "border-transparent opacity-75 hover:opacity-100"}`}
            >
              <Image src={src} alt="" fill sizes="120px" className="object-cover" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
