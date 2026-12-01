"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ChevronDown, Heart, Menu, Phone, Search, ShoppingBag, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { useStore } from "@/components/cart/StoreProvider";
import { NAV, OWNER_PHONE_DISPLAY, TEL_HREF, WA_GENERAL, waLink } from "@/lib/site";
import { PRODUCTS } from "@/data/products";
import { matchesQuery } from "@/lib/catalog";
import { formatINR } from "@/lib/format";
import { categoryLabel } from "@/data/categories";

const SHOP_PATHS = ["/shop", "/new-arrivals", "/product", "/collections", "/office", "/outdoor", "/home-decor"];

function isActive(pathname: string, item: { href: string; label: string }) {
  if (item.href === "/") return pathname === "/";
  if (item.label === "Shop") return SHOP_PATHS.some((p) => pathname === p || pathname.startsWith(p + "/"));
  return pathname === item.href || pathname.startsWith(item.href + "/");
}

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { cartCount, wishlist, ready } = useStore();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  // Close overlays on navigation
  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen || searchOpen ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen, searchOpen]);

  useEffect(() => {
    if (searchOpen) inputRef.current?.focus();
  }, [searchOpen]);

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    setSearchOpen(false);
    setMenuOpen(false);
    router.push(q ? `/shop?q=${encodeURIComponent(q)}` : "/shop");
  };

  const suggestions = query.trim().length >= 2 ? PRODUCTS.filter((p) => matchesQuery(p, query)).slice(0, 6) : [];
  const wishCount = ready ? wishlist.length : 0;
  const bagCount = ready ? cartCount : 0;

  const iconBtn =
    "relative inline-flex h-9 w-9 items-center justify-center text-espresso transition-colors hover:text-oak-deep min-[400px]:h-10 min-[400px]:w-10";

  return (
    <header className="sticky top-0 z-50 border-b border-sand/70 bg-ivory/95 backdrop-blur">
      <a
        href="#main"
        className="sr-only-focusable absolute left-2 top-2 z-[100] bg-espresso px-3 py-2 text-sm text-white"
      >
        Skip to content
      </a>
      <div className="container-x flex h-16 items-center justify-between gap-2 xl:h-20">
        <div className="flex items-center gap-1 xl:hidden">
          <button type="button" className={`${iconBtn} -ml-2`} aria-label="Open menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(true)}>
            <Menu className="h-5 w-5" />
          </button>
        </div>

        <div className="scale-[0.82] origin-left min-[400px]:scale-100 xl:scale-100">
          <Logo />
        </div>

        <nav aria-label="Primary" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {NAV.map((item) => {
              const active = isActive(pathname, item);
              const children = "children" in item ? item.children : undefined;
              return (
                <li key={item.label} className="group relative">
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative inline-flex items-center gap-1 px-3 py-6 text-[0.74rem] font-semibold uppercase tracking-[0.16em] transition-colors hover:text-oak-deep ${active ? "text-oak-deep" : "text-espresso"}`}
                  >
                    {item.label}
                    {children && <ChevronDown className="h-3 w-3 transition-transform group-hover:rotate-180 group-focus-within:rotate-180" aria-hidden="true" />}
                    <span className={`absolute inset-x-3 bottom-4 h-px bg-oak-deep transition-transform duration-300 origin-left ${active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`} />
                  </Link>
                  {children && (
                    <div className="invisible absolute left-0 top-full z-50 w-56 translate-y-1 opacity-0 transition-all duration-200 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                      <ul className="border border-sand bg-paper py-2 shadow-lift">
                        {children.map((c) => (
                          <li key={c.href + c.label}>
                            <Link href={c.href} className="block px-5 py-2.5 text-sm text-charcoal transition-colors hover:bg-sand/40 hover:text-oak-deep">
                              {c.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center">
          <button type="button" className={iconBtn} aria-label="Search products" onClick={() => setSearchOpen(true)}>
            <Search className="h-5 w-5" />
          </button>
          <a
            href={waLink(WA_GENERAL)}
            target="_blank"
            rel="noopener noreferrer"
            className={`${iconBtn} hidden sm:inline-flex`}
            aria-label="Chat with the store on WhatsApp (opens in a new tab)"
          >
            <WhatsAppIcon className="h-5 w-5" />
          </a>
          <Link href="/wishlist" className={iconBtn} aria-label={`Wishlist, ${wishCount} items`}>
            <Heart className="h-5 w-5" />
            {wishCount > 0 && (
              <span className="absolute right-0 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-oak-deep px-1 text-[0.62rem] font-bold text-white">
                {wishCount}
              </span>
            )}
          </Link>
          <Link href="/cart" className={`${iconBtn} -mr-2`} aria-label={`Shopping bag, ${bagCount} items`}>
            <ShoppingBag className="h-5 w-5" />
            {bagCount > 0 && (
              <span className="absolute right-0 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-espresso px-1 text-[0.62rem] font-bold text-white">
                {bagCount}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* Search overlay */}
      {searchOpen && (
        <div className="fixed inset-0 z-[70] bg-espresso/60" onClick={() => setSearchOpen(false)}>
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Search products"
            className="max-h-[90dvh] overflow-y-auto bg-ivory shadow-lift"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="container-x py-6">
              <form onSubmit={submitSearch} className="flex items-center gap-3 border-b-2 border-espresso pb-3" role="search">
                <Search className="h-5 w-5 shrink-0 text-espresso" aria-hidden="true" />
                <label htmlFor="site-search" className="sr-only">
                  Search products, categories and keywords
                </label>
                <input
                  id="site-search"
                  ref={inputRef}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search sofas, dining tables, lamps…"
                  className="min-w-0 flex-1 bg-transparent font-serif text-xl text-espresso placeholder:text-olive focus:outline-none sm:text-2xl"
                  autoComplete="off"
                />
                <button type="submit" className="btn btn-primary btn-sm">Search</button>
                <button type="button" onClick={() => setSearchOpen(false)} aria-label="Close search" className="p-2 text-espresso">
                  <X className="h-5 w-5" />
                </button>
              </form>
              {suggestions.length > 0 ? (
                <ul className="mt-4 divide-y divide-sand/70">
                  {suggestions.map((p) => (
                    <li key={p.id}>
                      <Link href={`/product/${p.slug}`} className="flex items-center justify-between gap-4 py-3 hover:text-oak-deep">
                        <span className="min-w-0">
                          <span className="block truncate font-medium">{p.name}</span>
                          <span className="block text-xs text-muted">{categoryLabel(p.category)} · {p.id}</span>
                        </span>
                        <span className="shrink-0 text-sm font-semibold">{formatINR(p.price)}</span>
                      </Link>
                    </li>
                  ))}
                  <li className="pt-3">
                    <button type="button" onClick={submitSearch} className="text-xs font-semibold uppercase tracking-widest text-oak-deep underline underline-offset-4">
                      See all results for “{query.trim()}”
                    </button>
                  </li>
                </ul>
              ) : query.trim().length >= 2 ? (
                <p className="mt-5 text-sm text-muted">No quick matches. Press Search to browse the full catalogue.</p>
              ) : (
                <div className="mt-5">
                  <p className="eyebrow">Popular searches</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {["Sofa", "Dining table", "Armchair", "Desk", "Lamp", "Rug", "Outdoor"].map((s) => (
                      <Link key={s} href={`/shop?q=${encodeURIComponent(s)}`} className="border border-sand bg-paper px-4 py-2 text-sm hover:border-oak-deep hover:text-oak-deep">
                        {s}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Mobile menu */}
      <div className={`fixed inset-0 z-[70] xl:hidden ${menuOpen ? "" : "pointer-events-none"}`} aria-hidden={!menuOpen}>
        <div className={`absolute inset-0 bg-espresso/60 transition-opacity duration-300 ${menuOpen ? "opacity-100" : "opacity-0"}`} onClick={() => setMenuOpen(false)} />
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className={`absolute inset-y-0 left-0 flex w-[min(88vw,380px)] flex-col bg-ivory shadow-lift transition-transform duration-300 ${menuOpen ? "translate-x-0" : "-translate-x-full"}`}
        >
          <div className="flex h-16 shrink-0 items-center justify-between border-b border-sand px-5">
            <Logo />
            <button type="button" onClick={() => setMenuOpen(false)} aria-label="Close menu" className="-mr-2 p-2 text-espresso" tabIndex={menuOpen ? 0 : -1}>
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto px-5 py-5">
            <form onSubmit={submitSearch} role="search" className="flex">
              <label htmlFor="m-search" className="sr-only">Search products</label>
              <input id="m-search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search furniture…" className="field min-w-0 flex-1" tabIndex={menuOpen ? 0 : -1} />
              <button type="submit" className="btn btn-primary px-4" aria-label="Search" tabIndex={menuOpen ? 0 : -1}>
                <Search className="h-4 w-4" />
              </button>
            </form>
            <nav aria-label="Mobile" className="mt-4">
              <ul className="divide-y divide-sand/70">
                {NAV.map((item) => {
                  const active = isActive(pathname, item);
                  const children = "children" in item ? item.children : undefined;
                  return (
                    <li key={item.label}>
                      {children ? (
                        <details className="group">
                          <summary className={`flex min-h-12 cursor-pointer list-none items-center justify-between text-sm font-semibold uppercase tracking-[0.14em] ${active ? "text-oak-deep" : "text-espresso"}`}>
                            {item.label}
                            <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" aria-hidden="true" />
                          </summary>
                          <ul className="mb-3 ml-1 border-l border-sand pl-4">
                            {children.map((c) => (
                              <li key={c.href + c.label}>
                                <Link href={c.href} className="block py-2.5 text-[0.95rem] text-charcoal hover:text-oak-deep" tabIndex={menuOpen ? 0 : -1}>
                                  {c.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </details>
                      ) : (
                        <Link
                          href={item.href}
                          aria-current={active ? "page" : undefined}
                          className={`flex min-h-12 items-center text-sm font-semibold uppercase tracking-[0.14em] ${active ? "text-oak-deep" : "text-espresso"}`}
                          tabIndex={menuOpen ? 0 : -1}
                        >
                          {item.label}
                        </Link>
                      )}
                    </li>
                  );
                })}
                <li>
                  <Link href="/wishlist" className="flex min-h-12 items-center justify-between text-sm font-semibold uppercase tracking-[0.14em] text-espresso" tabIndex={menuOpen ? 0 : -1}>
                    Wishlist <span className="text-oak-deep">{wishCount}</span>
                  </Link>
                </li>
                <li>
                  <Link href="/cart" className="flex min-h-12 items-center justify-between text-sm font-semibold uppercase tracking-[0.14em] text-espresso" tabIndex={menuOpen ? 0 : -1}>
                    Shopping Bag <span className="text-oak-deep">{bagCount}</span>
                  </Link>
                </li>
              </ul>
            </nav>
          </div>
          <div className="shrink-0 space-y-2 border-t border-sand bg-paper p-5">
            <a href={waLink(WA_GENERAL)} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp w-full" tabIndex={menuOpen ? 0 : -1}>
              <WhatsAppIcon className="h-4 w-4" /> WhatsApp Us
            </a>
            <a href={TEL_HREF} className="btn btn-outline w-full" tabIndex={menuOpen ? 0 : -1}>
              <Phone className="h-4 w-4" /> {OWNER_PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
