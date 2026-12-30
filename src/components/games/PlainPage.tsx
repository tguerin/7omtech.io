import type { Game } from "@/data/games";
import type { Lang } from "@/data/types";
import { GameVideo } from "./GameVideo";
import { Phone } from "./Phone";
import { StoreLinks } from "./StoreLinks";

/** The page of a game that has none of its own yet: its name, its film, and its picture blurred behind. */
export function PlainPage({ game, lang }: { game: Game; lang: Lang }) {
  return (
    <section className="relative isolate overflow-hidden">
      <img src={game.poster} alt="" className="absolute inset-0 -z-10 size-full scale-110 object-cover opacity-40 blur-3xl" />
      <div className="page grid items-center gap-x-10 gap-y-12 pt-16 pb-20 lg:min-h-[max(100svh,720px)] lg:grid-cols-[1.2fr_1fr]">
        <div className="text-center lg:text-left">
          <h1 className="wide text-5xl sm:text-7xl">{game.name}</h1>
          <p className="mt-4 text-xl font-semibold text-accent">{game.tagline}</p>
          <p className="mt-6 max-w-[42ch] text-lg max-lg:mx-auto sm:text-xl sm:leading-8">{game.description}</p>
          <div className="mt-7 flex max-lg:justify-center"><StoreLinks links={game.links} tone="felt" lang={lang} /></div>
        </div>
        <Phone className="mx-auto w-[250px] sm:w-[310px]"><GameVideo slug={game.slug} lang={lang} /></Phone>
      </div>
    </section>
  );
}
