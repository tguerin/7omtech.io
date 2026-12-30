import Link from "next/link";
import { gameIn, gamePath, type Game } from "@/data/games";
import { site } from "@/data/site";
import type { Lang } from "@/lib/legal";
import { legalLabels, legalPath } from "./legalLabels";

const link = "inline-flex min-h-11 items-center text-[15px] text-muted transition-colors duration-150 hover:text-ink";

const COPY = {
  en: { by: "is made by Thomas, a mobile developer in Bordeaux.", more: "More games", about: "About Thomas" },
  fr: { by: "est fait par Thomas, développeur mobile à Bordeaux.", more: "Autres jeux", about: "À propos de Thomas" },
};

/** The only door out of a game page: who made it, folded away. */
export function GameFooter({ game, lang = "en" }: { game: Game; lang?: Lang }) {
  const copy = COPY[lang];
  const other: Lang = lang === "en" ? "fr" : "en";
  return (
    <footer className="page mt-20 border-t border-line pt-4 pb-10">
      <div className="flex flex-wrap items-start justify-between gap-x-10 gap-y-2">
        <ul className="flex flex-wrap gap-x-6">
          <li><Link href={`${gamePath(lang, game.slug)}#support`} className={link}>Support</Link></li>
          {game.legal.map((doc) => <li key={doc}><Link href={legalPath(lang, game.slug, doc)} className={link}>{legalLabels[lang][doc]}</Link></li>)}
          <li><Link href={legalPath(other, game.slug, "terms")} lang={other} hrefLang={other} className={link}>{legalLabels[other].terms}</Link></li>
        </ul>
        <details id="maker" className="group max-w-[340px]">
          <summary className={`${link} marker:content-none`}>© {new Date().getFullYear()} {site.studio} <span aria-hidden className="ml-2 text-lg transition-transform duration-150 group-open:rotate-45">+</span></summary>
          <p className="mt-1 text-[15px] leading-6 text-muted">{gameIn(game.slug, lang).name} {copy.by}</p>
          <ul className="flex flex-wrap gap-x-5">
            <li><Link href={lang === "fr" ? "/fr/studio/" : "/studio/"} className={`${link} text-accent`}>{copy.more}</Link></li>
            <li><Link href="/" className={`${link} text-accent`}>{copy.about}</Link></li>
          </ul>
        </details>
      </div>
    </footer>
  );
}
