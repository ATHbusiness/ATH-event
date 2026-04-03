"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { IMAGES } from "@/lib/images";
import FadeIn from "@/components/ui/FadeIn";

const SERVICES = [
  {
    title: "Luxury Weddings",
    description:
      "From intimate ceremonies to grand celebrations, we design weddings that reflect your unique love story with unparalleled elegance.",
    image: IMAGES.services.wedding,
  },
  {
    title: "Corporate Events",
    description:
      "Elevate your brand with sophisticated corporate gatherings, product launches, and executive retreats that leave lasting impressions.",
    image: IMAGES.services.corporate,
  },
  {
    title: "Social Gatherings",
    description:
      "Birthday milestones, anniversary celebrations, and exclusive soirées crafted with creativity and refined taste.",
    image: IMAGES.services.social,
  },
  {
    title: "Private Dining",
    description:
      "Curated culinary experiences in stunning settings, featuring world-class chefs and bespoke menus for the most discerning palates.",
    image: IMAGES.services.luxuryDining,
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      delay: i * 0.12,
      ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number],
    },
  }),
};

export default function Services() {
  return (
    <section id="services" className="py-24 md:py-32 bg-neutral-50">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <FadeIn className="text-center mb-16">
          <p className="text-amber-600 text-sm font-semibold uppercase tracking-[0.25em] mb-3">
            What We Do
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-neutral-900 tracking-tight">
            Our Services
          </h2>
          <p className="mt-4 text-neutral-500 max-w-2xl mx-auto leading-relaxed">
            Every event is a unique story. We bring yours to life with
            meticulous planning and flawless execution.
          </p>
        </FadeIn>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.title}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-500"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-neutral-900 mb-2 group-hover:text-amber-600 transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-sm text-neutral-500 leading-relaxed">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
