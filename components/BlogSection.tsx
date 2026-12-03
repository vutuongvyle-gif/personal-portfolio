import Link from "next/link";
import { formatPostDate, getAllPosts } from "@/lib/blog";

export function BlogSection() {
  const posts = getAllPosts();

  return (
    <section
      id="blog"
      className="bg-slate-50/70 dark:bg-slate-900/40 border-y border-slate-200/70 dark:border-slate-800/70 py-14 sm:py-18"
    >
      <div className="max-w-5xl mx-auto px-6 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              Blog
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
              Notes on enterprise AI agents, cloud data workflows, and applied machine learning.
            </p>
          </div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-1 text-sm font-medium text-blue-700 dark:text-sky-400 hover:underline shrink-0"
          >
            <span>All posts</span>
            <span aria-hidden="true">-&gt;</span>
          </Link>
        </div>

        {posts.length === 0 ? (
          <p className="mt-8 text-sm text-slate-500 dark:text-slate-400">
            No posts published yet.
          </p>
        ) : (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {posts.map((post) => (
              <article
                key={post.slug}
                className="group flex flex-col justify-between rounded-xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-950/80 p-6 transition-colors hover:border-slate-300 dark:hover:border-slate-700"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                    <time dateTime={post.date}>{formatPostDate(post.date)}</time>
                    <span aria-hidden="true">/</span>
                    <span>{post.readingTime}</span>
                  </div>

                  <h3 className="mt-2.5 text-lg font-semibold tracking-tight text-slate-900 dark:text-slate-100 group-hover:text-blue-700 dark:group-hover:text-sky-400 transition-colors">
                    <Link href={`/blog/${post.slug}`} className="focus:outline-none">
                      {post.title}
                    </Link>
                  </h3>

                  <p className="mt-2.5 text-sm leading-6 text-slate-600 dark:text-slate-300">
                    {post.summary}
                  </p>
                </div>

                {post.tags.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-1.5">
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
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
