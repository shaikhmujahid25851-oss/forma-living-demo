"use client";

import { useStore } from "@/components/cart/StoreProvider";

const socials = ["Instagram", "Facebook", "Pinterest", "YouTube"];

export function ContactSocials() {
  const { notify } = useStore();
  return (
    <div className="border border-sand bg-paper p-5">
      <h2 className="font-serif text-2xl">Social Media</h2>
      <p className="mt-1 text-sm text-muted">Placeholders — real profile links will be added by the business owner.</p>
      <ul className="mt-3 flex flex-wrap gap-2">
        {socials.map((s) => (
          <li key={s}>
            <button type="button" onClick={() => notify(`${s} profile is a placeholder in this demo.`, "info")} className="btn btn-outline btn-sm">{s}</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
