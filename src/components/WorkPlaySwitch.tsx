import { Moon, Sun } from "lucide-react";
import type { Lang } from "@/data/types";

const SIDES = [
  { id: "work", label: { en: "Work", fr: "Travail" }, href: "/", Icon: Sun },
  { id: "play", label: { en: "Play", fr: "Jeux" }, href: "/studio/", Icon: Moon },
] as const;

/** Two places rather than a filter: the daylight site about Thomas, and the arcade at night.
 *  Plain links: the server chooses the language of the arcade. */
export function WorkPlaySwitch({ side, lang = "en" }: { side: "work" | "play"; lang?: Lang }) {
  return (
    <nav aria-label={lang === "fr" ? "Travail ou jeux" : "Work or play"} className="flex rounded-full border border-line-strong bg-surface-low p-1">
      {SIDES.map(({ id, label, href, Icon }) => (
        <a
          key={id}
          href={id === "play" && lang === "fr" ? `/fr${href}` : href}
          aria-current={side === id ? "true" : undefined}
          className={`flex min-h-9 items-center gap-1.5 rounded-full px-3.5 font-display text-sm font-semibold transition-colors duration-150 ${side === id ? "bg-accent text-on-accent" : "text-muted hover:text-ink"}`}
        >
          <Icon aria-hidden size={14} /> {label[lang]}
        </a>
      ))}
    </nav>
  );
}
