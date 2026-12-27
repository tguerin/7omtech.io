import { useTexture } from "@react-three/drei";
import { useMemo } from "react";
import { NoColorSpace, RepeatWrapping, SRGBColorSpace, type Texture } from "three";
import { SURFACES, surfaceFiles, type SurfaceName } from "./layout";

export interface Surface {
  map: Texture;
  normalMap: Texture;
  roughnessMap: Texture;
  aoMap: Texture;
}

/** Asks for every material at once, instead of each when its wall is built. */
export const preloadSurfaces = () => SURFACES.forEach((name) => useTexture.preload(surfaceFiles(name)));

/** One scanned material, repeated `repeat` times. Each use gets its own repetition but shares the picture. */
export function useSurface(name: SurfaceName, x: number, y: number, turned = false): Surface {
  const [color, normal, arm] = useTexture(surfaceFiles(name)) as [Texture, Texture, Texture];
  return useMemo(() => {
    const prepare = (source: Texture, srgb: boolean) => {
      const texture = source.clone();
      texture.wrapS = texture.wrapT = RepeatWrapping;
      texture.repeat.set(x, y);
      if (turned) texture.rotation = Math.PI / 2;
      texture.colorSpace = srgb ? SRGBColorSpace : NoColorSpace;
      texture.anisotropy = 8;
      texture.needsUpdate = true;
      return texture;
    };
    const roughness = prepare(arm, false);
    return { map: prepare(color, true), normalMap: prepare(normal, false), roughnessMap: roughness, aoMap: roughness };
  }, [color, normal, arm, x, y, turned]);
}
