import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";

export default function Reservations() {
  return (
    <section
      id="reservations"
      className="relative overflow-hidden bg-havana-espresso text-white"
    >
      <div className="grid min-h-[580px] lg:grid-cols-2">
        <div className="section-padding flex flex-col justify-center py-20 lg:py-28">
          <Reveal>
            <span className="eyebrow flex items-center gap-3 text-havana-gold">
              <span className="h-px w-8 bg-havana-gold" />
              Your table awaits
            </span>

            <h2 className="mt-7 max-w-xl font-display text-6xl leading-[0.9] sm:text-7xl lg:text-8xl">
              Make room
              <br />
              for <span className="italic text-havana-ivory">Havana.</span>
            </h2>

            <p className="mt-8 max-w-md text-sm leading-7 text-white/60">
              Planning a night out, a special occasion or simply a good meal?
              Choose your preferred location and explore what's waiting for you.
            </p>

            <Link
              href="#locations"
              className="group mt-10 inline-flex w-fit items-center gap-6 bg-havana-burgundy px-7 py-5 text-[10px] font-semibold uppercase tracking-[0.17em] transition-colors hover:bg-havana-gold"
            >
              Find your Havana
              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </Link>
          </Reveal>
        </div>

        <div className="relative min-h-[360px] lg:min-h-full">
          <Image
            src="/images/havana/havana-8.jpg"
            alt="An evening at Havana"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="image-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-havana-espresso/30 via-transparent to-black/10 lg:bg-gradient-to-r lg:from-havana-espresso/20 lg:to-transparent" />
        </div>
      </div>
    </section>
  );
}
