/** What the two game worlds show. Pictures come from scripts/import-game-art.mjs, names from the games in each language. */

import type { Lang } from "./types";

export type Rarity = "Common" | "Rare" | "Epic" | "Legendary";

/** Only what the game shows of a locked duelist. Their ability and statistics are a surprise: never write them on the site. */
export interface Duelist {
  id: string;
  name: Record<Lang, string>;
  rarity: Rarity;
}

export const duelists: Duelist[] = [
  { id: "billy", name: { en: "Billy the Kid", fr: "Billy the Kid" }, rarity: "Common" },
  { id: "sheriff", name: { en: "The Sheriff", fr: "Le Shérif" }, rarity: "Common" },
  { id: "prospector", name: { en: "The Prospector", fr: "Le Prospecteur" }, rarity: "Rare" },
  { id: "casco", name: { en: "El Casco", fr: "El Casco" }, rarity: "Epic" },
  { id: "huntress", name: { en: "The Huntress", fr: "La Chasseuse" }, rarity: "Epic" },
  { id: "lady", name: { en: "Lady Poker", fr: "Lady Poker" }, rarity: "Epic" },
  { id: "doc", name: { en: "Doc Belladonna", fr: "Doc Belladone" }, rarity: "Rare" },
  { id: "ronin", name: { en: "The Ronin", fr: "Le Ronin" }, rarity: "Legendary" },
  { id: "undertaker", name: { en: "The Undertaker", fr: "Le Croque-mort" }, rarity: "Epic" },
  { id: "automaton", name: { en: "The Automaton", fr: "L'Automate" }, rarity: "Legendary" },
];

export const revolvers = [
  { id: "rust", name: { en: "Old Rust", fr: "Vieille Rouille" } },
  { id: "cactus", name: { en: "Cactus Heart", fr: "Cœur de Cactus" } },
  { id: "copper", name: { en: "Royal Copper", fr: "Cuivre Royal" } },
  { id: "gold", name: { en: "Desert Gold", fr: "L'Or du Désert" } },
  { id: "violet", name: { en: "Violet Midnight", fr: "Minuit Violet" } },
  { id: "skull", name: { en: "Buffalo Skull", fr: "Crâne de Buffle" } },
  { id: "snake", name: { en: "Rattlesnake", fr: "Serpent à Sonnette" } },
  { id: "ace", name: { en: "Ace of Spades", fr: "As de Pique" } },
  { id: "lightning", name: { en: "Lightning", fr: "Foudre" } },
  { id: "frost", name: { en: "Northern Frost", fr: "Givre du Nord" } },
  { id: "lava", name: { en: "Volcano Lava", fr: "Lave du Volcan" } },
  { id: "ghost", name: { en: "The Ghost", fr: "Le Fantôme" } },
  { id: "aztec", name: { en: "Aztec Sun", fr: "Soleil Aztèque" } },
];

/** What floats in the air of a table. */
export type Air = "petals" | "stars" | "bubbles" | "snow" | "embers" | "fireflies";

export interface TableTheme {
  id: string;
  name: Record<Lang, string>;
  /** Folder of the court cards; themes without their own use the classic deck. */
  deck: "classic" | "sakura" | "galaxy" | "egypt" | "halloween";
  air: Air;
  color: string;
}

export const tableThemes: TableTheme[] = [
  { id: "sakura", name: { en: "Cherry Blossom", fr: "Cerisiers" }, deck: "sakura", air: "petals", color: "#f7a8cf" },
  { id: "galaxy", name: { en: "Galaxy", fr: "Galaxie" }, deck: "galaxy", air: "stars", color: "#cdb4ff" },
  { id: "egypt", name: { en: "Egypt", fr: "Égypte" }, deck: "egypt", air: "embers", color: "#ffd27a" },
  { id: "reef", name: { en: "Coral Reef", fr: "Récif" }, deck: "classic", air: "bubbles", color: "#8ff0ee" },
  { id: "halloween", name: { en: "Halloween", fr: "Halloween" }, deck: "halloween", air: "embers", color: "#ff9a3d" },
  { id: "aurora", name: { en: "Northern Lights", fr: "Aurore boréale" }, deck: "classic", air: "snow", color: "#d6f5ff" },
  { id: "dragon", name: { en: "Golden Dragon", fr: "Dragon d'or" }, deck: "classic", air: "embers", color: "#ffc85a" },
  { id: "fairy", name: { en: "Enchanted Forest", fr: "Forêt enchantée" }, deck: "classic", air: "fireflies", color: "#c9ff8a" },
  { id: "christmas", name: { en: "Christmas", fr: "Noël" }, deck: "classic", air: "snow", color: "#ffffff" },
  { id: "deco", name: { en: "Art Deco", fr: "Art déco" }, deck: "classic", air: "stars", color: "#f2cf73" },
];

export const solitaireModes = [
  { id: "klondike", name: { en: "Klondike", fr: "Klondike" } },
  { id: "spider", name: { en: "Spider", fr: "Spider" } },
  { id: "freecell", name: { en: "FreeCell", fr: "FreeCell" } },
  { id: "pyramid", name: { en: "Pyramid", fr: "Pyramide" } },
  { id: "tripeaks", name: { en: "TriPeaks", fr: "TriPeaks" } },
  { id: "golf", name: { en: "Golf", fr: "Golf" } },
  { id: "yukon", name: { en: "Yukon", fr: "Yukon" } },
  { id: "fortythieves", name: { en: "Forty Thieves", fr: "Quarante voleurs" } },
];

export const earnedBacks = ["crab", "night", "red", "flamingo", "parrot", "gold", "butterfly", "seahorse", "volcano", "toucan", "crown", "teal", "orange", "purple"];
