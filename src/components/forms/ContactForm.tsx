"use client";

import { useState } from "react";
import { AlertCircle } from "lucide-react";
import { useStore } from "@/components/cart/StoreProvider";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { isValidEmail, normalisePhone } from "@/lib/validation";
import { waLink } from "@/lib/site";

type Form = { name: string; email: string; phone: string; message: string };
type Errors = Partial<Record<keyof Form, string>>;

export function ContactForm() {
  const { notify } = useStore();
  const [f, setF] = useState<Form>({ name: "", email: "", phone: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (v: Form): Errors => {
    const e: Errors = {};
    if (v.name.trim().length < 2) e.name = "Please enter your name.";
    if (!isValidEmail(v.email)) e.email = "Enter a valid email address.";
    if (v.phone.trim() && !normalisePhone(v.phone)) e.phone = "Enter a valid 10-digit Indian mobile number or leave blank.";
    if (v.message.trim().length < 10) e.message = "Please write a message of at least 10 characters.";
    return e;
  };

  const set = (k: keyof Form, val: string) => {
    const next = { ...f, [k]: val };
    setF(next);
    if (submitted) setErrors(validate(next));
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    const errs = validate(f);
    setErrors(errs);
    const first = (Object.keys(errs) as (keyof Form)[])[0];
    if (first) {
      document.getElementById(`cf-${first}`)?.focus();
      return;
    }
    notify("Demo form — your message was not sent. Use “Send via WhatsApp” to reach the store.", "info");
  };

  const waText = `Hello FORMA LIVING, this is ${f.name.trim() || "a customer"}.\n${f.message.trim()}${f.phone.trim() ? `\nMy phone: ${f.phone.trim()}` : ""}${f.email.trim() ? `\nMy email: ${f.email.trim()}` : ""}`;
  const label = "mb-1.5 block text-xs font-semibold uppercase tracking-widest text-espresso";
  const err = (k: keyof Form) => (errors[k] ? (
    <p id={`cf-${k}-err`} role="alert" className="mt-1.5 flex items-start gap-1.5 text-xs text-[#b3261e]"><AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />{errors[k]}</p>
  ) : null);
  const aria = (k: keyof Form) => ({ "aria-invalid": errors[k] ? (true as const) : undefined, "aria-describedby": errors[k] ? `cf-${k}-err` : undefined });

  return (
    <form onSubmit={submit} noValidate className="space-y-5" aria-label="Contact form (demo)">
      <p className="border border-oak/50 bg-sand/40 p-3 text-xs leading-relaxed text-espresso">
        <strong>Demo-only form:</strong> no backend is connected, so this form does not send or store anything. To reach the store, use WhatsApp or call.
      </p>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className={label}>Name *</label>
          <input id="cf-name" className="field" value={f.name} onChange={(e) => set("name", e.target.value)} autoComplete="name" {...aria("name")} />
          {err("name")}
        </div>
        <div>
          <label htmlFor="cf-email" className={label}>Email *</label>
          <input id="cf-email" type="email" className="field" value={f.email} onChange={(e) => set("email", e.target.value)} autoComplete="email" {...aria("email")} />
          {err("email")}
        </div>
      </div>
      <div>
        <label htmlFor="cf-phone" className={label}>Phone <span className="font-normal normal-case tracking-normal text-muted">(optional)</span></label>
        <input id="cf-phone" type="tel" className="field" value={f.phone} onChange={(e) => set("phone", e.target.value)} autoComplete="tel" {...aria("phone")} />
        {err("phone")}
      </div>
      <div>
        <label htmlFor="cf-message" className={label}>Message *</label>
        <textarea id="cf-message" rows={5} className="field" value={f.message} onChange={(e) => set("message", e.target.value)} {...aria("message")} />
        {err("message")}
      </div>
      <div className="flex flex-col gap-3 sm:flex-row">
        <button type="submit" className="btn btn-primary">Send Message (Demo)</button>
        <a
          href={waLink(waText)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-whatsapp"
          onClick={(e) => {
            const errs = validate(f);
            if (errs.message || errs.name) {
              e.preventDefault();
              setSubmitted(true);
              setErrors(errs);
              notify("Please add your name and a message first.", "error");
            }
          }}
        >
          <WhatsAppIcon className="h-4 w-4" /> Send via WhatsApp
        </a>
      </div>
    </form>
  );
}
