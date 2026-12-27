import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { categoryLabels } from "@/components/categories";
import { Markdown } from "@/components/Markdown";
import { games } from "@/data/games";
import { formatDay } from "@/lib/format";
import { getPosts } from "@/lib/posts";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => getPosts().map(({ slug }) => ({ slug }));

const findPost = async (params: Props["params"]) => {
  const { slug } = await params;
  return getPosts().find((post) => post.slug === slug) ?? notFound();
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await findPost(params);
  const images = post.image ? [post.image] : undefined;
  return {
    title: post.title,
    description: post.summary,
    keywords: post.tags,
    alternates: { canonical: `/devlogs/${post.slug}/` },
    openGraph: { type: "article", title: post.title, description: post.summary, publishedTime: post.date, images },
  };
}

export default async function PostPage({ params }: Props) {
  const post = await findPost(params);
  const game = post.category === "tech" ? null : games[post.category];
  return (
    <article className="page">
      <div className="mx-auto max-w-[72ch]">
        <header className="pt-12 pb-10 sm:pt-16">
          <Link href="/devlogs/" className="meta inline-flex min-h-11 items-center gap-2 hover:text-ink"><ArrowLeft size={14} /> All devlogs</Link>
          <h1 className="mt-4 text-[34px] leading-[1.12] font-bold tracking-[-0.03em] sm:text-5xl">{post.title}</h1>
          <p className="mt-4 text-lg text-muted">{post.summary}</p>
          <p className="meta mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
            <time dateTime={post.date}>{formatDay(post.date)}</time>
            <span>{post.readingMinutes} min read</span>
            <span className="tag">{categoryLabels[post.category]}</span>
          </p>
        </header>
        <Markdown source={post.body} />
        {game && (
          <p className="mt-12">
            <Link href={`/games/${game.slug}/`} className="btn btn-primary">Discover {game.name}</Link>
          </p>
        )}
      </div>
    </article>
  );
}
