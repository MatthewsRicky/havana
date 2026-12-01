import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ArrowUp } from "lucide-react";
import { siteConfig } from "@/data/site";

export default function Footer() {
  return (
    <footer className="bg-havana-espresso text-white">
      <div className="section-padding pb-10 pt-20">
        <div className="grid gap-14 border-b border-white/15 pb-16 md:grid-cols-2 lg:grid-cols-[1.4fr_0.7fr_0.7fr_1fr]">
          <div>
            <Link href="/" className="inline-block">
              <Image
                src="/images/havana/logo-havana.png"
                alt="Havana Logo"
                width={130}
                height={40}
              />
            </Link>

            <p className="mt-4 max-w-xs text-sm leading-7 text-white/50">
              Dining, drinks and experiences. Discover Havana in Nairobi and
              Diani.
            </p>
          </div>

          <div>
            <h3 className="eyebrow text-havana-gold">Explore</h3>

            <nav className="mt-6 flex flex-col gap-4">
              {siteConfig.navigation.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="w-fit text-sm text-white/65 transition-colors hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div>
            <h3 className="eyebrow text-havana-gold">Our menus</h3>

            <nav className="mt-6 flex flex-col gap-4">
              {siteConfig.locations.map((location) => (
                <Link
                  key={location.name}
                  href={location.href}
                  className="flex w-fit items-center gap-2 text-sm text-white/65 transition-colors hover:text-white"
                >
                  Havana {location.name}
                  <ArrowUpRight size={13} />
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h3 className="eyebrow text-havana-gold">Get in touch</h3>

            <p className="mt-6 max-w-xs text-sm leading-7 text-white/55">
              Planning a visit or have an enquiry? Get in touch with your
              preferred Havana location.
            </p>

            <a
              href="#locations"
              className="mt-5 inline-flex items-center gap-3 border-b border-havana-gold pb-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-white"
            >
              Find a location
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-5 pt-8 text-[10px] uppercase tracking-[0.12em] text-white/40 sm:flex-row sm:items-center">
          <p>© 2026 Havana. All rights reserved..</p>

          <p>Dining · Drinks · Experiences</p>

          <a
            href="#home"
            className="flex items-center gap-2 transition-colors hover:text-white"
          >
            Back to top
            <ArrowUp size={13} />
          </a>
        </div>
      </div>
    </footer>
  );
}
