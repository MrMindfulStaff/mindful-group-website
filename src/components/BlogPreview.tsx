"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { blogPosts } from "@/lib/blogPosts";

export default function BlogPreview() {
  const latestPosts = blogPosts.slice(0, 3);

  return (
    <section className="py-32 bg-surface">
      <div className="max-w-7xl mx-auto px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6"
        >
          <div>
            <span className="font-label text-xs font-bold tracking-[0.2em] text-secondary uppercase mb-4 block">
              Insights &amp; Perspectives
            </span>
            <h2 className="text-5xl font-serif text-primary">
              From Our Blog
            </h2>
          </div>
          <Link
            href="/blog"
            className="text-primary font-medium flex items-center gap-2 hover:opacity-70 transition-opacity"
          >
            View All Posts
            <span className="material-symbols-outlined">north_east</span>
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {latestPosts.map((post, i) => (
            <motion.div
              key={post.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
            >
              <Link href={`/blog/${post.slug}`} className="group block h-full">
                <div className="bg-surface-container-lowest rounded-xl overflow-hidden hover:shadow-xl transition-all duration-500 border border-outline-variant/10 h-full flex flex-col">
                  <div className="h-3 bg-gradient-to-r from-secondary to-primary-container group-hover:h-4 transition-all duration-300" />
                  <div className="p-8 flex flex-col flex-1">
                    <span className="text-xs font-label font-bold uppercase tracking-widest text-secondary mb-4">
                      {post.category}
                    </span>
                    <h3 className="text-xl font-serif text-primary mb-3 group-hover:text-secondary transition-colors leading-tight">
                      {post.title}
                    </h3>
                    <p className="text-on-surface-variant text-sm leading-relaxed flex-1 mb-6">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-on-surface-variant/50">
                        {new Date(post.date).toLocaleDateString("en-US", {
                          month: "long",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </span>
                      <span className="text-secondary font-bold text-xs uppercase tracking-widest flex items-center gap-1 group-hover:gap-2 transition-all">
                        Read
                        <span className="material-symbols-outlined text-sm">
                          arrow_forward
                        </span>
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
