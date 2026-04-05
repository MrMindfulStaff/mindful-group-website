"use client";

import { motion } from "framer-motion";

export default function CallToAction() {
  return (
    <section id="get-involved" className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-primary -z-10" />
      <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-primary-container via-primary to-transparent opacity-60 -z-10" />

      <div className="max-w-5xl mx-auto px-8 text-center text-on-primary">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-label text-xs font-bold tracking-[0.2em] text-secondary uppercase mb-6 block"
        >
          Make a Difference
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-5xl md:text-7xl font-serif mb-8"
        >
          Together We Build. Together We Rise.
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-xl text-primary-fixed leading-relaxed mb-16 opacity-80 max-w-2xl mx-auto"
        >
          Your contribution helps us provide job training, housing support,
          transportation, childcare assistance, and mentorship to individuals
          building a path to economic stability.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap justify-center gap-6"
        >
          <a
            href="mailto:info@themindfulgroupinc.org?subject=I%20want%20to%20volunteer"
            className="bg-secondary text-on-secondary px-10 py-5 rounded-lg text-lg font-medium shadow-lg hover:brightness-110 transition-all active:scale-95"
          >
            Volunteer
          </a>
          <a
            href="mailto:info@themindfulgroupinc.org?subject=Goods%20or%20Services%20Donation"
            className="bg-surface-container-lowest text-primary px-10 py-5 rounded-lg text-lg font-medium shadow-lg hover:bg-surface transition-all active:scale-95"
          >
            Donate Goods &amp; Services
          </a>
          <a
            href="mailto:info@themindfulgroupinc.org?subject=Financial%20Contribution"
            className="border-2 border-on-primary/30 text-on-primary px-10 py-5 rounded-lg text-lg font-medium hover:bg-on-primary/10 transition-all active:scale-95"
          >
            Financial Contribution
          </a>
        </motion.div>
      </div>
    </section>
  );
}
