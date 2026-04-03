"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { IMAGES } from "@/lib/images";

const ease: [number, number, number, number] = [0.25, 0.1, 0.25, 1];

export default function Hero() {
  return (
    <section className="relative h-[90vh] min-h-[640px] flex items-center justify-center overflow-hidden">
      {/* Background Image with slow zoom */}
      <motion.div
        initial={{ scale: 1.15 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.8, ease }}
        className="absolute inset-0"
      >
        <Image
          src={IMAGES.hero.bg}
          alt="Luxury event venue with elegant lighting"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
      </motion.div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease }}
          className="text-amber-400 text-sm font-semibold uppercase tracking-[0.3em] mb-6"
        >
          Premium Event Planning
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5, ease }}
          className="text-4xl sm:text-5xl md:text-7xl font-bold text-white leading-[1.1] tracking-tight"
        >
          Where Elegance
          <br />
          Meets{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-600">
            Perfection
          </span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7, ease }}
          className="mt-6 text-lg md:text-xl text-neutral-300 max-w-2xl mx-auto leading-relaxed"
        >
          We curate extraordinary experiences for the world&apos;s most
          discerning clientele. Every detail, meticulously crafted.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9, ease }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#contact"
            className="inline-flex items-center px-8 py-4 bg-amber-600 text-white font-semibold tracking-wide rounded-full hover:bg-amber-700 transition-all duration-300 shadow-xl shadow-amber-600/30 hover:shadow-2xl hover:shadow-amber-600/50 hover:-translate-y-0.5"
          >
            Plan Your Event
          </a>
          <a
            href="#portfolio"
            className="inline-flex items-center px-8 py-4 border border-white/30 text-white font-semibold tracking-wide rounded-full hover:bg-white/10 hover:border-white/50 transition-all duration-300"
          >
            View Portfolio
          </a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.3 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <div className="w-6 h-10 rounded-full border-2 border-white/30 flex justify-center pt-2">
          <div className="w-1 h-3 bg-white/60 rounded-full animate-bounce" />
        </div>
      </motion.div>
    </section>
  );
}
