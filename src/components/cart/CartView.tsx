"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingBag, Trash2, Truck } from "lucide-react";
import { maxQtyFor, useStore } from "./StoreProvider";
import { getProductById } from "@/data/products";
import { formatINR } from "@/lib/format";
import { SHIPPING, WA_CHECKOUT_HELP, waLink } from "@/lib/site";
import { QuantityStepper } from "@/components/products/QuantityStepper";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export function CartTotals({ subtotal, shipping, total }: { subtotal: number; shipping: number; total: number }) {
  return (
    <dl className="space-y-3 text-sm">
      <div className="flex justify-between"><dt className="text-muted">Subtotal</dt><dd className="font-semibold">{formatINR(subtotal)}</dd></div>
      <div className="flex justify-between">
        <dt className="text-muted">Shipping estimate <span className="text-xs">(illustrative)</span></dt>
        <dd className="font-semibold">{shipping === 0 ? "Free" : formatINR(shipping)}</dd>
      </div>
      <div className="flex justify-between border-t border-sand pt-3 text-base">
        <dt className="font-semibold text-espresso">Total</dt>
        <dd className="font-serif text-2xl font-semibold text-espresso">{formatINR(total)}</dd>
      </div>
    </dl>
  );
}

export function CartView() {
  const { ready, lines, removeLine, setQty, setColour, subtotal, shipping, total, cartCount, clearCart } = useStore();

  if (!ready) {
    return (
      <div className="container-x py-12" aria-busy="true" aria-label="Loading your bag">
        <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
          <div className="space-y-4">{[0, 1].map((i) => <div key={i} className="skeleton h-36" />)}</div>
          <div className="skeleton h-64" />
        </div>
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="container-x flex flex-col items-center py-20 text-center">
        <ShoppingBag className="h-14 w-14 text-oak" aria-hidden="true" />
        <h2 className="mt-6 font-serif text-4xl">Your bag is empty</h2>
        <p className="mt-3 max-w-md text-muted">Looks like you haven’t added anything yet. Explore the collection and find a piece you love.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/shop" className="btn btn-primary">Shop Furniture</Link>
          <Link href="/wishlist" className="btn btn-outline">View Wishlist</Link>
        </div>
      </div>
    );
  }

  const toFree = Math.max(0, SHIPPING.freeAbove - subtotal);

  return (
    <div className="container-x grid gap-8 py-10 lg:grid-cols-[1fr_390px] lg:gap-12 lg:py-14">
      <section aria-label="Items in your bag">
        <div className="mb-4 flex items-center justify-between">
          <p className="text-sm text-muted">{cartCount} {cartCount === 1 ? "item" : "items"}</p>
          <button type="button" onClick={clearCart} className="text-xs font-semibold uppercase tracking-widest text-oak-deep underline underline-offset-4">Clear bag</button>
        </div>
        <ul className="divide-y divide-sand border-y border-sand">
          {lines.map((l) => {
            const p = getProductById(l.productId);
            if (!p) return null;
            const max = maxQtyFor(p);
            return (
              <li key={l.productId + l.colour} className="grid grid-cols-[88px_1fr] gap-4 py-5 sm:grid-cols-[130px_1fr] sm:gap-6">
                <Link href={`/product/${p.slug}`} className="relative aspect-square overflow-hidden bg-sand/40 sm:aspect-[4/5]">
                  <Image src={p.images[0]} alt={`${p.name} — illustrative product photo`} fill sizes="130px" className="object-cover" />
                </Link>
                <div className="flex min-w-0 flex-col">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="font-serif text-xl font-semibold leading-tight"><Link href={`/product/${p.slug}`} className="hover:text-oak-deep">{p.name}</Link></h3>
                      <p className="mt-1 text-xs text-muted">ID: {p.id}</p>
                    </div>
                    <p className="shrink-0 font-semibold">{formatINR(p.price * l.qty)}</p>
                  </div>
                  <p className="mt-1 text-xs text-muted">{formatINR(p.price)} each</p>
                  <div className="mt-3 flex flex-wrap items-end gap-x-5 gap-y-3">
                    <div>
                      <label htmlFor={`colour-${p.id}-${l.colour}`} className="mb-1 block text-[0.68rem] font-semibold uppercase tracking-widest text-muted">Colour</label>
                      <select id={`colour-${p.id}-${l.colour}`} value={l.colour} onChange={(e) => setColour(p.id, l.colour, e.target.value)} className="field !min-h-10 !w-auto !py-1.5">
                        {p.colours.map((c) => <option key={c} value={c}>{c}</option>)}
                      </select>
                    </div>
                    <div>
                      <span className="mb-1 block text-[0.68rem] font-semibold uppercase tracking-widest text-muted">Qty</span>
                      <QuantityStepper value={l.qty} max={max} onChange={(n) => setQty(p.id, l.colour, n)} compact label={`Quantity for ${p.name}`} />
                    </div>
                    <button type="button" onClick={() => removeLine(p.id, l.colour)} className="ml-auto inline-flex min-h-10 items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-muted hover:text-red-800" aria-label={`Remove ${p.name} from bag`}>
                      <Trash2 className="h-4 w-4" aria-hidden="true" /> Remove
                    </button>
                  </div>
                  {l.qty >= max && <p className="mt-2 text-xs text-oak-deep">Maximum available quantity (demo stock: {p.stock}).</p>}
                </div>
              </li>
            );
          })}
        </ul>
        <Link href="/shop" className="mt-6 inline-block text-xs font-semibold uppercase tracking-widest text-oak-deep underline underline-offset-4">← Continue shopping</Link>
      </section>

      <aside aria-label="Order summary" className="h-fit border border-sand bg-paper p-5 sm:p-7 lg:sticky lg:top-28">
        <h2 className="font-serif text-3xl">Order Summary</h2>
        <div className="mt-5"><CartTotals subtotal={subtotal} shipping={shipping} total={total} /></div>
        <div className="mt-4 flex gap-2.5 bg-sand/40 p-3 text-xs text-espresso">
          <Truck className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <p>{toFree > 0 ? `Add ${formatINR(toFree)} more to see free delivery (illustrative estimate).` : "Free delivery shown for this demo order (illustrative estimate)."}</p>
        </div>
        <Link href="/checkout" className="btn btn-primary mt-5 w-full">Proceed to Checkout</Link>
        <a href={waLink(WA_CHECKOUT_HELP)} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp mt-3 w-full">
          <WhatsAppIcon className="h-4 w-4" /> Ask the store on WhatsApp
        </a>
        <p className="mt-4 text-xs leading-relaxed text-muted">Prices, stock and shipping are illustrative demo data. Orders are requested through WhatsApp and are not confirmed until the store accepts them.</p>
      </aside>
    </div>
  );
}
