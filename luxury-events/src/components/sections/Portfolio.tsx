"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { IMAGES } from "@/lib/images";
import FadeIn from "@/components/ui/FadeIn";

const PORTFOLIO_ITEMS = [
  { image: IMAGES.portfolio.event1, title: "The Grand Gala", category: "Corporate" },
  { image: IMAGES.portfolio.event2, title: "Sunset Ceremony", category: "Wedding" },
  { image: IMAGES.portfolio.event3, title: "Golden Anniversary", category: "Social" },
  { image: IMAGES.portfolio.event4, title: "Enchanted Evening", category: "Gala" },
  { image: IMAGES.portfolio.event5, title: "Midnight Festival", category: "Social" },
  { image: IMAGES.portfolio.event6, title: "Crystal Ball", category: "Corporate" },
];

const itemVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: (i: number) => ({
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.5,
      delay: i * 0.1,
      ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number],
    },
  }),
};

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-24 md:py-32 bg-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <FadeIn className="text-center mb-16">
          <p className="text-amber-600 text-sm font-semibold uppercase tracking-[0.25em] mb-3">
            Our Work
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-neutral-900 tracking-tight">
            Featured Events
          </h2>
          <p className="mt-4 text-neutral-500 max-w-2xl mx-auto leading-relaxed">
            A glimpse into the extraordinary events we&apos;ve had the privilege
            of bringing to life.
          </p>
        </FadeIn>

        {/* Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PORTFOLIO_ITEMS.map((item, i) => (
            <motion.div
              key={item.title}
              custom={i}
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              className="group relative aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer"
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6">
                <span className="text-amber-400 text-xs font-semibold uppercase tracking-widest mb-1">
                  {item.category}
                </span>
                <h3 className="text-xl font-semibold text-white">
                  {item.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <FadeIn delay={0.3} className="text-center mt-12">
          <a
            href="#portfolio"
            className="inline-flex items-center px-8 py-3.5 border-2 border-neutral-900 text-neutral-900 font-semibold tracking-wide rounded-full hover:bg-neutral-900 hover:text-white transition-all duration-300 hover:shadow-lg"
          >
            View Full Portfolio
          </a>
        </FadeIn>
      </div>
    </section>
  );
}
