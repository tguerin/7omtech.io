import type { ComponentType } from "react";
import type { GameSlug } from "@/data/types";
import { ItchyPage } from "./ItchyPage";
import { SolitairePage } from "./SolitairePage";

interface World {
  Page: ComponentType;
  /** Class of the headings, title above the features. */
  heading: string;
  features: string;
}

/** The games with a page designed for them. The others get PlainPage, so that a new game can open on its first day. */
export const worlds: Partial<Record<GameSlug, World>> = {
  solitaire: { Page: SolitairePage, heading: "marker", features: "Good to know" },
  "itchy-trigger": { Page: ItchyPage, heading: "sign", features: "How to win a duel" },
};
