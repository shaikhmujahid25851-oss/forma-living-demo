import { GroupPage, groupMetadata } from "@/components/sections/GroupPage";

export const metadata = groupMetadata("office");

export default function OfficePage() {
  return <GroupPage group="office" />;
}
