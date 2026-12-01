"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";
import { useStore } from "@/components/cart/StoreProvider";
import { isValidEmail } from "@/lib/validation";

export function NewsletterForm() {
  const { notify } = useStore();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidEmail(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setBusy(true);
    window.setTimeout(() => {
      setBusy(false);
      setDone(true);
      setEmail("");
      notify("Demo only — your email was not stored or sent anywhere.", "info");
    }, 700);
  };

  return (
    <div>
      <form onSubmit={submit} noValidate className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor="nl-email" className="sr-only">Email address</label>
        <input
          id="nl-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Your email address"
          autoComplete="email"
          aria-invalid={error ? true : undefined}
          aria-describedby="nl-help"
          className="field min-w-0 flex-1"
        />
        <button type="submit" disabled={busy} className="btn btn-primary sm:min-w-44">
          {busy ? <><Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Subscribing…</> : "Subscribe (Demo)"}
        </button>
      </form>
      <p id="nl-help" role={error ? "alert" : undefined} className={`mt-3 text-xs ${error ? "text-[#b3261e]" : "text-muted"}`}>
        {error || (done ? "Thanks! This is a demo interface — no email was saved. A real email service will be connected by the store." : "Demo interface: no email service is connected, so nothing is stored or sent.")}
      </p>
    </div>
  );
}
