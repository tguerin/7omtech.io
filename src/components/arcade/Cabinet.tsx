import { useCursor, useTexture } from "@react-three/drei";
import { useMemo, useState } from "react";
import { CanvasTexture, SRGBColorSpace, type Texture } from "three";
import { bezelGeometry, bodyGeometry, coinDoorGeometry, FACES, INNER_WIDTH, plaqueGeometry, sideGeometries, trimGeometry } from "./cabinetShape";
import { artwork, CABINET, type Spot } from "./layout";
import { Screen } from "./Screen";

const srgb = (textures: Texture[]) => textures.forEach((texture) => {
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 8;
});

function usePlaque(text: string) {
  return useMemo(() => {
    const canvas = Object.assign(document.createElement("canvas"), { width: 768, height: 216 });
    const context = canvas.getContext("2d")!;
    const family = getComputedStyle(document.documentElement).getPropertyValue("--font-archivo") || "sans-serif";
    context.fillStyle = "#1a0d05";
    context.fillRect(0, 0, 768, 216);
    context.strokeStyle = "#d58a35";
    context.lineWidth = 7;
    context.strokeRect(16, 16, 736, 184);
    context.fillStyle = "#ffce78";
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.font = `800 88px ${family}`;
    context.fillText(text.toUpperCase(), 384, 114, 680);
    const texture = new CanvasTexture(canvas);
    texture.colorSpace = SRGBColorSpace;
    texture.anisotropy = 8;
    return texture;
  }, [text]);
}

function Button({ x, y, color }: { x: number; y: number; color: string }) {
  return (
    <group position={[x, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
      <mesh position={[0, 0.004, 0]} castShadow><cylinderGeometry args={[0.0195, 0.021, 0.009, 28]} /><meshPhysicalMaterial color={color} roughness={0.32} clearcoat={0.7} /></mesh>
      <mesh position={[0, 0.011, 0]}><cylinderGeometry args={[0.0125, 0.014, 0.01, 28]} /><meshPhysicalMaterial color={color} roughness={0.22} clearcoat={1} emissive={color} emissiveIntensity={0.12} /></mesh>
    </group>
  );
}

function Stick({ color }: { color: string }) {
  return (
    <group position={[-0.17, -0.004, 0]} rotation={[Math.PI / 2, 0, 0]}>
      <mesh position={[0, 0.002, 0]}><cylinderGeometry args={[0.036, 0.038, 0.004, 36]} /><meshStandardMaterial color="#0b0b0d" roughness={0.5} /></mesh>
      <mesh position={[0, 0.04, 0]} castShadow><cylinderGeometry args={[0.0055, 0.0055, 0.08, 16]} /><meshStandardMaterial color="#c9ccd2" metalness={1} roughness={0.22} /></mesh>
      <mesh position={[0, 0.094, 0]} castShadow><sphereGeometry args={[0.0255, 32, 24]} /><meshPhysicalMaterial color={color} roughness={0.16} clearcoat={1} clearcoatRoughness={0.05} /></mesh>
    </group>
  );
}

function CoinDoor() {
  const { front } = FACES;
  return (
    <group position={[0, 0.44, front.position[2]]}>
      <mesh geometry={coinDoorGeometry} castShadow receiveShadow><meshStandardMaterial color="#3a3a42" metalness={0.55} roughness={0.45} /></mesh>
      <mesh position={[0, 0, 0.0075]} scale={[0.9, 0.91, 0.6]} geometry={coinDoorGeometry}><meshStandardMaterial color="#26262c" metalness={0.5} roughness={0.55} /></mesh>
      {[-0.055, 0.055].map((x) => (
        <group key={x} position={[x, 0, 0.016]}>
          <mesh position={[0, 0.085, 0]}><boxGeometry args={[0.052, 0.062, 0.012]} /><meshStandardMaterial color="#26262c" metalness={0.8} roughness={0.35} /></mesh>
          <mesh position={[0, 0.085, 0.0065]}><planeGeometry args={[0.036, 0.046]} /><meshStandardMaterial color="#400806" emissive="#ff2a12" emissiveIntensity={1.5} /></mesh>
          <mesh position={[0, 0.085, 0.0075]}><planeGeometry args={[0.005, 0.034]} /><meshBasicMaterial color="#0a0202" /></mesh>
          <mesh position={[0, -0.1, 0]}><boxGeometry args={[0.056, 0.052, 0.012]} /><meshStandardMaterial color="#2a2a31" metalness={0.8} roughness={0.4} /></mesh>
          <mesh position={[0, -0.103, 0.0065]}><planeGeometry args={[0.038, 0.034]} /><meshStandardMaterial color="#030304" roughness={0.9} /></mesh>
        </group>
      ))}
      <mesh position={[0.108, -0.005, 0.017]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.012, 0.012, 0.012, 24]} /><meshStandardMaterial color="#d2d4d8" metalness={1} roughness={0.25} /></mesh>
      {[[-0.13, 0.15], [0.13, 0.15], [-0.13, -0.15], [0.13, -0.15]].map(([x, y]) => (
        <mesh key={`${x}${y}`} position={[x!, y!, 0.012]}><sphereGeometry args={[0.005, 12, 8]} /><meshStandardMaterial color="#9a9ca2" metalness={1} roughness={0.3} /></mesh>
      ))}
    </group>
  );
}

const PLACES: [number, number][] = [[-0.045, 0.062], [0.02, 0.062], [0.075, 0.018], [0.135, 0.03], [0.195, 0.03], [0.065, -0.038], [0.125, -0.026], [0.185, -0.026]];

interface CabinetProps {
  spot: Spot;
  still: boolean;
  onEnter?: () => void;
}

export function Cabinet({ spot, still, onEnter }: CabinetProps) {
  const { game, look } = spot;
  const [hovered, setHovered] = useState(false);
  useCursor(hovered && !!onEnter);
  const [marquee, side, panel] = useTexture(artwork(game.slug, spot.lang), srgb) as [Texture, Texture, Texture];
  const plaque = usePlaque(game.status);
  const { front, lip, panel: deck, screen, speakers, marquee: top } = FACES;

  return (
    <group
      onClick={onEnter && ((event) => {
        event.stopPropagation();
        // A drag that ends on a machine is a walk, not a choice.
        if (event.delta < 6) onEnter();
      })}
      onPointerOver={(event) => { event.stopPropagation(); setHovered(true); }}
      onPointerOut={() => setHovered(false)}
    >
      <mesh geometry={bodyGeometry} rotation={[0, -Math.PI / 2, 0]} castShadow receiveShadow><meshStandardMaterial color={look.body} roughness={0.55} metalness={0.12} /></mesh>
      {[-1, 1].map((sign) => (
        <group key={sign} position={[(sign * (CABINET.width - 0.024)) / 2, 0, 0]} rotation={[0, -Math.PI / 2, 0]}>
          <mesh geometry={sign < 0 ? sideGeometries.left : sideGeometries.right} castShadow receiveShadow><meshPhysicalMaterial map={side} roughness={0.42} clearcoat={0.35} clearcoatRoughness={0.3} /></mesh>
          <mesh geometry={trimGeometry} castShadow><meshStandardMaterial color={look.trim} metalness={0.75} roughness={0.28} /></mesh>
        </group>
      ))}

      <group position={top.position} rotation={top.rotation}>
        <mesh position={[0, 0, 0.004]}><boxGeometry args={[INNER_WIDTH, top.length + 0.012, 0.012]} /><meshStandardMaterial color="#0b0b0d" roughness={0.4} /></mesh>
        <mesh position={[0, 0, 0.0125]}>
          <planeGeometry args={[INNER_WIDTH - 0.03, top.length - 0.016]} />
          <meshStandardMaterial color="#000" emissiveMap={marquee} emissive="#fff" emissiveIntensity={hovered ? 1.45 : 1.02} roughness={0.25} />
        </mesh>
      </group>

      <group position={speakers.position} rotation={speakers.rotation}>
        {[-0.19, 0.19].map((x) => (
          <group key={x} position={[x, 0, 0.004]}>
            <mesh scale={[1, 0.62, 1]}><circleGeometry args={[0.078, 40]} /><meshStandardMaterial color="#050506" roughness={0.8} /></mesh>
            {[-2, -1, 0, 1, 2].map((i) => (
              <mesh key={i} position={[0, i * 0.0165, 0.003]}><boxGeometry args={[0.15 * Math.sqrt(1 - (i / 3.1) ** 2), 0.0055, 0.004]} /><meshStandardMaterial color="#2b2b31" metalness={0.6} roughness={0.4} /></mesh>
            ))}
          </group>
        ))}
      </group>

      <group position={screen.position} rotation={screen.rotation}>
        <mesh geometry={bezelGeometry} castShadow receiveShadow><meshStandardMaterial color="#0c0c0f" roughness={0.62} metalness={0.1} /></mesh>
        <mesh position={[0, 0, 0.001]}><planeGeometry args={[INNER_WIDTH, screen.length]} /><meshBasicMaterial color="#000" /></mesh>
        <group position={[0, 0, 0.022]}><Screen spot={spot} still={still} /></group>
      </group>

      <group position={deck.position} rotation={deck.rotation}>
        <mesh position={[0, 0, 0.003]} receiveShadow><boxGeometry args={[INNER_WIDTH, deck.length - 0.01, 0.006]} /><meshPhysicalMaterial map={panel} roughness={0.38} clearcoat={0.6} clearcoatRoughness={0.25} /></mesh>
        <group position={[0, 0, 0.008]}>
          <Stick color={look.stick} />
          {PLACES.map(([x, y], i) => <Button key={i} x={x} y={y} color={look.buttons[i % look.buttons.length]!} />)}
        </group>
      </group>
      <mesh position={[lip.position[0], lip.position[1], lip.position[2] + 0.001]} rotation={lip.rotation}><planeGeometry args={[INNER_WIDTH, lip.length]} /><meshStandardMaterial color={look.body} roughness={0.35} metalness={0.3} /></mesh>

      <CoinDoor />
      <group position={[0, 0.135, front.position[2]]}>
        <mesh geometry={plaqueGeometry} castShadow><meshStandardMaterial color={look.trim} metalness={0.8} roughness={0.35} /></mesh>
        <mesh position={[0, 0, 0.0115]}><planeGeometry args={[0.292, 0.077]} /><meshStandardMaterial color="#000" emissive="#fff" emissiveMap={plaque} emissiveIntensity={1.15} /></mesh>
      </group>
    </group>
  );
}
