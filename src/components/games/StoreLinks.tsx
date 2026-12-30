import { Globe, Smartphone } from "lucide-react";
import type { Game } from "@/data/games";
import type { Lang } from "@/data/types";

const PLATFORMS = [
  { key: "web", live: { en: "Play in Your Browser", fr: "Jouer dans le navigateur" }, soon: { en: "Web version: coming soon", fr: "Version web : bientôt" }, Icon: Globe },
  { key: "playStore", live: { en: "Get It on Google Play", fr: "Disponible sur Google Play" }, soon: { en: "Google Play: coming soon", fr: "Google Play : bientôt" }, Icon: Smartphone },
  { key: "appStore", live: { en: "Download on the App Store", fr: "Télécharger dans l'App Store" }, soon: { en: "App Store: coming soon", fr: "App Store : bientôt" }, Icon: Smartphone },
] as const;

const TONE = {
  west: { live: "btn-west", soon: "wood" },
  felt: { live: "btn-felt", soon: "border border-white/25 bg-black/45 text-white" },
};

export function StoreLinks({ links, tone, lang }: { links: Game["links"]; tone: keyof typeof TONE; lang: Lang }) {
  return (
    <ul className="flex flex-wrap justify-center gap-3">
      {PLATFORMS.map(({ key, live, soon, Icon }) => {
        const href = links[key];
        if (href === undefined) return null;
        return (
          <li key={key}>
            {href ? (
              <a href={href} target="_blank" rel="noopener" className={`btn min-h-12! ${TONE[tone].live}`}><Icon size={18} /> {live[lang]}</a>
            ) : (
              <span className={`btn min-h-12! ${TONE[tone].soon}`}><Icon size={18} /> {soon[lang]}</span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
