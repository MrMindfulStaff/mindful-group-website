"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";

const HeroScene = dynamic(() => import("@/components/3d/HeroScene"), {
  ssr: false,
});

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <HeroScene />

      {/* Gradient overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-surface/95 via-surface/80 to-transparent z-0" />
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-surface to-transparent z-0" />

      <div className="max-w-7xl mx-auto px-8 py-24 relative z-10 w-full">
        <div className="max-w-2xl">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="font-label text-sm font-bold tracking-[0.2em] text-secondary uppercase mb-6 block"
          >
            Community First &mdash; Opportunity Always
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-5xl md:text-7xl lg:text-8xl font-serif text-primary leading-[1.05] mb-8"
          >
            Together We <br />
            <span className="italic">Build.</span> Together <br />
            We <span className="italic">Rise.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="text-xl text-on-surface-variant max-w-xl leading-relaxed mb-10 font-body"
          >
            The Mindful Group fosters economic growth in underserved communities
            through comprehensive job training, education, mentorship, and
            wraparound support services. We don&apos;t just offer
            services&mdash;we build futures.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0 }}
            className="flex flex-wrap gap-6"
          >
            <a
              href="#programs"
              className="bg-primary text-on-primary px-8 py-4 rounded-lg font-medium flex items-center gap-2 group transition-all hover:shadow-lg hover:shadow-primary/20 active:scale-95"
            >
              Explore Programs
              <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">
                arrow_forward
              </span>
            </a>
            <a
              href="#get-involved"
              className="px-8 py-4 rounded-lg font-medium text-primary border-2 border-primary/20 hover:bg-surface-container-low transition-all"
            >
              Get Involved
            </a>
          </motion.div>

          {/* Impact stats bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3 }}
            className="flex gap-10 mt-16 pt-8 border-t border-outline-variant/30"
          >
            <div>
              <div className="text-3xl font-serif text-secondary font-bold">
                525+
              </div>
              <p className="text-xs font-label uppercase tracking-widest text-on-surface-variant mt-1">
                Trained
              </p>
            </div>
            <div>
              <div className="text-3xl font-serif text-secondary font-bold">
                90%
              </div>
              <p className="text-xs font-label uppercase tracking-widest text-on-surface-variant mt-1">
                Graduate
              </p>
            </div>
            <div>
              <div className="text-3xl font-serif text-secondary font-bold">
                85%
              </div>
              <p className="text-xs font-label uppercase tracking-widest text-on-surface-variant mt-1">
                Placed
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
