"use client";

import { motion } from "framer-motion";

const board = [
  { name: "Reginald Reed Jr", role: "Founder/Executive Director", expertise: "Workforce Development, Data Analytics, Process Improvement", bio: "Recognized for developing innovative workforce models aimed at creating a sustainable $0 tuition college. Wisconsin\u2019s state-selected expert in career and tech education." },
  { name: "Regina Flores", role: "Board Chair", expertise: "Diversity, Equity, and Inclusion", bio: "Director of Procurement for Milwaukee County, focusing on equitable contracting opportunities and enhancing transparency." },
  { name: "Jiquinna Cohen", role: "Vice Chair", expertise: "Contract Compliance / Education", bio: "Manager of contract compliance at Milwaukee Public Schools with extensive knowledge of education access challenges." },
  { name: "Zoe Braun", role: "Treasurer", expertise: "Finance", bio: "Owner of Tiger Lily Collective, combining corporate finance and accounting background with entrepreneurial expertise." },
  { name: "Lakesha Jones", role: "Development Committee Chair", expertise: "Non-Profit Management", bio: "Over 20 years of experience in non-profit management, grant writing, and resource development for Wisconsin\u2019s leading organizations." },
  { name: "Ryan Pattee", role: "Head of Real Estate", expertise: "Real Estate Development", bio: "Over 20 years of expertise in residential, commercial, mixed-use, and governmental real estate development across Milwaukee." },
  { name: "Theron Rogers", role: "Professional Development", expertise: "Training & Security", bio: "Managing Partner of Prolific Arms LLC, U.S. Air Force Technical Sergeant, with over a decade of leadership in law enforcement and military." },
];

export default function BoardTeam() {
  return (
    <section className="py-32 bg-surface">
      <div className="max-w-7xl mx-auto px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="font-label text-xs font-bold tracking-[0.2em] text-secondary uppercase mb-4 block">
            Diverse &middot; Experienced &middot; Passionate
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-primary mb-6">
            Our Leadership
          </h2>
          <p className="text-on-surface-variant max-w-2xl mx-auto leading-relaxed">
            A diverse assembly of professionals representing various ages,
            ethnicities, and industries, driving innovative solutions to empower
            underserved communities.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {board.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.6 }}
              className="group bg-surface-container-lowest rounded-xl p-8 hover:shadow-xl transition-all duration-500 border border-outline-variant/10 hover:border-secondary/30"
            >
              <div className="w-16 h-16 rounded-full bg-surface-container-high flex items-center justify-center mb-6 group-hover:bg-secondary/10 transition-colors">
                <span className="text-2xl font-serif text-primary font-bold">
                  {member.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </span>
              </div>
              <h3 className="text-lg font-serif text-primary mb-1">
                {member.name}
              </h3>
              <p className="text-secondary text-sm font-bold mb-1">
                {member.role}
              </p>
              <p className="text-xs font-label uppercase tracking-wider text-on-surface-variant/60 mb-4">
                {member.expertise}
              </p>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                {member.bio}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
