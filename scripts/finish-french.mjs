// After `next build`: marks the French pages as French, and sends French browsers to them.
// The rules are written from the pages that exist, so a new game needs nothing here. Legal pages are left out: the
// stores link to each language, and the link must open that one.
import { readdir, readFile, writeFile } from "node:fs/promises";

const files = (await readdir("out/fr", { recursive: true })).filter((file) => file.endsWith(".html"));
for (const file of files) {
  const html = await readFile(`out/fr/${file}`, "utf8");
  await writeFile(`out/fr/${file}`, html.replace('<html lang="en"', '<html lang="fr"'));
}
const pages = files.filter((file) => /^(studio|games\/[^/]+)\/index\.html$/.test(file)).map((file) => `/${file.replace("index.html", "")}`);
if (!pages.includes("/studio/")) throw new Error("No French studio in out/fr");
await writeFile("out/_redirects", pages.map((page) => `${page} /fr${page} 302! Language=fr\n`).join(""));
console.log(`${files.length} French pages, ${pages.length} with a redirect for French browsers`);
