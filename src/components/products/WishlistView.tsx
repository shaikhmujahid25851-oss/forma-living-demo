"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { useStore } from "@/components/cart/StoreProvider";
import { getProductById, type Product } from "@/data/products";
import { ProductCard } from "./ProductCard";

export function WishlistView() {
  const { ready, wishlist, clearWishlist, addToCart, notify } = useStore();
  const items = wishlist.map(getProductById).filter((p): p is Product => !!p);

  if (!ready) {
    return (
      <div className="container-x py-12" aria-busy="true" aria-label="Loading wishlist">
        <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">{[0, 1, 2, 3].map((i) => <div key={i} className="skeleton aspect-[3/4]" />)}</div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="container-x flex flex-col items-center py-20 text-center">
        <Heart className="h-14 w-14 text-oak" aria-hidden="true" />
        <h2 className="mt-6 font-serif text-4xl">Your wishlist is empty</h2>
        <p className="mt-3 max-w-md text-muted">Tap the heart on any product to save it here for later. Your wishlist is stored in this browser.</p>
        <Link href="/shop" className="btn btn-primary mt-8">Discover Furniture</Link>
      </div>
    );
  }

  const addAll = () => {
    let added = 0;
    items.forEach((p) => {
      if (p.stock > 0 && addToCart(p, p.colours[0], 1, { silent: true })) added++;
    });
    notify(added ? `${added} wishlist ${added === 1 ? "item" : "items"} added to your bag.` : "No in-stock items to add.", added ? "success" : "info", added ? { label: "View Bag", href: "/cart" } : undefined);
  };

  return (
    <div className="container-x py-10 lg:py-14">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted">{items.length} saved {items.length === 1 ? "item" : "items"}</p>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={addAll} className="btn btn-primary btn-sm">Add all to bag</button>
          <button type="button" onClick={clearWishlist} className="btn btn-outline btn-sm">Clear wishlist</button>
        </div>
      </div>
      <ul className="grid grid-cols-2 gap-x-3 gap-y-6 sm:gap-x-5 sm:gap-y-8 lg:grid-cols-4">
        {items.map((p) => <li key={p.id} className="min-w-0"><ProductCard product={p} /></li>)}
      </ul>
    </div>
  );
}
