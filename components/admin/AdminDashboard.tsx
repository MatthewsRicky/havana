"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Activity,
  ArrowUpRight,
  Check,
  ChevronDown,
  CirclePlus,
  ClipboardList,
  Edit3,
  ExternalLink,
  Menu,
  Plus,
  RotateCcw,
  Search,
  Trash2,
  Utensils,
  X,
} from "lucide-react";

import AdminSidebar from "@/components/admin/AdminSidebar";
import MenuItemEditor from "@/components/admin/MenuItemEditor";
import {
  defaultMenuStore,
  type MenuLocationKey,
  type MenuStore,
} from "@/lib/menu/defaults";
import {
  getMenuStore,
  resetMenuStore,
  saveMenuStore,
} from "@/lib/menu/storage";
import type { MenuCategory, MenuItem } from "@/types/menu";

type View = "overview" | "menus" | "settings";

export default function AdminDashboard() {
  const [store, setStore] = useState<MenuStore>(defaultMenuStore);
  const [loaded, setLoaded] = useState(false);
  const [activeView, setActiveView] = useState<View>("overview");
  const [locationKey, setLocationKey] = useState<MenuLocationKey>("nairobi");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notice, setNotice] = useState("");

  const current = store[locationKey];
  const menu = current.menu;

  useEffect(() => {
    setStore(getMenuStore());
    setLoaded(true);
  }, []);

  const totalItems = Object.values(store).reduce(
    (total, entry) =>
      total +
      entry.menu.categories.reduce(
        (sum, category) => sum + category.items.length,
        0,
      ),
    0,
  );

  const totalCategories = Object.values(store).reduce(
    (total, entry) => total + entry.menu.categories.length,
    0,
  );

  function commit(
    nextStore: MenuStore,
    message = "Changes saved successfully.",
  ) {
    try {
      saveMenuStore(nextStore);
      setStore(nextStore);
      setNotice(message);
      window.setTimeout(() => setNotice(""), 3000);
    } catch (error) {
      console.error(error);
      setNotice("Unable to save changes. Please try again.");
    }
  }

  function updateCurrentMenu(categories: MenuCategory[]) {
    const nextStore: MenuStore = {
      ...store,
      [locationKey]: {
        ...current,
        menu: { ...menu, categories },
      },
    };

    commit(nextStore);
  }

  function handleReset() {
    if (
      !window.confirm(
        "Restore both Nairobi and Diani menus to their original data?",
      )
    ) {
      return;
    }

    resetMenuStore();
    setStore(getMenuStore());
    setNotice("Original menus restored.");
    window.setTimeout(() => setNotice(""), 3000);
  }

  if (!loaded) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-havana-cream">
        <p className="text-xs uppercase tracking-[0.2em] text-havana-muted">
          Loading Havana management...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f5f2ed] text-havana-espresso">
      <AdminSidebar
        activeView={activeView}
        onViewChange={setActiveView}
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="min-h-screen lg:pl-72">
        <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-havana-espresso/10 bg-white/95 px-5 backdrop-blur-md lg:px-10">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="text-havana-espresso lg:hidden"
              aria-label="Open navigation"
            >
              <Menu size={22} />
            </button>

            <div>
              <p className="text-[9px] uppercase tracking-[0.2em] text-havana-muted">
                Havana / Administration
              </p>
              <h1 className="mt-1 font-display text-2xl">
                {activeView === "overview"
                  ? "Overview"
                  : activeView === "menus"
                    ? "Menu management"
                    : "Settings"}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden text-[10px] text-havana-muted sm:inline">
              Local demonstration
            </span>
            <span className="flex size-9 items-center justify-center rounded-full bg-havana-espresso text-xs text-white">
              H
            </span>
          </div>
        </header>

        <main className="mx-auto max-w-[1500px] px-5 py-8 lg:px-10 lg:py-10">
          {notice && (
            <div className="mb-6 flex items-center gap-2 border border-green-800/15 bg-green-50 px-4 py-3 text-xs text-green-800">
              <Check size={15} />
              {notice}
            </div>
          )}

          {activeView === "overview" && (
            <Overview
              store={store}
              totalItems={totalItems}
              totalCategories={totalCategories}
              onManage={() => setActiveView("menus")}
              onLocation={(key) => {
                setLocationKey(key);
                setActiveView("menus");
              }}
            />
          )}

          {activeView === "menus" && (
            <MenuManager
              locationKey={locationKey}
              onLocationChange={setLocationKey}
              categories={menu.categories}
              onSave={updateCurrentMenu}
            />
          )}

          {activeView === "settings" && <SettingsPanel onReset={handleReset} />}
        </main>
      </div>
    </div>
  );
}

function Overview({
  store,
  totalItems,
  totalCategories,
  onManage,
  onLocation,
}: {
  store: MenuStore;
  totalItems: number;
  totalCategories: number;
  onManage: () => void;
  onLocation: (key: MenuLocationKey) => void;
}) {
  return (
    <div className="space-y-9">
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <p className="text-[10px] uppercase tracking-[0.2em] text-havana-gold">
            Welcome back
          </p>
          <h2 className="mt-2 font-display text-4xl sm:text-5xl">
            Your restaurant at a glance.
          </h2>
          <p className="mt-3 max-w-xl text-xs leading-6 text-havana-muted">
            Manage the menus and keep your Nairobi and Diani offerings up to
            date.
          </p>
        </div>

        <button
          onClick={onManage}
          className="inline-flex items-center justify-center gap-2 bg-havana-burgundy px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.15em] text-white transition hover:bg-havana-espresso"
        >
          Manage menus <ArrowUpRight size={14} />
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total menu items"
          value={totalItems}
          detail="Across both locations"
          icon={<Utensils size={18} />}
        />
        <StatCard
          label="Categories"
          value={totalCategories}
          detail="Across both menus"
          icon={<ClipboardList size={18} />}
        />
        <StatCard
          label="Locations"
          value="02"
          detail="Nairobi and Diani"
          icon={<Activity size={18} />}
        />
        <StatCard
          label="Storage"
          value="Local"
          detail="Changes saved in this browser"
          icon={<Check size={18} />}
        />
      </div>

      <div>
        <div className="mb-5 flex items-center justify-between">
          <div>
            <p className="text-[9px] uppercase tracking-[0.2em] text-havana-gold">
              Your locations
            </p>
            <h3 className="mt-2 font-display text-3xl">Manage each menu</h3>
          </div>
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          {(["nairobi", "diani"] as const).map((key) => {
            const entry = store[key];
            const count = entry.menu.categories.reduce(
              (total, category) => total + category.items.length,
              0,
            );

            return (
              <div
                key={key}
                className="border border-havana-espresso/10 bg-white p-6 sm:p-8"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-[9px] uppercase tracking-[0.2em] text-havana-gold">
                      Havana Bar & Restaurant
                    </p>
                    <h4 className="mt-2 font-display text-4xl">
                      {entry.menu.location}
                    </h4>
                  </div>
                  <span className="bg-havana-cream px-3 py-2 text-[9px] uppercase tracking-wider">
                    Active menu
                  </span>
                </div>

                <p className="mt-4 text-xs leading-6 text-havana-muted">
                  {entry.location.address}
                </p>

                <div className="mt-7 grid grid-cols-2 gap-4 border-y border-havana-espresso/10 py-5">
                  <div>
                    <p className="text-2xl font-display">
                      {entry.menu.categories.length}
                    </p>
                    <p className="mt-1 text-[9px] uppercase tracking-wider text-havana-muted">
                      Categories
                    </p>
                  </div>
                  <div>
                    <p className="text-2xl font-display">{count}</p>
                    <p className="mt-1 text-[9px] uppercase tracking-wider text-havana-muted">
                      Menu items
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between">
                  <span className="text-[10px] text-havana-muted">
                    {entry.location.phone}
                  </span>
                  <button
                    onClick={() => onLocation(key)}
                    className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-wider text-havana-burgundy hover:text-havana-gold"
                  >
                    Edit menu <ArrowUpRight size={14} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="border border-havana-gold/20 bg-havana-espresso p-6 text-white sm:p-8">
        <p className="text-[9px] uppercase tracking-[0.2em] text-havana-gold">
          Demonstration environment
        </p>
        <h3 className="mt-3 font-display text-3xl">
          A simpler way to manage Havana.
        </h3>
        <p className="mt-3 max-w-2xl text-xs leading-6 text-white/60">
          Menu edits are stored locally in this browser. A production version
          can connect this same management interface to a central database so
          that updates are shared across devices and locations.
        </p>
      </div>
    </div>
  );
}

function StatCard({
  label,
  value,
  detail,
  icon,
}: {
  label: string;
  value: string | number;
  detail: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="border border-havana-espresso/10 bg-white p-5">
      <div className="flex items-center justify-between">
        <p className="text-[9px] font-semibold uppercase tracking-[0.15em] text-havana-muted">
          {label}
        </p>
        <span className="text-havana-gold">{icon}</span>
      </div>
      <p className="mt-5 font-display text-4xl">{value}</p>
      <p className="mt-1 text-[10px] text-havana-muted">{detail}</p>
    </div>
  );
}

function MenuManager({
  locationKey,
  onLocationChange,
  categories,
  onSave,
}: {
  locationKey: MenuLocationKey;
  onLocationChange: (key: MenuLocationKey) => void;
  categories: MenuCategory[];
  onSave: (categories: MenuCategory[]) => void;
}) {
  const [selectedCategory, setSelectedCategory] = useState(
    categories[0]?.id ?? "",
  );
  const [search, setSearch] = useState("");
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [itemModalOpen, setItemModalOpen] = useState(false);
  const [categoryModalOpen, setCategoryModalOpen] = useState(false);
  const [categoryName, setCategoryName] = useState("");

  useEffect(() => {
    if (!categories.some((category) => category.id === selectedCategory)) {
      setSelectedCategory(categories[0]?.id ?? "");
    }
  }, [categories, selectedCategory]);

  const activeCategory = categories.find(
    (category) => category.id === selectedCategory,
  );

  const filteredItems = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!activeCategory) return [];

    if (!term) return activeCategory.items;

    return activeCategory.items.filter((item) =>
      `${item.name} ${item.description ?? ""}`.toLowerCase().includes(term),
    );
  }, [activeCategory, search]);

 function openNewItem() {
   setEditingItem(null);
   setItemModalOpen(true);
 } 

  function openEditItem(item: MenuItem) {
    setEditingItem(item);
    setItemModalOpen(true);
  }
  
  function handleSaveItem(item: MenuItem, categoryId: string) {
    const updatedCategories = categories.map((category) => {
      const withoutItem = category.items.filter(
        (existing) => existing.id !== item.id,
      );

      if (category.id === categoryId) {
        return {
          ...category,
          items: [...withoutItem, item],
        };
      }

      return {
        ...category,
        items: withoutItem,
      };
    });

    onSave(updatedCategories);
    setSelectedCategory(categoryId);
    setItemModalOpen(false);
  }

  function deleteItem(item: MenuItem) {
    if (!window.confirm(`Delete "${item.name}" from this menu?`)) return;

    onSave(
      categories.map((category) => ({
        ...category,
        items: category.items.filter((entry) => entry.id !== item.id),
      })),
    );
  }

  function addCategory() {
    const name = categoryName.trim();
    if (!name) return;

    const id = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

    if (categories.some((category) => category.id === id)) {
      window.alert("A category with that name already exists.");
      return;
    }

    const newCategory: MenuCategory = {
      id: `${id}-${Date.now()}`,
      name,
      items: [],
    };

    onSave([...categories, newCategory]);
    setSelectedCategory(newCategory.id);
    setCategoryName("");
    setCategoryModalOpen(false);
  }

  function deleteCategory(category: MenuCategory) {
    if (
      !window.confirm(
        `Delete "${category.name}" and all ${category.items.length} items inside it?`,
      )
    ) {
      return;
    }

    const remaining = categories.filter((entry) => entry.id !== category.id);
    onSave(remaining);
    setSelectedCategory(remaining[0]?.id ?? "");
  }

  return (
    <div className="space-y-7">
      <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div>
          <p className="text-[9px] uppercase tracking-[0.2em] text-havana-gold">
            Menu workspace
          </p>
          <h2 className="mt-2 font-display text-4xl">Manage your offerings.</h2>
          <p className="mt-2 text-xs text-havana-muted">
            Edit dishes, descriptions, prices and categories.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {(["nairobi", "diani"] as const).map((key) => (
            <button
              key={key}
              onClick={() => onLocationChange(key)}
              className={`border px-5 py-3 text-[10px] font-semibold uppercase tracking-wider transition ${
                locationKey === key
                  ? "border-havana-espresso bg-havana-espresso text-white"
                  : "border-havana-espresso/15 bg-white hover:border-havana-gold"
              }`}
            >
              {key}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[260px_1fr]">
        <aside className="border border-havana-espresso/10 bg-white p-5">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <p className="text-[9px] uppercase tracking-[0.18em] text-havana-muted">
                Menu structure
              </p>
              <h3 className="mt-1 font-display text-2xl">Categories</h3>
            </div>
            <button
              onClick={() => setCategoryModalOpen(true)}
              aria-label="Add category"
              className="flex size-9 items-center justify-center bg-havana-espresso text-white transition hover:bg-havana-burgundy"
            >
              <Plus size={17} />
            </button>
          </div>

          <div className="space-y-1">
            {categories.map((category) => (
              <div
                key={category.id}
                className={`group flex items-center gap-2 ${
                  selectedCategory === category.id
                    ? "bg-havana-cream"
                    : "hover:bg-havana-cream/60"
                }`}
              >
                <button
                  onClick={() => {
                    setSelectedCategory(category.id);
                    setSearch("");
                  }}
                  className={`min-w-0 flex-1 px-3 py-3 text-left text-xs ${
                    selectedCategory === category.id
                      ? "font-semibold text-havana-burgundy"
                      : "text-havana-espresso/70"
                  }`}
                >
                  <span className="block truncate">{category.name}</span>
                  <span className="mt-1 block text-[9px] font-normal text-havana-muted">
                    {category.items.length} items
                  </span>
                </button>
                <button
                  onClick={() => deleteCategory(category)}
                  aria-label={`Delete ${category.name}`}
                  className="mr-2 p-2 text-havana-muted opacity-0 transition hover:text-red-700 group-hover:opacity-100 focus:opacity-100"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            ))}
          </div>

          {categories.length === 0 && (
            <p className="py-6 text-center text-xs text-havana-muted">
              No categories yet. Add one to get started.
            </p>
          )}
        </aside>

        <section className="min-w-0 border border-havana-espresso/10 bg-white">
          <div className="flex flex-col gap-4 border-b border-havana-espresso/10 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-7">
            <div>
              <p className="text-[9px] uppercase tracking-[0.18em] text-havana-gold">
                {locationKey} menu
              </p>
              <h3 className="mt-1 font-display text-3xl">
                {activeCategory?.name ?? "Select a category"}
              </h3>
              <p className="mt-1 text-[10px] text-havana-muted">
                {activeCategory?.items.length ?? 0} menu items
              </p>
            </div>

            <button
              onClick={openNewItem}
              disabled={!activeCategory}
              className="inline-flex items-center justify-center gap-2 bg-havana-burgundy px-5 py-3 text-[10px] font-semibold uppercase tracking-wider text-white transition hover:bg-havana-espresso disabled:cursor-not-allowed disabled:opacity-40"
            >
              <CirclePlus size={15} /> Add menu item
            </button>
          </div>

          <div className="border-b border-havana-espresso/10 p-5 sm:px-7">
            <div className="relative max-w-md">
              <Search
                size={15}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-havana-muted"
              />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search this category..."
                className="w-full border border-havana-espresso/15 bg-havana-cream/40 py-3 pl-9 pr-3 text-xs outline-none focus:border-havana-gold"
              />
            </div>
          </div>

          <div className="divide-y divide-havana-espresso/10">
            {filteredItems.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between gap-4 px-5 py-5 sm:flex-row sm:items-center sm:px-7"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className="font-display text-2xl">{item.name}</h4>
                    {item.priceOptions && (
                      <span className="bg-havana-cream px-2 py-1 text-[8px] uppercase tracking-wider text-havana-muted">
                        Multiple prices
                      </span>
                    )}
                    {item.options && (
                      <span className="bg-havana-cream px-2 py-1 text-[8px] uppercase tracking-wider text-havana-muted">
                        Options
                      </span>
                    )}
                  </div>
                  <p className="mt-1 line-clamp-2 max-w-2xl text-[11px] leading-5 text-havana-muted">
                    {item.description || "No description provided."}
                  </p>
                  <p className="mt-2 text-xs font-semibold text-havana-burgundy">
                    {item.price !== undefined
                      ? `KSh ${item.price.toLocaleString("en-KE")}`
                      : item.priceOptions?.length
                        ? `${item.priceOptions.length} price options`
                        : "Price not set"}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <button
                    onClick={() => openEditItem(item)}
                    className="inline-flex items-center gap-2 border border-havana-espresso/15 px-4 py-2.5 text-[9px] uppercase tracking-wider transition hover:border-havana-gold"
                  >
                    <Edit3 size={13} /> Edit
                  </button>
                  <button
                    onClick={() => deleteItem(item)}
                    aria-label={`Delete ${item.name}`}
                    className="flex size-9 items-center justify-center border border-havana-espresso/15 text-havana-muted transition hover:border-red-300 hover:text-red-700"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </article>
            ))}

            {filteredItems.length === 0 && (
              <div className="px-5 py-16 text-center">
                <Utensils size={25} className="mx-auto text-havana-muted/50" />
                <p className="mt-4 font-display text-2xl">
                  {activeCategory ? "No items found" : "No category selected"}
                </p>
                <p className="mt-2 text-xs text-havana-muted">
                  {activeCategory
                    ? "Try a different search or add a new menu item."
                    : "Create a category to start building this menu."}
                </p>
              </div>
            )}
          </div>
        </section>
      </div>

      {itemModalOpen && (
        <Modal
          title={editingItem ? "Edit menu item" : "Add menu item"}
          onClose={() => setItemModalOpen(false)}
        >
          <MenuItemEditor
            item={editingItem}
            categories={categories}
            initialCategory={selectedCategory}
            onSave={handleSaveItem}
            onCancel={() => setItemModalOpen(false)}
          />
        </Modal>
      )}

      {categoryModalOpen && (
        <Modal title="Add category" onClose={() => setCategoryModalOpen(false)}>
          <div className="space-y-5">
            <Field label="Category name">
              <input
                autoFocus
                value={categoryName}
                onChange={(event) => setCategoryName(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") addCategory();
                }}
                placeholder="e.g. Signature Cocktails"
                className={fieldClass}
              />
            </Field>
            <div className="flex justify-end gap-2 border-t border-havana-espresso/10 pt-5">
              <button
                onClick={() => setCategoryModalOpen(false)}
                className="border border-havana-espresso/15 px-5 py-3 text-[10px] uppercase tracking-wider"
              >
                Cancel
              </button>
              <button
                onClick={addCategory}
                disabled={!categoryName.trim()}
                className="bg-havana-burgundy px-5 py-3 text-[10px] font-semibold uppercase tracking-wider text-white hover:bg-havana-espresso disabled:opacity-40"
              >
                Add category
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

const fieldClass =
  "mt-2 w-full border border-havana-espresso/15 bg-white px-3 py-3 text-xs outline-none transition focus:border-havana-gold";

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block text-[9px] font-semibold uppercase tracking-[0.15em] text-havana-muted">
      {label}
      {children}
    </label>
  );
}

function Modal({
  title,
  children,
  onClose,
}: {
  title: string;
  children: React.ReactNode;
  onClose: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto bg-havana-espresso/65 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="my-auto w-full max-w-lg bg-white p-6 shadow-2xl sm:p-8">
        <div className="mb-6 flex items-center justify-between">
          <h3 className="font-display text-3xl">{title}</h3>
          <button
            onClick={onClose}
            aria-label="Close dialog"
            className="text-havana-muted transition hover:text-havana-espresso"
          >
            <X size={20} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

function SettingsPanel({ onReset }: { onReset: () => void }) {
  return (
    <div className="max-w-3xl space-y-7">
      <div>
        <p className="text-[9px] uppercase tracking-[0.2em] text-havana-gold">
          Workspace configuration
        </p>
        <h2 className="mt-2 font-display text-4xl">Settings</h2>
        <p className="mt-2 text-xs text-havana-muted">
          Manage the demonstration environment.
        </p>
      </div>

      <div className="border border-havana-espresso/10 bg-white p-6 sm:p-8">
        <h3 className="font-display text-2xl">Menu data</h3>
        <p className="mt-2 text-xs leading-6 text-havana-muted">
          Your edits are stored in this browser. Resetting restores both
          locations to the original menu data supplied for this demonstration.
        </p>

        <button
          onClick={onReset}
          className="mt-6 inline-flex items-center gap-2 border border-red-800/20 px-5 py-3 text-[10px] font-semibold uppercase tracking-wider text-red-800 transition hover:bg-red-50"
        >
          <RotateCcw size={14} /> Restore original menus
        </button>
      </div>

      <div className="border border-havana-gold/20 bg-havana-espresso p-6 text-white sm:p-8">
        <p className="text-[9px] uppercase tracking-[0.2em] text-havana-gold">
          Demo environment
        </p>
        <h3 className="mt-3 font-display text-2xl">Local browser storage</h3>
        <p className="mt-2 text-xs leading-6 text-white/60">
          This dashboard is intended for demonstration. It does not provide
          secure user authentication or shared multi-device data. A production
          release should use a server-side database and authenticated admin
          access.
        </p>
      </div>
    </div>
  );
}
