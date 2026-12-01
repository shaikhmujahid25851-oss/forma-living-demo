import { PolicyPage, policyMetadata } from "@/components/sections/PolicyPage";

export const metadata = policyMetadata("privacy");

export default function PrivacyPage() {
  return <PolicyPage policy="privacy" />;
}
