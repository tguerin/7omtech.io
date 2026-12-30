import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { gameIn, gameList, gamePath, type Game, type LegalDoc } from "@/data/games";
import { formatDay } from "@/lib/format";
import { getLegalText, type Lang } from "@/lib/legal";
import { Markdown } from "@/components/Markdown";
import { GameFooter } from "./GameFooter";
import { legalPath } from "./legalLabels";

export type LegalParams = Promise<{ slug: string; doc: string }>;

const COPY = {
  en: { updated: "Last updated", locale: "en-GB", draft: "Draft. This text will apply from the public release of the game.", other: "Lire en français" },
  fr: { updated: "Mis à jour le", locale: "fr-FR", draft: "Projet. Ce texte s'appliquera à la sortie publique du jeu.", other: "Read in English" },
} as const;

export const legalStaticParams = () => gameList.flatMap((game) => game.legal.map((doc) => ({ slug: game.slug, doc })));

async function resolve(params: LegalParams): Promise<{ game: Game; doc: LegalDoc }> {
  const { slug, doc: name } = await params;
  const game = gameList.find((item) => item.slug === slug);
  const doc = game?.legal.find((item) => item === name);
  return game && doc ? { game, doc } : notFound();
}

export async function legalMetadata(params: LegalParams, lang: Lang): Promise<Metadata> {
  const { game, doc } = await resolve(params);
  const text = getLegalText(game.slug, doc, lang);
  return {
    title: { absolute: `${gameIn(game.slug, lang).name}${lang === "fr" ? " :" : ":"} ${text.title}` },
    description: `${text.title}, ${gameIn(game.slug, lang).name}, 7omTech Studio.`,
    icons: { icon: `/games/${game.slug}/icon.png` },
    robots: text.draft ? { index: false } : undefined,
    alternates: {
      canonical: legalPath(lang, game.slug, doc),
      languages: { en: legalPath("en", game.slug, doc), fr: legalPath("fr", game.slug, doc) },
    },
  };
}

export async function LegalPage({ params, lang }: { params: LegalParams; lang: Lang }) {
  const { game, doc } = await resolve(params);
  const text = getLegalText(game.slug, doc, lang);
  const copy = COPY[lang];
  const other: Lang = lang === "en" ? "fr" : "en";

  return (
    <div data-world={game.slug} lang={lang}>
    <main className="page">
      <div className="mx-auto max-w-[72ch]">
        <header className="pt-12 pb-8 sm:pt-16">
          <div className="flex flex-wrap items-center justify-between gap-x-4">
            <Link href={gamePath(lang, game.slug)} className="meta inline-flex min-h-11 items-center gap-2 hover:text-ink"><ArrowLeft size={14} /> {gameIn(game.slug, lang).name}</Link>
            <Link href={legalPath(other, game.slug, doc)} lang={other} hrefLang={other} className="inline-flex min-h-11 items-center text-accent hover:underline">{copy.other}</Link>
          </div>
          <h1 className="mt-4 text-[34px] leading-[1.12] font-bold tracking-[-0.03em] sm:text-5xl">{text.title}</h1>
          <p className="meta mt-4">{copy.updated} {formatDay(text.updated, copy.locale)}</p>
          {text.draft && <p className="mt-6 rounded-tile border border-gold/50 bg-gold/10 px-4 py-3 text-[15px]">{copy.draft}</p>}
        </header>
        <Markdown source={text.body} />
      </div>
    </main>
    <GameFooter game={game} lang={lang} />
    </div>
  );
}
