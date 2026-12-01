"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Clock3,
  MapPin,
  Phone,
  Search,
  ShoppingBag,
} from "lucide-react";
import type { LocationData, MenuData } from "@/types/menu";
import { useMenuData } from "@/lib/menu/useMenuData";

type MenuPageProps = {
  menu: MenuData;
  location: LocationData;
};

export default function MenuPage({ menu: initialMenu, location }: MenuPageProps) {
  const menu = useMenuData(initialMenu);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState(
    menu.categories[0]?.id ?? "",
  );

  const filteredCategories = useMemo(() => {
    const term = search.trim().toLowerCase();

    return menu.categories
      .map((category) => ({
        ...category,
        items: category.items.filter((item) => {
          if (item.available === false) return false;

          if (!term) return true;

          const searchableText = [
            item.name,
            item.description ?? "",
            ...(item.options ?? []).flatMap((option) => [
              option.label,
              ...option.choices,
            ]),
          ]
            .join(" ")
            .toLowerCase();

          return searchableText.includes(term);
        }),
      }))
      .filter((category) => category.items.length > 0);
  }, [menu.categories, search]);
  const totalResults = filteredCategories.reduce(
    (total, category) => total + category.items.length,
    0,
  );

  function navigateToCategory(categoryId: string) {
    setActiveCategory(categoryId);

    document.getElementById(categoryId)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  function formatPrice(price: number) {
    return `KSh ${price.toLocaleString("en-KE")}`;
  }

  return (
    <main className="min-h-screen bg-havana-cream pt-[82px] text-havana-espresso lg:pt-[94px]">
      {/* Header */}
      <header className="border-b border-havana-espresso/10 bg-havana-espresso text-havana-cream">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 lg:px-10">
          <Link href="/" className="group flex flex-col">
            <span className="font-display text-3xl tracking-[0.12em]">
              HAVANA
            </span>
            <span className="text-[9px] uppercase tracking-[0.3em] text-havana-ivory/60">
              Dining · Drinks · Experiences
            </span>
          </Link>

          <div className="hidden items-center gap-7 md:flex">
            <Link
              href="/"
              className="text-xs uppercase tracking-[0.15em] text-havana-ivory/70 transition hover:text-white"
            >
              Home
            </Link>
            <Link
              href="/nairobi"
              className={`text-xs uppercase tracking-[0.15em] transition hover:text-white ${
                menu.location === "Nairobi"
                  ? "text-havana-gold"
                  : "text-havana-ivory/70"
              }`}
            >
              Nairobi
            </Link>
            <Link
              href="/diani"
              className={`text-xs uppercase tracking-[0.15em] transition hover:text-white ${
                menu.location === "Diani"
                  ? "text-havana-gold"
                  : "text-havana-ivory/70"
              }`}
            >
              Diani
            </Link>
          </div>

          <a
            href={`tel:${location.phone.replace(/\s/g, "")}`}
            className="flex items-center gap-2 border border-havana-gold/60 px-4 py-2.5 text-[10px] uppercase tracking-[0.15em] transition hover:bg-havana-gold hover:text-white"
          >
            <Phone size={13} />
            <span className="hidden sm:inline">Call us</span>
          </a>
        </div>
      </header>

      {/* Menu introduction */}
      <section className="relative overflow-hidden bg-havana-espresso px-5 pb-16 pt-12 text-center text-havana-cream md:pb-20 md:pt-16">
        <div className="pointer-events-none absolute inset-0 opacity-[0.06]">
          <div className="absolute -left-20 -top-32 h-80 w-80 rounded-full border border-havana-gold" />
          <div className="absolute -right-20 -bottom-48 h-96 w-96 rounded-full border border-havana-gold" />
        </div>

        <div className="relative mx-auto max-w-3xl">
          <p className="eyebrow mb-5 text-havana-gold">Explore our menu</p>

          <h1 className="font-display text-5xl font-light tracking-wide sm:text-6xl md:text-7xl">
            {menu.location}
          </h1>

          <div className="mx-auto my-6 h-px w-16 bg-havana-gold" />

          <p className="mx-auto max-w-xl text-sm leading-7 text-havana-ivory/70">
            Explore our selection of food, drinks and favourites. Find something
            to enjoy at Havana {menu.location}.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href={menu.location === "Nairobi" ? "/diani" : "/nairobi"}
              className="inline-flex items-center gap-2 border border-havana-ivory/30 px-5 py-3 text-[10px] uppercase tracking-[0.15em] transition hover:border-havana-gold hover:text-havana-gold"
            >
              Explore {menu.location === "Nairobi" ? "Diani" : "Nairobi"}
              <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </section>

      {/* Location details */}
      <section className="border-b border-havana-espresso/10 bg-white">
        <div className="mx-auto grid max-w-7xl gap-5 px-5 py-6 sm:grid-cols-2 lg:grid-cols-4 lg:px-10">
          <div className="flex items-start gap-3">
            <MapPin className="mt-1 shrink-0 text-havana-gold" size={17} />
            <div>
              <p className="text-[9px] uppercase tracking-[0.18em] text-havana-muted">
                Find us
              </p>
              <p className="mt-1 text-xs leading-5">{location.address}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Phone className="mt-1 shrink-0 text-havana-gold" size={17} />
            <div>
              <p className="text-[9px] uppercase tracking-[0.18em] text-havana-muted">
                Contact
              </p>
              <a
                href={`tel:${location.phone.replace(/\s/g, "")}`}
                className="mt-1 block text-xs hover:text-havana-gold"
              >
                {location.phone}
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Clock3 className="mt-1 shrink-0 text-havana-gold" size={17} />
            <div>
              <p className="text-[9px] uppercase tracking-[0.18em] text-havana-muted">
                Opening hours
              </p>
              <p className="mt-1 text-xs">
                {location.hours ?? "Contact us for opening hours"}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <ShoppingBag className="mt-1 shrink-0 text-havana-gold" size={17} />
            <div>
              <p className="text-[9px] uppercase tracking-[0.18em] text-havana-muted">
                Order from
              </p>
              <p className="mt-1 text-xs">
                {location.orderingPlatforms.join(" · ")}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Menu search and category navigation */}
      <section className="sticky top-[82px] z-40 border-b border-havana-espresso/10 bg-havana-cream/95 backdrop-blur-md lg:top-[94px]">
        <div className="mx-auto max-w-7xl px-5 py-4 lg:px-10">
          <div className="relative mx-auto max-w-xl">
            <Search
              size={17}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-havana-muted"
            />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search dishes, drinks and ingredients..."
              className="w-full border border-havana-espresso/15 bg-white py-3 pl-11 pr-4 text-sm outline-none transition placeholder:text-havana-muted/70 focus:border-havana-gold"
            />
          </div>

          <nav className="mt-4 flex gap-2 overflow-x-auto pb-1">
            {filteredCategories.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => navigateToCategory(category.id)}
                className={`shrink-0 border px-4 py-2 text-[9px] uppercase tracking-[0.13em] transition ${
                  activeCategory === category.id
                    ? "border-havana-espresso bg-havana-espresso text-havana-cream"
                    : "border-havana-espresso/15 bg-transparent text-havana-espresso/65 hover:border-havana-gold hover:text-havana-espresso"
                }`}
              >
                {category.name}
              </button>
            ))}
          </nav>
        </div>
      </section>

      {/* Menu categories */}
      <section className="mx-auto max-w-7xl px-5 py-14 lg:px-10 lg:py-20">
        <div className="mb-12 flex flex-col items-center text-center">
          <p className="eyebrow text-havana-gold">Made to be enjoyed</p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl">The Menu</h2>
          <div className="mt-5 h-px w-12 bg-havana-gold" />
          <p className="mt-5 max-w-xl text-xs leading-6 text-havana-muted">
            Browse the menu by category or search for a particular dish, drink
            or ingredient.
          </p>
        </div>

        {totalResults > 0 ? (
          <div className="space-y-16">
            {filteredCategories.map((category) => (
              <section
                key={category.id}
                id={category.id}
                className="scroll-mt-44"
              >
                <div className="mb-7 flex items-end justify-between border-b border-havana-espresso/15 pb-4">
                  <div>
                    <p className="eyebrow text-havana-gold">
                      Havana {menu.location}
                    </p>
                    <h3 className="mt-2 font-display text-3xl sm:text-4xl">
                      {category.name}
                    </h3>
                    {category.description && (
                      <p className="mt-2 text-xs text-havana-muted">
                        {category.description}
                      </p>
                    )}
                  </div>

                  <span className="pb-1 text-[10px] text-havana-muted">
                    {category.items.length} items
                  </span>
                </div>

                <div className="grid gap-x-12 md:grid-cols-2">
                  {category.items.map((item) => (
                    <article
                      key={item.id}
                      className="border-b border-havana-espresso/10 py-5"
                    >
                      <div className="flex items-start justify-between gap-5">
                        <h4 className="font-display text-xl leading-snug sm:text-2xl">
                          {item.name}
                        </h4>

                        {item.price !== undefined && (
                          <span className="shrink-0 pt-1 text-xs font-medium text-havana-burgundy">
                            {formatPrice(item.price)}
                          </span>
                        )}
                      </div>

                      {item.description && (
                        <p className="mt-2 max-w-lg text-xs leading-6 text-havana-muted">
                          {item.description}
                        </p>
                      )}

                      {item.priceOptions && (
                        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
                          {item.priceOptions.map((option) => (
                            <span
                              key={option.label}
                              className="text-[10px] text-havana-muted"
                            >
                              {option.label}:{" "}
                              <strong className="font-medium text-havana-burgundy">
                                {formatPrice(option.price)}
                              </strong>
                            </span>
                          ))}
                        </div>
                      )}

                      {item.options && item.options.length > 0 && (
                        <div className="mt-3 space-y-2">
                          {item.options.map((option) => (
                            <div key={option.label}>
                              <p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-havana-gold">
                                {option.label}
                                {option.additionalPrice
                                  ? ` · Add KSh ${option.additionalPrice.toLocaleString("en-KE")}`
                                  : ""}
                              </p>
                              <p className="mt-1 text-[10px] leading-5 text-havana-muted">
                                {option.choices.join(" / ")}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}
                    </article>
                  ))}
                </div>
              </section>
            ))}
          </div>
        ) : (
          <div className="py-20 text-center">
            <Search size={28} className="mx-auto text-havana-muted/50" />
            <h3 className="mt-5 font-display text-3xl">No matching items</h3>
            <p className="mt-2 text-xs text-havana-muted">
              Try another dish, drink or ingredient.
            </p>
            <button
              type="button"
              onClick={() => setSearch("")}
              className="mt-6 border border-havana-espresso px-5 py-3 text-[10px] uppercase tracking-[0.15em] transition hover:bg-havana-espresso hover:text-white"
            >
              Clear search
            </button>
          </div>
        )}
      </section>

      {/* Ordering and payment */}
      <section className="bg-havana-espresso px-5 py-16 text-havana-cream lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 md:items-center">
          <div>
            <p className="eyebrow text-havana-gold">Visit or order</p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl">
              Enjoy Havana
            </h2>
            <p className="mt-4 max-w-md text-xs leading-6 text-havana-ivory/65">
              Join us at our {menu.location} location or order through our
              available delivery platforms.
            </p>
          </div>

          <div className="border border-havana-ivory/15 p-6 sm:p-8">
            <p className="text-[9px] uppercase tracking-[0.18em] text-havana-gold">
              Location details
            </p>
            <p className="mt-3 text-sm">{location.address}</p>
            <p className="mt-2 text-sm text-havana-ivory/65">
              {location.phone}
            </p>

            <div className="mt-6 border-t border-havana-ivory/15 pt-5">
              <p className="text-[9px] uppercase tracking-[0.18em] text-havana-gold">
                M-Pesa Till
              </p>
              <p className="mt-2 font-display text-3xl tracking-wider">
                {location.tillNumber}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              {location.orderingPlatforms.map((platform) => (
                <a
                  key={platform}
                  href={
                    platform.toLowerCase() === "glovo"
                      ? "https://glovoapp.com/"
                      : "https://www.ubereats.com/"
                  }
                  target="_blank"
                  rel="noreferrer"
                  className="border border-havana-gold/60 px-4 py-3 text-[9px] uppercase tracking-[0.14em] transition hover:bg-havana-gold"
                >
                  Order via {platform}
                </a>
              ))}
            </div>

            <a
              href={`mailto:${location.email}`}
              className="mt-5 inline-block text-xs text-havana-ivory/65 underline underline-offset-4 transition hover:text-white"
            >
              {location.email}
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1d1012] px-5 py-8 text-center text-havana-ivory/50">
        <Link
          href="/"
          className="font-display text-2xl tracking-[0.15em] text-havana-cream"
        >
          HAVANA
        </Link>
        <p className="mt-2 text-[9px] uppercase tracking-[0.2em]">
          Dining · Drinks · Experiences
        </p>
        <div className="mt-6 flex justify-center gap-6 text-[9px] uppercase tracking-[0.15em]">
          <Link href="/" className="transition hover:text-white">
            Home
          </Link>
          <Link href="/nairobi" className="transition hover:text-white">
            Nairobi
          </Link>
          <Link href="/diani" className="transition hover:text-white">
            Diani
          </Link>
        </div>
        <p className="mt-6 text-[9px]">© 2026 Havana Bar & Restaurant</p>
      </footer>
    </main>
  );
}
