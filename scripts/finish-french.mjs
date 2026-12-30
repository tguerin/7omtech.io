// After `next build`: marks the French pages as French. Next.js has one <html lang> for the whole site.
import { readdir, readFile, writeFile } from "node:fs/promises";

const files = (await readdir("out/fr", { recursive: true })).filter((file) => file.endsWith(".html"));
for (const file of files) {
  const html = await readFile(`out/fr/${file}`, "utf8");
  await writeFile(`out/fr/${file}`, html.replace('<html lang="en"', '<html lang="fr"'));
}
console.log(`${files.length} French pages`);
