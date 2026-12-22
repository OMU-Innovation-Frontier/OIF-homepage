import { createHash } from "node:crypto";
import { mkdir, readdir, readFile, unlink, writeFile } from "node:fs/promises";
import path from "node:path";

// npm run dev / build 用。公開素材から表示用の WebP だけを生成し、拡大用の原本は残す。
const root = "public/images";
const output = "public/_previews";
const manifest = ".image-previews.json";
const { default: sharp } = await import("sharp").catch((error) => {
  if (error.code !== "ERR_MODULE_NOT_FOUND") throw error;
  return { default: null };
});
if (!sharp) {
  await writeFile(manifest, "{}");
  console.warn("sharp is unavailable. Serving the original images.");
  process.exit(0);
}

const previews = {};
const generated = new Set();
await mkdir(output, { recursive: true });

for (const file of await readdir(root, { recursive: true, withFileTypes: true })) {
  if (!file.isFile() || !/\.(webp|png|jpe?g)$/i.test(file.name)) continue;
  const source = path.join(file.parentPath, file.name);
  const url = "/" + path.relative("public", source).split(path.sep).join("/");
  const input = await readFile(source);
  const image = sharp(input);
  const { width, height, hasAlpha, pages, orientation } = await image.metadata();
  if (pages > 1 || input.length < 12000 || orientation > 1) continue;

  const variants = [];
  const widths = new Set([480, 720, 1080].map((size) => Math.min(width, size)));
  for (const size of widths) {
    const data = await image.clone().resize({ width: size }).webp({ quality: 80 }).toBuffer();
    if (data.length >= input.length) {
      variants.push({ src: url, width });
      break;
    }
    const name = createHash("sha256").update(data).digest("hex").slice(0, 20) + ".webp";
    await writeFile(path.join(output, name), data);
    generated.add(name);
    variants.push({ src: "/_previews/" + name, width: size });
  }
  const tiny = hasAlpha ? null : await image.clone().resize(10).blur(1).webp().toBuffer();
  previews[url] = {
    variants, width, height,
    placeholder: tiny && "data:image/webp;base64," + tiny.toString("base64"),
  };
}

await writeFile(manifest, JSON.stringify(previews));
for (const name of await readdir(output)) {
  if (/^[a-f0-9]{20}\.webp$/.test(name) && !generated.has(name)) {
    await unlink(path.join(output, name));
  }
}
