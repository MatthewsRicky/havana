import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { siteConfig } from "@/data/site";

export default function MenuPreview() {
  return (
    <section className="section-padding section-spacing bg-havana-ivory">
      <div className="mx-auto max-w-3xl text-center">
        <Reveal>
          <span className="eyebrow text-havana-gold">
            Something for every occasion
          </span>

          <h2 className="mt-6 font-display text-5xl leading-none text-havana-espresso sm:text-6xl lg:text-7xl">
            A taste of{" "}
            <span className="italic text-havana-burgundy">Havana.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-lg text-sm leading-7 text-havana-espresso/60">
            Explore our menus and discover what awaits at each of our locations.
          </p>
        </Reveal>
      </div>

      <div className="mt-16 grid gap-6 md:grid-cols-2">
        {siteConfig.locations.map((location, index) => (
          <Reveal key={location.name} delay={index * 0.15}>
            <Link
              href={location.href}
              className="group relative block overflow-hidden bg-havana-espresso"
            >
              <div className="relative aspect-[5/4] overflow-hidden">
                <Image
                  src={location.image}
                  alt={`${location.name} Havana`}
                  fill
                  sizes="(max-width: 768px) 90vw, 50vw"
                  className="image-cover transition-transform duration-1000 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/10 transition-opacity duration-500 group-hover:from-black/90" />

                <span className="absolute left-6 top-6 eyebrow text-white/75">
                  Havana · 0{index + 1}
                </span>

                <div className="absolute inset-x-6 bottom-7 flex items-end justify-between sm:inset-x-9 sm:bottom-9">
                  <div>
                    <p className="eyebrow text-havana-ivory">
                      Discover our menu
                    </p>
                    <h3 className="mt-2 font-display text-5xl text-white sm:text-6xl">
                      {location.name}
                    </h3>
                    <p className="mt-2 text-xs text-white/65">
                      {location.description}
                    </p>
                  </div>

                  <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-white/60 text-white transition-all duration-300 group-hover:border-havana-gold group-hover:bg-havana-gold group-hover:text-havana-espresso">
                    <ArrowUpRight size={20} />
                  </span>
                </div>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
