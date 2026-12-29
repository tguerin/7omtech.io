#!/usr/bin/env python3
"""Finishes the scenery of the Solitaire page from the lossless drawings: same light as in the game, but no blocks nor bands.

    uv run --no-project --python 3.12 --with scipy,numpy,pillow python scripts/finish_tables.py <out folder> [path to the games repo]

Writes lossless PNG files (about 2 MB each, not committed). `node scripts/compress-tables.mjs <out folder>` then makes the web files.
"""
import json
import sys
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter, maximum_filter

DRAWINGS = Path.home() / "Work/flux/games/solitaire"
THEMES = ["sakura", "galaxy", "egypt", "reef", "halloween", "aurora", "dragon", "fairy", "christmas", "deco"]


def game_light(a, wide):
    """What solitaire/tools/make_looks.py does to a table: the middle stays dark, the brightest parts are held back."""
    h, w = a.shape[:2]
    y, x = np.mgrid[0:h, 0:w].astype(np.float32)
    middle = np.exp(-(np.abs((x / w - 0.5) / 0.46) ** 4 + np.abs((y / h - 0.45) / 0.36) ** 4))
    lum = a @ np.float32([0.3, 0.59, 0.11])
    top = 170 + 50 * np.clip((y / h - 0.6) / 0.2, 0, 1) - 100 * middle
    wanted = np.where(lum > top * 0.6, top * 0.6 + top * 0.4 * np.tanh((lum - top * 0.6) / (top * 0.55)), lum)
    return a * gaussian_filter(wanted / np.maximum(lum, 1), 1.5)[..., None]


def smooth_calm_parts(a, limit):
    """Blurs only where nothing is drawn: skies and water."""
    edge = np.abs(a - gaussian_filter(a, (6, 6, 0))).max(2)
    busy = (maximum_filter(edge, 9) > limit).astype(np.float32)
    calm = 1 - np.clip(gaussian_filter(maximum_filter(busy, 31), 8), 0, 1)
    free = (1 - busy)[..., None]
    smooth = gaussian_filter(a * free, (14, 14, 0)) / np.maximum(gaussian_filter(free, (14, 14, 0)), 1e-3)
    return a + (smooth - a) * calm[..., None]


def finish(job):
    theme, shape, seed, out = job
    wide = shape == "wide"
    if theme == "sakura":                                   # redrawn for the page, brighter than the table of the game
        im = Image.open(DRAWINGS / f"site/sakura-{shape}_4.png").convert("RGB")
        w, h = (2400, 1080) if wide else (1080, 2400)
        x, y = (im.width - w) // 2, im.height - h
        a = smooth_calm_parts(np.asarray(im.crop((x, y, x + w, y + h)), np.float32), 7) * 0.74
    else:
        im = Image.open(DRAWINGS / f"looks/{'wide' if wide else 'table'}_{theme}_{seed}.png").convert("RGB")
        if (theme, shape) == ("aurora", "tall"):
            im = im.crop((0, 80, im.width, im.height))      # two stray marks in the corners
        a = game_light(smooth_calm_parts(np.asarray(im, np.float32), 4), wide)
    grain = np.random.default_rng(1).triangular(-1.2, 0, 1.2, a.shape[:2])      # hides the steps of 8-bit colours
    Image.fromarray(np.clip(a + grain[..., None] + 0.5, 0, 255).astype(np.uint8)).save(Path(out) / f"{theme}-{shape}.png")


if __name__ == "__main__":
    out = Path(sys.argv[1])
    out.mkdir(parents=True, exist_ok=True)
    games = Path(sys.argv[2] if len(sys.argv) > 2 else "../games")
    seeds = json.loads((games / "solitaire/tools/looks.json").read_text())
    jobs = [(t, s, seeds.get(f"{'wide' if s == 'wide' else 'table'}_{t}"), str(out)) for t in THEMES for s in ("wide", "tall")]
    with ProcessPoolExecutor(4) as pool:
        list(pool.map(finish, jobs))
