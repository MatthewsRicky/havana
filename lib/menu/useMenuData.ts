"use client";

import { useEffect, useState } from "react";
import type { MenuData } from "@/types/menu";
import { getMenuStore, MENU_STORE_EVENT } from "@/lib/menu/storage";

export function useMenuData(initialMenu: MenuData): MenuData {
  const [menu, setMenu] = useState(initialMenu);

  useEffect(() => {
    const locationKey = initialMenu.location.toLowerCase() as
      | "nairobi"
      | "diani";

    if (locationKey !== "nairobi" && locationKey !== "diani") {
      return;
    }

    const syncMenu = () => {
      const store = getMenuStore();
      setMenu(store[locationKey].menu);
    };

    syncMenu();

    window.addEventListener(MENU_STORE_EVENT, syncMenu);
    window.addEventListener("storage", syncMenu);

    return () => {
      window.removeEventListener(MENU_STORE_EVENT, syncMenu);
      window.removeEventListener("storage", syncMenu);
    };
  }, [initialMenu.location]);

  return menu;
}
