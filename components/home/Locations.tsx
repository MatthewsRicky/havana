import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { siteConfig } from "@/data/site";
import Reveal from "@/components/ui/Reveal";

export default function Locations() {
  return (
    <section
      id="locations"
      className="section-padding section-spacing bg-havana-ivory"
    >
      <div className="mx-auto max-w-2xl text-center">
        <Reveal>
          <span className="eyebrow text-havana-gold">
            Two destinations. One experience.
          </span>

          <h2 className="mt-6 font-display text-5xl leading-none text-havana-espresso sm:text-6xl lg:text-7xl">
            Find your{" "}
            <span className="italic text-havana-burgundy">Havana.</span>
          </h2>

          <p className="mt-6 text-sm leading-7 text-havana-espresso/60">
            Whether you're in the city or by the coast, discover your nearest
            Havana destination.
          </p>
        </Reveal>
      </div>

      <div className="mt-16 grid gap-6 md:grid-cols-2">
        {siteConfig.locations.map((location, index) => (
          <Reveal key={location.name} delay={index * 0.15}>
            <article className="group bg-havana-cream">
              <Link
                href={location.href}
                className="relative block aspect-[16/10] overflow-hidden"
              >
                <Image
                  src={location.image}
                  alt={`Havana ${location.name}`}
                  fill
                  sizes="(max-width: 768px) 90vw, 50vw"
                  className="image-cover transition-transform duration-1000 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10" />

                <span className="absolute left-6 top-6 eyebrow text-white">
                  Havana · 0{index + 1}
                </span>

                <span className="absolute bottom-6 right-6 flex size-12 items-center justify-center rounded-full border border-white/70 text-white transition-all group-hover:border-havana-gold group-hover:bg-havana-gold group-hover:text-havana-espresso">
                  <ArrowUpRight size={19} />
                </span>
              </Link>

              <div className="flex flex-col justify-between gap-5 p-7 sm:flex-row sm:items-center sm:p-9">
                <div>
                  <div className="flex items-center gap-2 text-havana-gold">
                    <MapPin size={13} />
                    <span className="eyebrow">Kenya</span>
                  </div>

                  <h3 className="mt-3 font-display text-4xl text-havana-espresso">
                    {location.name}
                  </h3>

                  <p className="mt-2 text-xs text-havana-espresso/55">
                    {location.description}
                  </p>
                </div>

                <Link
                  href={location.href}
                  className="inline-flex items-center gap-3 border-b border-havana-gold pb-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-havana-burgundy"
                >
                  Explore location
                  <ArrowUpRight size={14} />
                </Link>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
