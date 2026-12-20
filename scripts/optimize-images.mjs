import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const IMAGES_DIR = path.join(ROOT, "public", "static", "images");
const RASTER_EXT = /\.(jpe?g|png)$/i;
const MIN_BYTES_TO_CONVERT = 400 * 1024; // 400 KB — leave already-small files untouched
const JPEG_WEBP_QUALITY = 90;

async function optimizeFolder(dirPath) {
  const entries = await fs.readdir(dirPath, { withFileTypes: true });
  let converted = 0;
  let skippedSmall = 0;
  let keptOriginal = 0;
  let beforeBytes = 0;
  let afterBytes = 0;

  for (const entry of entries) {
    const fullPath = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      const sub = await optimizeFolder(fullPath);
      converted += sub.converted;
      skippedSmall += sub.skippedSmall;
      keptOriginal += sub.keptOriginal;
      beforeBytes += sub.beforeBytes;
      afterBytes += sub.afterBytes;
      continue;
    }

    if (!RASTER_EXT.test(entry.name)) continue;

    const stat = await fs.stat(fullPath);
    if (stat.size < MIN_BYTES_TO_CONVERT) {
      skippedSmall++;
      continue;
    }

    const parsed = path.parse(fullPath);
    const isPng = parsed.ext.toLowerCase() === ".png";
    let targetPath = path.join(parsed.dir, `${parsed.name}.webp`);

    let counter = 1;
    while (true) {
      try {
        await fs.access(targetPath);
        targetPath = path.join(parsed.dir, `${parsed.name}-${counter}.webp`);
        counter++;
      } catch {
        break;
      }
    }

    try {
      const pipeline = sharp(fullPath, { failOn: "none" }).rotate();
      if (isPng) {
        pipeline.webp({ lossless: true, effort: 6 });
      } else {
        pipeline.webp({
          quality: JPEG_WEBP_QUALITY,
          smartSubsample: true,
          effort: 6,
        });
      }

      await pipeline.toFile(targetPath);
      const newStat = await fs.stat(targetPath);

      // Only replace the original if WebP is actually smaller
      if (newStat.size >= stat.size) {
        await fs.unlink(targetPath);
        keptOriginal++;
        continue;
      }

      await fs.unlink(fullPath);
      converted++;
      beforeBytes += stat.size;
      afterBytes += newStat.size;
    } catch (err) {
      console.warn(`Skipped ${path.relative(ROOT, fullPath)}: ${err.message}`);
      await fs.unlink(targetPath).catch(() => {});
    }
  }

  return { converted, skippedSmall, keptOriginal, beforeBytes, afterBytes };
}

async function main() {
  const result = await optimizeFolder(IMAGES_DIR);
  const beforeMB = (result.beforeBytes / (1024 * 1024)).toFixed(2);
  const afterMB = (result.afterBytes / (1024 * 1024)).toFixed(2);
  const savedPct =
    result.beforeBytes > 0
      ? (((result.beforeBytes - result.afterBytes) / result.beforeBytes) * 100).toFixed(1)
      : "0.0";

  console.log(
    `Converted ${result.converted} large images (original dimensions preserved): ${beforeMB} MB -> ${afterMB} MB (${savedPct}% smaller)`
  );
  console.log(
    `Untouched: ${result.skippedSmall} small files (< 400 KB), ${result.keptOriginal} files where original was smaller`
  );
}

main().catch((err) => {
  console.error("Failed to optimize images:", err);
  process.exit(1);
});
