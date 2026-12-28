import fs from "node:fs/promises";
import path from "node:path";

const ROOT = process.cwd();
const IMAGES_DIR = path.join(ROOT, "public", "static", "images");
const OUTPUT_FILE = path.join(ROOT, "data", "gallery-manifest.json");
const IMAGE_EXT = /\.(webp|jpe?g|png|gif)$/i;

async function main() {
  const entries = await fs.readdir(IMAGES_DIR, { withFileTypes: true });
  const manifest = {};

  const folders = entries
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort((a, b) => a.localeCompare(b));

  for (const folder of folders) {
    const folderPath = path.join(IMAGES_DIR, folder);
    const files = await fs.readdir(folderPath);
    const images = files
      .filter((file) => IMAGE_EXT.test(file))
      .sort((a, b) => a.localeCompare(b))
      .map((file) => `/static/images/${folder}/${file}`);

    manifest[folder] = images;
  }

  await fs.mkdir(path.dirname(OUTPUT_FILE), { recursive: true });
  await fs.writeFile(OUTPUT_FILE, `${JSON.stringify(manifest, null, 2)}\n`, "utf8");

  const totalImages = Object.values(manifest).reduce((sum, list) => sum + list.length, 0);
  console.log(
    `Generated ${path.relative(ROOT, OUTPUT_FILE)} (${folders.length} folders, ${totalImages} images)`
  );
}

main().catch((err) => {
  console.error("Failed to generate gallery manifest:", err);
  process.exit(1);
});
