"use client";

import { motion } from "framer-motion";
import FadeIn from "@/components/ui/FadeIn";

const TESTIMONIALS = [
  {
    quote:
      "Elite Events transformed our vision into a breathtaking reality. Every detail was perfect — from the floral arrangements to the lighting design. Our guests are still talking about it.",
    name: "Victoria Harrington",
    title: "CEO, Harrington & Associates",
    initials: "VH",
  },
  {
    quote:
      "Working with the Elite team felt effortless. They anticipated every need and delivered an event that far exceeded our expectations. Truly world-class service.",
    name: "James & Olivia Chen",
    title: "Wedding, Napa Valley",
    initials: "JO",
  },
  {
    quote:
      "From our annual gala to intimate executive dinners, Elite consistently delivers exceptional experiences. Their professionalism and creativity are unmatched in the industry.",
    name: "Robert Lancaster",
    title: "VP Events, Sterling Group",
    initials: "RL",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      delay: i * 0.15,
      ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number],
    },
  }),
};

export default function Testimonials() {
  return (
    <section className="py-24 md:py-32 bg-neutral-950">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <FadeIn className="text-center mb-16">
          <p className="text-amber-500 text-sm font-semibold uppercase tracking-[0.25em] mb-3">
            Testimonials
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight">
            What Our Clients Say
          </h2>
        </FadeIn>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial, i) => (
            <motion.div
              key={testimonial.name}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              whileHover={{ y: -4, transition: { duration: 0.25 } }}
              className="relative bg-neutral-900 rounded-2xl p-8 border border-neutral-800 hover:border-amber-600/30 transition-colors duration-500"
            >
              {/* Quote Mark */}
              <svg
                className="w-10 h-10 text-amber-600/30 mb-6"
                fill="currentColor"
                viewBox="0 0 32 32"
              >
                <path d="M10 8c-3.3 0-6 2.7-6 6v10h10V14H8c0-1.1.9-2 2-2V8zm14 0c-3.3 0-6 2.7-6 6v10h10V14h-6c0-1.1.9-2 2-2V8z" />
              </svg>

              <p className="text-neutral-300 leading-relaxed mb-8 text-[15px]">
                &ldquo;{testimonial.quote}&rdquo;
              </p>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-amber-600/20 flex items-center justify-center">
                  <span className="text-sm font-semibold text-amber-500">
                    {testimonial.initials}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">
                    {testimonial.name}
                  </p>
                  <p className="text-xs text-neutral-500">
                    {testimonial.title}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
