import cabinets from "./cabinets.json";
import { gamesFr } from "./games.fr";
import type { GameSlug, Lang } from "./types";

export type LegalDoc = "terms" | "privacy" | "delete-account";

export interface Game {
  slug: GameSlug;
  name: string;
  tagline: string;
  description: string;
  status: string;
  badges: string[];
  /** First picture of its film, public/captures/<slug>/play.mp4 */
  poster: string;
  /** Colour of the browser around its page. */
  themeColor: string;
  /** Set a URL when the game is live there; `null` shows "coming soon". Omit a platform to hide it. */
  links: { web?: string | null; playStore?: string | null; appStore?: string | null };
  features: { title: string; text: string }[];
  /** Each entry needs content/legal/<slug>/<doc>.en.md and .fr.md */
  legal: LegalDoc[];
  faq: { question: string; answer: string }[];
}

/** What is translated, in games.fr.ts. */
export type GameText = Pick<Game, "name" | "tagline" | "description" | "status" | "features" | "faq">;

export const games: Record<GameSlug, Game> = {
  solitaire: {
    slug: "solitaire",
    name: "Solitaire",
    tagline: "The classics, dealt with care.",
    description:
      "Eight solitaires on tables you want to sit at: under the cherry blossoms, among the stars, or at the bottom of the reef.",
    status: "On Google Play",
    badges: ["Android / iOS"],
    poster: "/captures/solitaire/klondike.webp",
    themeColor: "#04231a",
    links: { playStore: "https://play.google.com/store/apps/details?id=com.studio7om.solitaire", appStore: null },
    features: [
      { title: "Undo without guilt", text: "Undo is unlimited and free. Try a line, change your mind, try another." },
      { title: "A daily challenge", text: "One new deal a day, picked from deals with a known solution." },
      { title: "Made for offline", text: "It needs no account and no connection. Trains and planes welcome." },
      { title: "Looks you earn", text: "Card backs, felts and faces come simply by playing. They never change the odds." },
      { title: "Deals you can win", text: "Ask for winnable deals only, and a lost game is never the shuffle's fault." },
      { title: "Every screen", text: "Portrait or landscape, on phones, tablets and foldables." },
    ],
    legal: ["terms", "privacy"],
    faq: [
      { question: "Where can I get it?", answer: "On Google Play, for Android phones, tablets and foldables. The iPhone and iPad version is coming soon to the App Store." },
      { question: "Can I lose my progress?", answer: "Progress is stored on your device. Uninstalling the game erases it unless your phone's backup is turned on." },
    ],
  },
  "itchy-trigger": {
    slug: "itchy-trigger",
    name: "Itchy Trigger",
    tagline: "Shoot first. Don't crack.",
    description:
      "A 1v1 western duel of reflexes and bluff. Shoot first and you win the round. Shoot on the wrong word and you lose a life.",
    status: "In Testing",
    badges: ["Android / iOS"],
    poster: "/captures/itchy-trigger/draw.webp",
    themeColor: "#1f0d07",
    links: { playStore: null, appStore: null },
    features: [
      { title: "Three buttons", text: "Shoot, dodge, reload. You have one bullet in the chamber, so make it count." },
      { title: "Bluff is a weapon", text: "“DRAWL!”, “BRAWL!”, “DRAWN!”: shout a fake call and let your rival crack first." },
      { title: "Ten duelists", text: "Each has a secret ability. You only find out what it does once you unlock them." },
      { title: "Gadgets and looks", text: "13 gadgets that bend the rules. 13 revolvers and 20 outfits that only change your look." },
      { title: "Four leagues", text: "Climb from the Saloon to the Storm against craftier and craftier outlaws." },
      { title: "Online duels", text: "Ranked matches, or anyone challenged with a link. Solo play works offline." },
    ],
    legal: ["terms", "privacy", "delete-account"],
    faq: [
      { question: "When does it come out?", answer: "There is no date yet. The game is being tested, and progress is posted in the devlog. It will be available on Android and iOS." },
      { question: "How do I duel a friend?", answer: "In the game, tap ONLINE, then CHALLENGE BY LINK, and send the link by any message. When your friend opens it in the game, the duel starts." },
      { question: "Do I need an account?", answer: "No. The game creates a nameless one by itself after your first duel. A nickname is only asked for online play." },
      { question: "Are my opponents real?", answer: "Online, some are. Others are controlled by the computer, so that you never wait long for a duel." },
    ],
  },
};

export const gameList = (Object.keys(cabinets) as GameSlug[]).map((slug) => games[slug]);

/** The game in the language of the page: its texts, and its film. */
export const gameIn = (slug: GameSlug, lang: Lang): Game =>
  lang === "en" ? games[slug] : { ...games[slug], ...gamesFr[slug], poster: capture(lang, games[slug].poster) };

/** Films and screens of the French games are in public/captures/fr. */
export const capture = (lang: Lang, path: string) => (lang === "en" ? path : path.replace("/captures/", `/captures/${lang}/`));

export const gamePath = (lang: Lang, slug: GameSlug) => `${lang === "fr" ? "/fr" : ""}/games/${slug}/`;

const NUMBERS = ["No", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];
/** "Two games" */
export const gameCount = `${NUMBERS[gameList.length] ?? gameList.length} game${gameList.length === 1 ? "" : "s"}`;
