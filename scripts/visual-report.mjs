import {
  lstatSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  unlinkSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";
import { PNG } from "pngjs";

const output = "visual-report";
const gap = 12;
const highlight = [255, 37, 139];
const opacity = 0.6;
const maxPixels = 16_000_000;

function directory(path) {
  if (!lstatSync(path).isDirectory())
    throw new Error(`Expected a directory at ${path}`);
}

function prepareOutput() {
  mkdirSync(output, { recursive: true });
  directory(output);
  for (const entry of readdirSync(output, { withFileTypes: true })) {
    if (
      !entry.isFile() ||
      !/^(summary\.json|[1-9]\d*\.png)$/.test(entry.name)
    ) {
      throw new Error(`Unexpected file in ${output}`);
    }
    unlinkSync(join(output, entry.name));
  }
}

function screenshots(root) {
  directory(root);
  const files = new Map();
  function visit(prefix) {
    for (const entry of readdirSync(join(root, prefix), {
      withFileTypes: true,
    })) {
      const name = prefix + entry.name;
      if (entry.isDirectory()) visit(name + "/");
      else if (!entry.isFile())
        throw new Error(`Expected a regular file at ${name}`);
      else if (/\.png$/i.test(name)) files.set(name, join(root, name));
    }
  }
  visit("");
  if (!files.size) throw new Error(`No PNG images in ${root}`);
  return files;
}

function read(path) {
  if (!path) return;
  if (lstatSync(path).size > 80_000_000)
    throw new Error(`PNG too large at ${path}`);
  const bytes = readFileSync(path);
  if (
    bytes.toString("ascii", 12, 16) !== "IHDR" ||
    bytes.readUInt32BE(16) * bytes.readUInt32BE(20) > maxPixels
  ) {
    throw new Error(`Invalid or oversized PNG header at ${path}`);
  }
  return PNG.sync.read(bytes);
}

function compare(before, after, image) {
  if (
    before &&
    after &&
    before.width === after.width &&
    before.height === after.height &&
    before.data.equals(after.data)
  )
    return 0;
  const width = Math.max(before?.width ?? 0, after?.width ?? 0);
  const height = Math.max(before?.height ?? 0, after?.height ?? 0);
  if (width * height > maxPixels)
    throw new Error("Combined panel dimensions exceed 16 megapixels");
  const stride = width + gap;
  const sheet = new PNG({ width: stride * 3 - gap, height });
  sheet.data.fill(Buffer.from([28, 29, 34, 255]));
  if (before)
    PNG.bitblt(before, sheet, 0, 0, before.width, before.height, 0, 0);
  if (after)
    PNG.bitblt(after, sheet, 0, 0, after.width, after.height, stride, 0);

  if (after)
    PNG.bitblt(after, sheet, 0, 0, after.width, after.height, stride * 2, 0);

  let count = 0;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const left = Boolean(before && x < before.width && y < before.height);
      const right = Boolean(after && x < after.width && y < after.height);
      const offset = (y * sheet.width + x) * 4;
      if (
        left !== right ||
        sheet.data.readUInt32BE(offset) !==
          sheet.data.readUInt32BE(offset + stride * 4)
      ) {
        const source = right ? offset + stride * 4 : offset;
        const overlay = offset + stride * 8;
        const visible = ((1 - opacity) * sheet.data[source + 3]) / 255;
        const alpha = opacity + visible;
        for (let channel = 0; channel < 3; channel++) {
          sheet.data[overlay + channel] = Math.round(
            (highlight[channel] * opacity +
              sheet.data[source + channel] * visible) /
              alpha,
          );
        }
        sheet.data[overlay + 3] = Math.round(alpha * 255);
        count++;
      }
    }
  }
  writeFileSync(join(output, image), PNG.sync.write(sheet), { flag: "wx" });
  if (!before) return "added";
  if (!after) return "removed";
  return count;
}

function run() {
  prepareOutput();
  directory("tests");
  const baseline = screenshots("tests/visual-baseline");
  const current = screenshots("tests/visual-current");
  const names = new Set([...baseline.keys(), ...current.keys()]);
  const summary = [];
  for (const name of [...names].sort()) {
    const image = `${summary.length + 1}.png`;
    const diff = compare(
      read(baseline.get(name)),
      read(current.get(name)),
      image,
    );
    if (diff) summary.push({ name, diff, image });
  }
  writeFileSync(
    join(output, "summary.json"),
    JSON.stringify(summary, null, 2) + "\n",
    { flag: "wx" },
  );
  console.log(`${summary.length} of ${names.size} screenshots differ.`);
  return summary.length ? 1 : 0;
}

try {
  process.exitCode = run();
} catch (error) {
  console.error("Visual report failed.", JSON.stringify(error.message));
  process.exitCode = 2;
}
