import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { ResumeTimeline } from "@/components/resume/ResumeTimeline";
import { languages, resume } from "@/data/resume";

export const metadata: Metadata = {
  title: "Resume",
  description: "The interactive resume of Thomas Guerin: Android and Flutter developer, working with AI agents, in software since 2009.",
  alternates: { canonical: "/resume/" },
};

export default function ResumePage() {
  return (
    <div className="page">
      <PageHeader title="Seventeen years, one timeline.">
        Over 10 years of Android, then Flutter, with AI agents now part of the toolkit. Pick a bar, a skill or an entry to dig in.
      </PageHeader>
      {/* Build date: keeps the server and browser renders identical. */}
      <ResumeTimeline entries={resume} now={new Date().toISOString().slice(0, 7)} />
      <section className="mt-20 flex flex-wrap items-baseline gap-x-10 gap-y-3 border-t border-line pt-8">
        <h2 className="text-xl font-semibold tracking-tight">Languages</h2>
        {languages.map((language) => (
          <p key={language.name}>{language.name} <span className="text-muted">{language.level}</span></p>
        ))}
      </section>
    </div>
  );
}
