"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { siteConfig } from "@/data/site";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [locationsOpen, setLocationsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const closeMenu = () => {
    setMobileOpen(false);
    setLocationsOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-black/5 bg-havana-cream/95 shadow-sm backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="section-padding">
        <div className="flex h-[82px] items-center justify-between lg:h-[94px]">
          {/* Brand */}
          <Link
            href="/"
            onClick={closeMenu}
            className={`relative z-50 flex flex-col leading-none items-center transition-colors ${
              scrolled ? "text-havana-espresso" : "text-white"
            }`}
          >
            <Image
              src="/images/havana/logo-havana.png"
              alt="Havana Logo"
              width={110}
              height={40}
            />
            
            <span className="mt-2 text-[8px] font-medium uppercase tracking-[0.34em]">
              Dining · Drinks · Experiences
            </span>
          </Link>

          {/* Desktop navigation */}
          <nav
            className={`hidden items-center gap-8 xl:gap-10 lg:flex ${
              scrolled ? "text-havana-espresso" : "text-white"
            }`}
          >
            {siteConfig.navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="group relative py-2 text-[11px] font-medium uppercase tracking-[0.15em]"
              >
                {item.label}
                <span className="absolute bottom-0 left-0 h-px w-0 bg-current transition-all duration-300 group-hover:w-full" />
              </a>
            ))}

            {/* Locations dropdown */}
            <div className="group relative">
              <button
                type="button"
                onClick={() => setLocationsOpen(!locationsOpen)}
                className="flex items-center gap-1 py-2 text-[11px] font-medium uppercase tracking-[0.15em]"
                aria-expanded={locationsOpen}
              >
                Menus
                <ChevronDown
                  size={13}
                  className={`transition-transform ${
                    locationsOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {locationsOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.2 }}
                    className="absolute right-0 top-full mt-4 w-56 border border-havana-espresso/10 bg-havana-cream p-2 text-havana-espresso shadow-xl"
                  >
                    {siteConfig.locations.map((location) => (
                      <Link
                        key={location.name}
                        href={location.href}
                        onClick={() => setLocationsOpen(false)}
                        className="flex items-center justify-between px-4 py-4 transition-colors hover:bg-havana-ivory"
                      >
                        <span>
                          <span className="block font-display text-xl">
                            {location.name}
                          </span>
                          <span className="text-[9px] uppercase tracking-wider text-havana-muted">
                            View menu
                          </span>
                        </span>
                        <ArrowUpRight size={15} />
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </nav>

          {/* Desktop CTA */}
          <a
            href="#reservations"
            className={`hidden items-center gap-3 border px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.16em] transition-all duration-300 lg:flex ${
              scrolled
                ? "border-havana-burgundy bg-havana-burgundy text-white hover:bg-havana-espresso"
                : "border-white/60 text-white hover:bg-white hover:text-havana-espresso"
            }`}
          >
            Reserve a table
            <ArrowUpRight size={14} />
          </a>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={mobileOpen}
            className={`relative z-50 flex size-11 items-center justify-center lg:hidden ${
              mobileOpen
                ? "text-white"
                : scrolled
                  ? "text-havana-espresso"
                  : "text-white"
            }`}
          >
            {mobileOpen ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>
      </div>

      {/* Mobile navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: "-3%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-3%" }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 flex min-h-screen flex-col bg-havana-espresso px-7 pb-10 pt-32 text-white lg:hidden"
          >
            <nav className="flex flex-col">
              {siteConfig.navigation.map((item, index) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  onClick={closeMenu}
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.06 }}
                  className="border-b border-white/10 py-5 font-display text-4xl"
                >
                  {item.label}
                </motion.a>
              ))}
            </nav>

            <div className="mt-8">
              <p className="eyebrow mb-4 text-havana-gold">Explore our menus</p>

              <div className="grid grid-cols-2 gap-3">
                {siteConfig.locations.map((location) => (
                  <Link
                    key={location.name}
                    href={location.href}
                    onClick={closeMenu}
                    className="border border-white/20 p-4 transition-colors hover:bg-white/10"
                  >
                    <span className="font-display text-2xl">
                      {location.name}
                    </span>
                    <span className="mt-1 block text-[9px] uppercase tracking-widest text-white/50">
                      View menu
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            <a
              href="#reservations"
              onClick={closeMenu}
              className="mt-auto flex items-center justify-between bg-havana-burgundy px-6 py-5 text-xs font-semibold uppercase tracking-[0.16em]"
            >
              Reserve a table
              <ArrowUpRight size={17} />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
