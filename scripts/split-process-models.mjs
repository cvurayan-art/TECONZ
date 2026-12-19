import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const SRC = path.resolve("public/teconz-process/models.js");
const OUT_DIR = path.resolve("public/teconz-process/models");

fs.mkdirSync(OUT_DIR, { recursive: true });

const code = fs.readFileSync(SRC, "utf8");
const ctx = {};
vm.runInNewContext(`${code}\nthis.__geometry = geometry;`, ctx);

const geometry = ctx.__geometry;
if (!Array.isArray(geometry) || geometry.length !== 4) {
  throw new Error(`Expected 4 process step geometries, got ${geometry?.length}`);
}

geometry.forEach((stepData, index) => {
  const outPath = path.join(OUT_DIR, `step-${index}.json`);
  fs.writeFileSync(outPath, JSON.stringify(stepData));
  const sizeKiB = (fs.statSync(outPath).size / 1024).toFixed(1);
  console.log(`step-${index}.json: ${sizeKiB} KiB`);
});
