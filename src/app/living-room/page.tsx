import { GroupPage, groupMetadata } from "@/components/sections/GroupPage";

export const metadata = groupMetadata("living-room");

export default function LivingRoomPage() {
  return <GroupPage group="living-room" />;
}
