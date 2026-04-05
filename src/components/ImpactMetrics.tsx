"use client";

import { motion } from "framer-motion";
import { useScrollAnimation } from "@/lib/useScrollAnimation";
import { useCountUp } from "@/lib/useCountUp";

const metrics = [
  { end: 525, suffix: "+", label: "Individuals Trained", description: "Through our workforce development and career training programs since 2019." },
  { end: 90, suffix: "%", label: "Graduation Rate", description: "Of enrolled students complete their training programs and earn credentials." },
  { end: 85, suffix: "%", label: "Job Placement Rate", description: "Of graduates secure gainful employment through our partner network." },
  { end: 6, suffix: "+", label: "Active Programs", description: "From construction training to healthcare certifications and financial literacy." },
];

function MetricCard({
  end,
  suffix,
  label,
  description,
  isVisible,
  index,
}: {
  end: number;
  suffix: string;
  label: string;
  description: string;
  isVisible: boolean;
  index: number;
}) {
  const value = useCountUp(end, isVisible, 2000, suffix);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15, duration: 0.6 }}
      className="space-y-4 group"
    >
      <div className="text-5xl md:text-6xl font-serif text-secondary transition-transform group-hover:scale-105">
        {isVisible ? value : `0${suffix}`}
      </div>
      <p className="font-label text-xs uppercase tracking-widest text-on-surface-variant font-bold">
        {label}
      </p>
      <p className="text-sm text-on-surface-variant">{description}</p>
    </motion.div>
  );
}

export default function ImpactMetrics() {
  const { ref, isVisible } = useScrollAnimation(0.3);

  return (
    <section className="py-24 bg-surface-container-low" ref={ref}>
      <div className="max-w-7xl mx-auto px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="font-label text-xs font-bold tracking-[0.2em] text-secondary uppercase mb-4 block">
            Our Impact
          </span>
          <h2 className="text-4xl font-serif text-primary">
            Real Results, Real Lives Changed
          </h2>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {metrics.map((metric, i) => (
            <MetricCard
              key={metric.label}
              {...metric}
              isVisible={isVisible}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
