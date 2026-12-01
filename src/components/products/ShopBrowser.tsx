"use client";

import { useEffect, useMemo, useState } from "react";
import { LayoutGrid, List, Loader2, PackageSearch, Search, SlidersHorizontal, X } from "lucide-react";
import { CATEGORIES, categoryLabel, type CategorySlug } from "@/data/categories";
import {
  ALL_COLOURS,
  ALL_MATERIALS,
  ALL_ROOMS,
  COLOUR_HEX,
  MAX_PRICE,
  PRODUCTS,
  STOCK_LABEL,
  type MaterialType,
  type RoomType,
  type StockStatus,
} from "@/data/products";
import { applyFilters, EMPTY_FILTERS, SORT_OPTIONS, type Filters, type SortKey } from "@/lib/catalog";
import { formatINR } from "@/lib/format";
import { COLLECTIONS } from "@/data/content";
import { ProductCard } from "./ProductCard";

const PAGE_SIZE = 12;
const PRESETS: { label: string; min: number | null; max: number | null }[] = [
  { label: "Under ₹10,000", min: null, max: 10000 },
  { label: "₹10,000 – ₹25,000", min: 10000, max: 25000 },
  { label: "₹25,000 – ₹50,000", min: 25000, max: 50000 },
  { label: "Above ₹50,000", min: 50000, max: null },
];

function toggleIn<T>(arr: T[], v: T): T[] {
  return arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v];
}

export function ShopBrowser({
  initial,
  scopeCategories,
  newOnly = false,
}: {
  initial?: Partial<Filters>;
  scopeCategories?: CategorySlug[];
  newOnly?: boolean;
}) {
  const [filters, setFilters] = useState<Filters>({ ...EMPTY_FILTERS, ...initial });
  const [view, setView] = useState<"grid" | "list">("grid");
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [loadingMore, setLoadingMore] = useState(false);
  const [drawer, setDrawer] = useState(false);

  const pool = useMemo(
    () =>
      PRODUCTS.filter(
        (p) => (!scopeCategories || scopeCategories.includes(p.category)) && (!newOnly || p.newArrival),
      ),
    [scopeCategories, newOnly],
  );
  const results = useMemo(() => applyFilters(pool, filters), [pool, filters]);

  const categoryOptions = CATEGORIES.filter((c) => !scopeCategories || scopeCategories.includes(c.slug));
  const countFor = (slug: CategorySlug) => pool.filter((p) => p.category === slug).length;

  useEffect(() => {
    if (!drawer) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setDrawer(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [drawer]);

  const update = (patch: Partial<Filters>) => {
    setFilters((f) => ({ ...f, ...patch }));
    setVisible(PAGE_SIZE);
  };

  const clearAll = () => {
    setFilters({ ...EMPTY_FILTERS, sort: filters.sort });
    setVisible(PAGE_SIZE);
  };

  const loadMore = () => {
    setLoadingMore(true);
    window.setTimeout(() => {
      setVisible((v) => v + PAGE_SIZE);
      setLoadingMore(false);
    }, 450);
  };

  // Active filter chips
  const chips: { key: string; label: string; remove: () => void }[] = [];
  if (filters.q.trim()) chips.push({ key: "q", label: `Search: “${filters.q.trim()}”`, remove: () => update({ q: "" }) });
  filters.categories.forEach((c) =>
    chips.push({ key: "c" + c, label: categoryLabel(c), remove: () => update({ categories: filters.categories.filter((x) => x !== c) }) }),
  );
  filters.colours.forEach((c) => chips.push({ key: "col" + c, label: c, remove: () => update({ colours: filters.colours.filter((x) => x !== c) }) }));
  filters.materials.forEach((m) => chips.push({ key: "m" + m, label: m, remove: () => update({ materials: filters.materials.filter((x) => x !== m) }) }));
  filters.rooms.forEach((r) => chips.push({ key: "r" + r, label: r, remove: () => update({ rooms: filters.rooms.filter((x) => x !== r) }) }));
  filters.availability.forEach((a) => chips.push({ key: "a" + a, label: STOCK_LABEL[a], remove: () => update({ availability: filters.availability.filter((x) => x !== a) }) }));
  if (filters.min !== null || filters.max !== null) {
    chips.push({
      key: "price",
      label: `${filters.min !== null ? formatINR(filters.min) : "₹0"} – ${filters.max !== null ? formatINR(filters.max) : "Any"}`,
      remove: () => update({ min: null, max: null }),
    });
  }
  if (filters.collection) {
    const col = COLLECTIONS.find((c) => c.slug === filters.collection);
    chips.push({ key: "collection", label: `Collection: ${col?.name ?? filters.collection}`, remove: () => update({ collection: "" }) });
  }

  const shown = results.slice(0, visible);

  const legend = "mb-3 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-espresso";
  const checkRow = "flex min-h-9 cursor-pointer items-center gap-3 py-1 text-sm text-charcoal";
  const checkbox = "h-4 w-4 shrink-0 accent-[#7d5836]";

  const filterPanel = (
    <div className="space-y-7">
      <fieldset>
        <legend className={legend}>Category</legend>
        <div>
          {categoryOptions.map((c) => (
            <label key={c.slug} className={checkRow}>
              <input type="checkbox" className={checkbox} checked={filters.categories.includes(c.slug)} onChange={() => update({ categories: toggleIn(filters.categories, c.slug) })} />
              <span className="flex-1">{c.label}</span>
              <span className="text-xs text-muted">{countFor(c.slug)}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className={legend}>Price Range</legend>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label htmlFor="price-min" className="mb-1 block text-xs text-muted">Min (₹)</label>
            <input id="price-min" type="number" inputMode="numeric" min={0} step={1000} placeholder="0" className="field !min-h-10" value={filters.min ?? ""} onChange={(e) => update({ min: e.target.value === "" ? null : Math.max(0, Number(e.target.value)) })} />
          </div>
          <div>
            <label htmlFor="price-max" className="mb-1 block text-xs text-muted">Max (₹)</label>
            <input id="price-max" type="number" inputMode="numeric" min={0} step={1000} placeholder={String(MAX_PRICE)} className="field !min-h-10" value={filters.max ?? ""} onChange={(e) => update({ max: e.target.value === "" ? null : Math.max(0, Number(e.target.value)) })} />
          </div>
        </div>
        <label htmlFor="price-slider" className="sr-only">Maximum price</label>
        <input id="price-slider" type="range" min={0} max={MAX_PRICE} step={5000} value={filters.max ?? MAX_PRICE} onChange={(e) => update({ max: Number(e.target.value) >= MAX_PRICE ? null : Number(e.target.value) })} className="mt-3 w-full" />
        <div className="mt-1 flex justify-between text-xs text-muted"><span>₹0</span><span>{formatINR(MAX_PRICE)}+</span></div>
        <div className="mt-3 flex flex-wrap gap-2">
          {PRESETS.map((p) => {
            const active = filters.min === p.min && filters.max === p.max;
            return (
              <button key={p.label} type="button" aria-pressed={active} onClick={() => update(active ? { min: null, max: null } : { min: p.min, max: p.max })} className={`min-h-9 border px-2.5 py-1.5 text-xs transition-colors ${active ? "border-espresso bg-espresso text-white" : "border-sand bg-white hover:border-oak-deep"}`}>
                {p.label}
              </button>
            );
          })}
        </div>
      </fieldset>

      <fieldset>
        <legend className={legend}>Colour</legend>
        <div className="flex flex-wrap gap-1.5">
          {ALL_COLOURS.map((c) => {
            const on = filters.colours.includes(c);
            return (
              <button key={c} type="button" aria-pressed={on} aria-label={c} title={c} onClick={() => update({ colours: toggleIn(filters.colours, c) })} className={`flex h-11 w-11 items-center justify-center rounded-full border transition-all ${on ? "border-espresso ring-1 ring-espresso" : "border-transparent hover:border-olive"}`}>
                <span className="block h-7 w-7 rounded-full border border-black/15" style={{ backgroundColor: COLOUR_HEX[c] ?? "#ccc" }} />
              </button>
            );
          })}
        </div>
        {filters.colours.length > 0 && <p className="mt-1 text-xs text-muted">{filters.colours.join(", ")}</p>}
      </fieldset>

      <fieldset>
        <legend className={legend}>Material</legend>
        {ALL_MATERIALS.map((m) => (
          <label key={m} className={checkRow}>
            <input type="checkbox" className={checkbox} checked={filters.materials.includes(m)} onChange={() => update({ materials: toggleIn<MaterialType>(filters.materials, m) })} />
            {m}
          </label>
        ))}
      </fieldset>

      <fieldset>
        <legend className={legend}>Room Type</legend>
        {ALL_ROOMS.map((r) => (
          <label key={r} className={checkRow}>
            <input type="checkbox" className={checkbox} checked={filters.rooms.includes(r)} onChange={() => update({ rooms: toggleIn<RoomType>(filters.rooms, r) })} />
            {r}
          </label>
        ))}
      </fieldset>

      <fieldset>
        <legend className={legend}>Availability (demo)</legend>
        {(["in-stock", "low-stock", "out-of-stock"] as StockStatus[]).map((a) => (
          <label key={a} className={checkRow}>
            <input type="checkbox" className={checkbox} checked={filters.availability.includes(a)} onChange={() => update({ availability: toggleIn(filters.availability, a) })} />
            {STOCK_LABEL[a]}
          </label>
        ))}
      </fieldset>
    </div>
  );

  return (
    <section className="container-x py-8 sm:py-12" aria-label="Product catalogue">
      <p className="mb-6 border border-sand bg-paper px-4 py-3 text-xs leading-relaxed text-muted">
        <strong className="text-espresso">Demo catalogue:</strong> all products, prices and stock levels are fictional and illustrative. Photography is stock lifestyle imagery.
      </p>

      {/* Toolbar */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <form role="search" onSubmit={(e) => e.preventDefault()} className="relative w-full lg:max-w-md">
          <label htmlFor="shop-q" className="sr-only">Search products, categories and keywords</label>
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden="true" />
          <input id="shop-q" type="search" value={filters.q} onChange={(e) => update({ q: e.target.value })} placeholder="Search by name, category or keyword" className="field !pl-10" />
        </form>
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <button type="button" onClick={() => setDrawer(true)} className="btn btn-outline btn-sm lg:hidden">
            <SlidersHorizontal className="h-4 w-4" aria-hidden="true" /> Filters{chips.length > 0 ? ` (${chips.length})` : ""}
          </button>
          <div className="flex min-w-0 flex-1 items-center gap-2 sm:flex-none">
            <label htmlFor="sort" className="shrink-0 text-xs font-semibold uppercase tracking-widest text-muted">Sort</label>
            <select id="sort" value={filters.sort} onChange={(e) => update({ sort: e.target.value as SortKey })} className="field !min-h-10 min-w-0 flex-1 sm:w-52 sm:flex-none">
              {SORT_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>
          <div className="flex border border-sand" role="group" aria-label="Layout">
            <button type="button" onClick={() => setView("grid")} aria-pressed={view === "grid"} aria-label="Grid view" className={`flex h-10 w-10 items-center justify-center ${view === "grid" ? "bg-espresso text-white" : "bg-white text-espresso hover:bg-sand/50"}`}>
              <LayoutGrid className="h-4 w-4" />
            </button>
            <button type="button" onClick={() => setView("list")} aria-pressed={view === "list"} aria-label="List view" className={`flex h-10 w-10 items-center justify-center ${view === "list" ? "bg-espresso text-white" : "bg-white text-espresso hover:bg-sand/50"}`}>
              <List className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-[260px_1fr] lg:gap-10">
        {/* Filters */}
        <aside
          aria-label="Filters"
          className={`${drawer ? "fixed inset-0 z-[75] flex flex-col bg-ivory" : "hidden"} lg:static lg:z-auto lg:block lg:bg-transparent`}
        >
          <div className="flex items-center justify-between border-b border-sand px-5 py-4 lg:hidden">
            <h2 className="font-serif text-2xl">Filters</h2>
            <button type="button" onClick={() => setDrawer(false)} aria-label="Close filters" className="p-2"><X className="h-5 w-5" /></button>
          </div>
          <div className="flex-1 overflow-y-auto px-5 py-5 lg:sticky lg:top-28 lg:max-h-[calc(100dvh-8rem)] lg:px-0 lg:py-0 lg:pr-3">
            <div className="mb-5 hidden items-center justify-between lg:flex">
              <h2 className="font-serif text-2xl">Filters</h2>
              {chips.length > 0 && <button type="button" onClick={clearAll} className="text-xs font-semibold uppercase tracking-widest text-oak-deep underline underline-offset-4">Clear all</button>}
            </div>
            {filterPanel}
          </div>
          <div className="flex gap-3 border-t border-sand bg-paper p-4 lg:hidden">
            <button type="button" onClick={clearAll} className="btn btn-outline flex-1">Clear all</button>
            <button type="button" onClick={() => setDrawer(false)} className="btn btn-primary flex-1">Show {results.length}</button>
          </div>
        </aside>

        {/* Results */}
        <div className="min-w-0">
          <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2">
            <p className="text-sm text-muted" aria-live="polite">
              <strong className="text-espresso">{results.length}</strong> {results.length === 1 ? "product" : "products"} found
              {filters.q.trim() ? <> for “{filters.q.trim()}”</> : null}
            </p>
            {chips.length > 0 && (
              <button type="button" onClick={clearAll} className="text-xs font-semibold uppercase tracking-widest text-oak-deep underline underline-offset-4">
                Clear all filters
              </button>
            )}
          </div>
          {chips.length > 0 && (
            <ul className="mb-6 flex flex-wrap gap-2" aria-label="Active filters">
              {chips.map((c) => (
                <li key={c.key}>
                  <button type="button" onClick={c.remove} className="inline-flex min-h-8 items-center gap-1.5 border border-sand bg-white px-3 py-1 text-xs hover:border-oak-deep" aria-label={`Remove filter ${c.label}`}>
                    {c.label} <X className="h-3 w-3" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}

          {results.length === 0 ? (
            <div className="flex flex-col items-center border border-dashed border-sand bg-paper px-6 py-16 text-center">
              <PackageSearch className="h-12 w-12 text-oak" aria-hidden="true" />
              <h3 className="mt-5 font-serif text-3xl">No products match your search</h3>
              <p className="mt-2 max-w-md text-sm text-muted">Try a different keyword, widen the price range or remove some filters.</p>
              <button type="button" onClick={clearAll} className="btn btn-primary mt-6">Clear all filters</button>
            </div>
          ) : (
            <>
              <ul className={view === "grid" ? "grid grid-cols-2 gap-x-3 gap-y-6 sm:gap-x-5 sm:gap-y-8 lg:grid-cols-3" : "grid grid-cols-1 gap-5"}>
                {shown.map((p, i) => (
                  <li key={p.id} className="min-w-0">
                    <ProductCard product={p} view={view} priority={i < 2} />
                  </li>
                ))}
              </ul>
              <div className="mt-10 flex flex-col items-center gap-3">
                <p className="text-xs text-muted">Showing {shown.length} of {results.length}</p>
                {visible < results.length && (
                  <button type="button" onClick={loadMore} disabled={loadingMore} className="btn btn-outline min-w-44">
                    {loadingMore ? (<><Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Loading…</>) : "Load More"}
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
