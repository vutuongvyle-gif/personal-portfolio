import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  formatPostDate,
  getAllPostSlugs,
  getPostBySlug,
} from "@/lib/blog";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return {
      title: "Post Not Found",
    };
  }

  return {
    title: post.title,
    description: post.summary,
    openGraph: {
      title: post.title,
      description: post.summary,
      type: "article",
      publishedTime: post.date,
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="bg-white dark:bg-slate-900">
      <article className="max-w-3xl mx-auto px-6 sm:px-8 py-14 sm:py-20">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-600 dark:text-primary-400 hover:underline"
        >
          <span aria-hidden="true">&lt;-</span>
          <span>Back to all posts</span>
        </Link>

        <header className="mt-6 pb-8 border-b border-gray-200/80 dark:border-slate-800">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-gray-500 dark:text-gray-400">
            <time dateTime={post.date}>{formatPostDate(post.date)}</time>
            <span aria-hidden="true">/</span>
            <span>{post.readingTime}</span>
          </div>

          <h1 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 dark:text-white leading-tight">
            {post.title}
          </h1>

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
        </header>

        <div
          className="prose prose-slate dark:prose-invert max-w-none mt-8 prose-headings:font-bold prose-headings:tracking-tight prose-a:text-primary-600 dark:prose-a:text-primary-400 prose-a:no-underline hover:prose-a:underline prose-code:before:content-none prose-code:after:content-none prose-pre:rounded-xl prose-pre:border prose-pre:border-gray-200 dark:prose-pre:border-slate-700"
          dangerouslySetInnerHTML={{ __html: post.contentHtml }}
        />

        <footer className="mt-12 pt-8 border-t border-gray-200/80 dark:border-slate-800 flex items-center justify-between text-sm">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 font-semibold text-primary-600 dark:text-primary-400 hover:underline"
          >
            <span aria-hidden="true">&lt;-</span>
            <span>All blog posts</span>
          </Link>
          <Link
            href="/"
            className="font-medium text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
          >
            Home
          </Link>
        </footer>
      </article>
    </div>
  );
}
