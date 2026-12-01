"use client";

import { useStore } from "@/components/cart/StoreProvider";

const socials = ["Instagram", "Facebook", "Pinterest", "YouTube"];

export function SocialPlaceholders() {
  const { notify } = useStore();
  return (
    <div className="mt-6">
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-sand">Follow</p>
      <ul className="mt-3 flex flex-wrap gap-2">
        {socials.map((s) => (
          <li key={s}>
            <button
              type="button"
              onClick={() => notify(`${s} profile is a placeholder — a real profile link will be added by the store.`, "info")}
              className="min-h-10 border border-ivory/30 px-3.5 py-2 text-xs font-medium tracking-wide text-ivory/85 transition-colors hover:border-sand hover:bg-ivory/10 hover:text-white"
            >
              {s}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
