import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import {
  BoxGeometry, DoubleSide, CylinderGeometry, Group, Mesh, MeshBasicMaterial,
  MeshStandardMaterial, SphereGeometry, type BufferGeometry, type Material,
} from "three";

// Local X runs across the solar wings. The sensor points along +Z.
export function createOrbiter() {
  const body = new Group();
  const paint = (color: number) => new MeshStandardMaterial({ color, roughness: 0.66 });
  const shell = paint(0xdeeaf3);
  const frame = paint(0x8398b7);
  const foil = paint(0xe6ae55);
  const dark = paint(0x17223f);
  const cells = paint(0x2545a6);
  const silver = paint(0x8bb6e6);
  const light = new MeshBasicMaterial({ color: 0x8affff });

  function add(geometry: BufferGeometry, material: Material, x: number, y: number, z: number) {
    const mesh = new Mesh(geometry, material);
    mesh.position.set(x, y, z);
    body.add(mesh);
    return mesh;
  }
  function box(x: number, y: number, z: number, w: number, h: number, d: number, material: Material) {
    return add(new BoxGeometry(w, h, d), material, x, y, z);
  }
  function lens(z: number, radius: number, depth: number, material: Material) {
    const barrel = add(new CylinderGeometry(radius, radius, depth, 24), material, 0, 0, z);
    barrel.rotation.x = Math.PI / 2;
  }

  box(0, 0, 0, 1.14, 1.12, 1.45, shell);
  box(0, 0, -0.55, 1.2, 1.18, 0.42, foil);
  box(0, 0, 0.64, 1.19, 1.17, 0.13, frame);
  lens(0.86, 0.49, 0.28, foil);
  lens(1.12, 0.4, 0.32, dark);
  lens(1.28, 0.42, 0.08, shell);
  lens(1.33, 0.35, 0.04, dark);
  lens(1.36, 0.22, 0.03, cells);
  lens(1.38, 0.09, 0.03, light);
  box(0, 0.7, 0, 0.09, 0.4, 0.09, frame);
  const dish = add(new SphereGeometry(0.49, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), shell, 0, 1.07, 0);
  dish.scale.y = 0.5;
  dish.rotation.z = Math.PI + 0.25;
  shell.side = DoubleSide;
  box(-0.04, 1.24, 0, 0.026, 0.45, 0.026, foil);
  box(-0.04, 1.46, 0, 0.09, 0.08, 0.09, light);

  for (const side of [-1, 1]) {
    box(side * 0.8, 0, 0, 0.65, 0.12, 0.12, foil);
    box(side * 0.73, 0, 0, 0.16, 0.26, 0.26, frame);
    box(side * 0.47, -0.89, -0.5, 0.03, 0.8, 0.03, silver);
    for (let i = 0; i < 3; i++) {
      const x = side * (1.53 + i * 1.06);
      box(x, 0, 0, 1.04, 1.38, 0.07, frame);
      box(x, 0, 0.04, 0.98, 1.31, 0.024, cells);
      for (let k = -1; k <= 1; k++) {
        box(x + k * 0.24, 0, 0.06, 0.013, 1.31, 0.01, silver);
      }
      for (let k = -2; k <= 2; k++) {
        box(x, k * 0.22, 0.06, 0.98, 0.013, 0.01, silver);
      }
    }
  }
  // Batch the fixed parts of each material into a single draw call.
  const batches = new Map<Material, BufferGeometry[]>();
  for (const part of body.children) {
    if (!(part instanceof Mesh)) continue;
    part.updateMatrix();
    const pieces = batches.get(part.material) ?? [];
    pieces.push(part.geometry.applyMatrix4(part.matrix));
    batches.set(part.material, pieces);
  }
  body.clear();
  for (const [material, pieces] of batches) {
    body.add(new Mesh(mergeGeometries(pieces), material));
    pieces.forEach((piece) => piece.dispose());
  }
  return body;
}
