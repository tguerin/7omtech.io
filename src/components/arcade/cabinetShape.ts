import { CatmullRomCurve3, ExtrudeGeometry, Path, Shape, Vector2, Vector3 } from "three";
import { CABINET } from "./layout";

type Corner = [z: number, y: number, radius: number];

/** The silhouette seen from the side, from the back foot round to the top. Every machine shares it. */
const SIDE: Corner[] = [
  [0, 0, 0.01],
  [0.68, 0, 0.02],
  [0.68, 0.74, 0.07],
  [0.83, 0.86, 0.05],
  [0.84, 0.985, 0.035],
  [0.6, 1.07, 0.09],
  [0.47, 1.6, 0.12],
  [0.66, 1.74, 0.05],
  [0.68, CABINET.height, 0.04],
  [0, CABINET.height, 0.03],
];
/** What is between the two sides sits a little further in. */
const INSET = 0.028;

function rounded(corners: Corner[]): Shape {
  const shape = new Shape();
  corners.forEach(([z, y, radius], i) => {
    const point = new Vector2(z, y);
    const before = corners[(i + corners.length - 1) % corners.length]!;
    const after = corners[(i + 1) % corners.length]!;
    const start = new Vector2(before[0], before[1]).sub(point).setLength(radius).add(point);
    const end = new Vector2(after[0], after[1]).sub(point).setLength(radius).add(point);
    if (i === 0) shape.moveTo(start.x, start.y);
    else shape.lineTo(start.x, start.y);
    shape.quadraticCurveTo(point.x, point.y, end.x, end.y);
  });
  shape.closePath();
  return shape;
}

const THICKNESS = 0.024;
const sideShape = rounded(SIDE);

/** One side board, with UVs covering the whole silhouette so that its artwork fits. Mirrored on the right, or its words would read backwards. */
const sideBoard = (mirrored: boolean) => {
  const geometry = new ExtrudeGeometry(sideShape, { depth: THICKNESS, bevelEnabled: false, curveSegments: 10 });
  const position = geometry.attributes.position!, uv = geometry.attributes.uv!;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, mirrored ? 1 - position.getX(i) / CABINET.depth : position.getX(i) / CABINET.depth, position.getY(i) / CABINET.height);
  geometry.translate(0, 0, -THICKNESS / 2);
  return geometry;
};
export const sideGeometries = { left: sideBoard(false), right: sideBoard(true) };

/** The plastic moulding around a side board: a rounded strip a little wider than the board. */
export const trimGeometry = (() => {
  const outline = sideShape.getSpacedPoints(260);
  const edge = new CatmullRomCurve3(outline.slice(0, -1).map((p) => new Vector3(p.x, p.y, 0)), true, "centripetal");
  const section = new Shape();
  section.absellipse(0, 0, 0.0065, THICKNESS / 2 + 0.0035, 0, Math.PI * 2);
  return new ExtrudeGeometry(section, { steps: 260, extrudePath: edge, curveSegments: 6 });
})();

const inner: Corner[] = SIDE.map(([z, y, radius], i) => [i === 0 || i === SIDE.length - 1 ? z + 0.01 : z - INSET, i === 0 || i === 1 ? y + 0.02 : i >= SIDE.length - 2 ? y - 0.02 : y - 0.006, Math.min(radius, 0.02)]);
export const INNER_WIDTH = CABINET.width - THICKNESS * 2;
export const bodyGeometry = (() => {
  const geometry = new ExtrudeGeometry(rounded(inner), { depth: INNER_WIDTH, bevelEnabled: false, curveSegments: 5 });
  geometry.translate(0, 0, -INNER_WIDTH / 2);
  return geometry;
})();

/** A flat face of the body between two corners: its middle, its height and its lean. */
function face(from: number, to: number) {
  const [z0, y0] = inner[from]!, [z1, y1] = inner[to]!;
  const length = Math.hypot(z1 - z0, y1 - y0);
  return { position: [0, (y0 + y1) / 2, (z0 + z1) / 2] as [number, number, number], rotation: [-Math.atan2(z0 - z1, y1 - y0), 0, 0] as [number, number, number], length };
}
export const FACES = { front: face(1, 2), lip: face(3, 4), panel: face(4, 5), screen: face(5, 6), speakers: face(6, 7), marquee: face(7, 8) };

export function roundedRect(width: number, height: number, radius: number, target: Shape | Path = new Shape()) {
  const x = -width / 2, y = -height / 2;
  target.moveTo(x + radius, y);
  target.lineTo(x + width - radius, y);
  target.absarc(x + width - radius, y + radius, radius, -Math.PI / 2, 0, false);
  target.lineTo(x + width, y + height - radius);
  target.absarc(x + width - radius, y + height - radius, radius, 0, Math.PI / 2, false);
  target.lineTo(x + radius, y + height);
  target.absarc(x + radius, y + height - radius, radius, Math.PI / 2, Math.PI, false);
  target.lineTo(x, y + radius);
  target.absarc(x + radius, y + radius, radius, Math.PI, Math.PI * 1.5, false);
  return target;
}

export const TUBE = { width: 0.475, height: 0.505 };
/** The frame of the screen: a plate with a rounded hole, its inner edge bevelled. */
export const bezelGeometry = (() => {
  const plate = roundedRect(INNER_WIDTH, FACES.screen.length, 0.004) as Shape;
  plate.holes.push(roundedRect(TUBE.width + 0.02, TUBE.height + 0.02, 0.045, new Path()) as Path);
  return new ExtrudeGeometry(plate, { depth: 0.022, bevelEnabled: true, bevelSize: 0.009, bevelThickness: 0.012, bevelSegments: 4, curveSegments: 10 });
})();

export const coinDoorGeometry = new ExtrudeGeometry(roundedRect(0.3, 0.34, 0.03) as Shape, { depth: 0.006, bevelEnabled: true, bevelSize: 0.005, bevelThickness: 0.005, bevelSegments: 3 });
export const plaqueGeometry = new ExtrudeGeometry(roundedRect(0.3, 0.085, 0.012) as Shape, { depth: 0.006, bevelEnabled: true, bevelSize: 0.005, bevelThickness: 0.004, bevelSegments: 3 });
