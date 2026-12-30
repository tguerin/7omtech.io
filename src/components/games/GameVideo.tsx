"use client";

import { useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";
import { capture, gameIn } from "@/data/games";
import type { GameSlug, Lang } from "@/data/types";

/** The real game, filmed by scripts/record-games.sh. Only loads and runs while on screen. */
export function GameVideo({ slug, lang, className = "" }: { slug: GameSlug; lang: Lang; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const game = gameIn(slug, lang);
  const inView = useInView(ref, { amount: 0.2 });
  const reduced = useReducedMotion();

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    // Refused autoplay (battery saver...) leaves the poster, which is fine.
    if (inView && !reduced) video.play().catch(() => undefined);
    else video.pause();
  }, [inView, reduced]);

  return (
    <video
      ref={ref}
      src={capture(lang, `/captures/${slug}/play.mp4`)}
      poster={game.poster}
      aria-label={lang === "fr" ? `Une partie de ${game.name}` : `${game.name} being played`}
      width={720}
      height={1440}
      muted
      loop
      playsInline
      preload="none"
      className={`block aspect-[1/2] w-full object-cover ${className}`}
    />
  );
}
