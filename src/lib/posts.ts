import "server-only";
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { gameList } from "@/data/games";
import type { PostCategory } from "@/data/types";

/**
 * Front matter of content/posts/YYYY-MM-DD-slug.md:
 *   title, date       required
 *   subtitle          used as the summary
 *   category          "tech" (default), or the slug of a game
 *   tags, image       optional
 *   published         false hides the post everywhere
 *   legacy_url        former Jekyll path, kept as the RSS id
 */
export interface PostMeta {
  slug: string;
  title: string;
  summary: string;
  /** ISO day, e.g. 2026-07-20 */
  date: string;
  category: PostCategory;
  tags: string[];
  image: string | null;
  readingMinutes: number;
  legacyUrl: string | null;
  published: boolean;
}

export interface Post extends PostMeta {
  body: string;
}

const DIR = path.join(process.cwd(), "content/posts");
const CATEGORIES: readonly PostCategory[] = ["tech", ...gameList.map(({ slug }) => slug)];
const WORDS_PER_MINUTE = 220;

function firstParagraph(body: string): string {
  const text = (body.trim().split(/\n\s*\n/)[0] ?? "").replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/[*_`]/g, "").replace(/\s+/g, " ");
  return text.length > 180 ? `${text.slice(0, 177).trimEnd()}…` : text;
}

function readPost(file: string): Post {
  const match = /^(\d{4}-\d{2}-\d{2})-(.+)\.md$/.exec(file);
  if (!match?.[1] || !match[2]) throw new Error(`Post file name must be YYYY-MM-DD-slug.md: ${file}`);
  const { data, content } = matter(fs.readFileSync(path.join(DIR, file), "utf8"));
  if (typeof data.title !== "string") throw new Error(`Missing title in ${file}`);
  const category = (data.category ?? "tech") as PostCategory;
  if (!CATEGORIES.includes(category)) throw new Error(`Unknown category "${category}" in ${file}`);
  const prose = content.replace(/```[\s\S]*?```/g, "").replace(/<[^>]+>/g, "");
  return {
    slug: match[2],
    title: data.title,
    summary: typeof data.subtitle === "string" ? data.subtitle : firstParagraph(content),
    date: match[1],
    category,
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    image: typeof data.image === "string" && fs.existsSync(path.join(process.cwd(), "public", data.image)) ? data.image : null,
    readingMinutes: Math.max(1, Math.round(prose.split(/\s+/).length / WORDS_PER_MINUTE)),
    legacyUrl: typeof data.legacy_url === "string" ? data.legacy_url : null,
    published: data.published !== false,
    body: content,
  };
}

/** Newest first. */
export function getPosts(): Post[] {
  return fs
    .readdirSync(DIR)
    .filter((file) => file.endsWith(".md"))
    .map(readPost)
    .filter((post) => post.published)
    .sort((a, b) => b.date.localeCompare(a.date));
}

/** Without the body, to keep it out of client components. */
export function getPostMetas(): PostMeta[] {
  return getPosts().map(({ body: _body, ...meta }) => meta);
}
