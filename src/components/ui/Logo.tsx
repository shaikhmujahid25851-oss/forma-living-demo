import Link from "next/link";

export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <rect x="2.5" y="2.5" width="35" height="35" stroke="currentColor" strokeWidth="1.5" />
      <path d="M11 29V18a9 9 0 0 1 18 0v11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
      <path d="M11 23h18" stroke="currentColor" strokeWidth="1.5" />
      <path d="M7 29h26" stroke="#A77B52" strokeWidth="2" />
    </svg>
  );
}

export function Logo({ light = false, className = "" }: { light?: boolean; className?: string }) {
  return (
    <Link
      href="/"
      aria-label="FORMA LIVING — home"
      className={`inline-flex items-center gap-3 ${light ? "text-ivory" : "text-espresso"} ${className}`}
    >
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span className="font-serif text-[1.45rem] font-semibold tracking-[0.22em]">FORMA</span>
        <span className="mt-1 text-[0.58rem] font-semibold tracking-[0.5em]">LIVING</span>
      </span>
    </Link>
  );
}
