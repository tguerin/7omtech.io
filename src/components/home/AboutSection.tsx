import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { resume } from "@/data/resume";

const highlights = ["betclic", "world", "zenly", "deezer"];

export function AboutSection() {
  const entries = highlights.flatMap((id) => resume.filter((entry) => entry.id === id));
  return (
    <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
      <div>
        <h2 className="text-[28px] leading-[34px] font-bold tracking-[-0.02em] sm:text-4xl sm:leading-[42px]">How I got here</h2>
        <p className="mt-4 text-lg text-muted">
          I&apos;m an Android developer first, with over 10 years on it. I picked up Flutter during a year around the world and
          came back to build a poker app with it. Today I freelance in Bordeaux, make two games of my own, and work with AI
          agents every day.
        </p>
        <Link href="/resume/" className="btn btn-primary mt-6">See the Full Timeline <ArrowRight size={16} /></Link>
      </div>
      <ol className="border-t border-line">
        {entries.map((entry) => (
          <li key={entry.id} className="border-b border-line">
            <Link href={`/resume/#${entry.id}`} className="flex min-h-16 items-center gap-4 py-2 transition-colors duration-150 hover:text-accent">
              <span className="meta w-10 shrink-0">{entry.start.slice(0, 4)}</span>
              <span>
                <span className="block font-display font-semibold">{entry.place}</span>
                <span className="block text-sm leading-5 text-muted">{entry.title}</span>
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
