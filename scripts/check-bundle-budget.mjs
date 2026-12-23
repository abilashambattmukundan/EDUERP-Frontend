import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { gzipSync } from "node:zlib";

const assetsDirectory = join(process.cwd(), "dist", "assets");
const assets = await readdir(assetsDirectory);
const jsAssets = assets.filter((name) => name.endsWith(".js"));

function findAsset(prefix) {
  const matches = jsAssets.filter((name) => name.startsWith(`${prefix}-`));
  if (matches.length !== 1) {
    throw new Error(`Expected exactly one ${prefix} JavaScript asset; found ${matches.length}.`);
  }
  return matches[0];
}

async function measure(name) {
  const contents = await readFile(join(assetsDirectory, name));
  return {
    name,
    rawBytes: contents.byteLength,
    gzipBytes: gzipSync(contents, { level: 9 }).byteLength,
  };
}

const budgets = [
  { label: "Initial application entry", prefix: "index", maxGzipKiB: 96 },
  { label: "Module route entry", prefix: "ModulePage", maxGzipKiB: 12 },
  { label: "Record create form", prefix: "RecordCreateForm", maxGzipKiB: 45 },
];

const measurements = [];
for (const budget of budgets) {
  const asset = findAsset(budget.prefix);
  const result = await measure(asset);
  measurements.push({ ...result, label: budget.label, maxGzipBytes: budget.maxGzipKiB * 1024 });
}

const workbenchAssets = jsAssets.filter((name) => name.includes("Workbench-"));
if (workbenchAssets.length === 0) {
  throw new Error("No specialist workbench chunks were emitted.");
}
for (const asset of workbenchAssets) {
  const result = await measure(asset);
  measurements.push({ ...result, label: "Specialist workbench", maxGzipBytes: 9 * 1024 });
}

let failed = false;
for (const result of measurements) {
  const passed = result.gzipBytes <= result.maxGzipBytes;
  const actualKiB = (result.gzipBytes / 1024).toFixed(2);
  const budgetKiB = (result.maxGzipBytes / 1024).toFixed(2);
  console.log(`${passed ? "PASS" : "FAIL"} ${result.label}: ${result.name} — ${actualKiB} KiB gzip (budget ${budgetKiB} KiB)`);
  if (!passed) failed = true;
}

if (failed) {
  process.exitCode = 1;
} else {
  console.log("All production JavaScript bundle budgets passed.");
}
