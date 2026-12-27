import { Moon, Sun } from "lucide-react";
import Link from "next/link";

const SIDES = [
  { id: "work", label: "Work", href: "/", Icon: Sun },
  { id: "play", label: "Play", href: "/studio/", Icon: Moon },
] as const;

/** Two places rather than a filter: the daylight site about Thomas, and the arcade at night. */
export function WorkPlaySwitch({ side }: { side: "work" | "play" }) {
  return (
    <nav aria-label="Work or play" className="flex rounded-full border border-line-strong bg-surface-low p-1">
      {SIDES.map(({ id, label, href, Icon }) => (
        <Link
          key={id}
          href={href}
          aria-current={side === id ? "true" : undefined}
          className={`flex min-h-9 items-center gap-1.5 rounded-full px-3.5 font-display text-sm font-semibold transition-colors duration-150 ${side === id ? "bg-accent text-on-accent" : "text-muted hover:text-ink"}`}
        >
          <Icon aria-hidden size={14} /> {label}
        </Link>
      ))}
    </nav>
  );
}
