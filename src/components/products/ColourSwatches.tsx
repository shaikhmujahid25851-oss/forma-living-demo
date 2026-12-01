"use client";

import { Check } from "lucide-react";
import { COLOUR_HEX } from "@/data/products";

export function ColourSwatches({
  colours,
  value,
  onChange,
  size = "md",
  label = "Colour",
}: {
  colours: string[];
  value: string;
  onChange: (c: string) => void;
  size?: "sm" | "md";
  label?: string;
}) {
  const dim = size === "sm" ? "h-5 w-5" : "h-9 w-9";
  return (
    <div role="radiogroup" aria-label={label} className="flex flex-wrap items-center gap-2">
      {colours.map((c) => {
        const selected = c === value;
        return (
          <button
            key={c}
            type="button"
            role="radio"
            aria-checked={selected}
            aria-label={c}
            title={c}
            onClick={() => onChange(c)}
            className={`relative inline-flex ${size === "sm" ? "h-6 w-6" : "h-11 w-11"} items-center justify-center rounded-full border transition-all ${selected ? "border-espresso ring-1 ring-espresso" : "border-transparent hover:border-olive"}`}
          >
            <span
              className={`${dim} flex items-center justify-center rounded-full border border-black/15`}
              style={{ backgroundColor: COLOUR_HEX[c] ?? "#ccc" }}
            >
              {selected && size === "md" && (
                <Check className={`h-4 w-4 ${["Ivory", "White", "Sand", "Natural Cane", "Mist"].includes(c) ? "text-espresso" : "text-white"}`} aria-hidden="true" />
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
}
