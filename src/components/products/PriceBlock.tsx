import { discountPercent, formatINR } from "@/lib/format";

export function PriceBlock({
  price,
  originalPrice,
  size = "md",
}: {
  price: number;
  originalPrice?: number;
  size?: "md" | "lg";
}) {
  const pct = discountPercent(price, originalPrice);
  return (
    <p className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
      <span className={`font-semibold text-espresso ${size === "lg" ? "text-2xl" : "text-[0.95rem] sm:text-base"}`}>{formatINR(price)}</span>
      {pct > 0 && originalPrice && (
        <>
          <span className={`text-muted line-through ${size === "lg" ? "text-base" : "text-xs sm:text-sm"}`}>
            <span className="sr-only">Original price </span>
            {formatINR(originalPrice)}
          </span>
          <span className={`font-semibold text-oak-deep ${size === "lg" ? "text-sm" : "text-xs"}`}>{pct}% off</span>
        </>
      )}
    </p>
  );
}
