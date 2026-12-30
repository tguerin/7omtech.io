import cabinetData from "@/data/cabinets.json";
import { gameIn, gameList, type Game } from "@/data/games";
import type { GameSlug, Lang } from "@/data/types";

/** Where everything stands, in metres. The hall gets longer by itself with every pair of games. */
export interface CabinetLook {
  trim: string;
  body: string;
  glow: string;
  stick: string;
  buttons: string[];
  /** Part of the film shown on the screen, as fractions of its height. */
  screen: { top: number; height: number };
}
export const looks: Record<GameSlug, CabinetLook> = cabinetData;

export interface Spot {
  key: string;
  /** In the language of the page. */
  game: Game;
  lang: Lang;
  look: CabinetLook;
  x: number;
  z: number;
  /** Rotation around the vertical axis: the two machines of a pair open like a book. */
  turn: number;
}

const FIRST = 0.42;
const IN_PAIR = 1.1;
const PAIR = 2.75;
const TURN = 0.33;
export const CABINET = { width: 0.72, height: 1.98, depth: 0.84 };
export const ROOM = { left: -4.4, height: 3.45, depth: 9.5 };

/** `copies` repeats the games, to try a longer hall while developing. */
export function placeCabinets(lang: Lang, copies = 1): Spot[] {
  return Array.from({ length: copies }, () => gameList).flat().map((game, i) => {
    const second = i % 2 === 1;
    return {
      key: `${game.slug}-${i}`,
      game: gameIn(game.slug, lang),
      lang,
      look: looks[game.slug],
      x: FIRST + Math.floor(i / 2) * PAIR + (second ? IN_PAIR : 0),
      z: 0.62,
      turn: second ? TURN : -TURN,
    };
  });
}

/** Middle of each pair: the wall changes there, from brick to wood. */
export const pairCenters = (count: number) => Array.from({ length: Math.ceil(count / 2) }, (_, i) => FIRST + i * PAIR + IN_PAIR / 2);
export const roomRight = (count: number) => (pairCenters(count).at(-1) ?? FIRST) + 2.35;
export const PAIR_PITCH = PAIR;
/** From the middle of a machine to its back, around which it turns. */
export const BACK = CABINET.depth / 2;
/** The name of the studio on the wall. Its picture is 2210 x 667. */
export const SIGN = { x: -1.98, y: 1.88, width: 1.92, height: (1.92 * 667) / 2210 };

export const SURFACES = ["brick", "wood", "concrete", "plaster"] as const;
export type SurfaceName = (typeof SURFACES)[number];
export const surfaceFiles = (name: SurfaceName) => ["color", "normal", "arm"].map((kind) => `/arcade/${name}-${kind}.webp`);
const printedInFrench = (slug: GameSlug) => "french" in cabinetData[slug];
export const marquee = (slug: GameSlug, lang: Lang) => `/arcade/${slug}/marquee${lang === "fr" && printedInFrench(slug) ? "-fr" : ""}.webp`;
export const artwork = (slug: GameSlug, lang: Lang) => [marquee(slug, lang), marquee(slug, lang).replace("marquee", "side"), `/arcade/${slug}/panel.webp`];
/** Every picture the room waits for. */
export const roomFiles = (lang: Lang) => [...SURFACES.flatMap(surfaceFiles), "/arcade/floor.webp", "/arcade/sign.webp", ...gameList.flatMap(({ slug }) => [...artwork(slug, lang), gameIn(slug, lang).poster])];
