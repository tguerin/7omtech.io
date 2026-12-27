"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { games } from "@/data/games";
import { duelists, revolvers, type Rarity } from "@/data/worlds";
import { Air } from "./Air";
import { DuelistFigure, useDuelRhythm } from "./Duelist";
import { GameVideo } from "./GameVideo";
import { Layer, ParallaxScene } from "./Parallax";
import { Phone, Screens } from "./Phone";
import { StoreLinks } from "./StoreLinks";

const ART = "/games/itchy-trigger";
const SHOTS = "/captures/itchy-trigger";
const game = games["itchy-trigger"];

/** Out of focus on purpose: the art is phone-sized, so only what is in front is sharp. */
function Dusk() {
  return (
    <div className="absolute -inset-8">
      <img src={`${ART}/street-back.webp`} alt="" className="size-full object-cover object-[50%_62%] blur-[7px]" />
    </div>
  );
}

function Hero() {
  const pose = useDuelRhythm();
  return (
    <ParallaxScene className="bg-[#d99a6c]">
      <Layer depth={10} className="absolute inset-0"><Dusk /></Layer>
      <div className="absolute inset-0 bg-linear-to-b from-[#1f0d07]/25 via-transparent via-40% to-[#1f0d07]" />
      <Air kind="dust" color="#ffe2ad" />
      <div className="page relative grid items-center gap-x-6 gap-y-10 pt-16 pb-16 lg:min-h-[max(100svh,720px)] lg:grid-cols-[1fr_1.15fr] lg:pb-10">
        <div className="text-center">
          <h1><img src={`${ART}/logo.webp`} alt={game.name} width={1097} height={707} className="mx-auto w-[300px] drop-shadow-[0_14px_18px_rgb(60_15_0/0.5)] sm:w-[400px]" /></h1>
          <div className="wood mx-auto mt-4 max-w-[440px] px-6 py-5">
            <p className="sign text-2xl">{game.tagline}</p>
            <p className="mt-2">{game.description}</p>
          </div>
          <div className="mt-6"><StoreLinks links={game.links} tone="west" /></div>
        </div>
        <div className="relative mx-auto flex w-full max-w-[640px] justify-center">
          <Layer depth={20} className="absolute bottom-0 left-[-17%] z-0 sm:left-0"><DuelistFigure id="lady" pose={pose} className="h-[300px] sm:h-[430px]" /></Layer>
          <Layer depth={20} className="absolute right-[-17%] bottom-0 z-0 sm:right-0"><DuelistFigure id="billy" pose={pose} className="h-[300px] sm:h-[430px]" /></Layer>
          <Phone className="relative z-10 w-[230px] sm:w-[280px]"><GameVideo slug="itchy-trigger" /></Phone>
        </div>
      </div>
    </ParallaxScene>
  );
}

function StandOff() {
  return (
    <section className="page py-20 text-center sm:py-28">
      <h2 className="sign text-4xl leading-tight sm:text-6xl">Only shoot on “DRAW!”</h2>
      <p className="mx-auto mt-5 max-w-[52ch] text-lg text-muted">
        Not on <span className="sign text-2xl">DRAWL!</span>, not on <span className="sign text-2xl">BRAWL!</span>, not
        on <span className="sign text-2xl">DRAWN!</span> Shoot on the wrong word and you lose a life. Your rival knows it.
      </p>
      <div className="mt-14">
        <Screens
          label="A round, step by step"
          items={[
            { src: `${SHOTS}/eyes.webp`, caption: "Size each other up." },
            { src: `${SHOTS}/draw.webp`, caption: "The word drops. They fire." },
            { src: `${SHOTS}/dodge.webp`, caption: "You dodge the bullet." },
            { src: `${SHOTS}/hit.webp`, caption: "Your shot lands. Reload." },
          ]}
        />
      </div>
    </section>
  );
}

/** Same colours as in the game, darker where white text needs it. */
const RARITY: Record<Rarity, string> = { Common: "#5f6a70", Rare: "#2b75b5", Epic: "#8b45c9", Legendary: "#a85f00" };

function Roster() {
  const [index, setIndex] = useState(0);
  const pose = useDuelRhythm();
  const duelist = duelists[index] ?? duelists[0]!;
  return (
    <section className="relative isolate overflow-hidden bg-[#d99a6c]">
      <div className="absolute inset-0 -z-10"><Dusk /></div>
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-[#1f0d07] via-[#1f0d07]/25 to-[#1f0d07]" />
      <div className="page py-16 sm:py-20">
        <h2 className="sign text-center text-4xl sm:text-5xl">Ten duelists, ten dirty tricks</h2>
        <div className="mx-auto mt-8 grid max-w-[980px] items-center gap-6 md:grid-cols-2">
          <motion.div key={duelist.id} initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ type: "spring", stiffness: 160, damping: 20 }} className="flex justify-center">
            <DuelistFigure id={duelist.id} pose={pose} className="h-[340px] sm:h-[460px]" />
          </motion.div>
          <div className="wood p-5 sm:p-8" aria-live="polite">
            <h3 className="sign text-3xl">{duelist.name}</h3>
            <p className="mt-3 inline-block rounded-md px-3 py-1 font-semibold text-white" style={{ background: RARITY[duelist.rarity] }}>{duelist.rarity}</p>
            <div className="mt-6 flex items-center gap-4">
              <span aria-hidden className="grid size-14 shrink-0 place-items-center rounded-full border-4 border-[#c79a6b] bg-[#2e1a11] text-2xl font-bold text-[#c79a6b]">?</span>
              <p className="text-lg"><strong className="text-[#ffd98a]">Secret ability.</strong> Unlock them in the game to find out.</p>
            </div>
          </div>
        </div>
        <div role="group" aria-label="Choose a duelist" className="mx-auto mt-10 grid max-w-[980px] grid-cols-5 gap-2 sm:gap-3 lg:grid-cols-10">
          {duelists.map((item, position) => (
            <button
              key={item.id}
              type="button"
              aria-label={item.name}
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

export function ItchyPage() {
  return (
    <>
      <Hero />
      <StandOff />
      <Roster />
      <section className="page py-20 sm:py-24">
        <h2 className="sign text-center text-4xl sm:text-5xl">Thirteen revolvers</h2>
        <p className="mt-4 text-center text-lg text-muted">From Old Rust to Aztec Sun. They change your look, never your odds.</p>
        <ul className="mt-12 flex flex-wrap justify-center gap-x-6 gap-y-9">
          {revolvers.map((gun) => (
            <li key={gun.id} className="group w-[140px] text-center sm:w-[180px]">
              <img src={`${ART}/guns/${gun.id}.webp`} alt="" loading="lazy" className="mx-auto h-20 object-contain transition-transform duration-300 group-hover:-rotate-6 sm:h-24" />
              <h3 className="mt-3 font-sans text-base font-normal text-muted">{gun.name}</h3>
            </li>
          ))}
        </ul>
      </section>
      <section className="pb-8">
        <h2 className="sign mb-12 px-4 text-center text-4xl sm:text-5xl">Life between duels</h2>
        <Screens
          label="Screens of the game"
          items={[
            { src: `${SHOTS}/home.webp`, caption: "Leave the saloon when you are ready." },
            { src: `${SHOTS}/duelists.webp`, caption: "Unlock the duelists, and their secrets." },
            { src: `${SHOTS}/shop.webp`, caption: "Spend the bounty on gadgets." },
            { src: `${SHOTS}/leagues.webp`, caption: "Climb the four leagues." },
          ]}
        />
      </section>
    </>
  );
}
