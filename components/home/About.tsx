import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { images } from "@/data/site";
import Reveal from "@/components/ui/Reveal";

export default function About() {
  return (
    <section
      id="about"
      className="section-padding section-spacing overflow-hidden bg-havana-cream"
    >
      <div className="grid items-center gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
        <Reveal direction="left">
          <div className="relative mx-auto max-w-[540px]">
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src={images.about}
                alt="The Havana experience"
                fill
                sizes="(max-width: 1024px) 90vw, 40vw"
                className="image-cover transition-transform duration-1000 hover:scale-105"
              />
            </div>

            <div className="absolute -bottom-7 -right-4 hidden h-36 w-36 items-center justify-center rounded-full border border-havana-gold bg-havana-cream text-center md:flex">
              <div>
                <span className="font-display text-4xl italic text-havana-burgundy">
                  H
                </span>
                <span className="mt-1 block text-[8px] uppercase tracking-[0.2em]">
                  The Havana experience
                </span>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="max-w-2xl">
          <Reveal>
            <span className="eyebrow flex items-center gap-3 text-havana-gold">
              <span className="h-px w-8 bg-havana-gold" />
              Discover Havana
            </span>
          </Reveal>

          <Reveal delay={0.1}>
            <h2 className="mt-7 font-display text-5xl font-medium leading-[0.98] tracking-tight text-havana-espresso sm:text-6xl lg:text-7xl">
              Good food.
              <br />
              Great company.
              <br />
              <span className="italic text-havana-burgundy">
                Unforgettable moments.
              </span>
            </h2>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-8 max-w-lg space-y-5 text-sm leading-8 text-havana-espresso/65">
              <p>
                Some places are simply somewhere to eat. Others become part of
                the moments you remember.
              </p>

              <p>
                At Havana, discover a setting for good food, crafted drinks,
                great company and experiences worth coming back for.
              </p>

              <p>
                Whether you're joining us in Nairobi or escaping to the coast in
                Diani, there's a Havana experience waiting for you.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.3}>
            <Link
              href="#experiences"
              className="group mt-10 inline-flex items-center gap-4 border-b border-havana-gold pb-3 text-[10px] font-semibold uppercase tracking-[0.17em] text-havana-burgundy"
            >
              Discover what we offer
              <ArrowUpRight
                size={15}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </Reveal>
        </div>
      </div>

      <Reveal delay={0.15}>
        <div className="mt-28 flex items-center justify-between border-t border-havana-espresso/15 pt-7">
          <span className="eyebrow text-havana-muted">
            A place to experience
          </span>
          <ArrowDownRight className="text-havana-gold" size={22} />
          <span className="eyebrow text-havana-muted">Nairobi · Diani</span>
        </div>
      </Reveal>
    </section>
  );
}
