import { PolicyPage, policyMetadata } from "@/components/sections/PolicyPage";

export const metadata = policyMetadata("shipping");

export default function ShippingPage() {
  return <PolicyPage policy="shipping" />;
}
