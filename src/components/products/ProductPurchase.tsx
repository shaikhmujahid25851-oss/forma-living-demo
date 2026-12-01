"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Heart, ShoppingBag, Truck } from "lucide-react";
import { maxQtyFor, useStore } from "@/components/cart/StoreProvider";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { STOCK_LABEL, stockStatus, type Product } from "@/data/products";
import { waLink, waProductEnquiry } from "@/lib/site";
import { ColourSwatches } from "./ColourSwatches";
import { QuantityStepper } from "./QuantityStepper";

export function ProductPurchase({ product }: { product: Product }) {
  const router = useRouter();
  const { addToCart, toggleWishlist, isWished, ready } = useStore();
  const [colour, setColour] = useState(product.colours[0]);
  const [qty, setQty] = useState(1);
  const max = maxQtyFor(product);
  const status = stockStatus(product);
  const wished = ready && isWished(product.id);

  return (
    <div>
      <p
        className={`inline-flex items-center gap-2 text-xs font-semibold ${status === "out-of-stock" ? "text-red-800" : status === "low-stock" ? "text-oak-deep" : "text-[#1f6b44]"}`}
      >
        <span className={`h-2 w-2 rounded-full ${status === "out-of-stock" ? "bg-red-700" : status === "low-stock" ? "bg-oak" : "bg-[#1f6b44]"}`} aria-hidden="true" />
        {STOCK_LABEL[status]}
        {status === "low-stock" && ` — only ${product.stock} left`}
      </p>

      <div className="mt-5">
        <p className="text-xs font-semibold uppercase tracking-widest">
          Colour: <span className="font-normal normal-case tracking-normal text-muted">{colour}</span>
        </p>
        <div className="mt-1">
          <ColourSwatches colours={product.colours} value={colour} onChange={setColour} label="Select colour" />
        </div>
      </div>

      <div className="mt-5">
        <p className="mb-2 text-xs font-semibold uppercase tracking-widest">Quantity</p>
        <div className="flex items-center gap-3">
          <QuantityStepper value={qty} max={Math.max(1, max)} onChange={(n) => setQty(Math.max(1, Math.min(n, Math.max(1, max))))} />
          {max > 0 && <span className="text-xs text-muted">Max {max} per order (demo stock)</span>}
        </div>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <button type="button" disabled={max <= 0} onClick={() => addToCart(product, colour, qty)} className="btn btn-primary">
          <ShoppingBag className="h-4 w-4" aria-hidden="true" /> {max <= 0 ? "Out of Stock" : "Add to Cart"}
        </button>
        <button
          type="button"
          disabled={max <= 0}
          onClick={() => {
            if (addToCart(product, colour, qty, { silent: true })) router.push("/checkout");
          }}
          className="btn btn-outline"
        >
          Buy Now
        </button>
        <button type="button" onClick={() => toggleWishlist(product)} aria-pressed={wished} className="btn btn-outline">
          <Heart className={`h-4 w-4 ${wished ? "fill-oak-deep text-oak-deep" : ""}`} aria-hidden="true" /> {wished ? "Saved to Wishlist" : "Add to Wishlist"}
        </button>
        <a href={waLink(waProductEnquiry(product.name, product.id))} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
          <WhatsAppIcon className="h-4 w-4" /> Enquire on WhatsApp
        </a>
      </div>

      <div className="mt-6 flex gap-3 border border-sand bg-paper p-4 text-sm">
        <Truck className="mt-0.5 h-5 w-5 shrink-0 text-oak-deep" aria-hidden="true" />
        <div>
          <p className="font-semibold text-espresso">Delivery information</p>
          <p className="mt-1 text-muted">
            Delivery estimate placeholder — real timelines and charges will be confirmed by the store when it reviews your order request.{" "}
            <Link href="/shipping" className="text-oak-deep underline underline-offset-4">Shipping policy</Link> ·{" "}
            <Link href="/returns" className="text-oak-deep underline underline-offset-4">Return policy</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
