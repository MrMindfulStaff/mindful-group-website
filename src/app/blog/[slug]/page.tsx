import { notFound } from "next/navigation";
import Link from "next/link";
import { blogPosts } from "@/lib/blogPosts";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const post = blogPosts.find((p) => p.slug === params.slug);
  if (!post) return { title: "Not Found" };
  return {
    title: `${post.title} | The Mindful Group Blog`,
    description: post.excerpt,
  };
}

export default function BlogPostPage({
  params,
}: {
  params: { slug: string };
}) {
  const post = blogPosts.find((p) => p.slug === params.slug);
  if (!post) notFound();

  return (
    <>
      <Navbar />
      <main className="min-h-screen">
        <article className="py-24">
          <div className="max-w-3xl mx-auto px-8">
            <Link
              href="/blog"
              className="text-secondary font-medium text-sm flex items-center gap-2 mb-8 hover:opacity-70 transition-opacity"
            >
              <span className="material-symbols-outlined text-sm">
                arrow_back
              </span>
              Back to Blog
            </Link>

            <div className="mb-8">
              <span className="text-xs font-label font-bold uppercase tracking-widest text-secondary bg-secondary/10 px-3 py-1 rounded-full">
                {post.category}
              </span>
              <span className="text-xs text-on-surface-variant/50 ml-4">
                {new Date(post.date).toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-serif text-primary leading-tight mb-8">
              {post.title}
            </h1>

            <div className="w-24 h-1 bg-secondary mb-12 opacity-30" />

            <div className="prose prose-lg max-w-none text-on-surface-variant leading-relaxed space-y-6">
              <p className="text-xl">{post.excerpt}</p>
              <p>
                This article is being migrated from our previous website. Full
                content coming soon. In the meantime, you can read this article
                on our{" "}
                <a
                  href={`https://www.themindfulgroupinc.org/blog`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-secondary font-medium underline hover:opacity-70"
                >
                  current blog
                </a>
                .
              </p>
            </div>

            <div className="mt-16 pt-8 border-t border-outline-variant/20">
              <Link
                href="/blog"
                className="text-primary font-medium flex items-center gap-2 hover:opacity-70 transition-opacity"
              >
                <span className="material-symbols-outlined text-sm">
                  arrow_back
                </span>
                More Articles
              </Link>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
