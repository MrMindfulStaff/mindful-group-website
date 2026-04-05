import Link from "next/link";
import { blogPosts } from "@/lib/blogPosts";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Blog | The Mindful Group",
  description: "Insights on workforce development, community empowerment, and building pathways to economic stability.",
};

export default function BlogPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen">
        <section className="py-24 bg-surface-container-low">
          <div className="max-w-4xl mx-auto px-8 text-center">
            <span className="font-label text-xs font-bold tracking-[0.2em] text-secondary uppercase mb-4 block">
              Insights &amp; Perspectives
            </span>
            <h1 className="text-5xl md:text-6xl font-serif text-primary mb-6">
              Our Blog
            </h1>
            <p className="text-on-surface-variant text-lg max-w-xl mx-auto">
              Exploring the intersection of workforce development, community
              empowerment, and sustainable social impact.
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="max-w-5xl mx-auto px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {blogPosts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group block"
                >
                  <div className="bg-surface-container-lowest rounded-xl overflow-hidden hover:shadow-xl transition-all duration-500 border border-outline-variant/10 h-full">
                    <div className="h-2 bg-gradient-to-r from-secondary to-primary-container group-hover:h-3 transition-all duration-300" />
                    <div className="p-8">
                      <div className="flex items-center gap-4 mb-4">
                        <span className="text-xs font-label font-bold uppercase tracking-widest text-secondary bg-secondary/10 px-3 py-1 rounded-full">
                          {post.category}
                        </span>
                        <span className="text-xs text-on-surface-variant/50">
                          {new Date(post.date).toLocaleDateString("en-US", {
                            month: "long",
                            day: "numeric",
                            year: "numeric",
                          })}
                        </span>
                      </div>
                      <h2 className="text-xl font-serif text-primary mb-3 group-hover:text-secondary transition-colors leading-tight">
                        {post.title}
                      </h2>
                      <p className="text-on-surface-variant text-sm leading-relaxed mb-4">
                        {post.excerpt}
                      </p>
                      <span className="text-secondary font-bold text-xs uppercase tracking-widest flex items-center gap-1 group-hover:gap-2 transition-all">
                        Read Article
                        <span className="material-symbols-outlined text-sm">
                          arrow_forward
                        </span>
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
