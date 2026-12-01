import { GroupPage, groupMetadata } from "@/components/sections/GroupPage";

export const metadata = groupMetadata("dining-room");

export default function DiningRoomPage() {
  return <GroupPage group="dining-room" />;
}
