"use client";

import { motion } from "framer-motion";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/ui/PageHero";
import FadeIn from "@/components/ui/FadeIn";

const ease: [number, number, number, number] = [0.25, 0.1, 0.25, 1];

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero
          label="Get in Touch"
          title="Contact Us"
          description="Let's discuss how we can bring your vision to life. We'd love to hear from you."
        />

        <section className="py-24 md:py-32 bg-white">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
              {/* Contact Info */}
              <FadeIn className="lg:col-span-2">
                <h2 className="text-2xl md:text-3xl font-bold text-neutral-900 tracking-tight mb-6">
                  Let&apos;s Create Something Extraordinary
                </h2>
                <p className="text-neutral-500 leading-relaxed mb-10">
                  Whether you&apos;re envisioning an intimate dinner party or a
                  grand celebration, our team is ready to craft an unforgettable
                  experience tailored to you.
                </p>

                <div className="space-y-8">
                  {[
                    {
                      label: "Email",
                      value: "hello@athevents.com",
                      icon: (
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                        />
                      ),
                    },
                    {
                      label: "Phone",
                      value: "+1 (555) 234-5678",
                      icon: (
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
                        />
                      ),
                    },
                    {
                      label: "Location",
                      value: "Beverly Hills, CA 90210",
                      icon: (
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
                        />
                      ),
                    },
                  ].map((contact) => (
                    <div key={contact.label} className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-amber-50 flex items-center justify-center shrink-0">
                        <svg
                          className="w-5 h-5 text-amber-600"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          {contact.icon}
                        </svg>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-1">
                          {contact.label}
                        </p>
                        <p className="text-neutral-900 font-medium">
                          {contact.value}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Social */}
                <div className="mt-12 pt-8 border-t border-neutral-100">
                  <p className="text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-4">
                    Follow Us
                  </p>
                  <div className="flex gap-4">
                    {["Instagram", "Facebook", "Pinterest"].map((social) => (
                      <span
                        key={social}
                        className="text-sm text-neutral-500 hover:text-amber-600 transition-colors cursor-pointer"
                      >
                        {social}
                      </span>
                    ))}
                  </div>
                </div>
              </FadeIn>

              {/* Contact Form */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2, ease }}
                className="lg:col-span-3"
              >
                <div className="bg-neutral-50 rounded-2xl p-8 md:p-10 border border-neutral-100">
                  <h3 className="text-xl font-semibold text-neutral-900 mb-6">
                    Send Us a Message
                  </h3>
                  <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label
                          htmlFor="firstName"
                          className="block text-sm font-medium text-neutral-700 mb-2"
                        >
                          First Name
                        </label>
                        <input
                          type="text"
                          id="firstName"
                          name="firstName"
                          className="w-full px-4 py-3 bg-white border border-neutral-200 rounded-xl text-neutral-900 text-sm placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all duration-200"
                          placeholder="Your first name"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="lastName"
                          className="block text-sm font-medium text-neutral-700 mb-2"
                        >
                          Last Name
                        </label>
                        <input
                          type="text"
                          id="lastName"
                          name="lastName"
                          className="w-full px-4 py-3 bg-white border border-neutral-200 rounded-xl text-neutral-900 text-sm placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all duration-200"
                          placeholder="Your last name"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-neutral-700 mb-2"
                      >
                        Email
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        className="w-full px-4 py-3 bg-white border border-neutral-200 rounded-xl text-neutral-900 text-sm placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all duration-200"
                        placeholder="your@email.com"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="eventType"
                        className="block text-sm font-medium text-neutral-700 mb-2"
                      >
                        Event Type
                      </label>
                      <select
                        id="eventType"
                        name="eventType"
                        className="w-full px-4 py-3 bg-white border border-neutral-200 rounded-xl text-neutral-900 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all duration-200 appearance-none"
                      >
                        <option value="">Select event type</option>
                        <option value="wedding">Luxury Wedding</option>
                        <option value="corporate">Corporate Event</option>
                        <option value="social">Social Gathering</option>
                        <option value="dining">Private Dining</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label
                          htmlFor="date"
                          className="block text-sm font-medium text-neutral-700 mb-2"
                        >
                          Preferred Date
                        </label>
                        <input
                          type="date"
                          id="date"
                          name="date"
                          className="w-full px-4 py-3 bg-white border border-neutral-200 rounded-xl text-neutral-900 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all duration-200"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="guests"
                          className="block text-sm font-medium text-neutral-700 mb-2"
                        >
                          Estimated Guests
                        </label>
                        <input
                          type="number"
                          id="guests"
                          name="guests"
                          min="1"
                          className="w-full px-4 py-3 bg-white border border-neutral-200 rounded-xl text-neutral-900 text-sm placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all duration-200"
                          placeholder="Number of guests"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="block text-sm font-medium text-neutral-700 mb-2"
                      >
                        Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={5}
                        className="w-full px-4 py-3 bg-white border border-neutral-200 rounded-xl text-neutral-900 text-sm placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all duration-200 resize-none"
                        placeholder="Tell us about your vision..."
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full px-8 py-4 bg-amber-600 text-white font-semibold tracking-wide rounded-xl hover:bg-amber-700 transition-all duration-300 shadow-lg shadow-amber-600/20 hover:shadow-xl hover:shadow-amber-600/30 hover:-translate-y-0.5"
                    >
                      Send Message
                    </button>
                  </form>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
