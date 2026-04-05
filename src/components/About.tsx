"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-32 bg-surface">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="font-label text-xs font-bold tracking-[0.2em] text-secondary uppercase mb-4 block">
              Founded 2019 &middot; Milwaukee, WI
            </span>
            <h2 className="text-4xl md:text-5xl font-serif text-primary mb-8">
              Our Story
            </h2>
            <div className="w-24 h-1 bg-secondary mb-8 opacity-30"></div>
            <p className="text-lg text-on-surface-variant leading-relaxed mb-6">
              At The Mindful Group Inc., our mission is to foster economic growth
              and development in underserved communities by providing
              comprehensive supportive services and access to career
              opportunities. We believe that true empowerment starts with
              addressing the barriers that prevent individuals from reaching
              their full potential.
            </p>
            <p className="text-lg text-on-surface-variant leading-relaxed mb-6">
              We offer a wide range of services, including job training,
              education, mentorship, transportation assistance, child care
              assistance, and housing support. Our innovative programs equip
              individuals with the skills needed to succeed in today&apos;s
              workforce.
            </p>
            <p className="text-lg text-on-surface-variant leading-relaxed">
              We are proud to partner with community leaders, schools, and
              businesses to create a lasting impact. By combining workforce
              development with holistic support, we create pathways to
              sustainable careers and long-term economic stability.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="bg-primary rounded-2xl p-12 md:p-16 text-on-primary relative overflow-hidden">
              <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-primary-container via-primary to-transparent opacity-40" />
              <div className="relative z-10">
                <span className="material-symbols-outlined text-5xl text-secondary mb-6 block">
                  format_quote
                </span>
                <blockquote className="text-2xl md:text-3xl font-serif italic leading-relaxed mb-8">
                  At The Mindful Group, we don&apos;t just offer
                  services&mdash;we build futures.
                </blockquote>
                <div className="w-16 h-0.5 bg-secondary mb-6 opacity-60" />
                <p className="font-label text-xs uppercase tracking-[0.2em] text-primary-fixed opacity-70">
                  Our Founding Principle
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
