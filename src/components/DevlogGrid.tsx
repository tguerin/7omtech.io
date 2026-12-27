"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useId, useState } from "react";
import type { PostCategory } from "@/data/types";
import { formatDay } from "@/lib/format";
import type { PostMeta } from "@/lib/posts";
import { categoryLabels } from "./categories";

type Filter = "all" | PostCategory;

const DOT: Partial<Record<PostCategory, string>> = { tech: "bg-[#4a56f0]", solitaire: "bg-emerald", "itchy-trigger": "bg-amber" };

interface DevlogGridProps {
  posts: PostMeta[];
  /** Shows only the latest ones. */
  limit?: number;
  initialFilter?: Filter;
  headingLevel?: "h2" | "h3";
}

export function DevlogGrid({ posts, limit, initialFilter = "all", headingLevel: Heading = "h3" }: DevlogGridProps) {
  const [filter, setFilter] = useState<Filter>(initialFilter);
  const pill = useId();
  const present = (Object.keys(categoryLabels) as PostCategory[]).filter((key) => posts.some((post) => post.category === key));
  const filters: Filter[] = present.length > 1 ? ["all", ...present] : [];
  const visible = posts.filter((post) => filter === "all" || post.category === filter).slice(0, limit);

  return (
    <>
      {filters.length > 0 && (
        <div role="group" aria-label="Filter posts" className="mb-6 flex flex-wrap gap-1.5">
          {filters.map((key) => (
            <button
              key={key}
              type="button"
              aria-pressed={filter === key}
              onClick={() => setFilter(key)}
              className="relative min-h-10 rounded-full border border-line px-4 text-sm"
            >
              {filter === key && (
                <motion.span layoutId={pill} className="absolute -inset-px rounded-full bg-accent" transition={{ type: "spring", stiffness: 480, damping: 36 }} />
              )}
              <span className={`relative ${filter === key ? "text-on-accent" : "text-muted"}`}>{key === "all" ? "All" : categoryLabels[key]}</span>
            </button>
          ))}
        </div>
      )}
      <ul className="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((post) => (
            <motion.li
              key={post.slug}
              layout="position"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.22, ease: [0.2, 0, 0, 1] }}
            >
              <Link href={`/devlogs/${post.slug}/`} className="glass glass-hover flex h-full flex-col rounded-tile p-5 hover:-translate-y-1">
                <span className="flex items-center justify-between gap-3">
                  <time dateTime={post.date} className="meta">{formatDay(post.date)}</time>
                  <span className="tag gap-2"><span className={`size-1.5 rounded-full ${DOT[post.category] ?? "bg-accent"}`} />{categoryLabels[post.category]}</span>
                </span>
                <Heading className="mt-4 text-lg leading-6 font-semibold tracking-tight">{post.title}</Heading>
                <span className="mt-2 line-clamp-3 text-[15px] leading-6 text-muted">{post.summary}</span>
                <span className="meta mt-auto pt-4">{post.readingMinutes} min read</span>
              </Link>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </>
  );
}
