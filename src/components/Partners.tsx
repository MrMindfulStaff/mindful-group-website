"use client";

import { motion } from "framer-motion";

const partners = [
  "Milwaukee County DA",
  "Justice Point",
  "Employ Milwaukee",
  "Hope Street Ministries",
  "Rescue Mission",
  "Milwaukee Public Schools",
];

export default function Partners() {
  return (
    <section className="py-24 bg-surface-container-low">
      <div className="max-w-7xl mx-auto px-8">
        <motion.h3
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center font-label text-xs font-bold tracking-[0.3em] text-on-surface-variant uppercase mb-16 opacity-60"
        >
          Strategic Partners &amp; Collaborators
        </motion.h3>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center items-center gap-8 md:gap-16"
        >
          {partners.map((partner, i) => (
            <motion.span
              key={partner}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 0.5, scale: 1 }}
              whileHover={{ opacity: 1, scale: 1.05 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-lg md:text-xl font-serif font-bold tracking-tight text-primary px-6 py-3 rounded-lg hover:bg-surface-container transition-all cursor-default"
            >
              {partner}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
