import { z } from "zod";
import {
  defaultMenuStore,
  type MenuLocationKey,
  type MenuStore,
} from "@/lib/menu/defaults";

const STORAGE_KEY = "havana-menu-store";
export const MENU_STORE_EVENT = "havana:menus-updated";

const priceOptionSchema = z.object({
  label: z.string(),
  price: z.number(),
});

const itemOptionSchema = z.object({
  label: z.string(),
  choices: z.array(z.string()),
  additionalPrice: z.number().optional(),
});

const menuItemSchema = z.object({
  id: z.string(),
  name: z.string(),
  price: z.number().optional(),
  priceOptions: z.array(priceOptionSchema).optional(),
  description: z.string().optional(),
  available: z.boolean().optional(),
  options: z.array(itemOptionSchema).optional(),
});

const menuCategorySchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string().optional(),
  items: z.array(menuItemSchema),
});

const menuSchema = z.object({
  location: z.string(),
  currency: z.string(),
  categories: z.array(menuCategorySchema),
  notices: z.array(z.string()),
});

const locationSchema = z.object({
  name: z.string(),
  address: z.string(),
  phone: z.string(),
  email: z.string(),
  tillNumber: z.string(),
  orderingPlatforms: z.array(z.string()),
  services: z.array(z.string()).optional(),
  hours: z.string().optional(),
});

const storeSchema = z.object({
  nairobi: z.object({
    menu: menuSchema,
    location: locationSchema,
  }),
  diani: z.object({
    menu: menuSchema,
    location: locationSchema,
  }),
});

function notifyChanges() {
  window.dispatchEvent(new Event(MENU_STORE_EVENT));
}

export function getMenuStore(): MenuStore {
  if (typeof window === "undefined") {
    return defaultMenuStore;
  }

  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultMenuStore));
      return defaultMenuStore;
    }

    const parsed = storeSchema.safeParse(JSON.parse(saved));

    if (parsed.success) {
      return parsed.data as MenuStore;
    }

    console.warn("Invalid Havana menu data. Restoring defaults.");
  } catch (error) {
    console.error("Could not read Havana menu storage:", error);
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultMenuStore));

  return defaultMenuStore;
}

export function saveMenuStore(store: MenuStore): void {
  if (typeof window === "undefined") return;

  const validated = storeSchema.safeParse(store);

  if (!validated.success) {
    throw new Error("Menu data failed validation.");
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(validated.data));
  notifyChanges();
}

export function updateMenuStore(
  locationKey: MenuLocationKey,
  updates: Partial<MenuStore[MenuLocationKey]>,
): void {
  const currentStore = getMenuStore();

  const updatedStore: MenuStore = {
    ...currentStore,
    [locationKey]: {
      ...currentStore[locationKey],
      ...updates,
    },
  };

  saveMenuStore(updatedStore);
}

export function resetMenuStore(): void {
  if (typeof window === "undefined") return;

  localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultMenuStore));
  notifyChanges();
}
