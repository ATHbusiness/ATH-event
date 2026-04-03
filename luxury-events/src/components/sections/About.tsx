"use client";

import Image from "next/image";
import { IMAGES } from "@/lib/images";
import FadeIn from "@/components/ui/FadeIn";

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <FadeIn className="text-center mb-16">
          <p className="text-amber-600 text-sm font-semibold uppercase tracking-[0.25em] mb-3">
            About Us
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-neutral-900 tracking-tight">
            A Legacy of Luxury
          </h2>
        </FadeIn>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <FadeIn y={40} duration={0.8}>
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src={IMAGES.about.main}
                alt="Elegant event setup with floral arrangements"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-black/5" />
            </div>
          </FadeIn>

          {/* Text */}
          <FadeIn delay={0.2}>
            <h3 className="text-2xl md:text-3xl font-semibold text-neutral-900 leading-snug mb-6">
              Crafting Unforgettable Moments Since 2010
            </h3>
            <p className="text-neutral-600 leading-relaxed mb-6">
              At Elite Events, we believe every celebration is a masterpiece
              waiting to be created. With over a decade of experience in luxury
              event planning, our team of seasoned professionals brings artistry,
              precision, and passion to every occasion.
            </p>
            <p className="text-neutral-600 leading-relaxed mb-8">
              From intimate private dinners to grand galas, we transform visions
              into breathtaking realities. Our meticulous attention to detail and
              exclusive vendor partnerships ensure that every element surpasses
              expectation.
            </p>

            {/* Stats */}
            <FadeIn delay={0.4} y={20}>
              <div className="grid grid-cols-3 gap-8 pt-8 border-t border-neutral-100">
                {[
                  { number: "500+", label: "Events" },
                  { number: "15+", label: "Years" },
                  { number: "98%", label: "Satisfaction" },
                ].map((stat) => (
                  <div key={stat.label}>
                    <p className="text-3xl md:text-4xl font-bold text-amber-600">
                      {stat.number}
                    </p>
                    <p className="text-sm text-neutral-500 mt-1 uppercase tracking-wide">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </FadeIn>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
