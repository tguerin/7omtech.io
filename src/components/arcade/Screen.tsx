import { useTexture } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import { MathUtils, PlaneGeometry, SRGBColorSpace, ShaderMaterial, Vector2, VideoTexture } from "three";
import { capture } from "@/data/games";
import { TUBE } from "./cabinetShape";
import type { Spot } from "./layout";

/** Glass of a picture tube: it bulges towards the player. */
const glass = (() => {
  const geometry = new PlaneGeometry(TUBE.width + 0.03, TUBE.height + 0.03, 20, 24);
  const p = geometry.attributes.position!;
  for (let i = 0; i < p.count; i++) p.setZ(i, 0.016 * (1 - (p.getX(i) / TUBE.width) ** 2 * 2 - (p.getY(i) / TUBE.height) ** 2 * 2));
  geometry.computeVertexNormals();
  return geometry;
})();

const vertexShader = `varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
const fragmentShader = `
  uniform sampler2D map; uniform vec2 crop; uniform float power; uniform float film; varying vec2 vUv;
  void main() {
    vec2 c = vUv - 0.5;
    vec2 uv = c * (1.0 + 0.10 * dot(c, c)) * 1.02 + 0.5;
    vec2 q = abs(uv - 0.5) - 0.5 + 0.05;
    float edge = 1.0 - smoothstep(-0.004, 0.004, length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - 0.05);
    vec3 color = texture2D(map, vec2(uv.x, 1.0 - crop.x - (1.0 - uv.y) * crop.y)).rgb;
    // The graphics card decodes the colours of pictures, not those of films.
    color = mix(color, mix(pow((color + 0.055) / 1.055, vec3(2.4)), color / 12.92, vec3(lessThanEqual(color, vec3(0.04045)))), film);
    float lines = uv.y * 330.0;
    // The lines of the tube fade out before they can shimmer on a distant screen.
    float scan = mix(1.0, 0.9 + 0.1 * cos(lines * 6.2832), 1.0 - smoothstep(0.25, 0.6, fwidth(lines)));
    float shade = 1.0 - 0.55 * pow(length(c) * 1.32, 3.0);
    gl_FragColor = vec4(color * scan * shade * edge * power, 1.0);
  }`;

interface ScreenProps {
  spot: Spot;
  /** Reduced motion: the picture stays, the film never loads. */
  still: boolean;
}

export function Screen({ spot, still }: ScreenProps) {
  const { slug, poster: picture } = spot.game;
  const { lang } = spot;
  const poster = useTexture(picture);
  const film = useRef<{ video: HTMLVideoElement; texture: VideoTexture } | null>(null);
  const camera = useThree((state) => state.camera);
  const asleep = useThree((state) => state.frameloop === "never");
  const material = useMemo(() => {
    const first = poster.clone();
    first.colorSpace = SRGBColorSpace;
    first.needsUpdate = true;
    return new ShaderMaterial({ vertexShader, fragmentShader, uniforms: { map: { value: first }, crop: { value: new Vector2(spot.look.screen.top, spot.look.screen.height) }, power: { value: 1.05 }, film: { value: 0 } } });
  }, [poster, spot.look.screen]);

  useEffect(() => {
    if (still) return;
    const video = document.createElement("video");
    Object.assign(video, { src: capture(lang, `/captures/${slug}/play.mp4`), muted: true, loop: true, playsInline: true, preload: "none" });
    const texture = new VideoTexture(video);
    texture.colorSpace = SRGBColorSpace;
    // The picture stays until the first frame of the film is there. Refused autoplay leaves it too.
    const swap = () => {
      material.uniforms.map!.value = texture;
      material.uniforms.film!.value = 1;
    };
    video.addEventListener("playing", swap, { once: true });
    film.current = { video, texture };
    return () => {
      film.current = null;
      video.pause();
      video.removeAttribute("src");
      video.load();
      texture.dispose();
    };
  }, [slug, lang, still, material]);

  // Nothing is drawn any more, so useFrame cannot stop the film.
  useEffect(() => {
    if (asleep) film.current?.video.pause();
  }, [asleep]);

  useFrame(() => {
    const video = film.current?.video;
    if (!video) return;
    const near = Math.abs(camera.position.x - spot.x) < 4;
    if (near && video.paused) video.play().catch(() => undefined);
    if (!near && !video.paused) video.pause();
    material.uniforms.power!.value = MathUtils.lerp(material.uniforms.power!.value, 1.12, 0.05);
  });

  return (
    <group position={[0, 0, -0.012]}>
      <mesh geometry={glass} material={material} />
      {/* The reflections of the room on the glass. */}
      <mesh geometry={glass} position={[0, 0, 0.003]}>
        <meshStandardMaterial transparent opacity={0.1} color="#0a0a10" roughness={0.6} envMapIntensity={2.2} depthWrite={false} />
      </mesh>
    </group>
  );
}
