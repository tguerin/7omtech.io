import type cabinets from "./cabinets.json";

/** Colour themes defined in globals.css: daylight for the site, night for the arcade, one per game. */
export type World = "day" | "studio" | GameSlug;
/** A game exists once it has a cabinet: cabinets.json is the list of slugs, and the order of the hall. */
export type GameSlug = keyof typeof cabinets;
/** Only the pages of the games exist in both. */
export type Lang = "en" | "fr";
export type PostCategory = "tech" | GameSlug;

export interface ExternalLink {
  label: string;
  href: string;
}
