"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

const POSES = ["idle", "draw", "aim"] as const;
type Pose = (typeof POSES)[number];

/** All poses stay mounted, so a change is instant. */
export function DuelistFigure({ id, pose, className = "" }: { id: string; pose: Pose; className?: string }) {
  return (
    <div aria-hidden className={`relative aspect-[832/1216] ${className}`}>
      <div className="breathe absolute inset-0">
        {POSES.map((name) => (
          <img key={name} src={`/games/itchy-trigger/duelists/${id}-${name}.webp`} alt="" draggable={false} className={`absolute inset-0 size-full object-contain ${pose === name ? "" : "opacity-0"}`} />
        ))}
      </div>
    </div>
  );
}

/** Stands, draws, aims, and starts over: the rhythm of a round. */
export function useDuelRhythm(): Pose {
  const [pose, setPose] = useState<Pose>("idle");
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced) return;
    const next: Record<Pose, [Pose, number]> = { idle: ["draw", 3800], draw: ["aim", 260], aim: ["idle", 2000] };
    const [then, delay] = next[pose];
    const timer = setTimeout(() => setPose(then), delay);
    return () => clearTimeout(timer);
  }, [pose, reduced]);
  return pose;
}
