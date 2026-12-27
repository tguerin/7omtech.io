// Photographs the 3D arcade for the places that cannot show it: without WebGL, on a very slow connection, and on the home page.
// Run it after changing the hall or adding a game, with `npm run dev` running:
//   node scripts/shoot-arcade.mjs [http://localhost:3000]
// Uses Google Chrome, or the browser given in CHROME.
import { chromium } from "playwright-core";
import sharp from "sharp";

const BASE = process.argv[2] ?? "http://localhost:3000";
const browser = await chromium.launch({
  ...(process.env.CHROME ? { executablePath: process.env.CHROME } : { channel: "chrome" }),
  args: ["--headless=new", "--use-angle=metal", "--enable-gpu", "--ignore-gpu-blocklist"],
});

async function shoot(query, width, height, scale) {
  // Reduced motion: the machines show their picture and nobody sways.
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: scale, reducedMotion: "reduce" });
  await page.addInitScript(() => localStorage.setItem("analytics-consent", "no"));
  await page.goto(`${BASE}/studio/?quality=full${query}`);
  await page.waitForSelector('.arcade[data-mode="live"]', { timeout: 40_000 });
  await page.addStyleTag({ content: "html, body, .arcade, [data-world] { background: none !important } .arcade > :not(.arcade-canvas), header, nextjs-portal { display: none !important }" });
  await page.waitForTimeout(5000);
  const picture = await page.screenshot({ omitBackground: true });
  await page.close();
  return sharp(picture);
}

await Promise.all([
  shoot("", 1440, 900, 1.5).then((p) => p.webp({ quality: 80 }).toFile("public/arcade/room.webp")),
  shoot("", 390, 844, 2).then((p) => p.webp({ quality: 80 }).toFile("public/arcade/room-tall.webp")),
  shoot("&portrait", 900, 900, 2).then(async (p) => p.trim({ threshold: 40 }).resize({ width: 1100 }).webp({ quality: 88 }).toFile("public/arcade/pair.webp")),
]).then((files) => files.forEach(({ width, height, size }) => console.log(`${width}x${height} ${Math.round(size / 1024)} kB`)));
await browser.close();
