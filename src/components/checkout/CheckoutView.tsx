"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AlertCircle, Check, CheckCircle2, Copy, CreditCard, Phone, ShieldAlert, Wallet } from "lucide-react";
import { useStore } from "@/components/cart/StoreProvider";
import { CartTotals } from "@/components/cart/CartView";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { getProductById, type Product } from "@/data/products";
import { formatINR } from "@/lib/format";
import { OWNER_PHONE_DISPLAY, OWNER_WA_NUMBER, TEL_HREF, WA_CHECKOUT_HELP, waLink } from "@/lib/site";
import { INDIAN_STATES, normalisePhone, validateCustomer, type CustomerErrors } from "@/lib/validation";
import { buildOrderMessage, buildWhatsAppUrl, type OrderCustomer } from "@/lib/whatsapp";
import { copyText } from "@/lib/clipboard";

type Item = { product: Product; colour: string; qty: number };
type Handoff = { message: string; url: string; items: Item[]; totals: { subtotal: number; shipping: number; total: number }; cleared: boolean };

const EMPTY: OrderCustomer = { name: "", phone: "", email: "", house: "", street: "", city: "", state: "", pin: "", instructions: "" };
const DISCLAIMER = "Your order request will be shared with FORMA LIVING through WhatsApp. Your order is not confirmed until the store reviews and accepts it.";
const FIELD_ORDER: (keyof OrderCustomer)[] = ["name", "phone", "email", "house", "street", "city", "state", "pin"];

function FieldError({ id, msg }: { id: string; msg?: string }) {
  if (!msg) return null;
  return (
    <p id={id} role="alert" className="mt-1.5 flex items-start gap-1.5 text-xs text-[#b3261e]">
      <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" /> {msg}
    </p>
  );
}

export function CheckoutView() {
  const { ready, lines, subtotal, shipping, total, clearCart, notify } = useStore();
  const [c, setC] = useState<OrderCustomer>(EMPTY);
  const [errors, setErrors] = useState<CustomerErrors>({});
  const [attempted, setAttempted] = useState(false);
  const [payment] = useState<"cod">("cod");
  const [handoff, setHandoff] = useState<Handoff | null>(null);
  const [copied, setCopied] = useState(false);
  const [confirmingClear, setConfirmingClear] = useState(false);

  const cartItems: Item[] = lines
    .map((l) => ({ product: getProductById(l.productId), colour: l.colour, qty: l.qty }))
    .filter((i): i is Item => !!i.product);

  const set = (k: keyof OrderCustomer, v: string) => {
    const next = { ...c, [k]: v };
    setC(next);
    if (attempted) setErrors(validateCustomer(next));
  };

  const place = (e: React.FormEvent) => {
    e.preventDefault();
    setAttempted(true);
    if (cartItems.length === 0) {
      notify("Your bag is empty. Add at least one item before placing an order.", "error");
      return;
    }
    const errs = validateCustomer(c);
    setErrors(errs);
    const firstBad = FIELD_ORDER.find((k) => errs[k]);
    if (firstBad) {
      document.getElementById(`co-${firstBad}`)?.focus();
      notify("Please correct the highlighted fields.", "error");
      return;
    }
    const d = normalisePhone(c.phone);
    const customer: OrderCustomer = {
      ...c,
      name: c.name.trim(),
      phone: `+91 ${d.slice(0, 5)} ${d.slice(5)}`,
      email: c.email.trim(),
      house: c.house.trim(),
      street: c.street.trim(),
      city: c.city.trim(),
      pin: c.pin.trim(),
    };
    const message = buildOrderMessage(
      customer,
      cartItems.map((i) => ({ name: i.product.name, id: i.product.id, colour: i.colour, qty: i.qty, price: i.product.price })),
      { subtotal, shipping, total },
      "Cash on Delivery (illustrative demo option)",
    );
    const url = buildWhatsAppUrl(message);
    setHandoff({ message, url, items: cartItems, totals: { subtotal, shipping, total }, cleared: false });
    // Opens in a new tab; the customer must manually press Send in WhatsApp.
    const w = window.open(url, "_blank");
    if (w) {
      try {
        w.opener = null;
      } catch {
        /* ignore cross-origin restrictions */
      }
    } else notify("Your browser blocked the new tab. Use “Open WhatsApp” below or copy the summary.", "info");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const copy = async () => {
    if (!handoff) return;
    const ok = await copyText(handoff.message);
    setCopied(ok);
    notify(ok ? "Order summary copied. Paste it into WhatsApp." : "Couldn’t copy automatically — select the text below and copy it manually.", ok ? "success" : "error");
    if (ok) window.setTimeout(() => setCopied(false), 3000);
  };

  if (!ready) {
    return (
      <div className="container-x py-12" aria-busy="true" aria-label="Loading checkout">
        <div className="grid gap-8 lg:grid-cols-[1fr_400px]"><div className="skeleton h-96" /><div className="skeleton h-72" /></div>
      </div>
    );
  }

  if (cartItems.length === 0 && !handoff) {
    return (
      <div className="container-x flex flex-col items-center py-20 text-center">
        <h2 className="font-serif text-4xl">Your bag is empty</h2>
        <p className="mt-3 max-w-md text-muted">Add at least one product to your bag before checking out.</p>
        <Link href="/shop" className="btn btn-primary mt-8">Shop Furniture</Link>
      </div>
    );
  }

  const items = handoff?.cleared ? handoff.items : cartItems;
  const totals = handoff?.cleared ? handoff.totals : { subtotal, shipping, total };

  const label = "mb-1.5 block text-xs font-semibold uppercase tracking-widest text-espresso";
  const inputProps = (k: keyof OrderCustomer) => ({
    id: `co-${k}`,
    value: c[k],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => set(k, e.target.value),
    "aria-invalid": errors[k] ? (true as const) : undefined,
    "aria-describedby": errors[k] ? `co-${k}-err` : undefined,
    className: "field",
  });

  return (
    <div className="container-x grid gap-8 py-10 lg:grid-cols-[1fr_410px] lg:gap-12 lg:py-14">
      <div className="min-w-0">
        {handoff ? (
          <section aria-labelledby="handoff-h" className="border border-sand bg-paper p-5 sm:p-8">
            <CheckCircle2 className="h-10 w-10 text-oak-deep" aria-hidden="true" />
            <h2 id="handoff-h" className="h-display mt-4 text-3xl sm:text-4xl">Your WhatsApp order message is ready.</h2>
            <p className="mt-3 leading-relaxed text-muted">
              Please send the prepared message in WhatsApp. The store must review and accept your request before your order is confirmed.
            </p>
            <p className="mt-4 flex gap-2.5 border border-sand bg-white p-3 text-sm text-espresso">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-oak-deep" aria-hidden="true" />
              <span>Opening WhatsApp does not place or confirm an order. You need to press <strong>Send</strong> in WhatsApp yourself.</span>
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <a href={handoff.url} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp sm:col-span-2">
                <WhatsAppIcon className="h-4 w-4" /> Open WhatsApp Again
              </a>
              <button type="button" onClick={copy} className="btn btn-outline">
                {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />} {copied ? "Copied" : "Copy Order Summary"}
              </button>
              <a href={TEL_HREF} className="btn btn-outline"><Phone className="h-4 w-4" aria-hidden="true" /> Call Store</a>
              <Link href="/" className="btn btn-outline">Return to Store</Link>
              <Link href="/cart" className="btn btn-outline">View Cart</Link>
            </div>

            <div className="mt-6">
              <label htmlFor="msg-preview" className="mb-1.5 block text-xs font-semibold uppercase tracking-widest text-espresso">Prepared message (to {OWNER_PHONE_DISPLAY})</label>
              <textarea id="msg-preview" readOnly value={handoff.message} rows={14} className="field font-mono !text-xs leading-relaxed" onFocus={(e) => e.currentTarget.select()} />
              <p className="mt-1.5 text-xs text-muted">Destination: wa.me/{OWNER_WA_NUMBER} · The text above is exactly what WhatsApp is pre-filled with.</p>
            </div>

            <div className="mt-6 border-t border-sand pt-5">
              {handoff.cleared ? (
                <p className="text-sm text-muted">Your bag has been cleared. If you haven’t sent the WhatsApp message yet, you can still copy it above. No order is confirmed until the store accepts your request.</p>
              ) : (
                <>
                  <p className="text-sm text-muted">Your bag is still intact. Once you have sent the message in WhatsApp, you can clear your bag — or go back to edit your details.</p>
                  <div className="mt-3 flex flex-wrap gap-3">
                    <button type="button" className="btn btn-outline btn-sm" onClick={() => setHandoff(null)}>Edit order details</button>
                    {confirmingClear ? (
                      <>
                        <button
                          type="button"
                          className="btn btn-primary btn-sm"
                          onClick={() => {
                            setHandoff({ ...handoff, cleared: true });
                            clearCart();
                            setConfirmingClear(false);
                            notify("Bag cleared. The store will review your WhatsApp request.", "info");
                          }}
                        >
                          Yes, clear my bag
                        </button>
                        <button type="button" className="btn btn-outline btn-sm" onClick={() => setConfirmingClear(false)}>Keep my bag</button>
                      </>
                    ) : (
                      <button type="button" className="btn btn-primary btn-sm" onClick={() => setConfirmingClear(true)}>I’ve sent the message — clear my bag</button>
                    )}
                  </div>
                </>
              )}
            </div>
          </section>
        ) : (
          <form onSubmit={place} noValidate aria-label="Checkout form" className="space-y-10">
            <fieldset>
              <legend className="font-serif text-3xl">Contact Information</legend>
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="co-name" className={label}>Full Name *</label>
                  <input {...inputProps("name")} type="text" autoComplete="name" required />
                  <FieldError id="co-name-err" msg={errors.name} />
                </div>
                <div>
                  <label htmlFor="co-phone" className={label}>Mobile Number *</label>
                  <input {...inputProps("phone")} type="tel" inputMode="tel" autoComplete="tel" placeholder="10-digit mobile" required />
                  <FieldError id="co-phone-err" msg={errors.phone} />
                </div>
                <div>
                  <label htmlFor="co-email" className={label}>Email Address *</label>
                  <input {...inputProps("email")} type="email" inputMode="email" autoComplete="email" required />
                  <FieldError id="co-email-err" msg={errors.email} />
                </div>
              </div>
            </fieldset>

            <fieldset>
              <legend className="font-serif text-3xl">Delivery Address</legend>
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="co-house" className={label}>House / Flat Number *</label>
                  <input {...inputProps("house")} type="text" autoComplete="address-line1" required />
                  <FieldError id="co-house-err" msg={errors.house} />
                </div>
                <div>
                  <label htmlFor="co-street" className={label}>Street / Area *</label>
                  <input {...inputProps("street")} type="text" autoComplete="address-line2" required />
                  <FieldError id="co-street-err" msg={errors.street} />
                </div>
                <div>
                  <label htmlFor="co-city" className={label}>City *</label>
                  <input {...inputProps("city")} type="text" autoComplete="address-level2" required />
                  <FieldError id="co-city-err" msg={errors.city} />
                </div>
                <div>
                  <label htmlFor="co-state" className={label}>State *</label>
                  <select {...inputProps("state")} autoComplete="address-level1" required>
                    <option value="">Select state</option>
                    {INDIAN_STATES.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                  <FieldError id="co-state-err" msg={errors.state} />
                </div>
                <div>
                  <label htmlFor="co-pin" className={label}>PIN Code *</label>
                  <input {...inputProps("pin")} type="text" inputMode="numeric" maxLength={6} autoComplete="postal-code" placeholder="6 digits" required />
                  <FieldError id="co-pin-err" msg={errors.pin} />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="co-instructions" className={label}>Delivery Instructions <span className="font-normal normal-case tracking-normal text-muted">(optional)</span></label>
                  <textarea id="co-instructions" rows={3} value={c.instructions} onChange={(e) => set("instructions", e.target.value)} className="field" placeholder="Landmark, preferred time, floor / lift access…" />
                </div>
              </div>
            </fieldset>

            <fieldset>
              <legend className="font-serif text-3xl">Payment Options</legend>
              <div className="mt-5 space-y-3">
                <label className="flex cursor-pointer items-start gap-3 border border-espresso bg-white p-4">
                  <input type="radio" name="payment" value="cod" checked={payment === "cod"} readOnly className="mt-1 h-4 w-4 accent-[#7d5836]" />
                  <span>
                    <span className="flex items-center gap-2 font-semibold text-espresso"><Wallet className="h-4 w-4" aria-hidden="true" /> Cash on Delivery</span>
                    <span className="mt-1 block text-sm text-muted">Illustrative demo option only. Payment terms are confirmed by the store.</span>
                  </span>
                </label>
                <label className="flex cursor-not-allowed items-start gap-3 border border-sand bg-sand/20 p-4 opacity-70" aria-disabled="true">
                  <input type="radio" name="payment" value="online" disabled className="mt-1 h-4 w-4" />
                  <span>
                    <span className="flex items-center gap-2 font-semibold text-espresso"><CreditCard className="h-4 w-4" aria-hidden="true" /> Online Payment</span>
                    <span className="mt-1 block text-sm text-muted">Unavailable until a real payment gateway is integrated. We never collect card, CVV, UPI PIN or banking details.</span>
                  </span>
                </label>
              </div>
            </fieldset>

            <div>
              <p className="flex gap-2.5 border border-sand bg-paper p-4 text-sm leading-relaxed text-espresso">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-oak-deep" aria-hidden="true" />
                {DISCLAIMER}
              </p>
              <button type="submit" className="btn btn-whatsapp mt-5 w-full !min-h-14 text-sm sm:w-auto sm:min-w-72">
                <WhatsAppIcon className="h-5 w-5" /> Place Order
              </button>
              <p className="mt-2 text-xs text-muted">Opens WhatsApp in a new tab with your order summary. You press Send yourself.</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a href={TEL_HREF} className="btn btn-outline btn-sm"><Phone className="h-4 w-4" aria-hidden="true" /> Call Store · {OWNER_PHONE_DISPLAY}</a>
                <a href={waLink(WA_CHECKOUT_HELP)} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm"><WhatsAppIcon className="h-4 w-4" /> Need help? WhatsApp</a>
              </div>
            </div>
          </form>
        )}
      </div>

      <aside aria-label="Order summary" className="order-first h-fit border border-sand bg-paper p-5 sm:p-7 lg:order-last lg:sticky lg:top-28">
        <h2 className="font-serif text-3xl">Order Summary</h2>
        <ul className="mt-5 divide-y divide-sand/80">
          {items.map((i) => (
            <li key={i.product.id + i.colour} className="grid grid-cols-[64px_1fr] gap-3 py-3.5">
              <div className="relative aspect-square overflow-hidden bg-sand/40">
                <Image src={i.product.images[0]} alt="" fill sizes="64px" className="object-cover" />
              </div>
              <div className="min-w-0 text-sm">
                <p className="font-semibold text-espresso">{i.product.name}</p>
                <p className="text-xs text-muted">ID: {i.product.id} · {i.colour}</p>
                <p className="mt-1 flex justify-between gap-2 text-xs text-muted">
                  <span>{i.qty} × {formatINR(i.product.price)}</span>
                  <span className="font-semibold text-espresso">{formatINR(i.qty * i.product.price)}</span>
                </p>
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-4 border-t border-sand pt-4"><CartTotals {...totals} /></div>
        {!handoff && <Link href="/cart" className="mt-4 inline-block text-xs font-semibold uppercase tracking-widest text-oak-deep underline underline-offset-4">Edit bag</Link>}
        <p className="mt-4 text-xs leading-relaxed text-muted">Shipping is an illustrative estimate. Prices and stock are demo data; the store confirms final details.</p>
      </aside>
    </div>
  );
}
