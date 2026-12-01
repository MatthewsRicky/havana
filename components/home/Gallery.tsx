import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { images } from "@/data/site";
import Reveal from "@/components/ui/Reveal";

export default function Gallery() {
  const galleryImages = [
    {
      src: images.gallery[0],
      alt: "Havana dining experience",
      className: "aspect-[4/5]",
    },
    {
      src: images.gallery[1],
      alt: "Havana food and drinks",
      className: "aspect-[5/4]",
    },
    {
      src: images.gallery[2],
      alt: "Havana atmosphere",
      className: "aspect-[5/4]",
    },
    {
      src: images.gallery[3],
      alt: "Havana entertainment",
      className: "aspect-[4/5]",
    },
  ];

  return (
    <section className="section-padding section-spacing bg-havana-cream">
      <div className="mb-14 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <Reveal>
          <span className="eyebrow text-havana-gold">Moments at Havana</span>
          <h2 className="mt-5 font-display text-5xl leading-none text-havana-espresso sm:text-6xl lg:text-7xl">
            A glimpse into
            <br />
            <span className="italic text-havana-burgundy">our world.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.15}>
          <p className="max-w-sm text-sm leading-7 text-havana-espresso/60">
            The food, the atmosphere and the moments that make a visit to Havana
            worth remembering.
          </p>
        </Reveal>
      </div>

      <div className="grid grid-cols-2 items-start gap-3 md:grid-cols-4 md:gap-5">
        {galleryImages.map((item, index) => (
          <Reveal
            key={item.src}
            delay={index * 0.1}
            className={index === 1 || index === 3 ? "md:mt-14" : ""}
          >
            <div
              className={`group relative overflow-hidden bg-havana-ivory ${item.className}`}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="image-cover transition-transform duration-1000 group-hover:scale-105"
              />
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.2}>
        <div className="mt-10 flex justify-center">
          <a
            href="#locations"
            className="group inline-flex items-center gap-4 border-b border-havana-gold pb-3 text-[10px] font-semibold uppercase tracking-[0.17em] text-havana-burgundy"
          >
            Discover Havana
            <ArrowUpRight
              size={15}
              className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>
        </div>
      </Reveal>
    </section>
  );
}
