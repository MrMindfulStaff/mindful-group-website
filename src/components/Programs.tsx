"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const programs = [
  {
    title: "Construction Training",
    description: "Hands-on construction skills training leading to industry certifications. Our graduates build homes through our Mindful Way Homeowner Program, creating pathways to both careers and homeownership.",
    icon: "construction",
    schedule: "Tuesdays \u00b7 1.5hr orientation",
    color: "from-primary to-primary-container",
  },
  {
    title: "CNA/CBRF Healthcare Training",
    description: "Certified Nursing Assistant and Community-Based Residential Facility training, preparing individuals for rewarding careers in healthcare with hands-on clinical experience.",
    icon: "medical_services",
    schedule: "Tuesdays \u00b7 1.5hr orientation",
    color: "from-secondary to-on-secondary-fixed",
  },
  {
    title: "Career Development",
    description: "Personalized career coaching, resume building, interview preparation, and job placement through our extensive employer network via Mindful Staffing.",
    icon: "work",
    schedule: "1hr sessions \u00b7 Request to book",
    color: "from-inverse-surface to-primary",
  },
  {
    title: "Financial Literacy",
    description: "Building financial confidence through budgeting, saving strategies, credit building, and long-term financial planning workshops.",
    icon: "account_balance",
    schedule: "Bookable sessions",
    color: "from-primary-container to-inverse-surface",
  },
  {
    title: "Mental Health Counseling",
    description: "Confidential, supportive mental health services to help individuals navigate life\u2019s challenges while pursuing their educational and career goals.",
    icon: "psychology",
    schedule: "1hr sessions \u00b7 Request to book",
    color: "from-surface-tint to-primary",
  },
  {
    title: "Employment Placement",
    description: "Through Mindful Staffing, we connect job seekers with employers across multiple industries. Submit your resume and let us match your skills to the right opportunity.",
    icon: "handshake",
    schedule: "Ongoing \u00b7 Submit resume",
    color: "from-secondary to-primary-container",
  },
];

function TiltCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const [transform, setTransform] = useState("");

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTransform(
      `perspective(800px) rotateX(${y * -8}deg) rotateY(${x * 8}deg) scale3d(1.02, 1.02, 1.02)`
    );
  };

  const handleMouseLeave = () => {
    setTransform("perspective(800px) rotateX(0) rotateY(0) scale3d(1, 1, 1)");
  };

  return (
    <div
      className={className}
      style={{ transform, transition: "transform 0.3s ease-out" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </div>
  );
}

export default function Programs() {
  return (
    <section id="programs" className="py-32">
      <div className="max-w-7xl mx-auto px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6"
        >
          <div>
            <span className="font-label text-xs font-bold tracking-[0.2em] text-secondary uppercase mb-4 block">
              Training &amp; Education
            </span>
            <h2 className="text-5xl font-serif text-primary">Our Programs</h2>
          </div>
          <p className="text-on-surface-variant max-w-md text-sm leading-relaxed">
            Comprehensive training programs designed to equip individuals with
            the skills needed to succeed in today&apos;s workforce.
          </p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((program, i) => (
            <motion.div
              key={program.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
            >
              <TiltCard className="bg-surface-container-lowest rounded-xl overflow-hidden hover:shadow-xl transition-shadow duration-500 h-full border border-outline-variant/20">
                <div
                  className={`h-2 bg-gradient-to-r ${program.color}`}
                />
                <div className="p-8">
                  <span className="material-symbols-outlined text-4xl text-secondary mb-6 block">
                    {program.icon}
                  </span>
                  <h3 className="text-xl font-serif text-primary mb-3">
                    {program.title}
                  </h3>
                  <p className="text-on-surface-variant mb-6 text-sm leading-relaxed">
                    {program.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-label text-on-surface-variant/60 uppercase tracking-wider">
                      {program.schedule}
                    </span>
                    <button className="text-secondary font-bold text-xs uppercase tracking-widest flex items-center gap-1 hover:gap-2 transition-all">
                      Details
                      <span className="material-symbols-outlined text-sm">
                        arrow_forward
                      </span>
                    </button>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
