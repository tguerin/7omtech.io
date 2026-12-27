import { Globe, Smartphone } from "lucide-react";
import type { Game } from "@/data/games";

const PLATFORMS = [
  { key: "web", live: "Play in Your Browser", soon: "Web version", Icon: Globe },
  { key: "playStore", live: "Get It on Google Play", soon: "Google Play", Icon: Smartphone },
  { key: "appStore", live: "Download on the App Store", soon: "App Store", Icon: Smartphone },
] as const;

const TONE = {
  west: { live: "btn-west", soon: "wood" },
  felt: { live: "btn-felt", soon: "border border-white/25 bg-black/45 text-white" },
};

export function StoreLinks({ links, tone }: { links: Game["links"]; tone: keyof typeof TONE }) {
  return (
    <ul className="flex flex-wrap justify-center gap-3">
      {PLATFORMS.map(({ key, live, soon, Icon }) => {
        const href = links[key];
        if (href === undefined) return null;
        return (
          <li key={key}>
            {href ? (
              <a href={href} target="_blank" rel="noopener" className={`btn min-h-12! ${TONE[tone].live}`}><Icon size={18} /> {live}</a>
            ) : (
              <span className={`btn min-h-12! ${TONE[tone].soon}`}><Icon size={18} /> {soon}: coming soon</span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
