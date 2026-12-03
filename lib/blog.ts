import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { remark } from "remark";
import remarkGfm from "remark-gfm";
import remarkHtml from "remark-html";

export interface BlogPostMeta {
  slug: string;
  title: string;
  date: string;
  summary: string;
  tags: string[];
  readingTime: string;
}

export interface BlogPost extends BlogPostMeta {
  contentHtml: string;
}

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

function normalizeDate(raw: unknown): string {
  if (raw instanceof Date && !Number.isNaN(raw.getTime())) {
    return raw.toISOString().slice(0, 10);
  }
  if (typeof raw === "string") {
    return raw.trim();
  }
  return "";
}

function estimateReadingTime(markdownBody: string): string {
  const words = markdownBody
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/[#*_`>\-\[\]()]/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  const minutes = Math.max(1, Math.ceil(words / 200));
  return `${minutes} min read`;
}

function parsePostFile(slug: string, fileContent: string): {
  meta: BlogPostMeta;
  body: string;
} {
  const { data, content } = matter(fileContent);

  const title = typeof data.title === "string" ? data.title : slug;
  const date = normalizeDate(data.date);
  const summary = typeof data.summary === "string" ? data.summary : "";
  const tags = Array.isArray(data.tags)
    ? data.tags.map((tag) => String(tag))
    : [];
  const readingTime =
    typeof data.readingTime === "string" && data.readingTime.trim().length > 0
      ? data.readingTime.trim()
      : estimateReadingTime(content);

  return {
    meta: {
      slug,
      title,
      date,
      summary,
      tags,
      readingTime,
    },
    body: content,
  };
}

export function getAllPostSlugs(): string[] {
  if (!fs.existsSync(BLOG_DIR)) {
    return [];
  }

  return fs
    .readdirSync(BLOG_DIR)
    .filter((file) => file.endsWith(".md"))
    .map((file) => file.replace(/\.md$/, ""));
}

export function getAllPosts(): BlogPostMeta[] {
  const slugs = getAllPostSlugs();
  if (slugs.length === 0) {
    return [];
  }

  const posts = slugs.map((slug) => {
    const filePath = path.join(BLOG_DIR, `${slug}.md`);
    const fileContent = fs.readFileSync(filePath, "utf8");
    return parsePostFile(slug, fileContent).meta;
  });

  return posts.sort((a, b) => {
    const timeA = Date.parse(a.date);
    const timeB = Date.parse(b.date);
    if (!Number.isNaN(timeA) && !Number.isNaN(timeB)) {
      return timeB - timeA;
    }
    return b.date.localeCompare(a.date);
  });
}

export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
  if (!slug || slug.includes("/") || slug.includes("\\") || slug.includes("..")) {
    return null;
  }

  const filePath = path.join(BLOG_DIR, `${slug}.md`);
  if (!fs.existsSync(filePath)) {
    return null;
  }

  const fileContent = fs.readFileSync(filePath, "utf8");
  const { meta, body } = parsePostFile(slug, fileContent);

  const processed = await remark().use(remarkGfm).use(remarkHtml).process(body);

  return {
    ...meta,
    contentHtml: processed.toString(),
  };
}

export function formatPostDate(isoDate: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate.trim());
  if (match) {
    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);
    const utcDate = new Date(Date.UTC(year, month - 1, day));
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      timeZone: "UTC",
    }).format(utcDate);
  }

  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) {
    return isoDate;
  }

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(parsed);
}
