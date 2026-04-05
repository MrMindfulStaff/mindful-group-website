"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const services = [
  {
    id: "childcare",
    title: "Child Care Assistance",
    icon: "child_care",
    summary: "Vouchers covering the first month of childcare for up to two children.",
    detail: "When an individual graduates from one of our training programs and secures a job, they may lose some or all of their state-supported childcare benefits. We offer a voucher that covers the first month of childcare costs for up to two children, providing the financial breathing room needed to adjust to a new job and begin earning enough to afford childcare independently.",
  },
  {
    id: "transport",
    title: "Transportation",
    icon: "directions_bus",
    summary: "Bus passes, rideshare, pick-up services, and driver\u2019s education.",
    detail: "For students in good standing with 90%+ attendance, we provide bus tickets or passes. We may arrange Uber or Lyft rides when needed, and offer pick-up and drop-off from Employ Milwaukee (27th & North Ave) for groups of five or more. We also offer driver\u2019s education for students who\u2019ve never had a license.",
  },
  {
    id: "housing",
    title: "Housing Support",
    icon: "home",
    summary: "Emergency shelter, affordable housing, and our rent-to-own program.",
    detail: "We offer expedited access to the Rescue Mission for short-term shelter, temporary housing through rooming houses, and affordable options through Hope Street Ministries. Graduates become eligible for our Mindful Way Homeowner Program\u2014we purchase and remodel dilapidated homes through our construction program, then make them available via rent-to-own.",
  },
  {
    id: "reentry",
    title: "Re-Entry Services",
    icon: "restart_alt",
    summary: "Partnerships with the DA, Justice Point, and Public Defender to support reintegration.",
    detail: "We\u2019ve established partnerships with the Milwaukee County District Attorney, Justice Point Program, and the Public Defender\u2019s Office. We collaborate with probation and parole officers to create structured pathways to success, providing documented corrective rehabilitation evidence during the sentencing process.",
  },
];

export default function SupportServices() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <section id="services" className="py-32 bg-surface-container">
      <div className="max-w-7xl mx-auto px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="font-label text-xs font-bold tracking-[0.2em] text-secondary uppercase mb-4 block">
            The Mindful Way
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-primary mb-6">
            Wraparound Support Services
          </h2>
          <p className="text-on-surface-variant max-w-2xl mx-auto leading-relaxed">
            True empowerment starts with addressing every barrier. Our holistic
            support services ensure nothing stands between our participants and
            their success.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`bg-surface-container-lowest rounded-xl overflow-hidden cursor-pointer transition-all duration-500 border-2 ${
                active === service.id
                  ? "border-secondary shadow-xl shadow-secondary/10"
                  : "border-transparent hover:border-outline-variant/30 hover:shadow-lg"
              }`}
              onClick={() =>
                setActive(active === service.id ? null : service.id)
              }
            >
              <div className="p-8">
                <div className="flex items-start gap-6">
                  <div className="w-14 h-14 rounded-xl bg-surface-container flex items-center justify-center flex-shrink-0">
                    <span className="material-symbols-outlined text-3xl text-secondary">
                      {service.icon}
                    </span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-xl font-serif text-primary">
                        {service.title}
                      </h3>
                      <span
                        className={`material-symbols-outlined text-on-surface-variant transition-transform duration-300 ${
                          active === service.id ? "rotate-180" : ""
                        }`}
                      >
                        expand_more
                      </span>
                    </div>
                    <p className="text-on-surface-variant text-sm leading-relaxed">
                      {service.summary}
                    </p>
                    <AnimatePresence>
                      {active === service.id && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <p className="text-on-surface-variant text-sm leading-relaxed mt-4 pt-4 border-t border-outline-variant/20">
                            {service.detail}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
