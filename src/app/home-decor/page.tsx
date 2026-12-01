import { GroupPage, groupMetadata } from "@/components/sections/GroupPage";

export const metadata = groupMetadata("home-decor");

export default function HomeDecorPage() {
  return <GroupPage group="home-decor" />;
}
