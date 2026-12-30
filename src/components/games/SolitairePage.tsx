"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState, type CSSProperties } from "react";
import { capture, gameIn } from "@/data/games";
import type { Lang } from "@/data/types";
import { earnedBacks, solitaireModes, tableThemes } from "@/data/worlds";
import { Air } from "./Air";
import { GameVideo } from "./GameVideo";
import { Layer, ParallaxScene } from "./Parallax";
import { Phone } from "./Phone";
import { StoreLinks } from "./StoreLinks";

const ART = "/games/solitaire";
const DECKS = ["classic", "cats", "pirates", "sakura", "galaxy", "egypt", "halloween"];
const COURT = ["jack", "queen", "king"];
/** Pictures that carry a word: they exist in French too. */
const SIGNS_FR = ["pyramid", "fortythieves"];

const COPY = {
  en: {
    choose: "Choose a table", table: (name: string) => `Klondike on the ${name} table`, modes: "Eight games, one table", yours: "Make the table yours",
    looks: "Card backs, tables and faces to collect. Cats on the throne? Pirates in the pack? Your deck, your rules.", faces: "Card faces", backs: "Card backs",
  },
  fr: {
    choose: "Choisir une table", table: (name: string) => `Klondike sur la table ${name}`, modes: "Huit jeux, une seule table", yours: "Une table à votre goût",
    looks: "Des dos de cartes, des tables et des figures à collectionner. Des chats sur le trône ? Des pirates dans le paquet ? À vous de choisir.", faces: "Figures", backs: "Dos de cartes",
  },
};

/** The scenery and the phone change together: the table picked is the table shown. */
function Hero({ lang }: { lang: Lang }) {
  const copy = COPY[lang];
  const game = gameIn("solitaire", lang);
  // null: nothing picked yet, the film of a whole deal runs on the first table.
  const [picked, setPicked] = useState<number | null>(null);
  const theme = tableThemes[picked ?? 0] ?? tableThemes[0]!;
  return (
    <ParallaxScene className="bg-[#0b0a18]">
      <Layer depth={14} className="absolute -inset-5">
        <AnimatePresence initial={false}>
          <motion.picture key={theme.id} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.7 }}>
            <source media="(max-width: 767px)" type="image/avif" srcSet={`${ART}/tables/${theme.id}-tall.avif`} />
            <source media="(max-width: 767px)" srcSet={`${ART}/tables/${theme.id}-tall.webp`} />
            <source type="image/avif" srcSet={`${ART}/tables/${theme.id}-wide.avif`} />
            <img src={`${ART}/tables/${theme.id}-wide.webp`} alt="" className="size-full object-cover object-bottom" />
          </motion.picture>
        </AnimatePresence>
      </Layer>
      <div className="absolute inset-0 bg-linear-to-b from-transparent from-70% to-[#04231a]" />
      <Air key={theme.id} kind={theme.air} color={theme.color} />
      <div className="page relative grid items-center gap-x-10 gap-y-12 pt-16 pb-20 lg:min-h-[max(100svh,720px)] lg:grid-cols-[1.2fr_1fr]">
        <div className="text-center lg:text-left">
          <h1><img src={`${ART}/title.webp`} alt={game.name} width={900} height={260} className="w-[280px] drop-shadow-[0_10px_16px_rgb(0_0_0/0.6)] max-lg:mx-auto sm:w-[420px]" /></h1>
          <p className="mt-6 max-w-[42ch] text-lg text-white max-lg:mx-auto sm:text-xl sm:leading-8">{game.description}</p>
          <div className="mt-7 flex max-lg:justify-center"><StoreLinks links={game.links} tone="felt" lang={lang} /></div>
          <div className="mt-12">
            <p className="marker text-xl" style={{ color: theme.color }}>{theme.name[lang]}</p>
            <div role="group" aria-label={copy.choose} className="mt-3 flex flex-wrap gap-2 max-lg:justify-center">
              {tableThemes.map((item, position) => (
                <button
                  key={item.id}
                  type="button"
                  aria-label={item.name[lang]}
                  aria-pressed={position === (picked ?? 0)}
                  onClick={() => setPicked(position)}
                  className={`w-[46px] rounded-[6px] transition-transform duration-200 hover:-translate-y-1.5 sm:w-[52px] ${position === (picked ?? 0) ? "-translate-y-1.5 outline-2 outline-offset-2 outline-white" : ""}`}
                >
                  <img src={`${ART}/backs/${item.id}.webp`} alt="" draggable={false} className="w-full" />
                </button>
              ))}
            </div>
          </div>
        </div>
        <Phone className="mx-auto w-[250px] sm:w-[310px]">
          {picked === null ? (
            <GameVideo slug="solitaire" lang={lang} />
          ) : (
            <motion.img key={theme.id} initial={{ opacity: 0.4 }} animate={{ opacity: 1 }} transition={{ duration: 0.35 }} src={capture(lang, `/captures/solitaire/${theme.id}.webp`)} alt={copy.table(theme.name[lang])} width={720} height={1440} className="w-full" />
          )}
        </Phone>
      </div>
    </ParallaxScene>
  );
}

export function SolitairePage({ lang }: { lang: Lang }) {
  const copy = COPY[lang];
  return (
    <>
      <Hero lang={lang} />
      <section className="page py-20 sm:py-24">
        <h2 className="marker text-center text-4xl sm:text-5xl">{copy.modes}</h2>
        <ul className="mx-auto mt-12 grid max-w-[980px] grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4 sm:gap-x-10">
          {solitaireModes.map((mode) => (
            <li key={mode.id}><img src={`${ART}/modes/${mode.id}${lang === "fr" && SIGNS_FR.includes(mode.id) ? "-fr" : ""}.webp`} alt={mode.name[lang]} loading="lazy" className="mx-auto w-full max-w-[180px] transition-transform duration-300 ease-crisp hover:-translate-y-1.5" /></li>
          ))}
        </ul>
      </section>
      <section className="bg-surface-low py-20 sm:py-24">
        <div className="page">
          <h2 className="marker text-center text-4xl sm:text-5xl">{copy.yours}</h2>
          <p className="mx-auto mt-4 max-w-[54ch] text-center text-lg text-muted">
            {copy.looks}
          </p>
          <ul aria-label={copy.faces} className="mx-auto mt-16 flex max-w-[1080px] flex-wrap justify-center gap-x-16 gap-y-14">
            {DECKS.map((deck) => (
              <li key={deck} className="group relative aspect-[256/360] w-[92px]">
                {COURT.map((name, i) => (
                  <img
                    key={name}
                    src={`${ART}/decks/${deck}/${name}.webp`}
                    alt=""
                    loading="lazy"
                    className="absolute inset-0 origin-[50%_130%] rotate-(--rest) transition-transform duration-300 ease-crisp group-hover:rotate-(--open)"
                    style={{ "--rest": `${(i - 1) * 13}deg`, "--open": `${(i - 1) * 21}deg` } as CSSProperties}
                  />
                ))}
              </li>
            ))}
          </ul>
          <ul aria-label={copy.backs} className="mx-auto mt-16 flex max-w-[1080px] flex-wrap justify-center gap-3 sm:gap-4">
            {[...tableThemes.map((theme) => theme.id), ...earnedBacks].map((id) => (
              <li key={id} className="w-[64px] sm:w-[74px]">
                <img src={`${ART}/backs/${id}.webp`} alt="" loading="lazy" className="w-full transition-transform duration-300 ease-crisp hover:-translate-y-2 hover:-rotate-3" />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
