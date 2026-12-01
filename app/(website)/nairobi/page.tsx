import type { Metadata } from "next";
import MenuPage from "@/components/menu/MenuPage";
import { nairobiMenu, nairobiLocation } from "@/data/nairobi-menu";

export const metadata: Metadata = {
  title: "Nairobi Menu",
  description:
    "Explore the Havana Bar & Restaurant Nairobi food and drinks menu at 33 Woodvale Grove.",
};

export default function NairobiPage() {
  return <MenuPage menu={nairobiMenu} location={nairobiLocation} />;
}
