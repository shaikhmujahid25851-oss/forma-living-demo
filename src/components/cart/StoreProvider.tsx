"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { getProductById, type Product } from "@/data/products";
import { MAX_QTY_PER_LINE, SHIPPING } from "@/lib/site";

export type CartLine = { productId: string; colour: string; qty: number };
export type Toast = { id: number; message: string; tone: "success" | "info" | "error"; action?: { label: string; href: string } };

const CART_KEY = "forma-living-cart-v1";
const WISH_KEY = "forma-living-wishlist-v1";

type Ctx = {
  ready: boolean;
  lines: CartLine[];
  cartCount: number;
  subtotal: number;
  shipping: number;
  total: number;
  wishlist: string[];
  addToCart: (p: Product, colour: string, qty?: number, opts?: { silent?: boolean }) => boolean;
  removeLine: (productId: string, colour: string) => void;
  setQty: (productId: string, colour: string, qty: number) => void;
  setColour: (productId: string, from: string, to: string) => void;
  clearCart: () => void;
  toggleWishlist: (p: Product) => void;
  isWished: (id: string) => boolean;
  clearWishlist: () => void;
  toasts: Toast[];
  notify: (message: string, tone?: Toast["tone"], action?: Toast["action"]) => void;
  dismissToast: (id: number) => void;
  quickView: Product | null;
  openQuickView: (p: Product) => void;
  closeQuickView: () => void;
};

const StoreContext = createContext<Ctx | null>(null);

export const maxQtyFor = (p: Product) => Math.max(0, Math.min(p.stock, MAX_QTY_PER_LINE));

export function calcShipping(subtotal: number): number {
  if (subtotal <= 0) return 0;
  return subtotal >= SHIPPING.freeAbove ? 0 : SHIPPING.flat;
}

function sanitiseLines(raw: unknown): CartLine[] {
  if (!Array.isArray(raw)) return [];
  const out: CartLine[] = [];
  for (const l of raw) {
    if (!l || typeof l !== "object") continue;
    const { productId, colour, qty } = l as CartLine;
    const p = typeof productId === "string" ? getProductById(productId) : undefined;
    if (!p || p.stock <= 0) continue;
    const c = p.colours.includes(colour) ? colour : p.colours[0];
    const q = Math.max(1, Math.min(Number(qty) || 1, maxQtyFor(p)));
    const existing = out.find((x) => x.productId === p.id && x.colour === c);
    if (existing) existing.qty = Math.min(existing.qty + q, maxQtyFor(p));
    else out.push({ productId: p.id, colour: c, qty: q });
  }
  return out;
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [lines, setLines] = useState<CartLine[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [quickView, setQuickView] = useState<Product | null>(null);
  const toastId = useRef(0);

  // Load persisted state after mount (avoids hydration mismatch)
  useEffect(() => {
    try {
      const c = localStorage.getItem(CART_KEY);
      if (c) setLines(sanitiseLines(JSON.parse(c)));
      const w = localStorage.getItem(WISH_KEY);
      if (w) {
        const ids = JSON.parse(w);
        if (Array.isArray(ids)) setWishlist(ids.filter((i: unknown): i is string => typeof i === "string" && !!getProductById(i)));
      }
    } catch {
      /* ignore corrupt storage */
    }
    setReady(true);
    const onStorage = (e: StorageEvent) => {
      try {
        if (e.key === CART_KEY) setLines(e.newValue ? sanitiseLines(JSON.parse(e.newValue)) : []);
        if (e.key === WISH_KEY) setWishlist(e.newValue ? JSON.parse(e.newValue) : []);
      } catch {
        /* ignore */
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(lines));
    } catch {
      /* storage may be unavailable */
    }
  }, [lines, ready]);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(WISH_KEY, JSON.stringify(wishlist));
    } catch {
      /* storage may be unavailable */
    }
  }, [wishlist, ready]);

  const dismissToast = useCallback((id: number) => setToasts((t) => t.filter((x) => x.id !== id)), []);

  const notify = useCallback(
    (message: string, tone: Toast["tone"] = "success", action?: Toast["action"]) => {
      const id = ++toastId.current;
      setToasts((t) => [...t.slice(-2), { id, message, tone, action }]);
      window.setTimeout(() => dismissToast(id), 4200);
    },
    [dismissToast],
  );

  const addToCart: Ctx["addToCart"] = useCallback(
    (p, colour, qty = 1, opts) => {
      const max = maxQtyFor(p);
      if (max <= 0) {
        notify(`${p.name} is out of stock (demo).`, "error");
        return false;
      }
      const chosen = p.colours.includes(colour) ? colour : p.colours[0];
      const current = lines.find((l) => l.productId === p.id && l.colour === chosen);
      const capped = (current?.qty ?? 0) + qty > max;
      setLines((prev) => {
        const idx = prev.findIndex((l) => l.productId === p.id && l.colour === chosen);
        if (idx >= 0) {
          const next = [...prev];
          next[idx] = { ...next[idx], qty: Math.min(next[idx].qty + qty, max) };
          return next;
        }
        return [...prev, { productId: p.id, colour: chosen, qty: Math.min(qty, max) }];
      });
      if (!opts?.silent) {
        notify(
          capped ? `Quantity limited to ${max} for ${p.name} (demo stock).` : `${p.name} (${chosen}) added to your bag.`,
          capped ? "info" : "success",
          { label: "View Bag", href: "/cart" },
        );
      }
      return true;
    },
    [notify, lines],
  );

  const removeLine = useCallback((productId: string, colour: string) => {
    setLines((prev) => prev.filter((l) => !(l.productId === productId && l.colour === colour)));
  }, []);

  const setQty = useCallback(
    (productId: string, colour: string, qty: number) => {
      const p = getProductById(productId);
      if (!p) return;
      const max = maxQtyFor(p);
      if (qty > max) notify(`Only ${max} available for ${p.name} (demo stock).`, "info");
      setLines((prev) =>
        prev.map((l) =>
          l.productId === productId && l.colour === colour ? { ...l, qty: Math.max(1, Math.min(qty, max)) } : l,
        ),
      );
    },
    [notify],
  );

  const setColour = useCallback((productId: string, from: string, to: string) => {
    const p = getProductById(productId);
    if (!p || from === to) return;
    setLines((prev) => {
      const cur = prev.find((l) => l.productId === productId && l.colour === from);
      if (!cur) return prev;
      const other = prev.find((l) => l.productId === productId && l.colour === to);
      if (other) {
        const merged = Math.min(other.qty + cur.qty, maxQtyFor(p));
        return prev
          .filter((l) => !(l.productId === productId && l.colour === from))
          .map((l) => (l.productId === productId && l.colour === to ? { ...l, qty: merged } : l));
      }
      return prev.map((l) => (l.productId === productId && l.colour === from ? { ...l, colour: to } : l));
    });
  }, []);

  const clearCart = useCallback(() => setLines([]), []);

  const toggleWishlist = useCallback(
    (p: Product) => {
      const has = wishlist.includes(p.id);
      setWishlist((prev) => (prev.includes(p.id) ? prev.filter((i) => i !== p.id) : [...prev, p.id]));
      if (has) notify(`${p.name} removed from your wishlist.`, "info");
      else notify(`${p.name} saved to your wishlist.`, "success", { label: "View Wishlist", href: "/wishlist" });
    },
    [wishlist, notify],
  );

  const isWished = useCallback((id: string) => wishlist.includes(id), [wishlist]);
  const clearWishlist = useCallback(() => setWishlist([]), []);
  const openQuickView = useCallback((p: Product) => setQuickView(p), []);
  const closeQuickView = useCallback(() => setQuickView(null), []);

  const value = useMemo<Ctx>(() => {
    const subtotal = lines.reduce((s, l) => s + (getProductById(l.productId)?.price ?? 0) * l.qty, 0);
    const shipping = calcShipping(subtotal);
    return {
      ready,
      lines,
      cartCount: lines.reduce((s, l) => s + l.qty, 0),
      subtotal,
      shipping,
      total: subtotal + shipping,
      wishlist,
      addToCart,
      removeLine,
      setQty,
      setColour,
      clearCart,
      toggleWishlist,
      isWished,
      clearWishlist,
      toasts,
      notify,
      dismissToast,
      quickView,
      openQuickView,
      closeQuickView,
    };
  }, [
    ready, lines, wishlist, addToCart, removeLine, setQty, setColour, clearCart, toggleWishlist, isWished,
    clearWishlist, toasts, notify, dismissToast, quickView, openQuickView, closeQuickView,
  ]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): Ctx {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}
