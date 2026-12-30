// Prints the artwork of the arcade cabinets (src/data/cabinets.json) and prepares the materials of the room.
//   node scripts/make-arcade.mjs              the cabinets and the floor
//   node scripts/make-arcade.mjs materials    also downloads the materials again (Poly Haven, CC0)
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { execFileSync } from "node:child_process";
import os from "node:os";
import path from "node:path";
import sharp from "sharp";

const PUBLIC = path.resolve("public");
const OUT = path.join(PUBLIC, "arcade");
const cabinets = JSON.parse(await readFile("src/data/cabinets.json", "utf8"));
const picture = async (src, width, rotate = 0) => {
  const resized = await sharp(path.join(PUBLIC, src)).resize({ width: Math.round(width) }).png().toBuffer();
  return sharp(resized).rotate(rotate, { background: "#0000" }).png().toBuffer({ resolveWithObject: true });
};
const at = ({ data, info }, x, y) => ({ input: data, left: Math.round(x - info.width / 2), top: Math.round(y - info.height / 2) });
/** Crops what sticks out, which sharp refuses. */
async function compose(width, height, svg, layers) {
  const PAD = 1200;
  const base = await sharp({ create: { width: width + PAD * 2, height: height + PAD * 2, channels: 4, background: "#0000" } })
    .composite([{ input: Buffer.from(svg), left: PAD, top: PAD }, ...layers.map((l) => ({ ...l, left: l.left + PAD, top: l.top + PAD }))])
    .png().toBuffer();
  return sharp(base).extract({ left: PAD, top: PAD, width, height });
}
const SUITS = {
  heart: "M0 28C-34 4-30-26-12-26-4-26 0-19 0-14 0-19 4-26 12-26 30-26 34 4 0 28Z",
  spade: "M0-30C34-4 30 18 13 18 7 18 3 14 1 10L6 30H-6L-1 10C-3 14-7 18-13 18-30 18-34-4 0-30Z",
  diamond: "M0-32 22 0 0 32-22 0Z",
  club: "M0-30a13 13 0 0 1 11 20 13 13 0 1 1-7 23L7 30H-7L-4 13a13 13 0 1 1-7-23A13 13 0 0 1 0-30Z",
};
const suit = (name, x, y, scale, color, line) => `<path d="${SUITS[name]}" transform="translate(${x} ${y}) scale(${scale})" fill="${color}" stroke="${line}" stroke-width="3"/>`;

async function marquee(slug, { colors, line, logo, logoWidth, suits }, name = "marquee") {
  const W = 1536, H = 512;
  const rays = Array.from({ length: 28 }, (_, i) => {
    const a = (i / 28) * Math.PI * 2, b = a + Math.PI / 34;
    return `<path d="M768 256L${768 + 1200 * Math.cos(a)} ${256 + 1200 * Math.sin(a)} ${768 + 1200 * Math.cos(b)} ${256 + 1200 * Math.sin(b)}Z" fill="#fff" opacity=".07"/>`;
  }).join("");
  const corners = suits
    ? suit("heart", 150, 165, 1.7, "#d8332d", line) + suit("spade", 150, 350, 1.7, "#101418", line) + suit("club", 1386, 165, 1.7, "#101418", line) + suit("diamond", 1386, 350, 1.7, "#d8332d", line)
    : "";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><defs><radialGradient id="g" cx=".5" cy=".5" r=".72"><stop offset="0" stop-color="${colors[0]}"/><stop offset=".5" stop-color="${colors[1]}"/><stop offset="1" stop-color="${colors[2]}"/></radialGradient></defs>
    <rect width="${W}" height="${H}" fill="url(#g)"/>${rays}
    <rect x="30" y="30" width="${W - 60}" height="${H - 60}" rx="26" fill="none" stroke="${line}" stroke-width="7"/><rect x="48" y="48" width="${W - 96}" height="${H - 96}" rx="16" fill="none" stroke="${line}" stroke-width="2.5"/>${corners}</svg>`;
  await (await compose(W, H, svg, [at(await picture(logo, W * logoWidth), W / 2, H / 2)])).webp({ quality: 88 }).toFile(path.join(OUT, slug, `${name}.webp`));
}

async function side(slug, { colors, line, background, pictures }, name = "side") {
  const W = 880, H = 2080;
  const layers = [];
  if (background) {
    const image = await sharp(path.join(PUBLIC, background)).resize(W, H, { fit: "cover" }).blur(2).modulate({ brightness: 0.8 }).png().toBuffer();
    layers.push({ input: image, left: 0, top: 0 });
    layers.push({ input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><defs><linearGradient id="f" x2="0" y2="1"><stop offset="0" stop-color="${colors[0]}" stop-opacity=".25"/><stop offset=".55" stop-color="${colors[1]}" stop-opacity=".1"/><stop offset="1" stop-color="${colors[1]}"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#f)"/></svg>`), left: 0, top: 0 });
  }
  for (const { src, x, y, width, rotate } of pictures) layers.push(at(await picture(src, W * width, rotate), W * x, H * y));
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><defs><linearGradient id="g" x2=".3" y2="1"><stop offset="0" stop-color="${colors[0]}"/><stop offset="1" stop-color="${colors[1]}"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#g)"/>
    ${Array.from({ length: 9 }, (_, i) => `<path d="M-100 ${1500 + i * 70}Q400 ${1200 + i * 90} 1000 ${1520 + i * 60}" fill="none" stroke="${line}" stroke-width="${i % 3 ? 3 : 9}" opacity=".35"/>`).join("")}</svg>`;
  await (await compose(W, H, svg, layers)).flatten({ background: colors[1] }).webp({ quality: 86 }).toFile(path.join(OUT, slug, `${name}.webp`));
}

async function panel(slug, colors, line) {
  const W = 1024, H = 512;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><defs><linearGradient id="g" x2="0" y2="1"><stop offset="0" stop-color="${colors[1]}"/><stop offset="1" stop-color="${colors[0]}"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#g)"/>
    <rect x="26" y="26" width="${W - 52}" height="${H - 52}" rx="30" fill="none" stroke="${line}" stroke-width="6"/><rect x="42" y="42" width="${W - 84}" height="${H - 84}" rx="20" fill="none" stroke="${line}" stroke-width="2"/>
    <circle cx="250" cy="280" r="118" fill="none" stroke="${line}" stroke-width="4" opacity=".7"/><path d="M430 400Q640 440 940 390M430 416Q640 456 940 406" fill="none" stroke="${line}" stroke-width="3" opacity=".6"/></svg>`;
  await sharp(Buffer.from(svg)).webp({ quality: 86 }).toFile(path.join(OUT, slug, "panel.webp"));
}

/** The confetti every arcade had on the floor. It tiles: what leaves on one side comes back on the other. */
async function floor() {
  const S = 2048, colors = ["#2fc3b3", "#e8486f", "#7a56c8", "#e0a834"];
  let seed = 11;
  const random = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const big = ['<circle r="58"/>', '<path d="M-62 48 6-58 66 40Z"/>', '<path d="M-110 20q36-62 74 0t74 0 74 0"/>', '<path d="M-100 22-52-24-6 26 40-24 88 22"/>', '<path d="M-100 0q50-60 100 0t100 0"/>'];
  let shapes = "";
  const put = (x, y, body) => {
    for (const dx of [-S, 0, S]) for (const dy of [-S, 0, S])
      if (x + dx > -200 && x + dx < S + 200 && y + dy > -200 && y + dy < S + 200) shapes += `<g transform="translate(${x + dx} ${y + dy})">${body}</g>`;
  };
  const N = 6;
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
    const x = ((i + 0.5 + (j % 2) * 0.5 + (random() - 0.5) * 0.35) * S) / N, y = ((j + 0.5 + (random() - 0.5) * 0.35) * S) / N;
    const color = colors[(i * 3 + j) % 4];
    put(x, y, `<g transform="rotate(${random() * 360}) scale(${0.85 + random() * 0.35})" fill="none" stroke="${color}" stroke-width="15" stroke-linecap="round" stroke-linejoin="round">${big[(i + j * 2) % big.length]}</g>`);
    for (let k = 0; k < 3; k++) {
      const a = random() * 6.3, d = 125 + random() * 45;
      put(x + Math.cos(a) * d, y + Math.sin(a) * d, `<g transform="rotate(${random() * 180})" fill="${colors[Math.floor(random() * 4)]}">${random() > 0.45 ? '<rect x="-17" y="-8" width="34" height="16" rx="2"/>' : '<circle r="10"/>'}</g>`);
    }
  }
  await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${S}" height="${S}"><rect width="${S}" height="${S}" fill="#17161c"/>${shapes}</svg>`)).webp({ quality: 88 }).toFile(path.join(OUT, "floor.webp"));
}

const fetchFile = async (url) => {
  const response = await fetch(url, { headers: { "User-Agent": "asset-fetch/1.0" } });
  if (!response.ok) throw new Error(`${response.status} ${url}`);
  return Buffer.from(await response.arrayBuffer());
};

async function materials() {
  // The ceiling and the dark wall are never seen from close.
  const FAR = new Set(["concrete", "plaster"]);
  const wanted = { brick: "red_brick_03", wood: "black_walnut_veneer_02", concrete: "concrete_wall_006", plaster: "concrete_floor_worn_001" };
  await Promise.all(Object.entries(wanted).map(async ([name, id]) => {
    const files = JSON.parse(await fetchFile(`https://api.polyhaven.com/files/${id}`));
    // arm: ambient occlusion, roughness and metalness in one picture, as three.js reads them.
    for (const [key, suffix, quality] of [["Diffuse", "color", 74], ["nor_gl", "normal", 78], ["arm", "arm", 74]])
      await sharp(await fetchFile(files[key]["1k"].jpg.url)).resize(FAR.has(name) ? 512 : 1024).webp({ quality }).toFile(path.join(OUT, `${name}-${suffix}.webp`));
  }));
  const tmp = path.join(os.tmpdir(), `arcade-${process.pid}`);
  for (const [name, id] of [["plant", "potted_plant_02"], ["stool", "metal_stool_01"]]) {
    const { url, include } = JSON.parse(await fetchFile(`https://api.polyhaven.com/files/${id}`)).gltf["1k"].gltf;
    const dir = path.join(tmp, name);
    for (const [file, { url: from }] of [["model.gltf", { url }], ...Object.entries(include)]) {
      await mkdir(path.dirname(path.join(dir, file)), { recursive: true });
      await writeFile(path.join(dir, file), await fetchFile(from));
    }
    execFileSync("npx", ["--yes", "@gltf-transform/cli@4", "optimize", path.join(dir, "model.gltf"), path.join(OUT, `${name}.glb`), "--compress", "meshopt", "--texture-compress", "webp", "--texture-size", "1024", "--simplify-error", "0.0006"], { stdio: "ignore" });
  }
  await rm(tmp, { recursive: true, force: true });
}

await Promise.all([
  ...Object.entries(cabinets).map(async ([slug, cabinet]) => {
    await mkdir(path.join(OUT, slug), { recursive: true });
    await Promise.all([marquee(slug, cabinet.marquee), side(slug, cabinet.side), panel(slug, cabinet.panel, cabinet.marquee.line)]);
    // A game with another name in French has its machine printed twice: "french" is that logo.
    if (cabinet.french) {
      const { logo } = cabinet.marquee;
      const pictures = cabinet.side.pictures.map((item) => (item.src === logo ? { ...item, src: cabinet.french } : item));
      await Promise.all([marquee(slug, { ...cabinet.marquee, logo: cabinet.french }, "marquee-fr"), side(slug, { ...cabinet.side, pictures }, "side-fr")]);
    }
  }),
  floor(),
  process.argv[2] === "materials" && materials(),
]);
