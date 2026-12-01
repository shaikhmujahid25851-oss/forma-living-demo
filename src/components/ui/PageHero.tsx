import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";

export function Breadcrumbs({ items, light = false }: { items: { label: string; href?: string }[]; light?: boolean }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className={`flex flex-wrap items-center gap-1 text-xs ${light ? "text-ivory/80" : "text-muted"}`}>
        {items.map((it, i) => (
          <li key={it.label} className="flex items-center gap-1">
            {it.href ? (
              <Link href={it.href} className="hover:underline">{it.label}</Link>
            ) : (
              <span aria-current="page" className={light ? "text-white" : "text-espresso"}>{it.label}</span>
            )}
            {i < items.length - 1 && <ChevronRight className="h-3 w-3" aria-hidden="true" />}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt = "",
  crumbs,
  children,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  image?: string;
  imageAlt?: string;
  crumbs?: { label: string; href?: string }[];
  children?: ReactNode;
}) {
  if (image) {
    return (
      <section className="relative isolate overflow-hidden bg-espresso">
        <Image src={image} alt={imageAlt} fill priority sizes="100vw" className="-z-10 object-cover opacity-80" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-espresso/85 via-espresso/55 to-espresso/10" />
        <div className="container-x py-16 sm:py-24 lg:py-28">
          {crumbs && <Breadcrumbs items={crumbs} light />}
          {eyebrow && <p className="eyebrow mt-6 !text-sand">{eyebrow}</p>}
          <h1 className="h-display mt-3 max-w-2xl text-[2.5rem] text-white sm:text-6xl">{title}</h1>
          {description && <p className="mt-4 max-w-xl text-base leading-relaxed text-ivory/90 sm:text-lg">{description}</p>}
          {children && <div className="mt-6">{children}</div>}
        </div>
      </section>
    );
  }
  return (
    <section className="border-b border-sand/70 bg-paper">
      <div className="container-x py-10 sm:py-14 lg:py-16">
        {crumbs && <Breadcrumbs items={crumbs} />}
        {eyebrow && <p className="eyebrow mt-5">{eyebrow}</p>}
        <h1 className="h-display mt-2 max-w-3xl text-[2.25rem] sm:text-5xl lg:text-6xl">{title}</h1>
        {description && <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{description}</p>}
        {children && <div className="mt-6">{children}</div>}
      </div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  light = false,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  light?: boolean;
}) {
  return (
    <div className={`${align === "center" ? "mx-auto text-center" : ""} max-w-2xl`}>
      {eyebrow && <p className={`eyebrow ${light ? "!text-sand" : ""}`}>{eyebrow}</p>}
      <h2 className={`h-display mt-3 text-[2rem] sm:text-5xl ${light ? "!text-white" : ""}`}>{title}</h2>
      {description && <p className={`mt-4 text-base leading-relaxed ${light ? "text-ivory/85" : "text-muted"}`}>{description}</p>}
    </div>
  );
}
