import { GroupPage, groupMetadata } from "@/components/sections/GroupPage";

export const metadata = groupMetadata("outdoor");

export default function OutdoorPage() {
  return <GroupPage group="outdoor" />;
}
