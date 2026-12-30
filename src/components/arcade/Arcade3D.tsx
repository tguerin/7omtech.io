"use client";

import { ContactShadows, Environment, Lightformer, PerformanceMonitor, useTexture } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Bloom, EffectComposer, N8AO, SMAA, ToneMapping, Vignette } from "@react-three/postprocessing";
import { ToneMappingMode } from "postprocessing";
import { Suspense, useEffect, useState, type RefObject } from "react";
import { NeutralToneMapping } from "three";
import { gameIn, gameList } from "@/data/games";
import { Cabinet } from "./Cabinet";
import { artwork, BACK, type Spot } from "./layout";
import { preloadSurfaces } from "./materials";
import { Lamps, Room } from "./Room";
import { FOV, Walker, type Place } from "./Walker";

preloadSurfaces();
useTexture.preload("/arcade/floor.webp");
useTexture.preload("/arcade/sign.webp");
// The module loads with the page, whose address gives the language.
const lang = window.location.pathname.startsWith("/fr/") ? "fr" : "en";
gameList.forEach(({ slug }) => {
  useTexture.preload(artwork(slug, lang));
  useTexture.preload(gameIn(slug, lang).poster);
});

function Ready({ onReady }: { onReady: () => void }) {
  useEffect(() => {
    // Mounted once every picture is there; two frames later the room is on screen.
    const frame = requestAnimationFrame(() => requestAnimationFrame(onReady));
    return () => cancelAnimationFrame(frame);
  }, [onReady]);
  return null;
}

export interface Arcade3DProps {
  /** Only the machines, cut out: for the pictures of scripts/shoot-arcade.mjs. */
  portrait: boolean;
  spots: Spot[];
  place: Place;
  walk: RefObject<number>;
  /** Reduced motion: no film, no glide. */
  still: boolean;
  /** Out of sight: nothing is drawn. */
  paused: boolean;
  words: RefObject<HTMLElement | null>;
  onEnter: (index: number) => void;
  onReady: () => void;
  /** The sign on the wall is on. The loader brings it. */
  lit: boolean;
  /** The browser took the graphics back. */
  onLost: () => void;
}

export default function Arcade3D({ portrait, spots, place, walk, still, paused, words, onEnter, onReady, lit, onLost }: Arcade3DProps) {
  // Phones start with fewer lamps and no mirror in the floor; a slow computer ends up there by itself.
  // While developing, ?quality=full or ?quality=light holds one of the two.
  const forced = process.env.NODE_ENV === "development" ? new URLSearchParams(location.search).get("quality") : null;
  const [light, setLight] = useState(() => (forced ? forced === "light" : window.matchMedia("(pointer: coarse)").matches));
  const [dpr, setDpr] = useState(() => Math.min(window.devicePixelRatio, 1.75));
  return (
    <Canvas
      onCreated={({ gl: { domElement } }) => {
        // Taking the room down loses its context too, on purpose: its canvas is then empty of any parent.
        domElement.addEventListener("webglcontextlost", () => { if (domElement.parentElement) onLost(); });
      }}
      shadows="percentage" frameloop={paused ? "never" : "always"} dpr={dpr} camera={{ fov: FOV, near: 0.05, far: 40, position: [-0.33, 1.42, 6] }} gl={{ antialias: portrait, alpha: portrait, toneMapping: NeutralToneMapping, toneMappingExposure: 1.2, powerPreference: "high-performance" }}>
      {/* A battery saver caps the page at 30 images per second: that is no reason to lose quality. */}
      <PerformanceMonitor bounds={() => [25, 58]} flipflops={2} onDecline={() => { if (forced) return; if (dpr > 1) setDpr(Math.max(1, dpr - 0.375)); else setLight(true); }} />
      {!portrait && <color attach="background" args={["#08070a"]} />}
      <hemisphereLight args={["#a19fbb", "#5a4a48", 1.4]} />
      <directionalLight color="#c3c8f2" intensity={0.38} position={[-2, 2.5, 8]} />
      <Suspense fallback={null}>
        {portrait ? (
          <>
            <Lamps spots={spots} size={2} />
            <ContactShadows position={[1, 0.001, 1]} scale={6} blur={1.6} far={0.6} opacity={0.65} frames={60} />
          </>
        ) : <Room spots={spots} light={light} lit={lit} />}
        {spots.map((spot, i) => (
          <group key={spot.key} position={[spot.x, 0, spot.z - BACK]} rotation={[0, spot.turn, 0]}>
            <Cabinet spot={spot} still={still} onEnter={() => onEnter(i)} />
          </group>
        ))}
        <Environment resolution={128} frames={1} environmentIntensity={0.6}>
          <Lightformer form="rect" color="#ffd2a0" intensity={3} position={[0, 4, 2]} rotation={[Math.PI / 2, 0, 0]} scale={[8, 0.5, 1]} />
          <Lightformer form="rect" color="#ffb36b" intensity={1.6} position={[-5, 2, 2]} rotation={[0, Math.PI / 2, 0]} scale={[3, 1.5, 1]} />
          <Lightformer form="rect" color="#8fa6ff" intensity={0.8} position={[5, 2, 3]} rotation={[0, -Math.PI / 2, 0]} scale={[2, 3, 1]} />
          <Lightformer form="rect" color="#ffffff" intensity={0.5} position={[0, 2, 7]} rotation={[0, Math.PI, 0]} scale={[5, 1, 1]} />
        </Environment>
        <Ready onReady={onReady} />
      </Suspense>
      <Walker spots={spots} place={place} walk={walk} still={still} words={words} />
      {portrait ? null : light ? (
        <EffectComposer multisampling={0}>
          <Bloom mipmapBlur luminanceThreshold={1} intensity={0.55} radius={0.7} />
          <ToneMapping mode={ToneMappingMode.NEUTRAL} />
          <SMAA />
        </EffectComposer>
      ) : (
        <EffectComposer multisampling={0}>
          <N8AO halfRes aoRadius={0.42} intensity={2.4} distanceFalloff={0.6} color="#050308" />
          <Bloom mipmapBlur luminanceThreshold={1} intensity={0.6} radius={0.72} />
          <ToneMapping mode={ToneMappingMode.NEUTRAL} />
          <Vignette offset={0.3} darkness={0.42} />
          <SMAA />
        </EffectComposer>
      )}
    </Canvas>
  );
}
