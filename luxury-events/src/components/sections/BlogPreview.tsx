"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { IMAGES } from "@/lib/images";
import FadeIn from "@/components/ui/FadeIn";

const BLOG_POSTS = [
  {
    image: IMAGES.blog.post1,
    category: "Planning",
    title: "10 Essential Elements of a Luxury Wedding",
    excerpt:
      "Discover the key details that elevate a wedding from beautiful to truly extraordinary, from bespoke stationery to ambient lighting design.",
    date: "Mar 15, 2026",
  },
  {
    image: IMAGES.blog.post2,
    category: "Trends",
    title: "2026 Event Design Trends to Watch",
    excerpt:
      "From immersive experiences to sustainable luxury, explore the design trends shaping the most memorable events this year.",
    date: "Feb 28, 2026",
  },
  {
    image: IMAGES.blog.post3,
    category: "Inspiration",
    title: "Behind the Scenes: A Garden Soirée",
    excerpt:
      "A look at how we transformed a private estate into an enchanting outdoor celebration for 200 distinguished guests.",
    date: "Feb 10, 2026",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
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

export default function BlogPreview() {
  return (
    <section id="blog" className="py-24 md:py-32 bg-neutral-50">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <FadeIn className="text-center mb-16">
          <p className="text-amber-600 text-sm font-semibold uppercase tracking-[0.25em] mb-3">
            Journal
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-neutral-900 tracking-tight">
            Latest Insights
          </h2>
          <p className="mt-4 text-neutral-500 max-w-2xl mx-auto leading-relaxed">
            Stories, inspiration, and expert advice from the world of luxury
            event planning.
          </p>
        </FadeIn>

        {/* Blog Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {BLOG_POSTS.map((post, i) => (
            <motion.article
              key={post.title}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              whileHover={{ y: -6, transition: { duration: 0.25 } }}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-500"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-xs font-semibold text-amber-600 uppercase tracking-wider">
                    {post.category}
                  </span>
                  <span className="text-xs text-neutral-400">{post.date}</span>
                </div>
                <h3 className="text-lg font-semibold text-neutral-900 mb-2 group-hover:text-amber-600 transition-colors duration-300 leading-snug">
                  {post.title}
                </h3>
                <p className="text-sm text-neutral-500 leading-relaxed">
                  {post.excerpt}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
