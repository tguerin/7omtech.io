import type { CSSProperties } from "react";
import type { Air as AirKind } from "@/data/worlds";

/** Deterministic, so that the server and the browser agree. */
const noise = (seed: number) => {
  const value = Math.sin(seed * 127.1) * 43758.5453;
  return value - Math.floor(value);
};

const COUNT: Record<AirKind | "dust", number> = { petals: 22, stars: 34, bubbles: 20, snow: 34, embers: 22, fireflies: 22, dust: 26 };

/** Petals, snow, bubbles... animated with transform and opacity only. */
export function Air({ kind, color }: { kind: AirKind | "dust"; color: string }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden" style={{ color }}>
      {Array.from({ length: COUNT[kind] }, (_, i) => {
        const duration = 7 + noise(i + 3) * 9;
        return (
          <span
            key={i}
            className={`air air-${kind}`}
            style={
              {
                left: `${noise(i + 1) * 100}%`,
                top: `${noise(i + 2) * 100}%`,
                "--size": `${(0.6 + noise(i + 4)).toFixed(2)}`,
                "--sway": `${Math.round(noise(i + 5) * 120 - 40)}px`,
                animationDuration: `${duration.toFixed(1)}s`,
                animationDelay: `${(-noise(i + 6) * duration).toFixed(1)}s`,
              } as CSSProperties
            }
          />
        );
      })}
    </div>
  );
}
