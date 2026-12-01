import Link from "next/link";
import { Info } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { POLICIES, POLICY_BANNER } from "@/data/content";

export function PolicyPage({ policy }: { policy: keyof typeof POLICIES }) {
  const p = POLICIES[policy];
  return (
    <>
      <PageHero eyebrow="Customer Care" title={p.title} description={p.intro} crumbs={[{ label: "Home", href: "/" }, { label: p.title }]} />
      <div className="container-x py-12 lg:py-16">
        <div className="mx-auto max-w-3xl">
          <p className="flex gap-3 border border-oak/50 bg-sand/40 p-4 text-sm leading-relaxed text-espresso" role="note">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-oak-deep" aria-hidden="true" />
            {POLICY_BANNER}
          </p>
          <div className="mt-10 space-y-10">
            {p.sections.map((s) => (
              <section key={s.heading}>
                <h2 className="font-serif text-3xl">{s.heading}</h2>
                <div className="mt-3 space-y-3 leading-relaxed text-muted">
                  {s.body.map((b) => <p key={b}>{b}</p>)}
                </div>
              </section>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap gap-3 border-t border-sand pt-8">
            <Link href="/contact" className="btn btn-primary">Contact the Store</Link>
            <Link href="/faq" className="btn btn-outline">Read the FAQ</Link>
          </div>
        </div>
      </div>
    </>
  );
}

export function policyMetadata(policy: keyof typeof POLICIES) {
  const p = POLICIES[policy];
  return { title: p.title, description: p.description };
}
