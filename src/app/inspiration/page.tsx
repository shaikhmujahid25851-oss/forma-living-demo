import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { RoomInspiration } from "@/components/sections/RoomInspiration";
import { EditorialCampaign } from "@/components/sections/EditorialCampaign";
import { img } from "@/lib/format";

export const metadata: Metadata = {
  title: "Room Inspiration",
  description: "Living room, bedroom, dining room and home office inspiration from FORMA LIVING — and the pieces to recreate each look.",
};

export default function InspirationPage() {
  return (
    <>
      <PageHero
        eyebrow="Room Inspiration"
        title="Design Ideas for Every Room"
        description="Get inspired by calm, layered interiors — then shop the pieces to bring them home."
        image={img(18038065)}
        imageAlt="A living room with a sofa and armchairs on a textured rug beside a fireplace"
        crumbs={[{ label: "Home", href: "/" }, { label: "Room Inspiration" }]}
      />
      <RoomInspiration heading={false} showProducts />
      <EditorialCampaign />
      <div className="container-x py-14 text-center">
        <p className="text-muted">Can’t decide where to start?</p>
        <Link href="/collections" className="btn btn-outline mt-4">Browse Collections</Link>
      </div>
    </>
  );
}
