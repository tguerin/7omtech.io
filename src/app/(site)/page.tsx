import { ArrowRight, Mail } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AiSection } from "@/components/home/AiSection";
import { AboutSection } from "@/components/home/AboutSection";
import { SectionHeading } from "@/components/home/SectionHeading";
import { WorkSection } from "@/components/home/WorkSection";
import { PostRows } from "@/components/PostRows";
import { mailto, site } from "@/data/site";
import { getPostMetas } from "@/lib/posts";

export const metadata: Metadata = {
  alternates: { canonical: "/", types: { "application/rss+xml": "/feed.xml" } },
};

export default function HomePage() {
  return (
    <div className="page">
      <section className="grid items-end gap-x-16 gap-y-14 pt-12 sm:pt-16 lg:grid-cols-[1fr_auto]">
        <div className="self-center lg:pb-16">
          <Image src="/images/profile.jpg" alt="Thomas on a beach, taking a photo" width={400} height={400} priority className="size-24 rounded-full object-cover" />
          <h1 className="mt-7 max-w-[15ch] text-[42px] leading-[1.02] font-bold tracking-[-0.035em] sm:text-6xl lg:text-[72px]">
            I build Android and Flutter apps.
          </h1>
          <p className="mt-6 max-w-[52ch] text-lg text-muted sm:text-xl sm:leading-8">
            I&apos;m Thomas, a freelance mobile developer in Bordeaux. I bring over 10 years of Android, Flutter in production,
            and AI agents that help me ship high-quality products faster, for clients and for my own games.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href={mailto("A project for you")} className="btn btn-primary min-h-12!"><Mail size={16} /> Write to Me</a>
            <Link href="/resume/" className="btn btn-ghost min-h-12!">See My Resume</Link>
          </div>
          {site.available && <p className="mt-5 text-muted">Available for freelance work.</p>}
        </div>
        {/* Two machines of the arcade that ended up in the office. */}
        <Link href="/studio/" className="group mx-auto block rounded-2xl" aria-label="Step into the arcade: my own games">
          <img src="/arcade/pair.webp" alt="" loading="lazy" width={1100} height={964} className="h-auto w-[min(88vw,500px)] transition-transform duration-300 group-hover:-translate-y-1.5" />
          <span className="mt-4 flex items-center justify-center gap-2 font-display font-semibold">I also make games. Come and see <ArrowRight aria-hidden size={16} /></span>
        </Link>
      </section>

      <section id="projects" className="mt-28"><WorkSection /></section>
      <section className="mt-28"><AiSection /></section>
      <section className="mt-28"><AboutSection /></section>
      <section className="mt-28">
        <SectionHeading title="Latest Posts" action={<Link href="/devlogs/" className="btn btn-ghost">Read All Posts <ArrowRight size={16} /></Link>} />
        <PostRows posts={getPostMetas().slice(0, 4)} />
      </section>
    </div>
  );
}
