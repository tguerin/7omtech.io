import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { projects, services } from "@/data/work";
import type { ExternalLink } from "@/data/types";
import { SectionHeading } from "./SectionHeading";

export function SmartLink({ link, className }: { link: ExternalLink; className?: string }) {
  if (link.href.startsWith("/")) return <Link href={link.href} className={className}>{link.label}</Link>;
  return (
    <a href={link.href} target="_blank" rel="noopener" className={className}>
      {link.label} <ArrowUpRight aria-hidden size={14} className="inline" />
    </a>
  );
}

export function WorkSection() {
  return (
    <>
      <SectionHeading title="Selected Work" />
      <ul className="border-t border-line">
        {projects.map((project) => (
          <li key={project.title} className="grid gap-x-8 gap-y-2 border-b border-line py-7 md:grid-cols-[1fr_1.6fr_auto]">
            <div>
              <h3 className="text-2xl leading-8 font-semibold tracking-tight">{project.title}</h3>
              <p className="meta mt-1">{project.kind}, {project.year}</p>
            </div>
            <div>
              <p className="max-w-[56ch] text-lg leading-7">{project.text}</p>
              <p className="meta mt-2">{project.stack.join(", ")}</p>
            </div>
            <div className="flex flex-wrap gap-x-5 md:w-44 md:flex-col md:items-end">
              {project.links.map((link) => (
                <SmartLink key={link.href} link={link} className="inline-flex min-h-11 items-center gap-1 font-display text-[15px] font-semibold text-accent hover:underline hover:underline-offset-4 md:min-h-8" />
              ))}
            </div>
          </li>
        ))}
      </ul>
      <h2 className="mt-28 mb-8 text-[28px] leading-[34px] font-bold tracking-[-0.02em] sm:text-4xl sm:leading-[42px]">What I Can Build for You</h2>
      <ul className="grid gap-x-12 gap-y-10 md:grid-cols-3">
        {services.map(({ title, text, points }) => (
          <li key={title}>
            <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
            <p className="mt-2 text-muted">{text}</p>
            <ul className="mt-4 space-y-1">{points.map((point) => <li key={point}>{point}</li>)}</ul>
          </li>
        ))}
      </ul>
    </>
  );
}
