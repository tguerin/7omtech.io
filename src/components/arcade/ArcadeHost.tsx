"use client";

import dynamic from "next/dynamic";
import { useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import type { Arcade3DProps } from "./Arcade3D";

const Arcade3D = dynamic(() => import("./Arcade3D"), { ssr: false });
/** After this long away the room is taken down, to give its memory back. */
const KEPT = 5 * 60_000;

/**
 * The 3D room outlives its page. Building it takes seconds on a phone, so it lives in an element of its own, drawn by
 * the root layout: the arcade page takes that element in, and lets it sleep outside the document when it closes.
 */
let element: HTMLDivElement | null = null;
let props: Omit<Arcade3DProps, "onLost"> | null = null;
let ready = false;
let expiry: ReturnType<typeof setTimeout> | undefined;
const listeners = new Set<() => void>();
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => void listeners.delete(listener);
};

export const room = {
  /** Built and drawn: it can be shown at once. */
  isReady: () => ready,
  setReady: () => {
    ready = true;
  },
  update(next: typeof props) {
    props = next;
    listeners.forEach((listener) => listener());
  },
  /** Puts the room in the page. Returns how to take it out. */
  enter(slot: HTMLElement) {
    clearTimeout(expiry);
    element ??= Object.assign(document.createElement("div"), { className: "size-full" });
    slot.append(element);
    return () => {
      element?.remove();
      if (props) room.update({ ...props, paused: true });
      expiry = setTimeout(room.takeDown, KEPT);
    };
  },
  takeDown() {
    ready = false;
    room.update(null);
  },
};

export function ArcadeHost() {
  const current = useSyncExternalStore(subscribe, () => props, () => null);
  // A phone short of memory may take the graphics back while the room sleeps: it is then built again on the next visit.
  return current && element ? createPortal(<Arcade3D {...current} onLost={room.takeDown} />, element) : null;
}
