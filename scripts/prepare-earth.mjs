// Run from the repository root with node scripts/prepare-earth.mjs.
// Keep the original Earth, clouds and Moon meshes, UVs and attribution.
// Omit the baked atmosphere and unused 8K material maps.
import { readFile, writeFile } from "node:fs/promises";
import sharp from "sharp";

const source = await readFile("public/models/earth_8k.glb");
const jsonEnd = 20 + source.readUInt32LE(12);
const model = JSON.parse(source.toString("utf8", 20, jsonEnd));
const bin = source.subarray(jsonEnd + 8);

function texture({ index }, width = 4096) {
  const image = model.images[model.textures[index].source];
  const view = model.bufferViews[image.bufferView];
  return sharp(bin.subarray(view.byteOffset, view.byteOffset + view.byteLength)).resize(width);
}

// Bake a blue ocean tint using the source roughness mask instead of
// uploading an additional 8K texture to the GPU at runtime.
async function surface(color, roughness) {
  const { data, info } = await color.raw().toBuffer({ resolveWithObject: true });
  const mask = await texture(roughness).extractChannel("green").raw().toBuffer();
  for (let i = 0; i < mask.length; i++) {
    const water = Math.max(0, Math.min(1, (140 - mask[i]) / 100));
    data[3 * i + 1] = Math.min(255, data[3 * i + 1] + water * 42);
    data[3 * i + 2] = Math.min(255, data[3 * i + 2] + water * 94);
  }
  return sharp(data, { raw: info });
}
const gltf = {
  asset: model.asset,
  scene: 0, scenes: [{ nodes: [0, 1, 2] }],
  nodes: [], meshes: [], materials: [], textures: [], images: [],
  accessors: [], bufferViews: [], buffers: [{ byteLength: 0 }],
  extensionsUsed: ["EXT_texture_webp", "KHR_texture_transform"],
  extensionsRequired: ["EXT_texture_webp"],
};

const chunks = [];
function append(data) {
  const padding = Buffer.alloc((4 - data.length % 4) % 4);
  chunks.push(data, padding);
  const offset = gltf.buffers[0].byteLength;
  gltf.buffers[0].byteLength += data.length + padding.length;
  return gltf.bufferViews.push({ buffer: 0, byteOffset: offset, byteLength: data.length }) - 1;
}

function attribute(index) {
  const a = model.accessors[index];
  const view = model.bufferViews[a.bufferView];
  const start = (view.byteOffset ?? 0) + (a.byteOffset ?? 0);
  const stride = view.byteStride ?? (a.componentType === 5125 ? 4 : 2);
  const bufferView = append(bin.subarray(start, start + stride * a.count));
  return gltf.accessors.push({ ...a, bufferView, byteOffset: 0 }) - 1;
}

const layers = [
  { sourceName: "plane_1", name: "Surface" },
  { sourceName: "cloud_7", name: "Clouds" },
  { sourceName: "moon 1.001_2", name: "Moon" },
];
for (const [index, { sourceName, name }] of layers.entries()) {
  const { rotation, scale, children } = model.nodes.find(node => node.name === sourceName);
  const mesh = model.meshes[model.nodes[children[0]].mesh];
  const { attributes, indices, material } = mesh.primitives[0];
  const { baseColorTexture, metallicRoughnessTexture } = model.materials[material].pbrMetallicRoughness;
  const color = texture(baseColorTexture, name === "Moon" ? 1024 : 4096);
  const map = name === "Surface" ? await surface(color, metallicRoughnessTexture) : color;
  const webp = await map.webp({ quality: 87, alphaQuality: 55 }).toBuffer();

  gltf.images.push({ bufferView: append(webp), mimeType: "image/webp" });
  gltf.textures.push({ extensions: { EXT_texture_webp: { source: index } } });
  gltf.materials.push({
    name,
    alphaMode: name === "Clouds" ? "BLEND" : "OPAQUE",
    pbrMetallicRoughness: {
      baseColorTexture: { ...baseColorTexture, index },
      metallicFactor: 0, roughnessFactor: 0.85,
    },
  });
  gltf.nodes.push({ name, rotation, scale, mesh: index });
  gltf.meshes.push({ primitives: [{
    attributes: {
      POSITION: attribute(attributes.POSITION),
      NORMAL: attribute(attributes.NORMAL),
      TEXCOORD_0: attribute(attributes.TEXCOORD_0),
    },
    indices: attribute(indices), material: index,
  }] });
}

// GLB v2 consists of a 12-byte header followed by aligned JSON and BIN chunks.
const header = (...words) => {
  const bytes = Buffer.alloc(words.length * 4);
  words.forEach((word, i) => bytes.writeUInt32LE(word, i * 4));
  return bytes;
};
const json = Buffer.from(JSON.stringify(gltf));
const length = Math.ceil(json.length / 4) * 4;
const size = gltf.buffers[0].byteLength;
await writeFile("public/models/earth.glb", Buffer.concat([
  header(0x46546c67, 2, 28 + length + size),
  header(length, 0x4e4f534a), json, Buffer.alloc(length - json.length, 32),
  header(size, 0x004e4942), ...chunks,
]));
