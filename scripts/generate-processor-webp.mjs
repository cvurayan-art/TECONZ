import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const DIR = path.resolve("public/images/home/processor");
const LAYERS = [
  "teconz-layer-bg",
  "teconz-layer-pcb",
  "teconz-layer-housing",
  "teconz-layer-die",
  "teconz-layer-glass",
];

const VARIANTS = [
  { width: 840, suffix: "-840", quality: 90 },
  { width: 1200, suffix: "-1200", quality: 90 },
  { width: 1672, suffix: "", quality: 92 },
];

async function main() {
  for (const base of LAYERS) {
    const src = path.join(DIR, `${base}.png`);
    if (!fs.existsSync(src)) {
      throw new Error(`Missing original PNG source: ${src}`);
    }
    for (const v of VARIANTS) {
      const out = path.join(DIR, `${base}${v.suffix}.webp`);
      let pipe = sharp(src);
      if (v.width !== 1672) {
        pipe = pipe.resize({ width: v.width, withoutEnlargement: true });
      }
      await pipe
        .webp({ quality: v.quality, alphaQuality: 100, effort: 6 })
        .toFile(out);
      const size = fs.statSync(out).size;
      console.log(`${path.basename(out)}: ${(size / 1024).toFixed(1)} KiB`);
    }
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
