import type { Metadata } from "next";
import Link from "next/link";
import { formatPostDate, getAllPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Engineering notes and technical reflections by Serena Le on AI agents, cloud data platforms, and applied machine learning.",
};

export default function BlogIndexPage() {
  const posts = getAllPosts();

  return (
    <section className="bg-white dark:bg-slate-900 py-14 sm:py-20">
      <div className="max-w-4xl mx-auto px-6 sm:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-600 dark:text-primary-400 hover:underline"
        >
          <span aria-hidden="true">&lt;-</span>
          <span>Back to home</span>
        </Link>

        <header className="mt-6 pb-8 border-b border-gray-200/80 dark:border-slate-800">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 dark:text-white">
            Blog
          </h1>
          <p className="mt-3 text-base sm:text-lg leading-relaxed text-gray-600 dark:text-gray-300">
            Writing on multi-plugin coding agents, Microsoft Fabric and Snowflake data engineering, and applied machine learning.
          </p>
        </header>

        {posts.length === 0 ? (
          <p className="mt-10 text-sm text-gray-500 dark:text-gray-400">
            No posts published yet.
          </p>
        ) : (
          <div className="mt-10 space-y-6">
            {posts.map((post) => (
              <article
                key={post.slug}
                className="group rounded-2xl bg-white dark:bg-slate-800/80 ring-1 ring-gray-900/5 dark:ring-white/10 shadow-lg hover:shadow-xl hover:shadow-primary-500/10 hover:-translate-y-1 transition-all duration-300 p-7"
              >
                <div className="flex items-center gap-2 text-xs font-medium text-gray-500 dark:text-gray-400">
                  <time dateTime={post.date}>{formatPostDate(post.date)}</time>
                  <span aria-hidden="true">/</span>
                  <span>{post.readingTime}</span>
                </div>

                <h2 className="mt-2.5 text-xl sm:text-2xl font-bold tracking-tight text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors leading-snug">
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h2>

                <p className="mt-3 text-sm sm:text-base leading-relaxed text-gray-600 dark:text-gray-300">
                  {post.summary}
                </p>

                {post.tags.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center rounded-full bg-primary-100 text-primary-800 dark:bg-primary-900/40 dark:text-primary-300 px-3 py-1 text-xs font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                <div className="mt-5">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-primary-600 dark:text-primary-400 hover:underline"
                  >
                    <span>Read article</span>
                    <span aria-hidden="true">-&gt;</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
