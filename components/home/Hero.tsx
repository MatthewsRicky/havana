"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { images } from "@/data/site";

export default function Hero() {
  const reduceMotion = useReducedMotion();

  const fadeUp = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 25 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section
      id="home"
      className="relative flex min-h-[720px] h-[100svh] max-h-[1100px] w-full items-end overflow-hidden bg-havana-espresso text-white"
    >
      {/* Background photography */}
      <Image
        src={images.hero}
        alt="The Havana dining and entertainment experience"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Image overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/35 to-black/10" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25" />

      {/* Hero content */}
      <div className="section-padding relative z-10 w-full pb-20 pt-40 md:pb-28 lg:pb-32">
        <div className="max-w-5xl">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: reduceMotion ? 0 : 0.14,
                },
              },
            }}
          >
            <motion.div variants={fadeUp} transition={{ duration: 0.7 }}>
              <span className="eyebrow flex items-center gap-3 text-havana-ivory">
                <span className="h-px w-9 bg-havana-gold" />
                Nairobi · Diani · Kenya
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              transition={{ duration: 0.85 }}
              className="mt-7 font-display text-[clamp(4.5rem,11vw,10rem)] font-medium leading-[0.82] tracking-[-0.045em]"
            >
              More than
              <br />a destination.
              <span className="mt-2 block text-havana-ivory italic">
                An experience.
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              transition={{ duration: 0.75 }}
              className="mt-8 max-w-md text-sm leading-7 text-white/75 md:text-base"
            >
              Discover exceptional dining, crafted drinks and unforgettable
              moments. Welcome to Havana.
            </motion.p>

            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.75 }}
              className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <a
                href="#reservations"
                className="group flex items-center justify-center gap-5 bg-havana-burgundy px-7 py-5 text-[10px] font-semibold uppercase tracking-[0.17em] transition-colors hover:bg-havana-gold"
              >
                Reserve your experience
                <ArrowUpRight
                  size={16}
                  className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </a>

              <a
                href="#locations"
                className="group flex items-center justify-center gap-5 border border-white/50 bg-white/5 px-7 py-5 text-[10px] font-semibold uppercase tracking-[0.17em] backdrop-blur-sm transition-colors hover:bg-white hover:text-havana-espresso"
              >
                Discover our locations
                <ArrowUpRight size={16} />
              </a>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom information */}
        <div className="mt-20 hidden items-end justify-between border-t border-white/25 pt-5 md:flex">
          <span className="text-[9px] uppercase tracking-[0.2em] text-white/60">
            Dining · Drinks · Experiences
          </span>

          <a
            href="#about"
            className="flex items-center gap-3 text-[9px] uppercase tracking-[0.2em] text-white/70 transition-colors hover:text-white"
          >
            Scroll to explore
            <ArrowDown size={14} />
          </a>

          <span className="text-[9px] uppercase tracking-[0.2em] text-white/60">
            Est. in Kenya
          </span>
        </div>
      </div>
    </section>
  );
}
