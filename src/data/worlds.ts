/** What the two game worlds show. Pictures come from scripts/import-game-art.mjs. */

export type Rarity = "Common" | "Rare" | "Epic" | "Legendary";

/** Only what the game shows of a locked duelist. Their ability and statistics are a surprise: never write them on the site. */
export interface Duelist {
  id: string;
  name: string;
  rarity: Rarity;
}

export const duelists: Duelist[] = [
  { id: "billy", name: "Billy the Kid", rarity: "Common" },
  { id: "sheriff", name: "The Sheriff", rarity: "Common" },
  { id: "prospector", name: "The Prospector", rarity: "Rare" },
  { id: "casco", name: "El Casco", rarity: "Epic" },
  { id: "huntress", name: "The Huntress", rarity: "Epic" },
  { id: "lady", name: "Lady Poker", rarity: "Epic" },
  { id: "doc", name: "Doc Belladonna", rarity: "Rare" },
  { id: "ronin", name: "The Ronin", rarity: "Legendary" },
  { id: "undertaker", name: "The Undertaker", rarity: "Epic" },
  { id: "automaton", name: "The Automaton", rarity: "Legendary" },
];

export const revolvers = [
  { id: "rust", name: "Old Rust" },
  { id: "cactus", name: "Cactus Heart" },
  { id: "copper", name: "Royal Copper" },
  { id: "gold", name: "Desert Gold" },
  { id: "violet", name: "Violet Midnight" },
  { id: "skull", name: "Buffalo Skull" },
  { id: "snake", name: "Rattlesnake" },
  { id: "ace", name: "Ace of Spades" },
  { id: "lightning", name: "Lightning" },
  { id: "frost", name: "Northern Frost" },
  { id: "lava", name: "Volcano Lava" },
  { id: "ghost", name: "The Ghost" },
  { id: "aztec", name: "Aztec Sun" },
];

/** What floats in the air of a table. */
export type Air = "petals" | "stars" | "bubbles" | "snow" | "embers" | "fireflies";

export interface TableTheme {
  id: string;
  name: string;
  /** Folder of the court cards; themes without their own use the classic deck. */
  deck: "classic" | "sakura" | "galaxy" | "egypt" | "halloween";
  air: Air;
  color: string;
}

export const tableThemes: TableTheme[] = [
  { id: "sakura", name: "Cherry Blossom", deck: "sakura", air: "petals", color: "#f7a8cf" },
  { id: "galaxy", name: "Galaxy", deck: "galaxy", air: "stars", color: "#cdb4ff" },
  { id: "egypt", name: "Egypt", deck: "egypt", air: "embers", color: "#ffd27a" },
  { id: "reef", name: "Coral Reef", deck: "classic", air: "bubbles", color: "#8ff0ee" },
  { id: "halloween", name: "Halloween", deck: "halloween", air: "embers", color: "#ff9a3d" },
  { id: "aurora", name: "Northern Lights", deck: "classic", air: "snow", color: "#d6f5ff" },
  { id: "dragon", name: "Golden Dragon", deck: "classic", air: "embers", color: "#ffc85a" },
  { id: "fairy", name: "Enchanted Forest", deck: "classic", air: "fireflies", color: "#c9ff8a" },
  { id: "christmas", name: "Christmas", deck: "classic", air: "snow", color: "#ffffff" },
  { id: "deco", name: "Art Deco", deck: "classic", air: "stars", color: "#f2cf73" },
];

export const solitaireModes = [
  { id: "klondike", name: "Klondike" },
  { id: "spider", name: "Spider" },
  { id: "freecell", name: "FreeCell" },
  { id: "pyramid", name: "Pyramid" },
  { id: "tripeaks", name: "TriPeaks" },
  { id: "golf", name: "Golf" },
  { id: "yukon", name: "Yukon" },
  { id: "fortythieves", name: "Forty Thieves" },
];

export const earnedBacks = ["crab", "night", "red", "flamingo", "parrot", "gold", "butterfly", "seahorse", "volcano", "toucan", "crown", "teal", "orange", "purple"];
