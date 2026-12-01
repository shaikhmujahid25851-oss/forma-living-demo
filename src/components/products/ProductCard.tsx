"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Eye, Heart, ShoppingBag } from "lucide-react";
import { categoryLabel } from "@/data/categories";
import { stockStatus, type Product } from "@/data/products";
import { discountPercent } from "@/lib/format";
import { useStore } from "@/components/cart/StoreProvider";
import { ColourSwatches } from "./ColourSwatches";
import { PriceBlock } from "./PriceBlock";

export function ProductCard({
  product,
  view = "grid",
  priority = false,
}: {
  product: Product;
  view?: "grid" | "list";
  priority?: boolean;
}) {
  const { addToCart, toggleWishlist, isWished, openQuickView, ready } = useStore();
  const [colour, setColour] = useState(product.colours[0]);
  const wished = ready && isWished(product.id);
  const status = stockStatus(product);
  const out = status === "out-of-stock";
  const pct = discountPercent(product.price, product.originalPrice);
  const list = view === "list";

  return (
    <article
      className={`group flex h-full bg-paper transition-shadow duration-300 hover:shadow-soft ${list ? "flex-col sm:flex-row" : "flex-col"}`}
    >
      <div className={`relative overflow-hidden bg-sand/40 ${list ? "aspect-[4/3] sm:aspect-auto sm:w-64 sm:shrink-0 lg:w-72" : "aspect-[4/5]"}`}>
        <Link href={`/product/${product.slug}`} className="absolute inset-0" aria-label={`View details for ${product.name}`} tabIndex={-1}>
          <Image
            src={product.images[0]}
            alt={`${product.name} — illustrative product photo`}
            fill
            sizes={list ? "(min-width:640px) 288px, 100vw" : "(min-width:1280px) 25vw, (min-width:1024px) 33vw, 50vw"}
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            priority={priority}
          />
          {product.images[1] && (
            <Image
              src={product.images[1]}
              alt=""
              fill
              sizes="(min-width:1280px) 25vw, (min-width:1024px) 33vw, 50vw"
              className="object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100 max-sm:hidden"
              aria-hidden="true"
            />
          )}
        </Link>
        <div className="pointer-events-none absolute left-2 top-2 flex flex-col items-start gap-1.5 sm:left-3 sm:top-3">
          {pct > 0 && <span className="bg-espresso px-2 py-1 text-[0.62rem] font-semibold uppercase tracking-wider text-white">{pct}% off</span>}
          {product.newArrival && <span className="bg-ivory px-2 py-1 text-[0.62rem] font-semibold uppercase tracking-wider text-espresso">New</span>}
          {out && <span className="bg-charcoal px-2 py-1 text-[0.62rem] font-semibold uppercase tracking-wider text-white">Sold out</span>}
        </div>
        <button
          type="button"
          onClick={() => toggleWishlist(product)}
          aria-pressed={wished}
          aria-label={wished ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          className="absolute right-1.5 top-1.5 flex h-10 w-10 items-center justify-center rounded-full bg-ivory/90 text-espresso shadow-sm transition-colors hover:bg-white sm:right-2.5 sm:top-2.5"
        >
          <Heart className={`h-[18px] w-[18px] ${wished ? "fill-oak-deep text-oak-deep" : ""}`} />
        </button>
        <button
          type="button"
          onClick={() => openQuickView(product)}
          aria-label={`Quick view ${product.name}`}
          className="absolute bottom-2 right-2 flex h-10 items-center gap-2 bg-ivory/95 px-3 text-[0.68rem] font-semibold uppercase tracking-widest text-espresso transition-all hover:bg-white sm:bottom-3 sm:left-3 sm:right-3 sm:translate-y-2 sm:justify-center sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100 sm:focus-visible:translate-y-0 sm:focus-visible:opacity-100"
        >
          <Eye className="h-4 w-4" aria-hidden="true" />
          <span className="max-sm:sr-only">Quick View</span>
        </button>
      </div>

      <div className={`flex flex-1 flex-col p-3 sm:p-4 ${list ? "sm:justify-center sm:p-6" : ""}`}>
        <p className="text-[0.65rem] font-medium uppercase tracking-[0.18em] text-muted">{categoryLabel(product.category)}</p>
        <h3 className="mt-1 font-serif text-[1.08rem] font-semibold leading-snug sm:text-xl">
          <Link href={`/product/${product.slug}`} className="hover:text-oak-deep">
            {product.name}
          </Link>
        </h3>
        {list && <p className="mt-2 hidden max-w-xl text-sm leading-relaxed text-muted sm:block">{product.description}</p>}
        <div className="mt-2">
          <PriceBlock price={product.price} originalPrice={product.originalPrice} />
        </div>
        <div className="mt-2.5">
          <ColourSwatches colours={product.colours} value={colour} onChange={setColour} size="sm" label={`Colour for ${product.name}`} />
          <p className="mt-1 text-[0.7rem] text-muted">{colour}</p>
        </div>
        <div className={`mt-auto flex flex-col gap-2 pt-3 ${list ? "sm:flex-row sm:items-center" : ""}`}>
          <button
            type="button"
            disabled={out}
            onClick={() => addToCart(product, colour)}
            className="btn btn-primary btn-sm w-full gap-1.5 !px-2 sm:w-auto sm:flex-1 sm:!px-4"
          >
            <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
            {out ? "Sold out" : "Add to Cart"}
          </button>
          <Link href={`/product/${product.slug}`} className="btn btn-outline btn-sm w-full !px-2 sm:w-auto sm:!px-4">
            View Details
          </Link>
        </div>
      </div>
    </article>
  );
}
