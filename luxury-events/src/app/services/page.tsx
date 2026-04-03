"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { IMAGES } from "@/lib/images";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/ui/PageHero";
import FadeIn from "@/components/ui/FadeIn";

const SERVICES = [
  {
    title: "Luxury Weddings",
    description:
      "From intimate ceremonies to grand celebrations, we design weddings that reflect your unique love story with unparalleled elegance. Our dedicated wedding planners handle every detail — venue selection, floral design, catering, entertainment, and more.",
    features: [
      "Bespoke venue curation",
      "Custom floral & decor design",
      "Premium catering coordination",
      "Day-of management",
    ],
    image: IMAGES.services.wedding,
  },
  {
    title: "Corporate Events",
    description:
      "Elevate your brand with sophisticated corporate gatherings, product launches, and executive retreats that leave lasting impressions. We understand the importance of aligning every detail with your corporate identity and objectives.",
    features: [
      "Brand-aligned event design",
      "AV & production management",
      "VIP guest coordination",
      "Post-event analytics",
    ],
    image: IMAGES.services.corporate,
  },
  {
    title: "Social Gatherings",
    description:
      "Birthday milestones, anniversary celebrations, and exclusive soirées crafted with creativity and refined taste. We transform ordinary occasions into extraordinary memories that your guests will cherish forever.",
    features: [
      "Theme conceptualization",
      "Entertainment booking",
      "Custom invitations",
      "Photography & videography",
    ],
    image: IMAGES.services.social,
  },
  {
    title: "Private Dining",
    description:
      "Curated culinary experiences in stunning settings, featuring world-class chefs and bespoke menus for the most discerning palates. From intimate dinner parties to exclusive chef's table experiences.",
    features: [
      "Personal chef selection",
      "Custom menu design",
      "Wine & spirits pairing",
      "Venue transformation",
    ],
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
      delay: i * 0.15,
      ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number],
    },
  }),
};

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero
          label="What We Do"
          title="Our Services"
          description="Comprehensive luxury event planning tailored to your vision. Every detail, meticulously crafted."
        />

        {/* Services Grid */}
        <section className="py-24 md:py-32 bg-white">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {SERVICES.map((service, i) => (
                <motion.div
                  key={service.title}
                  custom={i}
                  variants={cardVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-60px" }}
                  whileHover={{ y: -4, transition: { duration: 0.25 } }}
                  className="group bg-neutral-50 rounded-2xl overflow-hidden border border-neutral-100 hover:border-amber-200 hover:shadow-lg transition-all duration-500"
                >
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                  </div>
                  <div className="p-8">
                    <h3 className="text-xl font-semibold text-neutral-900 mb-3 group-hover:text-amber-600 transition-colors duration-300">
                      {service.title}
                    </h3>
                    <p className="text-neutral-500 leading-relaxed mb-6">
                      {service.description}
                    </p>
                    <ul className="grid grid-cols-2 gap-3">
                      {service.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-center gap-2 text-sm text-neutral-600"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="py-24 md:py-32 bg-neutral-50">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <FadeIn className="text-center mb-16">
              <p className="text-amber-600 text-sm font-semibold uppercase tracking-[0.25em] mb-3">
                How We Work
              </p>
              <h2 className="text-3xl md:text-5xl font-bold text-neutral-900 tracking-tight">
                Our Process
              </h2>
            </FadeIn>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                {
                  step: "01",
                  title: "Consultation",
                  description:
                    "We begin with an in-depth conversation to understand your vision, preferences, and expectations.",
                },
                {
                  step: "02",
                  title: "Concept & Design",
                  description:
                    "Our creative team develops a bespoke concept with mood boards, layouts, and detailed proposals.",
                },
                {
                  step: "03",
                  title: "Planning & Coordination",
                  description:
                    "We manage every vendor, timeline, and logistic to ensure seamless preparation.",
                },
                {
                  step: "04",
                  title: "Flawless Execution",
                  description:
                    "On the day, our team orchestrates every moment so you can simply enjoy the experience.",
                },
              ].map((item, i) => (
                <FadeIn key={item.step} delay={i * 0.1}>
                  <div className="text-center">
                    <span className="text-5xl font-bold text-amber-600/20">
                      {item.step}
                    </span>
                    <h3 className="text-lg font-semibold text-neutral-900 mt-4 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-neutral-500 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 md:py-32 bg-white">
          <FadeIn className="mx-auto max-w-3xl px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 tracking-tight">
              Ready to Start Planning?
            </h2>
            <p className="mt-4 text-neutral-500 leading-relaxed text-lg">
              Let&apos;s discuss how we can bring your vision to life.
            </p>
            <div className="mt-8">
              <a
                href="/contact"
                className="inline-flex items-center px-8 py-4 bg-amber-600 text-white font-semibold tracking-wide rounded-full hover:bg-amber-700 transition-all duration-300 shadow-xl shadow-amber-600/20 hover:shadow-2xl hover:shadow-amber-600/40 hover:-translate-y-0.5"
              >
                Get in Touch
              </a>
            </div>
          </FadeIn>
        </section>
      </main>
      <Footer />
    </>
  );
}
