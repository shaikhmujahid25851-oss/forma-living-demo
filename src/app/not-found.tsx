import Link from "next/link";
import type { Metadata } from "next";
import { LogoMark } from "@/components/ui/Logo";

export const metadata: Metadata = { title: "Page Not Found", description: "The page you are looking for could not be found." };

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[70vh] flex-col items-center justify-center py-20 text-center">
      <LogoMark className="h-14 w-14 text-oak-deep" />
      <p className="eyebrow mt-8">Error 404</p>
      <h1 className="h-display mt-3 text-4xl sm:text-6xl">This room doesn’t exist.</h1>
      <p className="mt-4 max-w-md text-muted">The page you’re looking for may have moved or never existed. Let’s get you back to something beautiful.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn btn-primary">Back to Home</Link>
        <Link href="/shop" className="btn btn-outline">Shop Furniture</Link>
        <Link href="/contact" className="btn btn-outline">Contact Us</Link>
      </div>
    </section>
  );
}
