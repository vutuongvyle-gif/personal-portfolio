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
    <section className="bg-white dark:bg-slate-950 py-14 sm:py-20">
      <div className="max-w-3xl mx-auto px-6 sm:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-700 dark:text-sky-400 hover:underline"
        >
          <span aria-hidden="true">&lt;-</span>
          <span>Back to home</span>
        </Link>

        <header className="mt-6 pb-8 border-b border-slate-200/80 dark:border-slate-800/80">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Blog
          </h1>
          <p className="mt-3 text-base leading-7 text-slate-600 dark:text-slate-300">
            Writing on multi-plugin coding agents, Microsoft Fabric and Snowflake data engineering, and applied machine learning.
          </p>
        </header>

        {posts.length === 0 ? (
          <p className="mt-10 text-sm text-slate-500 dark:text-slate-400">
            No posts published yet.
          </p>
        ) : (
          <div className="mt-8 divide-y divide-slate-200/80 dark:divide-slate-800/80">
            {posts.map((post) => (
              <article key={post.slug} className="group py-8 first:pt-2">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                  <time dateTime={post.date}>{formatPostDate(post.date)}</time>
                  <span aria-hidden="true">/</span>
                  <span>{post.readingTime}</span>
                </div>

                <h2 className="mt-2 text-xl sm:text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-100 group-hover:text-blue-700 dark:group-hover:text-sky-400 transition-colors">
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h2>

                <p className="mt-2.5 text-sm sm:text-base leading-7 text-slate-600 dark:text-slate-300">
                  {post.summary}
                </p>

                {post.tags.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center rounded-md bg-slate-100 dark:bg-slate-800/80 px-2.5 py-0.5 text-xs font-medium text-slate-700 dark:text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                <div className="mt-4">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1 text-sm font-medium text-blue-700 dark:text-sky-400 hover:underline"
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
