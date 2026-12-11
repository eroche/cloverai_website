import { cp, mkdir, rm } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, "..");
const distDir = path.join(projectRoot, "dist");

const pathsToCopy = [
  "index.html",
  "homepage-draft.html",
  "contact",
  "technology",
  "assets",
];

await rm(distDir, { force: true, recursive: true });
await mkdir(distDir, { recursive: true });

for (const relativePath of pathsToCopy) {
  const sourcePath = path.join(projectRoot, relativePath);
  const targetPath = path.join(distDir, relativePath);
  await cp(sourcePath, targetPath, { recursive: true });
}

process.stdout.write(`Static site built into ${distDir}\n`);
