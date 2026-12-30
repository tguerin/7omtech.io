"use client";

import { ArrowLeft, ArrowRight, LayoutGrid } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type MouseEvent, type PointerEvent } from "react";
import { gamePath } from "@/data/games";
import type { Lang } from "@/data/types";
import { Loader, type Intro } from "./Loader";
import { room } from "./ArcadeHost";
import { fetchRoom } from "./fetchRoom";
import { looks, marquee, PAIR_PITCH, placeCabinets } from "./layout";
import type { Place } from "./Walker";

const COPY = {
  en: { room: "The arcade", eyebrow: "Indie arcade portfolio", coin: "Click to play", insert: "Insert coin", enter: "Enter", games: "Games", previous: "Previous machine", next: "Next machine", hall: "See the whole hall", loading: "Switching on the machines" },
  fr: { room: "La salle d'arcade", eyebrow: "La salle d'un indépendant", coin: "Cliquez pour jouer", insert: "Insérez une pièce", enter: "Jouer à", games: "Jeux", previous: "Machine précédente", next: "Machine suivante", hall: "Voir toute la salle", loading: "On allume les machines" },
};

const DIVE = 850;
/** After this long the loader gives way to a picture of the room, which still replaces it when it comes. */
const PATIENCE = 12_000;
/** The machine one left the arcade through: coming back starts in its screen. Forgotten once used. */
let door: number | null = null;
/** Where one comes back from. When the room has to be built again, the visit starts as the first one did. */
const doorBehind = () => (room.isReady() ? door : null);

/** How far to walk to have a machine in sight, with the other one of its pair. */
const walkTo = (index: number) => Math.floor(index / 2) * PAIR_PITCH;

const Picture = () => (
  <picture aria-hidden className="arcade-picture">
    <source media="(max-aspect-ratio: 1/1)" srcSet="/arcade/room-tall.webp" />
    <img src="/arcade/room.webp" alt="" />
  </picture>
);

function hasWebGL() {
  try {
    return !!document.createElement("canvas").getContext("webgl2");
  } catch {
    return false;
  }
}

/**
 * The arcade hall. The 3D room appears behind the loader. Without WebGL, or when it takes too long, a picture of the
 * room takes its place. The names of the games below are plain links, so everything can be reached without the room.
 */
export function Arcade({ words, lang }: { words: string; lang: Lang }) {
  const copy = COPY[lang];
  const router = useRouter();
  const [spots, setSpots] = useState(() => placeCabinets(lang));
  const [mode, setMode] = useState<"loading" | "picture" | "live">(() => (room.isReady() ? "live" : "loading"));
  const [place, setPlace] = useState<Place>(() => {
    const index = doorBehind();
    return index === null ? { kind: "hall" } : { kind: "enter", index };
  });
  const [back] = useState(() => doorBehind() !== null);
  const [intro, setIntro] = useState<Intro>(() => (room.isReady() ? "done" : "loading"));
  const [progress, setProgress] = useState(0);
  const [builds, setBuilds] = useState(() => room.isReady());
  const [still, setStill] = useState(false);
  const [paused, setPaused] = useState(false);
  const section = useRef<HTMLElement>(null);
  const caption = useRef<HTMLDivElement>(null);
  const dock = useRef<HTMLUListElement>(null);
  const walk = useRef(0);
  const drag = useRef<{ x: number; walk: number } | null>(null);
  const [portrait, setPortrait] = useState(false);
  const live = mode === "live";
  const at = place.kind === "hall" ? null : place.index;

  const slot = useRef<HTMLDivElement>(null);
  const onReady = useCallback(() => {
    room.setReady();
    setMode("live");
  }, []);

  useEffect(() => {
    if (process.env.NODE_ENV === "development") {
      const query = new URLSearchParams(location.search), copies = Number(query.get("copies"));
      if (copies > 1) setSpots(placeCabinets(lang, copies));
      if (query.has("portrait")) {
        setPortrait(true);
        setSpots(placeCabinets(lang).slice(0, 2));
      }
    }
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const follow = () => setStill(motion.matches);
    follow();
    motion.addEventListener("change", follow);
    // Back from a game: out of its screen, into the hall, as soon as the room has drawn itself again.
    const index = doorBehind();
    let frame = 0;
    if (index === null) door = null;
    else {
      walk.current = walkTo(index);
      frame = requestAnimationFrame(() => {
        frame = requestAnimationFrame(() => {
          door = null;
          setPlace({ kind: "hall" });
        });
      });
    }
    let patience: ReturnType<typeof setTimeout> | undefined;
    const settle = () => {
      setMode((now) => (now === "live" ? now : "picture"));
      setIntro("done");
    };
    if (!room.isReady()) {
      if (hasWebGL()) {
        setBuilds(true);
        fetchRoom(lang, setProgress);
        patience = setTimeout(() => !room.isReady() && settle(), PATIENCE);
      } else settle();
    }
    const observer = new IntersectionObserver(([entry]) => setPaused(!entry!.isIntersecting));
    observer.observe(section.current!);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(patience);
      motion.removeEventListener("change", follow);
      observer.disconnect();
    };
  }, [lang]);

  // The room itself is drawn by ArcadeHost, and stays built when this page closes.
  const shows = builds;
  useLayoutEffect(() => (shows ? room.enter(slot.current!) : undefined), [shows]);

  const goTo = useCallback((index: number | null) => {
    setPlace(index === null ? { kind: "hall" } : { kind: "front", index });
    if (index === null) return;
    walk.current = walkTo(index);
    const row = dock.current, item = row?.children[index] as HTMLElement | undefined;
    if (row && item) row.scrollTo({ left: item.offsetLeft - (row.clientWidth - item.offsetWidth) / 2, behavior: "smooth" });
  }, [spots]);

  /** Dives into the screen, then opens the page of the game. */
  const enter = useCallback((index: number) => {
    const href = gamePath(lang, spots[index]!.game.slug);
    door = index;
    if (still) return router.push(href);
    router.prefetch(href);
    setPlace({ kind: "enter", index });
    setTimeout(() => router.push(href), DIVE);
  }, [router, spots, still, lang]);

  const step = useCallback((by: number) => {
    // From the hall, the first step leads to the machine closest to the visitor.
    const next = at === null ? spots.findIndex((spot) => spot.x >= walk.current) : at + by;
    goTo((Math.max(next, at === null ? 0 : next) + spots.length) % spots.length);
  }, [at, goTo, spots]);

  useLayoutEffect(() => {
    if (shows) room.update({ portrait, spots, place, walk, still, paused, words: caption, onEnter: enter, onReady, lit: intro === "landed" || intro === "done" });
  }, [shows, intro, portrait, spots, place, still, paused, enter, onReady]);

  useEffect(() => {
    if (!live || paused) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey || (event.target as HTMLElement).closest("input, textarea, select")) return;
      if (event.key === "ArrowRight") step(1);
      else if (event.key === "ArrowLeft") step(-1);
      else if (event.key === "Escape") goTo(null);
      else return;
      event.preventDefault();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [live, paused, step, goTo]);

  // A sideways scroll walks along the hall. React's own wheel events cannot be refused, hence the listener.
  useEffect(() => {
    const element = section.current!;
    const onWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaX) <= Math.abs(event.deltaY) || (event.target as HTMLElement).closest(".arcade-dock")) return;
      event.preventDefault();
      walk.current += event.deltaX * 0.004;
      setPlace((now) => (now.kind === "front" ? { kind: "hall" } : now));
    };
    element.addEventListener("wheel", onWheel, { passive: false });
    return () => element.removeEventListener("wheel", onWheel);
  }, []);

  const onPointerMove = (event: PointerEvent) => {
    if (!drag.current || !live) return;
    const moved = event.clientX - drag.current.x;
    if (Math.abs(moved) < 6) return;
    walk.current = drag.current.walk - (moved * 5) / section.current!.clientHeight;
    if (place.kind === "front") setPlace({ kind: "hall" });
  };

  const pick = (event: MouseEvent, index: number) => {
    if (!live || event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    if (at === index) enter(index);
    else goTo(index);
  };

  const shown = at === null ? null : spots[at]!.game;
  return (
    <section ref={section} className="arcade" data-place={place.kind} data-mode={mode} data-intro={intro} data-back={back || undefined} aria-label={copy.room}>
      {mode === "picture" && <Picture />}
      <noscript>
        <style>{".loader { display: none } .arcade[data-intro] :is(p, h1, .arcade-bar) { opacity: 1 !important; visibility: visible !important }"}</style>
        <Picture />
      </noscript>
      {builds && (
        <div
          ref={slot}
          aria-hidden
          className="arcade-canvas"
          onPointerDown={(event) => { drag.current = { x: event.clientX, walk: walk.current }; }}
          onPointerMove={onPointerMove}
          onPointerUp={() => { drag.current = null; }}
          onPointerLeave={() => { drag.current = null; }}
          onPointerCancel={() => { drag.current = null; }}
        />
      )}

      <div ref={caption} className="arcade-words">
        <p className="arcade-eyebrow">{copy.eyebrow}</p>
        <h1 className="arcade-title wide">7omTech Studio</h1>
        <p className="arcade-intro">{words}</p>
        <p className="arcade-coin">{copy.coin} <span aria-hidden>•</span> {copy.insert}</p>
      </div>

      <div className="arcade-bar">
        <div className="arcade-info" aria-live="polite">
          {shown && (
            <div key={shown.slug}>
              <p className="wide text-2xl sm:text-3xl">{shown.name}</p>
              <p className="mt-1 text-ink/85">{shown.tagline}</p>
              <button type="button" className="btn btn-primary mt-4" onClick={() => enter(at!)}>{copy.enter} {shown.name}</button>
            </div>
          )}
        </div>
        <nav aria-label={copy.games} className="arcade-nav">
          <button type="button" className="arcade-step" aria-label={copy.previous} onClick={() => step(-1)} disabled={!live}><ArrowLeft aria-hidden size={18} /></button>
          <ul ref={dock} className="arcade-dock">
            {spots.map(({ key, game }, i) => (
              <li key={key}>
                <Link href={gamePath(lang, game.slug)} aria-label={`${game.name}. ${game.tagline}`} aria-current={at === i ? "true" : undefined} onClick={(event) => pick(event, i)} style={{ "--glow": looks[game.slug].glow } as React.CSSProperties}>
                  <img src={marquee(game.slug, lang)} alt="" width={132} height={44} draggable={false} />
                </Link>
              </li>
            ))}
          </ul>
          <button type="button" className="arcade-step" aria-label={copy.next} onClick={() => step(1)} disabled={!live}><ArrowRight aria-hidden size={18} /></button>
          <button type="button" className="arcade-step" aria-label={copy.hall} onClick={() => goTo(null)} disabled={!live || at === null}><LayoutGrid aria-hidden size={18} /></button>
        </nav>
      </div>
      {intro !== "done" && <Loader progress={progress} ready={live} still={still} note={copy.loading} words={caption} onChange={setIntro} />}
      <div aria-hidden className="arcade-veil" />
    </section>
  );
}
