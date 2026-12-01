"use client";

import { Minus, Plus } from "lucide-react";

export function QuantityStepper({
  value,
  max,
  onChange,
  label = "Quantity",
  compact = false,
}: {
  value: number;
  max: number;
  onChange: (n: number) => void;
  label?: string;
  compact?: boolean;
}) {
  const btn = `flex ${compact ? "h-9 w-9" : "h-11 w-11"} items-center justify-center text-espresso transition-colors hover:bg-sand/50 disabled:cursor-not-allowed disabled:opacity-40`;
  return (
    <div role="group" aria-label={label} className="inline-flex items-center border border-sand bg-white">
      <button type="button" className={btn} onClick={() => onChange(value - 1)} disabled={value <= 1} aria-label="Decrease quantity">
        <Minus className="h-4 w-4" />
      </button>
      <span className={`${compact ? "w-8" : "w-10"} text-center text-sm font-semibold tabular-nums`} aria-live="polite" aria-atomic="true">
        {value}
      </span>
      <button type="button" className={btn} onClick={() => onChange(value + 1)} disabled={value >= max} aria-label="Increase quantity">
        <Plus className="h-4 w-4" />
      </button>
    </div>
  );
}
