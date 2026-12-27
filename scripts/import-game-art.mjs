// Copies the art of the games into public/games, resized for the web.
// Run again when the art changes:  node scripts/import-game-art.mjs [path to the games repo]
import { mkdir, rm } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const GAMES = path.resolve(process.argv[2] ?? "../games");
const OUT = path.resolve("public/games");
const jobs = [];

const add = (from, to, width, { quality = 82, crop } = {}) =>
  jobs.push(async () => {
    const target = path.join(OUT, `${to}.webp`);
    await mkdir(path.dirname(target), { recursive: true });
    let image = sharp(path.resolve(GAMES, from));
    if (crop) image = image.extract(crop);
    await image.resize({ width, withoutEnlargement: true }).webp({ quality, alphaQuality: 90 }).toFile(target);
  });

// --- Itchy Trigger ---
const IT = "itchy_trigger/assets/art";
add(`${IT}/en/logo.png`, "itchy-trigger/logo", 1097);
add(`${IT}/street_back.webp`, "itchy-trigger/street-back", 1080);
add(`${IT}/wood.png`, "itchy-trigger/wood", 1080);
for (const id of ["billy", "sheriff", "prospector", "casco", "huntress", "lady", "doc", "ronin", "undertaker", "automaton"]) {
  for (const pose of ["idle", "draw", "aim"]) add(`${IT}/duel/${id}_${pose}.webp`, `itchy-trigger/duelists/${id}-${pose}`, 832);
  add(`${IT}/portrait_${id}.png`, `itchy-trigger/portraits/${id}`, 294);
}
for (const id of ["rust", "cactus", "copper", "gold", "violet", "skull", "snake", "ace", "lightning", "frost", "lava", "ghost", "aztec"])
  add(`${IT}/gun_${id}.png`, `itchy-trigger/guns/${id}`, 620);

// --- Solitaire ---
const SO = "solitaire/assets";
add(`${SO}/logos/title.webp`, "solitaire/title", 900);
for (const id of ["klondike", "spider", "freecell", "pyramid", "tripeaks", "golf", "yukon", "fortythieves"])
  add(`${SO}/logos/${id}.webp`, `solitaire/modes/${id}`, 480);
const THEMES = ["sakura", "galaxy", "egypt", "reef", "halloween", "aurora", "dragon", "fairy", "christmas", "deco"];
// Tables redrawn for the page: lossless pictures in art/solitaire, compressed only once so that dark skies stay smooth.
const REDRAWN = ["sakura"];
for (const id of REDRAWN)
  for (const [shape, width] of [["wide", 2400], ["tall", 1080]])
    add(path.resolve(`art/solitaire/${id}-${shape}.png`), `solitaire/tables/${id}-${shape}`, width, { quality: 90 });
for (const id of THEMES.filter((theme) => !REDRAWN.includes(theme))) {
  add(`${SO}/tables/wide/${id}.webp`, `solitaire/tables/${id}-wide`, 2400, { quality: 78 });
  add(`${SO}/tables/${id}.webp`, `solitaire/tables/${id}-tall`, 1080, { quality: 78 });
}
const EARNED = ["crab", "night", "red", "flamingo", "parrot", "gold", "butterfly", "seahorse", "volcano", "toucan", "crown", "teal", "orange", "purple"];
for (const id of [...THEMES, ...EARNED]) add(`${SO}/cards/back_${id}.webp`, `solitaire/backs/${id}`, 256, { quality: 88 });
// One card of a deck picture: columns are ranks, rows are spades, hearts, clubs, diamonds.
const card = (deck, name, column, row) =>
  add(deck === "classic" ? `${SO}/cards/deck.webp` : `${SO}/decks/${deck}/deck.webp`, `solitaire/decks/${deck}/${name}`, 256, {
    quality: 88,
    crop: { left: column * 256, top: row * 360, width: 256, height: 360 },
  });
for (const deck of ["classic", "sakura", "galaxy", "egypt", "halloween", "cats", "pirates"]) {
  card(deck, "jack", 10, 2);
  card(deck, "queen", 11, 1);
  card(deck, "king", 12, 0);
}

// --- Icons and pictures shown when a page is shared ---
const picture = (to, make) => jobs.push(async () => {
  const target = path.join(OUT, to);
  await mkdir(path.dirname(target), { recursive: true });
  await (await make()).toFile(target);
});
for (const [folder, slug] of [["itchy_trigger", "itchy-trigger"], ["solitaire", "solitaire"]])
  picture(`${slug}/icon.png`, () => sharp(path.join(GAMES, folder, "assets/icon.png")).resize(192));
picture("itchy-trigger/share.jpg", () => sharp(path.join(GAMES, "itchy_trigger/fastlane/metadata/android/en-US/images/featureGraphic.png")).jpeg({ quality: 88 }));
picture("solitaire/share.jpg", async () =>
  sharp(path.join(GAMES, SO, "tables/wide/sakura.webp"))
    .resize(1200, 630, { position: "bottom" })
    .composite([{ input: await sharp(path.join(GAMES, SO, "logos/title.webp")).resize(720).toBuffer() }])
    .jpeg({ quality: 88 }));

await rm(OUT, { recursive: true, force: true });
await Promise.all(jobs.map((job) => job()));
console.log(`${jobs.length} pictures written to ${OUT}`);
