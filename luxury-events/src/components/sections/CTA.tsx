"use client";

import FadeIn from "@/components/ui/FadeIn";

export default function CTA() {
  return (
    <section id="contact" className="py-24 md:py-32 bg-white">
      <FadeIn className="mx-auto max-w-4xl px-6 lg:px-8 text-center">
        <p className="text-amber-600 text-sm font-semibold uppercase tracking-[0.25em] mb-3">
          Let&apos;s Create Something Extraordinary
        </p>
        <h2 className="text-3xl md:text-5xl font-bold text-neutral-900 tracking-tight leading-tight">
          Ready to Plan Your
          <br />
          Next Unforgettable Event?
        </h2>
        <p className="mt-6 text-neutral-500 max-w-xl mx-auto leading-relaxed text-lg">
          Whether it&apos;s a grand celebration or an intimate gathering, our
          team is ready to bring your vision to life with elegance and
          precision.
        </p>
        <FadeIn delay={0.2} y={15}>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#contact"
              className="inline-flex items-center px-8 py-4 bg-amber-600 text-white font-semibold tracking-wide rounded-full hover:bg-amber-700 transition-all duration-300 shadow-xl shadow-amber-600/20 hover:shadow-2xl hover:shadow-amber-600/40 hover:-translate-y-0.5"
            >
              Start Planning Today
            </a>
            <a
              href="tel:+15552345678"
              className="inline-flex items-center px-8 py-4 border-2 border-neutral-200 text-neutral-700 font-semibold tracking-wide rounded-full hover:border-neutral-300 hover:bg-neutral-50 transition-all duration-300 hover:shadow-md"
            >
              Call Us: (555) 234-5678
            </a>
          </div>
        </FadeIn>
      </FadeIn>
    </section>
  );
}
