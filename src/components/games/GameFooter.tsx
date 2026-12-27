import Link from "next/link";
import type { Game } from "@/data/games";
import { site } from "@/data/site";
import type { Lang } from "@/lib/legal";
import { legalLabels, legalPath } from "./legalLabels";

const link = "inline-flex min-h-11 items-center text-[15px] text-muted transition-colors duration-150 hover:text-ink";

/** The only door out of a game page: who made it, folded away. */
export function GameFooter({ game, lang = "en" }: { game: Game; lang?: Lang }) {
  const other: Lang = lang === "en" ? "fr" : "en";
  return (
    <footer className="page mt-20 border-t border-line pt-4 pb-10">
      <div className="flex flex-wrap items-start justify-between gap-x-10 gap-y-2">
        <ul className="flex flex-wrap gap-x-6">
          <li><Link href={`/games/${game.slug}/#support`} className={link}>Support</Link></li>
          {game.legal.map((doc) => <li key={doc}><Link href={legalPath(lang, game.slug, doc)} className={link}>{legalLabels[lang][doc]}</Link></li>)}
          <li><Link href={legalPath(other, game.slug, "terms")} lang={other} hrefLang={other} className={link}>{legalLabels[other].terms}</Link></li>
        </ul>
        <details id="maker" className="group max-w-[340px]">
          <summary className={`${link} marker:content-none`}>© {new Date().getFullYear()} {site.studio} <span aria-hidden className="ml-2 text-lg transition-transform duration-150 group-open:rotate-45">+</span></summary>
          <p className="mt-1 text-[15px] leading-6 text-muted">{game.name} is made by Thomas, a mobile developer in Bordeaux.</p>
          <ul className="flex flex-wrap gap-x-5">
            <li><Link href="/studio/" className={`${link} text-accent`}>More games</Link></li>
            <li><Link href="/" className={`${link} text-accent`}>About Thomas</Link></li>
          </ul>
        </details>
      </div>
    </footer>
  );
}
