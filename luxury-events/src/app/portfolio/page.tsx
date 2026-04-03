"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { IMAGES } from "@/lib/images";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/ui/PageHero";

const PORTFOLIO_ITEMS = [
  {
    image: IMAGES.portfolio.event1,
    title: "The Grand Gala",
    category: "Corporate",
    description: "An opulent corporate gala for 500 guests at a historic downtown ballroom.",
  },
  {
    image: IMAGES.portfolio.event2,
    title: "Sunset Ceremony",
    category: "Wedding",
    description: "A breathtaking seaside wedding ceremony as the sun dipped below the horizon.",
  },
  {
    image: IMAGES.portfolio.event3,
    title: "Golden Anniversary",
    category: "Social",
    description: "A golden celebration of 50 years of love, surrounded by family and friends.",
  },
  {
    image: IMAGES.portfolio.event4,
    title: "Enchanted Evening",
    category: "Gala",
    description: "A fairytale-themed charity gala raising funds for children's education.",
  },
  {
    image: IMAGES.portfolio.event5,
    title: "Midnight Festival",
    category: "Social",
    description: "An electrifying New Year's Eve celebration with world-class entertainment.",
  },
  {
    image: IMAGES.portfolio.event6,
    title: "Crystal Ball",
    category: "Corporate",
    description: "An exclusive awards ceremony honoring industry leaders and innovators.",
  },
  {
    image: IMAGES.services.wedding,
    title: "Garden Romance",
    category: "Wedding",
    description: "An intimate garden wedding with hand-arranged floral installations.",
  },
  {
    image: IMAGES.services.luxuryDining,
    title: "Chef's Table Experience",
    category: "Dining",
    description: "A private multi-course dining experience curated by a Michelin-starred chef.",
  },
  {
    image: IMAGES.services.corporate,
    title: "Tech Summit 2026",
    category: "Corporate",
    description: "A three-day technology summit with keynote speakers and networking events.",
  },
];

const itemVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: (i: number) => ({
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.5,
      delay: (i % 3) * 0.1,
      ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number],
    },
  }),
};

export default function PortfolioPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero
          label="Our Work"
          title="Portfolio"
          description="A curated collection of extraordinary events we've had the privilege of bringing to life."
        />

        {/* Portfolio Grid */}
        <section className="py-24 md:py-32 bg-white">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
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
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6">
                    <span className="text-amber-400 text-xs font-semibold uppercase tracking-widest mb-1">
                      {item.category}
                    </span>
                    <h3 className="text-xl font-semibold text-white mb-1">
                      {item.title}
                    </h3>
                    <p className="text-sm text-neutral-300 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
