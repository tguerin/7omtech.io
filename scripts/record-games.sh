#!/bin/bash
# Films the real games and photographs their screens, into public/captures.
# Works on a temporary copy: the games repo and its saves are never touched.
# Usage: scripts/record-games.sh [path to the games repo] [en|fr]      French goes to public/captures/fr. Needs godot, ffmpeg and node
set -euo pipefail
cd "$(dirname "$0")/.."
games="$(cd "${1:-../games}" && pwd)"
lang="${2:-en}"
out="$PWD/public/captures"
[ "$lang" = en ] || out="$out/$lang"
work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT
mkdir -p "$out/itchy-trigger" "$out/solitaire" "$work"/{it,it2,so,so-play}

rsync -a --exclude build --exclude android "$games/itchy_trigger" "$games/solitaire" "$work/"
for game in itchy_trigger solitaire; do
  # Another name means another save folder. Borderless: the window may be taller than the screen.
  sed -i '' -e 's/^config\/name=.*/config\/name="SiteShots"/' \
    -e 's/window_width_override=.*/window_width_override=1080/' -e 's/window_height_override=.*/window_height_override=2160/' \
    -e 's/^window\/size\/viewport_height=.*/&\
window\/size\/borderless=true/' "$work/$game/project.godot"
  printf '\n[editor]\n\nmovie_writer/mjpeg_quality=0.95\n' >> "$work/$game/project.godot"
done
# The solved deal of the tests, in the language of the site and on the Cherry Blossom table.
SITE_LANG="$lang" perl -0pi -e 's/_reset\("fr" if french else "en", false\)/_reset("$ENV{SITE_LANG}", false)\n\t\t\t\t\tShop.grant(Shop.EVERYTHING)\n\t\t\t\t\tfor key in ["table", "back", "deck"]:\n\t\t\t\t\t\tSettings.put(key, "sakura")/' "$work/solitaire/tests/modes_test.gd"

# The collection opens on a locked duelist: the site must not reveal the statistics and abilities the game keeps secret.
perl -0pi -e 's/var _shown: StringName/var _shown: StringName = &"automaton"/' "$work/itchy_trigger/scripts/ui/CharactersScreen.gd"

# A copy of the games that was never opened in Godot has no imported pictures or sounds.
for game in itchy_trigger solitaire; do godot --headless --path "$work/$game" --import > "$work/import-$game.log" 2>&1; done

# One window at a time, on top: macOS draws nothing in a covered window, and characters would be missing.
run() { local game="$1"; shift; perl -e 'alarm 110; exec @ARGV' godot --always-on-top --path "$work/$game" --language "$lang" --resolution 1080x2160 "$@" > "$work/$RANDOM.log" 2>&1; }
film() { local game="$1" name="$2"; shift 2; run "$game" --write-movie "$work/$name.avi" --fixed-fps 30 "$@"; }

( FOE=ronin GUN=gold film itchy_trigger it1 res://tests/Shots.tscn -- "$work/it" demo duel:billy
  FOE=lady GUN=lightning film itchy_trigger it2 res://tests/Shots.tscn -- "$work/it2" demo duel:billy
  SIZE=1080x2160 run itchy_trigger res://tests/Shots.tscn -- "$work/it" demo home characters shop leagues )
( film solitaire so res://tests/Modes.tscn -- "$work/so-play" klondike default
  run solitaire res://tests/Looks.tscn -- "$work/so" )

encode=(-an -c:v libx264 -preset slow -crf 28 -pix_fmt yuv420p -movflags +faststart)
ffmpeg -v error -y -i "$work/it1.avi" -i "$work/it2.avi" -filter_complex "[0:v][1:v]concat=n=2:v=1,scale=720:-2:flags=lanczos" "${encode[@]}" "$out/itchy-trigger/play.mp4" &
# From the deal to the first long column, then the finish.
ffmpeg -v error -y -i "$work/so.avi" -vf "select='between(t,2.2,12)+gte(t,26.5)',setpts=N/30/TB,scale=720:-2:flags=lanczos" -r 30 "${encode[@]}" "$out/solitaire/play.mp4" &
wait
node --input-type=module - "$work" "$out" <<'JS'
import { readdirSync } from "node:fs";
import sharp from "sharp";
const [work, out] = process.argv.slice(2);
const save = (from, to) => sharp(`${work}/${from}`).resize({ width: 720 }).webp({ quality: 84 }).toFile(`${out}/${to}.webp`);
const itchy = { home: "home", characters: "duelists", shop: "shop", leagues: "leagues", duel_billy_1eyes: "eyes", duel_billy_3they_shoot: "draw", duel_billy_4dodge: "dodge", duel_billy_7hit: "hit" };
await Promise.all([
  ...Object.entries(itchy).map(([from, to]) => save(`it/${from}.png`, `itchy-trigger/${to}`)),
  // 00_sakura.png to 09_deco.png are the illustrated tables.
  ...readdirSync(`${work}/so`).filter((name) => /^0\d_/.test(name)).map((name) => save(`so/${name}`, `solitaire/${name.slice(3, -4)}`)),
  save("so-play/klondike_default_4_long.png", "solitaire/klondike"),
]);
JS
du -sh "$out"
