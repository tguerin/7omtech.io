import { useFrame, useThree } from "@react-three/fiber";
import { useRef, type RefObject } from "react";
import { MathUtils, Vector3, type PerspectiveCamera } from "three";
import { FACES } from "./cabinetShape";
import { BACK, pairCenters, SIGN, type Spot } from "./layout";

export type Place = { kind: "hall" } | { kind: "front"; index: number } | { kind: "enter"; index: number };
export const FOV = 34;
export const PER_METRE = 2 * Math.tan(MathUtils.degToRad(FOV / 2));

/** How far one can walk along the hall, and from how far back one looks. */
export function hallView(aspect: number, count: number) {
  const centers = pairCenters(count);
  const wide = aspect > 1.05;
  // A wide window holds the sign and the first pair; a tall one holds a pair.
  const distance = MathUtils.clamp((wide ? 5.95 : 2.5) / (PER_METRE * aspect), 5.3, 8.4);
  const start = wide ? -0.16 : centers[0]!;
  return { distance, start, end: Math.max(start, centers.at(-1)! - (wide && centers.length > 1 ? 0.6 : 0)) };
}

interface WalkerProps {
  spots: Spot[];
  place: Place;
  /** Steps along the hall, in metres from its start. Written by the drag, read here. */
  walk: RefObject<number>;
  still: boolean;
  /** The words under the sign: they stay on the wall while one walks by. */
  words: RefObject<HTMLElement | null>;
}
const WORDS = new Vector3(-2.93, 1.45, 0.03);
const ABOVE_SIGN = 2.3;

/** The visitor's eyes: they glide from the hall to a machine, and into its screen. */
export function Walker({ spots, place, walk, still, words }: WalkerProps) {
  const camera = useThree((state) => state.camera) as PerspectiveCamera;
  const target = useRef(new Vector3());
  const eye = useRef(new Vector3());
  const look = useRef<Vector3 | null>(null);

  useFrame(({ pointer, size, clock }, delta) => {
    const aspect = size.width / size.height;
    if (place.kind === "hall") {
      const { distance, start, end } = hallView(aspect, spots.length);
      walk.current = MathUtils.clamp(walk.current, 0, end - start);
      const x = start + walk.current;
      const sway = still ? 0 : 1;
      eye.current.set(x + pointer.x * 0.16 * sway, 1.42 + pointer.y * 0.05 * sway + Math.sin(clock.elapsedTime * 0.5) * 0.008 * sway, distance + 0.7);
      target.current.set(x, aspect > 1.05 ? 1.4 : 1.5, 0.7);
    } else {
      const spot = spots[place.index]!;
      const ahead = new Vector3(Math.sin(spot.turn), 0, Math.cos(spot.turn));
      const back = spot.z - BACK;
      const [, y, z] = FACES.screen.position;
      if (place.kind === "front") {
        const distance = Math.max(3, 1.02 / (PER_METRE * aspect));
        eye.current.set(spot.x, 1.5, back).addScaledVector(ahead, distance + 0.6);
        eye.current.x += still ? 0 : pointer.x * 0.12;
        target.current.set(spot.x, 1.16, back).addScaledVector(ahead, 0.5);
      } else {
        const lean = -FACES.screen.rotation[0];
        target.current.set(spot.x, y, back).addScaledVector(ahead, z);
        eye.current.copy(target.current).addScaledVector(ahead, Math.cos(lean) * 0.5);
        eye.current.y += Math.sin(lean) * 0.5;
      }
    }
    if (!look.current || still) {
      look.current = (look.current ?? new Vector3()).copy(target.current);
      camera.position.copy(eye.current);
    } else {
      const speed = place.kind === "enter" ? 4.6 : 3.4, dt = Math.min(delta, 0.05);
      for (const axis of ["x", "y", "z"] as const) {
        camera.position[axis] = MathUtils.damp(camera.position[axis], eye.current[axis], speed, dt);
        look.current[axis] = MathUtils.damp(look.current[axis], target.current[axis], speed, dt);
      }
    }
    camera.lookAt(look.current);
    if (words.current) {
      camera.updateMatrixWorld();
      const at = WORDS.clone().project(camera);
      words.current.style.setProperty("--x", `${((at.x + 1) / 2) * size.width}px`);
      words.current.style.setProperty("--y", `${((1 - at.y) / 2) * size.height}px`);
      const left = new Vector3(SIGN.x - SIGN.width / 2, SIGN.y, 0.035).project(camera), right = new Vector3(SIGN.x + SIGN.width / 2, SIGN.y, 0.035).project(camera);
      words.current.style.setProperty("--sign-x", `${((left.x + right.x) / 4 + 0.5) * size.width}px`);
      words.current.style.setProperty("--sign-y", `${((1 - left.y) / 2) * size.height}px`);
      words.current.style.setProperty("--sign-w", `${((right.x - left.x) / 2) * size.width}px`);
      at.copy(WORDS).setY(ABOVE_SIGN).project(camera);
      words.current.style.setProperty("--top", `${((1 - at.y) / 2) * size.height}px`);
    }
  });
  return null;
}
