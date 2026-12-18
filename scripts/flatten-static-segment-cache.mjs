import { existsSync, readdirSync, renameSync, rmSync } from "node:fs";
import path from "node:path";

// Next.js 16 on Windows writes RSC segment-cache files into nested
// directories whose names contain dots. Static hosts request those files as
// flat, dot-joined filenames, so the nested files need to be flattened.
// On Linux (including GitHub Actions) the export is already flat and this is
// a no-op.

const outDir = path.resolve(process.cwd(), "out");

if (!existsSync(outDir)) {
  console.error("No out directory found. Run next build first.");
  process.exit(1);
}

function listFiles(root) {
  const files = [];
  for (const entry of readdirSync(root, { withFileTypes: true })) {
    const full = path.join(root, entry.name);
    if (entry.isDirectory()) {
      files.push(...listFiles(full));
    } else if (entry.isFile()) {
      files.push(full);
    }
  }
  return files;
}

let flattened = 0;

function flattenSegmentCache(directory) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;

    const full = path.join(directory, entry.name);

    if (entry.name.startsWith("__next.")) {
      for (const file of listFiles(full)) {
        const relativeParts = path.relative(full, file).split(path.sep);
        const flatName = [entry.name, ...relativeParts].join(".");
        const destination = path.join(directory, flatName);
        renameSync(file, destination);
        flattened += 1;
      }
      rmSync(full, { recursive: true, force: true });
    } else {
      flattenSegmentCache(full);
    }
  }
}

flattenSegmentCache(outDir);
console.log(
  flattened > 0
    ? `Flattened ${flattened} Windows RSC segment-cache file(s).`
    : "RSC segment-cache paths are already flat.",
);
