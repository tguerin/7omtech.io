import type { ComponentType } from "react";
import type { GameSlug, Lang } from "@/data/types";
import { ItchyPage } from "./ItchyPage";
import { SolitairePage } from "./SolitairePage";

interface World {
  Page: ComponentType<{ lang: Lang }>;
  /** Class of the headings, title above the features. */
  heading: string;
  features: Record<Lang, string>;
}

/** The games with a page designed for them. The others get PlainPage, so that a new game can open on its first day. */
export const worlds: Partial<Record<GameSlug, World>> = {
  solitaire: { Page: SolitairePage, heading: "marker", features: { en: "Good to know", fr: "Bon à savoir" } },
  "itchy-trigger": { Page: ItchyPage, heading: "sign", features: { en: "How to win a duel", fr: "Comment gagner un duel" } },
};
