"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { capture, gameIn } from "@/data/games";
import type { Lang } from "@/data/types";
import { duelists, revolvers, type Rarity } from "@/data/worlds";
import { Air } from "./Air";
import { DuelistFigure, useDuelRhythm } from "./Duelist";
import { GameVideo } from "./GameVideo";
import { Layer, ParallaxScene } from "./Parallax";
import { Phone, Screens } from "./Phone";
import { StoreLinks } from "./StoreLinks";

const ART = "/games/itchy-trigger";
const SHOTS = "/captures/itchy-trigger";

const COPY = {
  en: {
    logo: "logo", only: "Only shoot on “DRAW!”", not: "Not on", then: ", not on", last: ", not on", words: ["DRAWL!", "BRAWL!", "DRAWN!"],
    wrong: "Shoot on the wrong word and you lose a life. Your rival knows it.",
    round: "A round, step by step", steps: ["Size each other up.", "The word drops. They fire.", "You dodge the bullet.", "Your shot lands. Reload."],
    roster: "Ten duelists, ten dirty tricks", secret: "Secret ability.", unlock: "Unlock them in the game to find out.", choose: "Choose a duelist",
    rarity: { Common: "Common", Rare: "Rare", Epic: "Epic", Legendary: "Legendary" },
    guns: "Thirteen revolvers", gunsText: "From Old Rust to Aztec Sun. They change your look, never your odds.",
    life: "Life between duels", screens: "Screens of the game",
    places: ["Leave the saloon when you are ready.", "Unlock the duelists, and their secrets.", "Spend the bounty on gadgets.", "Climb the four leagues."],
  },
  fr: {
    logo: "logo-fr", only: "Ne tire que sur « DÉGAINE ! »", not: "Pas sur", then: ", pas sur", last: ", ni sur", words: ["DÉGAGE !", "RENGAINE !", "DÉGRAFE !"],
    wrong: "Tire sur le mauvais mot et tu perds une vie. Ton adversaire le sait.",
    round: "Une manche, étape par étape", steps: ["Vous vous jaugez.", "Le mot tombe. L'autre tire.", "Tu esquives la balle.", "Ton tir fait mouche. Recharge."],
    roster: "Dix duellistes, dix sales tours", secret: "Capacité secrète.", unlock: "Débloque ce personnage dans le jeu pour la découvrir.", choose: "Choisir un duelliste",
    rarity: { Common: "Commun", Rare: "Rare", Epic: "Épique", Legendary: "Légendaire" },
    guns: "Treize revolvers", gunsText: "De Vieille Rouille à Soleil Aztèque. Ils changent ton allure, jamais tes chances.",
    life: "La vie entre deux duels", screens: "Écrans du jeu",
    places: ["Quitte le saloon quand tu es prêt.", "Débloque les duellistes et leurs secrets.", "Dépense tes primes en gadgets.", "Grimpe les quatre ligues."],
  },
};

/** Out of focus on purpose: the art is phone-sized, so only what is in front is sharp. */
function Dusk() {
  return (
    <div className="absolute -inset-8">
      <img src={`${ART}/street-back.webp`} alt="" className="size-full object-cover object-[50%_62%] blur-[7px]" />
    </div>
  );
}

function Hero({ lang }: { lang: Lang }) {
  const game = gameIn("itchy-trigger", lang);
  const pose = useDuelRhythm();
  return (
    <ParallaxScene className="bg-[#d99a6c]">
      <Layer depth={10} className="absolute inset-0"><Dusk /></Layer>
      <div className="absolute inset-0 bg-linear-to-b from-[#1f0d07]/25 via-transparent via-40% to-[#1f0d07]" />
      <Air kind="dust" color="#ffe2ad" />
      <div className="page relative grid items-center gap-x-6 gap-y-10 pt-16 pb-16 lg:min-h-[max(100svh,720px)] lg:grid-cols-[1fr_1.15fr] lg:pb-10">
        <div className="text-center">
          <h1><img src={`${ART}/${COPY[lang].logo}.webp`} alt={game.name} width={1097} height={707} className="mx-auto w-[300px] drop-shadow-[0_14px_18px_rgb(60_15_0/0.5)] sm:w-[400px]" /></h1>
          <div className="wood mx-auto mt-4 max-w-[440px] px-6 py-5">
            <p className="sign text-2xl">{game.tagline}</p>
            <p className="mt-2">{game.description}</p>
          </div>
          <div className="mt-6"><StoreLinks links={game.links} tone="west" lang={lang} /></div>
        </div>
        <div className="relative mx-auto flex w-full max-w-[640px] justify-center">
          <Layer depth={20} className="absolute bottom-0 left-[-17%] z-0 sm:left-0"><DuelistFigure id="lady" pose={pose} className="h-[300px] sm:h-[430px]" /></Layer>
          <Layer depth={20} className="absolute right-[-17%] bottom-0 z-0 sm:right-0"><DuelistFigure id="billy" pose={pose} className="h-[300px] sm:h-[430px]" /></Layer>
          <Phone className="relative z-10 w-[230px] sm:w-[280px]"><GameVideo slug="itchy-trigger" lang={lang} /></Phone>
        </div>
      </div>
    </ParallaxScene>
  );
}

function StandOff({ lang }: { lang: Lang }) {
  const copy = COPY[lang];
  const word = (n: number) => <span className="sign text-2xl whitespace-nowrap">{copy.words[n]}</span>;
  return (
    <section className="page py-20 text-center sm:py-28">
      <h2 className="sign text-4xl leading-tight sm:text-6xl">{copy.only}</h2>
      <p className="mx-auto mt-5 max-w-[52ch] text-lg text-muted">
        {copy.not} {word(0)}{copy.then} {word(1)}{copy.last} {word(2)} {copy.wrong}
      </p>
      <div className="mt-14">
        <Screens
          label={copy.round}
          items={["eyes", "draw", "dodge", "hit"].map((name, i) => ({ src: capture(lang, `${SHOTS}/${name}.webp`), caption: copy.steps[i]! }))}
        />
      </div>
    </section>
  );
}

/** Same colours as in the game, darker where white text needs it. */
const RARITY: Record<Rarity, string> = { Common: "#5f6a70", Rare: "#2b75b5", Epic: "#8b45c9", Legendary: "#a85f00" };

function Roster({ lang }: { lang: Lang }) {
  const copy = COPY[lang];
  const [index, setIndex] = useState(0);
  const pose = useDuelRhythm();
  const duelist = duelists[index] ?? duelists[0]!;
  return (
    <section className="relative isolate overflow-hidden bg-[#d99a6c]">
      <div className="absolute inset-0 -z-10"><Dusk /></div>
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-[#1f0d07] via-[#1f0d07]/25 to-[#1f0d07]" />
      <div className="page py-16 sm:py-20">
        <h2 className="sign text-center text-4xl sm:text-5xl">{copy.roster}</h2>
        <div className="mx-auto mt-8 grid max-w-[980px] items-center gap-6 md:grid-cols-2">
          <motion.div key={duelist.id} initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ type: "spring", stiffness: 160, damping: 20 }} className="flex justify-center">
            <DuelistFigure id={duelist.id} pose={pose} className="h-[340px] sm:h-[460px]" />
          </motion.div>
          <div className="wood p-5 sm:p-8" aria-live="polite">
            <h3 className="sign text-3xl">{duelist.name[lang]}</h3>
            <p className="mt-3 inline-block rounded-md px-3 py-1 font-semibold text-white" style={{ background: RARITY[duelist.rarity] }}>{copy.rarity[duelist.rarity]}</p>
            <div className="mt-6 flex items-center gap-4">
              <span aria-hidden className="grid size-14 shrink-0 place-items-center rounded-full border-4 border-[#c79a6b] bg-[#2e1a11] text-2xl font-bold text-[#c79a6b]">?</span>
              <p className="text-lg"><strong className="text-[#ffd98a]">{copy.secret}</strong> {copy.unlock}</p>
            </div>
          </div>
        </div>
        <div role="group" aria-label={copy.choose} className="mx-auto mt-10 grid max-w-[980px] grid-cols-5 gap-2 sm:gap-3 lg:grid-cols-10">
          {duelists.map((item, position) => (
            <button
              key={item.id}
              type="button"
              aria-label={item.name[lang]}
              aria-pressed={position === index}
              onClick={() => setIndex(position)}
              className={`overflow-hidden rounded-[8px] border-[3px] transition-[transform,border-color] duration-150 hover:-translate-y-1 ${position === index ? "-translate-y-1 border-[#ffd257]" : "border-[#26120a]"}`}
            >
              <img src={`${ART}/portraits/${item.id}.webp`} alt="" loading="lazy" className="aspect-[294/332] w-full object-cover" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ItchyPage({ lang }: { lang: Lang }) {
  const copy = COPY[lang];
  return (
    <>
      <Hero lang={lang} />
      <StandOff lang={lang} />
      <Roster lang={lang} />
      <section className="page py-20 sm:py-24">
        <h2 className="sign text-center text-4xl sm:text-5xl">{copy.guns}</h2>
        <p className="mt-4 text-center text-lg text-muted">{copy.gunsText}</p>
        <ul className="mt-12 flex flex-wrap justify-center gap-x-6 gap-y-9">
          {revolvers.map((gun) => (
            <li key={gun.id} className="group w-[140px] text-center sm:w-[180px]">
              <img src={`${ART}/guns/${gun.id}.webp`} alt="" loading="lazy" className="mx-auto h-20 object-contain transition-transform duration-300 group-hover:-rotate-6 sm:h-24" />
              <h3 className="mt-3 font-sans text-base font-normal text-muted">{gun.name[lang]}</h3>
            </li>
          ))}
        </ul>
      </section>
      <section className="pb-8">
        <h2 className="sign mb-12 px-4 text-center text-4xl sm:text-5xl">{copy.life}</h2>
        <Screens
          label={copy.screens}
          items={["home", "duelists", "shop", "leagues"].map((name, i) => ({ src: capture(lang, `${SHOTS}/${name}.webp`), caption: copy.places[i]! }))}
        />
      </section>
    </>
  );
}
