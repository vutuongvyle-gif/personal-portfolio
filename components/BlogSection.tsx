import Link from "next/link";
import { formatPostDate, getAllPosts } from "@/lib/blog";

export function BlogSection() {
  const posts = getAllPosts();

  return (
    <section
      id="blog"
      className="bg-slate-50/70 dark:bg-slate-950/50 border-y border-gray-200/70 dark:border-slate-800/80 py-16 sm:py-20"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
            Blog
          </h2>
          <p className="mt-3 text-base text-gray-600 dark:text-gray-400">
            Notes on enterprise AI agents, cloud data workflows, and applied machine learning.
          </p>
        </div>

        {posts.length === 0 ? (
          <p className="mt-10 text-center text-sm text-gray-500 dark:text-gray-400">
            No posts published yet.
          </p>
        ) : (
          <div className="mt-12 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
            {posts.map((post) => (
              <article
                key={post.slug}
                className="group flex flex-col justify-between rounded-2xl bg-white dark:bg-slate-800/80 ring-1 ring-gray-900/5 dark:ring-white/10 shadow-lg hover:shadow-xl hover:shadow-primary-500/10 hover:-translate-y-1 transition-all duration-300 p-7"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs font-medium text-gray-500 dark:text-gray-400">
                    <time dateTime={post.date}>{formatPostDate(post.date)}</time>
                    <span aria-hidden="true">/</span>
                    <span>{post.readingTime}</span>
                  </div>

                  <h3 className="mt-3 text-xl font-bold tracking-tight text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors leading-snug">
                    <Link href={`/blog/${post.slug}`} className="focus:outline-none">
                      {post.title}
                    </Link>
                  </h3>

                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-gray-600 dark:text-gray-300">
                    {post.summary}
                  </p>
                </div>

                {post.tags.length > 0 && (
                  <div className="mt-6 flex flex-wrap gap-2">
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
              </article>
            ))}
          </div>
        )}

        <div className="mt-10 flex justify-center">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 rounded-full border border-primary-300 dark:border-primary-700 bg-white dark:bg-slate-800/80 px-6 py-2.5 text-sm font-semibold text-primary-700 dark:text-primary-300 hover:bg-primary-50 dark:hover:bg-primary-900/30 hover:border-primary-400 dark:hover:border-primary-600 shadow-xs transition-all"
          >
            <span>View all posts</span>
            <span aria-hidden="true">-&gt;</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
