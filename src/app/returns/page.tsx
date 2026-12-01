import { PolicyPage, policyMetadata } from "@/components/sections/PolicyPage";

export const metadata = policyMetadata("returns");

export default function ReturnsPage() {
  return <PolicyPage policy="returns" />;
}
