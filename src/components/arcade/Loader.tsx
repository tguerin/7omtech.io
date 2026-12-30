"use client";

import { useEffect, useRef, type RefObject } from "react";

/** loading: the sign fills up. landing: it lights up and goes to its place. landed: the real one lights up under it. done: this one is gone. */
export type Intro = "loading" | "landing" | "landed" | "done";
const FILL = 450;
const FLICKER = 420;
const FLIGHT = 950;
const OVERLAP = 180;

interface LoaderProps {
  /** From 0 to 1. */
  progress: number;
  /** The room is drawn and can be shown. */
  ready: boolean;
  still: boolean;
  note: string;
  /** The block of words of the page: its title, or the place of the sign on the wall, is where this one lands. */
  words: RefObject<HTMLElement | null>;
  onChange: (intro: Intro) => void;
}

/** The name of the studio, dark at first, that fills with colour while the room loads. */
export function Loader({ progress, ready, still, note, words, onChange }: LoaderProps) {
  const sign = useRef<HTMLDivElement>(null);
  const colour = useRef<HTMLSpanElement>(null);

  // The colour advances by itself from the first image of the page (see .loader-fill), even while the page is too busy
  // building the room to move it. Real progress only sets its pace.
  useEffect(() => {
    if (ready) return;
    const box = colour.current!;
    const shown = 1 + new DOMMatrixReadOnly(getComputedStyle(box).transform).m41 / box.offsetWidth;
    // The pictures are three quarters of the wait, the building of the room is the rest.
    const real = 0.1 + progress * 0.65;
    const pace = shown < real ? 1.8 : shown > real + 0.12 ? 0.4 : 1;
    box.getAnimations({ subtree: true }).forEach((animation) => animation.updatePlaybackRate(pace));
  }, [progress, ready]);

  useEffect(() => {
    if (!ready) return;
    if (still) {
      onChange("done");
      return;
    }
    // From wherever the colour is to the end of the sign.
    const box = colour.current!, inside = box.firstElementChild!;
    for (const layer of [box, inside]) {
      const from = getComputedStyle(layer).transform;
      layer.animate([{ transform: from }, { transform: "none" }], { duration: FILL, easing: "linear", fill: "forwards" });
    }
    let flight: Animation | undefined;
    let gone: ReturnType<typeof setTimeout> | undefined;
    const lit = setTimeout(() => onChange("landing"), FILL);
    const leave = setTimeout(() => {
      const from = sign.current!.getBoundingClientRect();
      const title = words.current!.querySelector("h1")!.getBoundingClientRect();
      const wall = getComputedStyle(words.current!);
      const at = (name: string) => parseFloat(wall.getPropertyValue(name));
      const page = words.current!.parentElement!.getBoundingClientRect();
      // On a wide window the title is the sign of the room, whose place the camera gives; else it is the h1.
      const onWall = title.width < 2;
      const x = onWall ? page.left + at("--sign-x") : title.left + title.width / 2;
      const y = onWall ? page.top + at("--sign-y") : title.top + title.height / 2;
      const scale = onWall ? at("--sign-w") / from.width : 1;
      flight = sign.current!.animate(
        [{ transform: "none" }, { transform: `translate(${x - from.left - from.width / 2}px, ${y - from.top - from.height / 2}px) scale(${scale})` }],
        { duration: FLIGHT, easing: "cubic-bezier(0.7, 0, 0.2, 1)", fill: "forwards" },
      );
      flight.onfinish = () => {
        onChange("landed");
        gone = setTimeout(() => onChange("done"), OVERLAP);
      };
    }, FILL + FLICKER);
    return () => {
      clearTimeout(lit);
      clearTimeout(leave);
      clearTimeout(gone);
      flight?.cancel();
    };
  }, [ready, still, words, onChange]);

  return (
    <div className="loader" role="status">
      <div ref={sign} aria-hidden className="loader-sign wide font-display">
        <span className="loader-off">7omTech Studio</span>
        <span ref={colour} className="loader-fill"><span>7omTech Studio</span></span>
        <span className="loader-on">7omTech Studio</span>
      </div>
      <p className="loader-note">{note}</p>
    </div>
  );
}
