# 7omtech.fr

Portfolio, devlog and game pages. Next.js (App Router), Tailwind CSS, Framer Motion. Exported as a static site to `out/` and served by Netlify.

    npm install
    npm run dev         # http://localhost:3000
    npm run typecheck
    npm run build       # writes out/

## URLs

| URL | Content |
|---|---|
| `/` | About Thomas, the classic site (WORK) |
| `/studio/` | The arcade, one cabinet per game (PLAY). `/games` redirects here |
| `/games/<game>/` | Product page of a game, without the navigation of the site. Store links and `#support` |
| `/fr/studio/` | The arcade in French. Browsers in French are sent there, and to the French game pages, unless the visitor chose English with the switch (cookie `nf_lang`, `netlify/edge-functions/language.js`). The rest of the site is in English |
| `/fr/games/<game>/` | The same in French. Itchy Trigger is called DÉGAINE! there |
| `/games/<game>/terms/`, `privacy/`, `delete-account/` | Legal pages in English, to give to the stores |
| `/fr/games/<game>/terms/`... | The same in French. `/games/<game>/cgu` redirects here |
| `/devlogs/`, `/devlogs/<slug>/` | Posts. The former `/2025/12/<slug>/` URLs redirect here |
| `/resume/`, `/resume/#<entry>` | Interactive timeline |
| `/legal/` | Legal notice and privacy of the site |

Redirects are in `netlify.toml`, so they do not work with `npm run dev`. Game URLs are declared in the stores: do not change them once published.

## Editing

- **Post**: add `content/posts/YYYY-MM-DD-slug.md`. Front matter is described in `src/lib/posts.ts`.
- **Store link**: fill in `links` in `src/data/games.ts`; "coming soon" becomes a button.
- **French game pages**: texts in `src/data/games.fr.ts`, and in `COPY` at the top of each page of `src/components/games/`.
- **Legal text**: `content/legal/<game>/`. Remove `draft: true` to hide the banner and allow indexing.
- **Game art**: `node scripts/import-game-art.mjs ../games` copies it again from the games repo to `public/games/`, resized for the web. What each world shows is in `src/data/worlds.ts`.
- **Solitaire scenery**: `scripts/finish_tables.py`, then `scripts/compress-tables.mjs` (AVIF, WebP as a fallback). Usage is at the top of both files.
- **Game films and screens**: `scripts/record-games.sh ../games` runs the real games on a temporary copy and writes `public/captures/`; add `fr` for the French games, in `public/captures/fr/`. Needs godot and ffmpeg.
- **Sharpness**: the art is made for phones (1080 px wide). Show it at half its width in pixels at most, or blur it as a backdrop.
- **Resume, projects, contact details**: `src/data/`.

## The arcade

`src/components/arcade/` is a three.js room. The hall is computed from the list of games: each pair of machines adds a bay of wall, a beam and its spots, and the number of lamps never grows. `layout.ts` holds the distances, `Walker.tsx` the camera, `Room.tsx` the walls and lights, `Cabinet.tsx` and `cabinetShape.ts` the machine.

To add a game:

1. Describe its machine in `src/data/cabinets.json`: colours, buttons, marquee and side pictures. Its key is the slug, its place in the file its place in the hall.
2. Fill in its entry in `src/data/games.ts` (TypeScript asks for it).
3. Add `public/games/<slug>/icon.png` and `share.jpg`, and its film and first picture in `public/captures/<slug>/`.
4. Write its legal texts in `content/legal/<slug>/`.
5. `node scripts/make-arcade.mjs` prints the artwork of the machine. A game with another name in French gives its French logo as `french`.
6. With `npm run dev` running, `node scripts/shoot-arcade.mjs` photographs the hall again. Those pictures are shown without WebGL or JavaScript, when the room takes more than 12 seconds to load, and on the home page. The rest of the time `Loader.tsx` fills the sign of the studio while the room loads.

The game then has a machine, a plain page, legal pages and a devlog category. To give it a page of its own, add it to `src/components/games/worlds.tsx`, and its colours to `globals.css`.

The room stays built for five minutes after one leaves the page (`ArcadeHost.tsx`), so that coming back from a game is immediate.

While developing, `/studio/?copies=8` shows a long hall, and `?quality=full` or `?quality=light` holds one of the two qualities. Phones and slow computers get the light one: no mirror in the floor, no soft shading.

Brick, wood, concrete, plaster, plant and stool come from Poly Haven (CC0). `public/arcade/sign.webp` is the name of the studio in Archivo, white on transparent: it was made once, and is not printed by the script.
