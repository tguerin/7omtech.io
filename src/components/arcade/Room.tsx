import { MeshReflectorMaterial, useGLTF, useTexture } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { Suspense, useLayoutEffect, useMemo, useRef } from "react";
import { AdditiveBlending, CatmullRomCurve3, Color, InstancedMesh, Object3D, RepeatWrapping, SRGBColorSpace, TubeGeometry, Vector3, type Mesh, type SpotLight } from "three";
import { PAIR_PITCH, pairCenters, ROOM, roomRight, SIGN, type Spot } from "./layout";
import { useSurface } from "./materials";

/** The rail of the spots. Their light comes from further ahead, to reach the front of the machines. */
const TRACK = { y: 2.8, z: 1.5 };
const LAMP = { y: 3.06, z: 2.5 };

function Wall({ from, to, name, height = ROOM.height }: { from: number; to: number; name: "brick" | "plaster"; height?: number }) {
  const width = to - from;
  const surface = useSurface(name, width / (name === "brick" ? 1.7 : 2.2), height / (name === "brick" ? 1.7 : 2.2));
  return (
    <mesh position={[(from + to) / 2, height / 2, 0]} receiveShadow>
      <planeGeometry args={[width, height]} />
      <meshStandardMaterial {...surface} color={name === "brick" ? "#c9b0a6" : "#2b3047"} normalScale={name === "brick" ? [1.5, 1.5] : [0.5, 0.5]} roughness={1} />
    </mesh>
  );
}

/** Upright walnut slats on a black wall. */
function Slats({ from, to }: { from: number; to: number }) {
  const surface = useSurface("wood", 0.35, 2.4, true);
  const ref = useRef<InstancedMesh>(null);
  const STEP = 0.078;
  const count = Math.floor((to - from) / STEP);
  useLayoutEffect(() => {
    const dummy = new Object3D(), tint = new Color();
    for (let i = 0; i < count; i++) {
      dummy.position.set(from + (i + 0.5) * STEP, ROOM.height / 2, 0.028);
      dummy.updateMatrix();
      ref.current!.setMatrixAt(i, dummy.matrix);
      // No two boards come from the same tree.
      ref.current!.setColorAt(i, tint.setScalar(0.72 + 0.28 * Math.abs(Math.sin(i * 12.9898))));
    }
    ref.current!.instanceMatrix.needsUpdate = true;
    if (ref.current!.instanceColor) ref.current!.instanceColor.needsUpdate = true;
  }, [count, from]);
  return (
    <>
      <mesh position={[(from + to) / 2, ROOM.height / 2, 0]}><planeGeometry args={[to - from, ROOM.height]} /><meshStandardMaterial color="#0a0808" roughness={0.95} /></mesh>
      <instancedMesh key={count} ref={ref} args={[undefined, undefined, count]} receiveShadow castShadow>
        <boxGeometry args={[0.048, ROOM.height, 0.05]} />
        <meshStandardMaterial {...surface} color="#7d6152" roughness={0.9} />
      </instancedMesh>
    </>
  );
}

const VARNISH = 0.55;

function Floor({ from, to, light }: { from: number; to: number; light: boolean }) {
  const pattern = useTexture("/arcade/floor.webp");
  const { roughnessMap } = useSurface("plaster", (to - from) / 2.5, ROOM.depth / 2.5);
  const map = useMemo(() => {
    const texture = pattern.clone();
    texture.wrapS = texture.wrapT = RepeatWrapping;
    texture.repeat.set((to - from) / 3.1, ROOM.depth / 3.1);
    texture.colorSpace = SRGBColorSpace;
    texture.anisotropy = 16;
    texture.needsUpdate = true;
    return texture;
  }, [pattern, from, to]);
  return (
    <group rotation={[-Math.PI / 2, 0, 0]} position={[(from + to) / 2, 0, ROOM.depth / 2]}>
      <mesh receiveShadow>
        <planeGeometry args={[to - from, ROOM.depth]} />
        <meshStandardMaterial map={map} roughnessMap={roughnessMap} roughness={0.62} metalness={0.1} />
      </mesh>
      {/* The varnish: a layer of its own, as the mirror of drei fades with the colour under it and this floor is black. */}
      {!light && (
        <mesh position={[0, 0, 0.002]}>
          <planeGeometry args={[to - from, ROOM.depth]} />
          <MeshReflectorMaterial transparent blending={AdditiveBlending} depthWrite={false} roughnessMap={roughnessMap} roughness={1} metalness={0} resolution={1024} blur={[260, 90]} mixBlur={1} mixStrength={VARNISH} mixContrast={1} mirror={1} depthScale={0} color="#ffffff" />
        </mesh>
      )}
    </group>
  );
}

const steel = <meshStandardMaterial color="#1c1a1b" metalness={0.65} roughness={0.55} />;

const halo = {
  vertexShader: "varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
  fragmentShader: "uniform vec3 color; varying vec2 vUv; void main() { float d = 1.0 - smoothstep(0.0, 1.0, length(vUv - 0.5) * 2.0); gl_FragColor = vec4(color * d * d, 1.0); }",
};
/** The light a machine throws on the floor: painted, as it costs far less than a lamp for each game. */
function Halo({ spot }: { spot: Spot }) {
  const uniforms = useMemo(() => ({ color: { value: new Color(spot.look.glow).multiplyScalar(0.3) } }), [spot]);
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[spot.x + Math.sin(spot.turn) * 0.8, 0.004, spot.z + 0.75]} renderOrder={1}>
      <planeGeometry args={[1.7, 1.9]} />
      <shaderMaterial {...halo} uniforms={uniforms} transparent depthWrite={false} blending={AdditiveBlending} />
    </mesh>
  );
}

/** A steel beam with its two flanges. */
function Beam({ x }: { x: number }) {
  return (
    <group position={[x, ROOM.height - 0.13, ROOM.depth / 2]}>
      <mesh castShadow><boxGeometry args={[0.03, 0.24, ROOM.depth]} />{steel}</mesh>
      <mesh position={[0, -0.12, 0]} castShadow><boxGeometry args={[0.17, 0.022, ROOM.depth]} />{steel}</mesh>
      <mesh position={[0, 0.12, 0]}><boxGeometry args={[0.17, 0.022, ROOM.depth]} />{steel}</mesh>
    </group>
  );
}

function Ceiling({ from, to, beams }: { from: number; to: number; beams: number[] }) {
  const surface = useSurface("concrete", (to - from) / 3, ROOM.depth / 3);
  return (
    <>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[(from + to) / 2, ROOM.height, ROOM.depth / 2]}><planeGeometry args={[to - from, ROOM.depth]} /><meshStandardMaterial {...surface} color="#8d8683" /></mesh>
      {beams.map((x) => <Beam key={x} x={x} />)}
      {/* A duct and two pipes, along the hall. */}
      <mesh position={[(from + to) / 2, ROOM.height - 0.42, 3.5]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.15, 0.15, to - from, 32]} /><meshStandardMaterial color="#6e7075" metalness={0.9} roughness={0.38} /></mesh>
      <mesh position={[(from + to) / 2, ROOM.height - 0.3, 0.32]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.022, 0.022, to - from, 16]} /><meshStandardMaterial color="#7a2f1f" metalness={0.4} roughness={0.45} /></mesh>
      <mesh position={[(from + to) / 2, TRACK.y + 0.13, TRACK.z]}><boxGeometry args={[to - from - 1, 0.035, 0.045]} /><meshStandardMaterial color="#08080a" metalness={0.4} roughness={0.5} /></mesh>
    </>
  );
}

function Fixture({ x, z = TRACK.z, aim }: { x: number; z?: number; aim: [number, number, number] }) {
  const ref = useRef<Mesh>(null);
  useLayoutEffect(() => ref.current?.parent?.lookAt(...aim), [aim]);
  return (
    <group>
      <mesh position={[x, TRACK.y + 0.07, z]}><cylinderGeometry args={[0.012, 0.012, 0.1, 10]} />{steel}</mesh>
      <group position={[x, TRACK.y, z]}>
        <mesh ref={ref} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.048, 0.048, 0.2, 28, 1, true]} /><meshStandardMaterial color="#0c0c0e" metalness={0.5} roughness={0.42} side={2} /></mesh>
        <mesh position={[0, 0, -0.1]} rotation={[0, Math.PI, 0]}><circleGeometry args={[0.048, 28]} /><meshStandardMaterial color="#0c0c0e" /></mesh>
        <mesh position={[0, 0, 0.085]}><circleGeometry args={[0.04, 28]} /><meshStandardMaterial color="#000" emissive="#ffd9a0" emissiveIntensity={7} /></mesh>
      </group>
    </group>
  );
}

/** Bulbs on a hanging wire. */
function Garland({ from, to, z, sag = 0.3, bulbs = 9 }: { from: number; to: number; z: number; sag?: number; bulbs?: number }) {
  const { wire, points } = useMemo(() => {
    const at = (t: number) => new Vector3(from + (to - from) * t, 2.98 - sag * 4 * t * (1 - t), z);
    return { wire: new TubeGeometry(new CatmullRomCurve3(Array.from({ length: 13 }, (_, i) => at(i / 12))), 60, 0.005, 6), points: Array.from({ length: bulbs }, (_, i) => at((i + 0.5) / bulbs)) };
  }, [from, to, z, sag, bulbs]);
  return (
    <>
      <mesh geometry={wire}><meshStandardMaterial color="#0a0a0a" roughness={0.7} /></mesh>
      {points.map((p) => (
        <group key={p.x} position={p}>
          <mesh position={[0, -0.028, 0]}><cylinderGeometry args={[0.013, 0.013, 0.045, 12]} /><meshStandardMaterial color="#111" /></mesh>
          <mesh position={[0, -0.08, 0]} scale={[1, 1.2, 1]}><sphereGeometry args={[0.03, 16, 14]} /><meshStandardMaterial color="#ffcf8a" emissive="#ffab45" emissiveIntensity={3.2} /></mesh>
        </group>
      ))}
    </>
  );
}

const neon = (points: [number, number, number?][], closed = false) => new TubeGeometry(new CatmullRomCurve3(points.map(([x, y, z = 0]) => new Vector3(x, y, z)), closed, "catmullrom", 0.12), 90, 0.0085, 10, closed);
const NEON = {
  blue: [neon([[-0.2, 0.02], [0, 0.11], [0.2, 0.02], [0, -0.08]], true), neon([[-0.2, 0.02], [-0.2, -0.07], [0, -0.17], [0.2, -0.07], [0.2, 0.02]]), neon([[0, -0.08], [0, -0.17]])],
  pink: [neon([[0, 0.03], [0.004, 0.12], [0, 0.21]]), neon(Array.from({ length: 14 }, (_, i) => [0.062 * Math.sin((i / 14) * 6.283), 0.272 + 0.062 * Math.cos((i / 14) * 6.283)] as [number, number]), true)],
};

function NeonJoystick({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      {NEON.blue.map((geometry, i) => <mesh key={i} geometry={geometry}><meshStandardMaterial color="#04222c" emissive="#36d6ff" emissiveIntensity={3.6} /></mesh>)}
      {NEON.pink.map((geometry, i) => <mesh key={i} geometry={geometry}><meshStandardMaterial color="#2c0414" emissive="#ff3f7f" emissiveIntensity={3.6} /></mesh>)}
      <pointLight position={[0, 0.05, 0.3]} color="#7f9dff" intensity={0.55} distance={2.2} />
    </group>
  );
}

/** The name of the studio, in lit letters standing off the wall. */
function Sign({ lit }: { lit: boolean }) {
  const letters = useTexture("/arcade/sign.webp", (texture) => {
    texture.anisotropy = 16;
  });
  const { x, y, width, height } = SIGN;
  // Its lamps are always there, off at first: another number of lights would have every material built again.
  return (
    <group position={[x, y, 0]}>
      <mesh visible={lit} position={[0.012, -0.016, 0.004]}><planeGeometry args={[width, height]} /><meshBasicMaterial alphaMap={letters} map={letters} color="#000" transparent opacity={0.55} depthWrite={false} /></mesh>
      <mesh visible={lit} position={[0, 0, 0.035]}><planeGeometry args={[width, height]} /><meshBasicMaterial map={letters} transparent color={[1.5, 1.27, 0.9]} toneMapped={false} depthWrite={false} /></mesh>
      <pointLight position={[-width / 4, 0, 0.32]} color="#ffbf73" intensity={lit ? 0.4 : 0} distance={2.6} />
      <pointLight position={[width / 4, 0.05, 0.32]} color="#ffbf73" intensity={lit ? 0.4 : 0} distance={2.6} />
    </group>
  );
}

function Model({ name, ...props }: { name: "plant" | "stool"; position: [number, number, number]; rotation?: [number, number, number]; scale?: number }) {
  // false: no Draco, whose decoder would come from another server.
  const { scene } = useGLTF(`/arcade/${name}.glb`, false, true);
  const copy = useMemo(() => {
    const clone = scene.clone();
    clone.traverse((node) => {
      node.castShadow = node.receiveShadow = true;
    });
    return clone;
  }, [scene]);
  return <primitive object={copy} {...props} />;
}

/**
 * A fixed set of lamps that serves the machines around the camera. The number of lights never changes, whatever the
 * number of games: a lamp moves to its next machine while both are out of sight.
 */
export function Lamps({ spots, size }: { spots: Spot[]; size: number }) {
  const keys = useRef<(SpotLight | null)[]>([]);
  const washes = useRef<(SpotLight | null)[]>([]);
  const serving = useRef<number[]>([]);
  const settle = useRef(0);
  useFrame(({ camera, clock }) => {
    const nearest = spots.reduce((best, spot, i) => (Math.abs(spot.x - camera.position.x) < Math.abs(spots[best]!.x - camera.position.x) ? i : best), 0);
    const first = Math.max(0, Math.min(nearest - Math.floor(size / 2) + 1, spots.length - size));
    for (let i = first; i < first + size; i++) {
      const lamp = i % size, spot = spots[i];
      const key = keys.current[lamp], wash = washes.current[lamp];
      if (!key || !wash) continue;
      if (!spot) {
        key.intensity = wash.intensity = 0;
        continue;
      }
      // Models and pictures arrive one by one: the shadows are drawn again during the first seconds.
      if (clock.elapsedTime < 12 && clock.elapsedTime - settle.current > 0.5) key.shadow.needsUpdate = true;
      if (serving.current[lamp] === i) continue;
      serving.current[lamp] = i;
      key.position.set(spot.x + spot.turn * 1.2, LAMP.y, LAMP.z);
      key.target.position.set(spot.x, 0.95, spot.z);
      wash.position.set(spot.x - Math.sign(spot.turn) * -0.32, 3.3, 0.85);
      wash.target.position.set(spot.x - Math.sign(spot.turn) * -0.32, 1.1, -0.35);
      for (const light of [key, wash]) light.target.updateMatrixWorld();
      key.shadow.autoUpdate = false;
      key.shadow.needsUpdate = true;
    }
    if (clock.elapsedTime - settle.current > 0.5) settle.current = clock.elapsedTime;
  });
  return Array.from({ length: size }, (_, i) => (
    <group key={i}>
      <spotLight ref={(light) => { keys.current[i] = light; }} color="#ffe4c4" intensity={42} angle={0.5} penumbra={0.85} distance={9} castShadow shadow-mapSize={[1024, 1024]} shadow-bias={-0.0004} shadow-normalBias={0.02} shadow-radius={5} />
      <spotLight ref={(light) => { washes.current[i] = light; }} color="#ffcfa0" intensity={15} angle={0.62} penumbra={1} distance={6} />
    </group>
  ));
}

/** The target of a light is not in the scene, so nobody else updates where it is. */
const aimAtSign = (light: SpotLight | null) => {
  light?.target.position.set(-1.9, 1.5, 0);
  light?.target.updateMatrixWorld();
};

export function Room({ spots, light, lit }: { spots: Spot[]; light: boolean; lit: boolean }) {
  const wide = useThree(({ size }) => size.width > size.height * 1.05);
  const centers = pairCenters(spots.length);
  const right = roomRight(spots.length);
  const sign = -0.82;
  const walls = centers.flatMap((center, i) => {
    const start = i ? center - PAIR_PITCH / 2 : sign, end = i === centers.length - 1 ? right : center + PAIR_PITCH / 2;
    return [{ kind: "brick" as const, from: start, to: center }, { kind: "slats" as const, from: center, to: end }];
  });
  const side = useSurface("brick", ROOM.depth / 1.7, ROOM.height / 1.7);
  const aims = useMemo(() => spots.map((spot) => [spot.x, 0.95, 1.85] as [number, number, number]), [spots]);
  const signAim = useMemo<[number, number, number]>(() => [-1.9, 1.2, 1.7], []);

  return (
    <>
      <Floor from={ROOM.left} to={right} light={light} />
      <Ceiling from={ROOM.left} to={right} beams={[-3.1, sign, ...centers.map((c) => c + PAIR_PITCH / 2).slice(0, -1), right - 0.4]} />
      <Wall name="plaster" from={ROOM.left} to={sign} />
      <mesh position={[(ROOM.left + sign) / 2, 0.06, 0.012]}><boxGeometry args={[sign - ROOM.left, 0.12, 0.024]} /><meshStandardMaterial color="#0b0c12" roughness={0.5} /></mesh>
      {walls.map(({ kind, from, to }) => (kind === "brick" ? <Wall key={from} name="brick" from={from} to={to} /> : <Slats key={from} from={from} to={to} />))}
      {[[ROOM.left, 1], [right, -1]].map(([x, facing]) => (
        <mesh key={x} position={[x!, ROOM.height / 2, ROOM.depth / 2]} rotation={[0, (facing! * Math.PI) / 2, 0]} receiveShadow><planeGeometry args={[ROOM.depth, ROOM.height]} /><meshStandardMaterial {...side} color="#b39a90" normalScale={[1.4, 1.4]} /></mesh>
      ))}

      <Sign lit={lit} />
      <NeonJoystick position={[-0.4, 1.92, 0.04]} />
      <Garland from={ROOM.left} to={-1.2} z={1.1} />
      <Garland from={ROOM.left} to={-1.6} z={2.2} sag={0.42} />
      <Fixture x={-1.9} aim={signAim} />
      <spotLight ref={aimAtSign} position={[-1.9, LAMP.y, LAMP.z]} color="#ffdcb0" intensity={5} angle={0.7} penumbra={1} distance={8} />
      {spots.map((spot, i) => <Fixture key={spot.key} x={spot.x + spot.turn * 0.8} aim={aims[i]!} />)}

      {/* Decoration: heavy, so it is only fetched once the room is open. */}
      {lit && <Suspense fallback={null}>
        <Model name="plant" position={[right - 0.75, 0, 0.5]} rotation={[0, 0.7, 0]} scale={1.25} />
        <Model name="stool" position={[-3.75, 0, 0.75]} rotation={[0, 0.4, 0]} />
      </Suspense>}
      {spots.map((spot) => <Halo key={spot.key} spot={spot} />)}
      {/* As many lamps as machines in sight. */}
      <Lamps spots={spots} size={wide ? 4 : 2} />
    </>
  );
}
