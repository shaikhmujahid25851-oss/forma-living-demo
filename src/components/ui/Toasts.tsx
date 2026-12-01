"use client";

import Link from "next/link";
import { AlertCircle, CheckCircle2, Info, X } from "lucide-react";
import { useStore } from "@/components/cart/StoreProvider";

export function Toasts() {
  const { toasts, dismissToast } = useStore();
  return (
    <div
      className="pointer-events-none fixed inset-x-3 bottom-24 z-[90] flex flex-col items-center gap-2 sm:inset-x-auto sm:bottom-6 sm:left-6 sm:items-start"
      role="status"
      aria-live="polite"
    >
      {toasts.map((t) => {
        const Icon = t.tone === "error" ? AlertCircle : t.tone === "info" ? Info : CheckCircle2;
        return (
          <div
            key={t.id}
            className="anim-toast pointer-events-auto flex w-full max-w-sm items-start gap-3 border border-sand bg-espresso px-4 py-3 text-sm text-ivory shadow-lift"
          >
            <Icon className={`mt-0.5 h-4 w-4 shrink-0 ${t.tone === "error" ? "text-red-300" : "text-sand"}`} aria-hidden="true" />
            <div className="min-w-0 flex-1">
              <p className="leading-snug">{t.message}</p>
              {t.action && (
                <Link href={t.action.href} className="mt-1 inline-block text-xs font-semibold uppercase tracking-widest text-sand underline underline-offset-4">
                  {t.action.label}
                </Link>
              )}
            </div>
            <button type="button" onClick={() => dismissToast(t.id)} aria-label="Dismiss notification" className="-m-1 p-1 text-sand hover:text-white">
              <X className="h-4 w-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
