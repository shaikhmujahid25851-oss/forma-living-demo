import { GroupPage, groupMetadata } from "@/components/sections/GroupPage";

export const metadata = groupMetadata("bedroom");

export default function BedroomPage() {
  return <GroupPage group="bedroom" />;
}
