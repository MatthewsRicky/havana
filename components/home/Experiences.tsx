import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { images } from "@/data/site";
import Reveal from "@/components/ui/Reveal";

const experiences = [
  {
    number: "01",
    title: "Dining",
    description:
      "Discover delicious food, carefully prepared and made for sharing.",
    image: images.dining,
    alt: "Dining at Havana",
  },
  {
    number: "02",
    title: "Drinks",
    description:
      "Explore cocktails, refreshing drinks and moments worth lingering over.",
    image: images.cocktails,
    alt: "Drinks and cocktails at Havana",
  },
  {
    number: "03",
    title: "Entertainment",
    description:
      "Good music, great company and an atmosphere that brings people together.",
    image: images.entertainment,
    alt: "Entertainment and nightlife at Havana",
  },
];

export default function Experiences() {
  return (
    <section
      id="experiences"
      className="section-padding section-spacing bg-havana-espresso text-white"
    >
      <div className="mb-16 flex flex-col justify-between gap-7 md:flex-row md:items-end">
        <Reveal className="max-w-2xl">
          <span className="eyebrow flex items-center gap-3 text-havana-gold">
            <span className="h-px w-8 bg-havana-gold" />
            The Havana lifestyle
          </span>

          <h2 className="mt-6 font-display text-5xl leading-[0.95] sm:text-6xl lg:text-7xl">
            More ways to
            <br />
            <span className="italic text-havana-ivory">experience Havana.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.15} className="max-w-sm">
          <p className="text-sm leading-7 text-white/55">
            From the table to the bar and beyond, discover the different
            experiences that make every visit memorable.
          </p>
        </Reveal>
      </div>

      <div className="grid gap-8 md:grid-cols-3 md:gap-5">
        {experiences.map((experience, index) => (
          <Reveal key={experience.number} delay={index * 0.12}>
            <article
              className={`group ${
                index === 1 ? "md:mt-16" : index === 2 ? "md:mt-8" : ""
              }`}
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-white/5">
                <Image
                  src={experience.image}
                  alt={experience.alt}
                  fill
                  sizes="(max-width: 768px) 90vw, 30vw"
                  className="image-cover transition-transform duration-1000 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-80" />

                <span className="absolute left-5 top-5 text-xs tracking-[0.2em] text-white/75">
                  {experience.number}
                </span>

                <div className="absolute inset-x-6 bottom-7">
                  <h3 className="font-display text-4xl sm:text-5xl">
                    {experience.title}
                  </h3>
                  <p className="mt-3 max-w-xs text-xs leading-6 text-white/70">
                    {experience.description}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-b border-white/20 pb-4">
                <span className="eyebrow text-white/50">
                  Explore the experience
                </span>
                <ArrowUpRight
                  size={17}
                  className="text-havana-gold transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
