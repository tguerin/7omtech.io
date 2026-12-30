import Link from "next/link";
import type { Lang } from "@/data/types";
import { formatDay } from "@/lib/format";
import type { PostMeta } from "@/lib/posts";
import { categoryLabel } from "./categories";

export function PostRows({ posts, lang = "en" }: { posts: PostMeta[]; lang?: Lang }) {
  return (
    <ul className="border-t border-line">
      {posts.map((post) => (
        <li key={post.slug} className="border-b border-line">
          <Link href={`/devlogs/${post.slug}/`} className="group grid gap-x-8 gap-y-1 py-5 sm:grid-cols-[130px_1fr]">
            <span className="meta sm:pt-1"><time dateTime={post.date}>{formatDay(post.date, lang === "fr" ? "fr-FR" : undefined)}</time><br className="max-sm:hidden" /><span className="sm:hidden">, </span>{categoryLabel(post.category, lang)}</span>
            <span lang="en">
              <span className="block font-display text-xl leading-7 font-semibold tracking-tight group-hover:text-accent">{post.title}</span>
              <span className="mt-1 block max-w-[70ch] text-muted">{post.summary}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
