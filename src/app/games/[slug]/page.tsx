import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { GameFooter } from "@/components/games/GameFooter";
import { PlainPage } from "@/components/games/PlainPage";
import { worlds } from "@/components/games/worlds";
import { gameList } from "@/data/games";
import { mailto, site } from "@/data/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => gameList.map(({ slug }) => ({ slug }));

const findGame = async (params: Props["params"]) => {
  const { slug } = await params;
  return gameList.find((game) => game.slug === slug) ?? notFound();
};

/** The page presents itself as the game: its name, its icon, its picture when shared. */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const game = await findGame(params);
  const title = `${game.name}: ${game.tagline}`;
  const url = `/games/${game.slug}/`;
  return {
    title: { absolute: title },
    description: game.description,
    alternates: { canonical: url },
    icons: { icon: `/games/${game.slug}/icon.png`, apple: `/games/${game.slug}/icon.png` },
    openGraph: { siteName: game.name, title, description: game.description, url, type: "website", images: [`/games/${game.slug}/share.jpg`] },
    twitter: { card: "summary_large_image" },
  };
}

export async function generateViewport({ params }: Props): Promise<Viewport> {
  const game = await findGame(params);
  return { themeColor: game.themeColor };
}

export default async function GamePage({ params }: Props) {
  const game = await findGame(params);
  const world = worlds[game.slug];
  const heading = `${world?.heading ?? "wide"} text-3xl sm:text-4xl`;

  return (
    <div data-world={game.slug}>
      <main className="overflow-x-clip">
        {world ? <world.Page /> : <PlainPage game={game} />}

        <section className="page mt-20">
          <h2 className={heading}>{world?.features ?? "Good to know"}</h2>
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
            Found a bug, or have a question?{" "}
            <a className="text-accent underline underline-offset-4" href={mailto(`${game.name}: support`)}>{site.email}</a>
          </p>
        </section>
      </main>
      <GameFooter game={game} />
    </div>
  );
}
