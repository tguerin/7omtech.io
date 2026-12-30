import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { preload } from "react-dom";
import { Arcade } from "@/components/arcade/Arcade";
import { SmallFooter } from "@/components/Footer";
import { PostRows } from "@/components/PostRows";
import { WorkPlaySwitch } from "@/components/WorkPlaySwitch";
import { LangSwitch } from "@/components/LangSwitch";
import { gameCount, gameIn, gameList } from "@/data/games";
import { site } from "@/data/site";
import type { Lang } from "@/data/types";
import { getPostMetas } from "@/lib/posts";

const COUNT_FR = ["Aucun", "Un", "Deux", "Trois", "Quatre", "Cinq", "Six", "Sept", "Huit", "Neuf", "Dix"];
const COPY = {
  en: {
    title: `${site.studio}: the arcade`, description: (names: string) => `The arcade of ${site.studio}: ${names}. Each game runs on its own cabinet.`,
    words: `${gameCount}, made by one person in Bordeaux. What you see on the screens is the real thing. Step up to one.`,
    notes: "Notes from the back room", who: "Who runs this place?",
    thomas: "Thomas, a freelance Android and Flutter developer. The days go to client apps. The lights here come on afterwards.", job: "See the Day Job",
  },
  fr: {
    title: `${site.studio} : la salle d'arcade`, description: (names: string) => `La salle d'arcade de ${site.studio} : ${names}. Chaque jeu tourne sur sa propre borne.`,
    words: `${COUNT_FR[gameList.length] ?? gameList.length} ${gameList.length > 1 ? "jeux faits" : "jeu fait"} par une seule personne, à Bordeaux. Ce que montrent les écrans, ce sont les vrais jeux. Approchez-vous d'une borne.`,
    notes: "Dans l'arrière-boutique (en anglais)", who: "Qui tient la salle ?",
    thomas: "Thomas, développeur Android et Flutter indépendant. Les journées vont aux applications des clients. Ici, les lumières s'allument après.", job: "Voir mon métier (en anglais)",
  },
};

const path = (lang: Lang) => (lang === "fr" ? "/fr/studio/" : "/studio/");

export const studioMetadata = (lang: Lang): Metadata => ({
  title: { absolute: COPY[lang].title },
  description: COPY[lang].description(gameList.map(({ slug }) => gameIn(slug, lang).name).join(", ")),
  openGraph: { siteName: site.name, type: "website", locale: lang === "fr" ? "fr_FR" : "en_GB" },
  alternates: { canonical: path(lang), languages: { en: path("en"), fr: path("fr"), "x-default": path("en") } },
});
export const studioViewport: Viewport = { themeColor: "#08070a" };

export function StudioPage({ lang }: { lang: Lang }) {
  const copy = COPY[lang];
  // The first thing the loader draws. As a mask it is asked for with CORS.
  preload("/arcade/sign.webp", { as: "image", crossOrigin: "anonymous", fetchPriority: "high" });
  const posts = getPostMetas().filter((post) => post.category !== "tech").slice(0, 4);
  return (
    <div data-world="studio" lang={lang} className="relative">
      <header className="absolute inset-x-0 top-0 z-20">
        <div className="page flex min-h-20 items-center justify-end gap-2"><LangSwitch lang={lang} /><WorkPlaySwitch side="play" lang={lang} /></div>
      </header>
      <main className="overflow-x-clip">
        <Arcade words={copy.words} lang={lang} />
        <div className="page grid gap-14 py-20 lg:grid-cols-[1.6fr_1fr] lg:gap-20">
          <section>
            <h2 className="wide mb-7 text-3xl">{copy.notes}</h2>
            <PostRows posts={posts} lang={lang} />
          </section>
          <section>
            <h2 className="wide mb-7 text-3xl">{copy.who}</h2>
            <p className="text-lg text-muted">
              {copy.thomas}
            </p>
            <Link href="/" className="btn btn-ghost mt-6">{copy.job}</Link>
          </section>
        </div>
      </main>
      <footer className="page"><SmallFooter lang={lang} /></footer>
    </div>
  );
}
