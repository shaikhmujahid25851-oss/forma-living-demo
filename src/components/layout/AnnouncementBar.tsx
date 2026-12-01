import Link from "next/link";

export function AnnouncementBar() {
  return (
    <div className="bg-espresso text-ivory">
      <div className="container-x flex min-h-10 items-center justify-center gap-3 py-2 text-center text-[0.72rem] tracking-[0.1em] sm:text-xs">
        <p>
          Discover the New Collection — Designed for Better Living.{" "}
          <Link href="/new-arrivals" className="ml-1 inline-block font-semibold uppercase tracking-widest text-sand underline underline-offset-4 hover:text-white">
            Shop New
          </Link>
        </p>
      </div>
    </div>
  );
}
