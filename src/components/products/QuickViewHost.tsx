"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingBag, X } from "lucide-react";
import { maxQtyFor, useStore } from "@/components/cart/StoreProvider";
import { STOCK_LABEL, stockStatus, type Product } from "@/data/products";
import { categoryLabel } from "@/data/categories";
import { ColourSwatches } from "./ColourSwatches";
import { PriceBlock } from "./PriceBlock";
import { QuantityStepper } from "./QuantityStepper";

function QuickViewDialog({ product }: { product: Product }) {
  const { closeQuickView, addToCart, toggleWishlist, isWished } = useStore();
  const [colour, setColour] = useState(product.colours[0]);
  const [qty, setQty] = useState(1);
  const closeRef = useRef<HTMLButtonElement>(null);
  const max = maxQtyFor(product);
  const status = stockStatus(product);

  useEffect(() => {
    closeRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeQuickView();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [closeQuickView]);

  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center bg-espresso/60 sm:items-center sm:p-6" onClick={closeQuickView}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`Quick view: ${product.name}`}
        onClick={(e) => e.stopPropagation()}
        className="relative grid max-h-[92dvh] w-full max-w-4xl overflow-y-auto bg-ivory shadow-lift sm:grid-cols-2"
      >
        <button ref={closeRef} type="button" onClick={closeQuickView} aria-label="Close quick view" className="absolute right-2 top-2 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-ivory/90 text-espresso hover:bg-white">
          <X className="h-5 w-5" />
        </button>
        <div className="relative aspect-[4/3] bg-sand/40 sm:aspect-auto sm:min-h-[460px]">
          <Image src={product.images[0]} alt={`${product.name} — illustrative product photo`} fill sizes="(min-width:640px) 448px, 100vw" className="object-cover" />
        </div>
        <div className="flex flex-col p-5 sm:p-8">
          <p className="eyebrow">{categoryLabel(product.category)}</p>
          <h2 className="mt-2 pr-8 font-serif text-3xl font-medium">{product.name}</h2>
          <p className="mt-1 text-xs text-muted">Product ID: {product.id}</p>
          <div className="mt-3"><PriceBlock price={product.price} originalPrice={product.originalPrice} size="lg" /></div>
          <p className="mt-4 text-sm leading-relaxed text-muted">{product.description}</p>
          <p className={`mt-3 text-xs font-semibold ${status === "out-of-stock" ? "text-red-800" : status === "low-stock" ? "text-oak-deep" : "text-[#1f6b44]"}`}>{STOCK_LABEL[status]}</p>
          <div className="mt-4">
            <p className="mb-1 text-xs font-semibold uppercase tracking-widest">Colour: <span className="font-normal normal-case tracking-normal text-muted">{colour}</span></p>
            <ColourSwatches colours={product.colours} value={colour} onChange={setColour} />
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <QuantityStepper value={qty} max={Math.max(1, max)} onChange={(n) => setQty(Math.max(1, Math.min(n, Math.max(1, max))))} />
            <button type="button" disabled={max <= 0} onClick={() => { if (addToCart(product, colour, qty)) closeQuickView(); }} className="btn btn-primary min-w-0 flex-1">
              <ShoppingBag className="h-4 w-4" aria-hidden="true" /> {max <= 0 ? "Out of Stock" : "Add to Cart"}
            </button>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" onClick={() => toggleWishlist(product)} aria-pressed={isWished(product.id)} className="btn btn-outline btn-sm flex-1">
              <Heart className={`h-4 w-4 ${isWished(product.id) ? "fill-oak-deep text-oak-deep" : ""}`} aria-hidden="true" /> {isWished(product.id) ? "Saved" : "Wishlist"}
            </button>
            <Link href={`/product/${product.slug}`} onClick={closeQuickView} className="btn btn-outline btn-sm flex-1">
              Full Details
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export function QuickViewHost() {
  const { quickView } = useStore();
  if (!quickView) return null;
  return <QuickViewDialog key={quickView.id} product={quickView} />;
}
