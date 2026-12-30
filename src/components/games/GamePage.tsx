import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { LangSwitch } from "@/components/LangSwitch";
import { gameIn, gameList, gamePath } from "@/data/games";
import { mailto, site } from "@/data/site";
import type { Lang } from "@/data/types";
import { GameFooter } from "./GameFooter";
import { PlainPage } from "./PlainPage";
import { worlds } from "./worlds";

export type GameParams = Promise<{ slug: string }>;

const COPY = {
  en: { features: "Good to know", bug: "Found a bug, or have a question?", subject: "support" },
  fr: { features: "Bon à savoir", bug: "Un bug, une question ?", subject: "assistance" },
};

export const gameStaticParams = () => gameList.map(({ slug }) => ({ slug }));

const findGame = async (params: GameParams, lang: Lang) => {
  const { slug } = await params;
  const game = gameList.find((item) => item.slug === slug) ?? notFound();
  return gameIn(game.slug, lang);
};

/** The page presents itself as the game: its name, its icon, its picture when shared. */
export async function gameMetadata(params: GameParams, lang: Lang): Promise<Metadata> {
  const game = await findGame(params, lang);
  // "DÉGAINE!" ends with its own punctuation.
  const title = lang === "en" ? `${game.name}: ${game.tagline}` : `${game.name} ${game.name.endsWith("!") ? "" : ": "}${game.tagline}`;
  const url = gamePath(lang, game.slug);
  const share = lang === "fr" && game.slug === "itchy-trigger" ? "share-fr" : "share";
  return {
    title: { absolute: title },
    description: game.description,
    alternates: { canonical: url, languages: { en: gamePath("en", game.slug), fr: gamePath("fr", game.slug), "x-default": gamePath("en", game.slug) } },
    icons: { icon: `/games/${game.slug}/icon.png`, apple: `/games/${game.slug}/icon.png` },
    openGraph: { siteName: game.name, title, description: game.description, url, type: "website", locale: lang === "fr" ? "fr_FR" : "en_GB", images: [`/games/${game.slug}/${share}.jpg`] },
    twitter: { card: "summary_large_image" },
  };
}

export async function gameViewport(params: GameParams): Promise<Viewport> {
  const game = await findGame(params, "en");
  return { themeColor: game.themeColor };
}

export async function GamePage({ params, lang }: { params: GameParams; lang: Lang }) {
  const game = await findGame(params, lang);
  const copy = COPY[lang];
  const world = worlds[game.slug];
  const heading = `${world?.heading ?? "wide"} text-3xl sm:text-4xl`;

  return (
    <div data-world={game.slug} lang={lang}>
      <main className="relative overflow-x-clip">
        <LangSwitch lang={lang} className="absolute top-3 right-4 z-20" />
        {world ? <world.Page lang={lang} /> : <PlainPage game={game} lang={lang} />}

        <section className="page mt-20">
          <h2 className={heading}>{world?.features[lang] ?? copy.features}</h2>
          <ul className="mt-9 grid gap-x-12 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {game.features.map((feature) => (
              <li key={feature.title}>
                <h3 className="text-lg font-semibold tracking-tight">{feature.title}</h3>
                <p className="mt-1 text-muted">{feature.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="support" className="page mt-24">
          <h2 className={heading}>Support</h2>
          <div className="mt-8 max-w-[800px] border-t border-line">
            {game.faq.map((item) => (
              <details key={item.question} className="group border-b border-line py-1">
                <summary className="flex min-h-12 items-center justify-between gap-4 font-display font-semibold marker:content-none">
                  {item.question}
                  <span aria-hidden className="text-xl text-accent transition-transform duration-150 group-open:rotate-45">+</span>
                </summary>
                <p className="pb-4 text-muted">{item.answer}</p>
              </details>
            ))}
          </div>
          <p className="mt-6 text-muted">
            {copy.bug}{" "}
            <a className="text-accent underline underline-offset-4" href={mailto(`${game.name}: ${copy.subject}`)}>{site.email}</a>
          </p>
        </section>
      </main>
      <GameFooter game={game} lang={lang} />
    </div>
  );
}
