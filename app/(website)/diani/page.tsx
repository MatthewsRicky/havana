import type { Metadata } from "next";
import MenuPage from "@/components/menu/MenuPage";
import { dianiMenu, dianiLocation } from "@/data/diani-menu";

export const metadata: Metadata = {
  title: "Diani Menu",
  description:
    "Explore the Havana Bar & Restaurant Diani food, breakfast and drinks menu.",
};

export default function DianiPage() {
  return <MenuPage menu={dianiMenu} location={dianiLocation} />;
}
