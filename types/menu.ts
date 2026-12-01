export type MenuPriceOption = {
  label: string;
  price: number;
};

export type MenuItem = {
  id: string;
  name: string;
  price?: number;
  priceOptions?: MenuPriceOption[];
  description?: string;
  available?: boolean;
  options?: {
    label: string;
    choices: string[];
    additionalPrice?: number;
  }[];
};

export type MenuCategory = {
  id: string;
  name: string;
  description?: string;
  items: MenuItem[];
};

export type MenuData = {
  location: string;
  currency: string;
  categories: MenuCategory[];
  notices: string[];
};

export type LocationData = {
  name: string;
  address: string;
  phone: string;
  email: string;
  tillNumber: string;
  orderingPlatforms: string[];
  services?: string[];
  hours?: string;
};
