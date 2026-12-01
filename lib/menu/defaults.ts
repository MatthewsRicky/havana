import { dianiMenu, dianiLocation } from "@/data/diani-menu";
import { nairobiMenu, nairobiLocation } from "@/data/nairobi-menu";

export const defaultMenuStore = {
  nairobi: {
    menu: nairobiMenu,
    location: nairobiLocation,
  },
  diani: {
    menu: dianiMenu,
    location: dianiLocation,
  },
};

export type MenuStore = typeof defaultMenuStore;
export type MenuLocationKey = keyof MenuStore;
