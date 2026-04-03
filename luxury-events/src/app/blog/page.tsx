"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { IMAGES } from "@/lib/images";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/ui/PageHero";

const BLOG_POSTS = [
  {
    image: IMAGES.blog.post1,
    category: "Planning",
    title: "10 Essential Elements of a Luxury Wedding",
    excerpt:
      "Discover the key details that elevate a wedding from beautiful to truly extraordinary, from bespoke stationery to ambient lighting design.",
    date: "Mar 15, 2026",
    readTime: "6 min read",
  },
  {
    image: IMAGES.blog.post2,
    category: "Trends",
    title: "2026 Event Design Trends to Watch",
    excerpt:
      "From immersive experiences to sustainable luxury, explore the design trends shaping the most memorable events this year.",
    date: "Feb 28, 2026",
    readTime: "5 min read",
  },
  {
    image: IMAGES.blog.post3,
    category: "Inspiration",
    title: "Behind the Scenes: A Garden Soirée",
    excerpt:
      "A look at how we transformed a private estate into an enchanting outdoor celebration for 200 distinguished guests.",
    date: "Feb 10, 2026",
    readTime: "8 min read",
  },
  {
    image: IMAGES.services.wedding,
    category: "Advice",
    title: "Choosing the Perfect Venue for Your Event",
    excerpt:
      "The venue sets the tone for your entire event. Here's our expert guide to selecting a space that aligns with your vision and guest experience.",
    date: "Jan 22, 2026",
    readTime: "7 min read",
  },
  {
    image: IMAGES.services.luxuryDining,
    category: "Culinary",
    title: "The Art of Bespoke Event Catering",
    excerpt:
      "From farm-to-table menus to molecular gastronomy, discover how custom catering can transform your event into a culinary journey.",
    date: "Jan 10, 2026",
    readTime: "5 min read",
  },
  {
    image: IMAGES.services.corporate,
    category: "Corporate",
    title: "Elevating Your Brand Through Experiential Events",
    excerpt:
      "Learn how forward-thinking companies are using immersive events to strengthen brand identity and foster meaningful connections.",
    date: "Dec 18, 2025",
    readTime: "6 min read",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      delay: (i % 3) * 0.12,
      ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number],
    },
  }),
};

export default function BlogPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero
          label="Journal"
          title="Our Blog"
          description="Stories, inspiration, and expert advice from the world of luxury event planning."
        />

        {/* Blog Grid */}
        <section className="py-24 md:py-32 bg-white">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {BLOG_POSTS.map((post, i) => (
                <motion.article
                  key={post.title}
                  custom={i}
                  variants={cardVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-60px" }}
                  whileHover={{ y: -6, transition: { duration: 0.25 } }}
                  className="group bg-white rounded-2xl overflow-hidden border border-neutral-100 hover:border-amber-200 hover:shadow-lg transition-all duration-500 cursor-pointer"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-xs font-semibold text-amber-600 uppercase tracking-wider">
                        {post.category}
                      </span>
                      <span className="text-xs text-neutral-300">•</span>
                      <span className="text-xs text-neutral-400">
                        {post.date}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-neutral-900 mb-2 group-hover:text-amber-600 transition-colors duration-300 leading-snug">
                      {post.title}
                    </h3>
                    <p className="text-sm text-neutral-500 leading-relaxed mb-4">
                      {post.excerpt}
                    </p>
                    <span className="text-xs font-medium text-neutral-400 uppercase tracking-wide">
                      {post.readTime}
                    </span>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
