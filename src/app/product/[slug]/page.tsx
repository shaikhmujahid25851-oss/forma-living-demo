import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/ui/PageHero";
import { ProductGallery } from "@/components/gallery/ProductGallery";
import { ProductPurchase } from "@/components/products/ProductPurchase";
import { PriceBlock } from "@/components/products/PriceBlock";
import { ProductCard } from "@/components/products/ProductCard";
import { categoryLabel } from "@/data/categories";
import { PRODUCTS, getProductBySlug } from "@/data/products";
import { relatedProducts } from "@/lib/catalog";
import { Reveal } from "@/components/ui/Reveal";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProductBySlug(slug);
  if (!p) return { title: "Product Not Found" };
  return {
    title: `${p.name} — ${categoryLabel(p.category)}`,
    description: `${p.description} Illustrative demo product from FORMA LIVING.`,
    openGraph: {
      title: `${p.name} | FORMA LIVING`,
      description: p.description,
      images: [{ url: p.images[0], alt: `${p.name} — illustrative product photo` }],
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();
  const related = relatedProducts(product, 4);

  const specs = [
    { k: "Product ID", v: product.id },
    { k: "Dimensions", v: product.dimensions },
    { k: "Material", v: product.material },
    { k: "Room", v: product.room },
    { k: "Available colours", v: product.colours.join(", ") },
  ];

  return (
    <>
      <div className="container-x pt-6">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Shop", href: "/shop" },
            { label: categoryLabel(product.category), href: `/shop?category=${product.category}` },
            { label: product.name },
          ]}
        />
      </div>

      <article className="container-x grid gap-8 py-8 lg:grid-cols-2 lg:gap-14 lg:py-12">
        <ProductGallery images={product.images} name={product.name} />
        <div>
          <p className="eyebrow">{categoryLabel(product.category)}</p>
          <h1 className="h-display mt-2 text-[2.2rem] sm:text-5xl">{product.name}</h1>
          <p className="mt-2 text-xs text-muted">Product ID: {product.id}</p>
          <div className="mt-4">
            <PriceBlock price={product.price} originalPrice={product.originalPrice} size="lg" />
            <p className="mt-1 text-xs text-muted">Illustrative demo price. Final pricing and taxes will be confirmed by the store.</p>
          </div>
          <p className="mt-5 text-base leading-relaxed text-charcoal/90">{product.description}</p>

          <div className="mt-6 border-t border-sand pt-6">
            <ProductPurchase product={product} />
          </div>
        </div>
      </article>

      <section className="border-t border-sand/70 bg-paper" aria-label="Product information">
        <div className="container-x grid gap-10 py-12 lg:grid-cols-3 lg:py-16">
          <div className="lg:col-span-1">
            <h2 className="font-serif text-3xl">Specifications</h2>
            <dl className="mt-5 divide-y divide-sand/70 border-y border-sand/70 text-sm">
              {specs.map((s) => (
                <div key={s.k} className="grid grid-cols-[110px_1fr] gap-3 py-3 sm:grid-cols-[130px_1fr]">
                  <dt className="font-semibold text-espresso">{s.k}</dt>
                  <dd className="min-w-0 text-muted">{s.v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-xs text-muted">Dimensions and materials are illustrative demo specifications.</p>
          </div>
          <div>
            <h2 className="font-serif text-3xl">Features</h2>
            <ul className="mt-5 space-y-3 text-sm text-charcoal/90">
              {product.features.map((f) => (
                <li key={f} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-oak" aria-hidden="true" />{f}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-serif text-3xl">Care Instructions</h2>
            <ul className="mt-5 space-y-3 text-sm text-charcoal/90">
              {product.care.map((f) => (
                <li key={f} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-oak" aria-hidden="true" />{f}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="container-x py-14 lg:py-20" aria-labelledby="related-h">
          <h2 id="related-h" className="h-display text-center text-4xl sm:text-5xl">You May Also Like</h2>
          <Reveal className="mt-10">
            <ul className="grid grid-cols-2 gap-x-3 gap-y-6 sm:gap-x-5 lg:grid-cols-4">
              {related.map((p) => (
                <li key={p.id} className="min-w-0"><ProductCard product={p} /></li>
              ))}
            </ul>
          </Reveal>
        </section>
      )}
    </>
  );
}
