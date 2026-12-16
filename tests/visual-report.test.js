import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import {
  mkdtempSync,
  mkdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { PNG } from "pngjs";

test("visual reports detect a single channel, size changes and missing cases", (t) => {
  const cwd = mkdtempSync(join(tmpdir(), "visual-report-"));
  t.after(() => rmSync(cwd, { force: true, recursive: true }));
  const base = join(cwd, "tests/visual-baseline/desktop-dark");
  const head = join(cwd, "tests/visual-current/desktop-dark");
  for (const dir of [base, head]) mkdirSync(dir, { recursive: true });
  const run = () =>
    spawnSync(process.execPath, [resolve("scripts/visual-report.mjs")], {
      cwd,
    });
  const summary = () =>
    JSON.parse(readFileSync(join(cwd, "visual-report/summary.json")));
  const write = (dir, name, width = 1, alpha = 255) => {
    const png = new PNG({ width, height: 1 });
    png.data.fill(Buffer.from([24, 54, 99, 255]));
    png.data[3] = alpha;
    writeFileSync(join(dir, name + ".png"), PNG.sync.write(png));
  };
  assert.equal(run().status, 2);
  write(base, "Button", 2);
  write(head, "Button", 2);
  assert.equal(run().status, 0);
  assert.deepEqual(summary(), []);
  write(head, "Button", 2, 254);
  write(base, "Card");
  write(head, "Card", 2);
  write(base, "Old");
  write(head, "New");
  assert.equal(run().status, 1);
  assert.deepEqual(
    summary().map((row) => row.diff),
    [1, 1, "added", "removed"],
  );
  const sheet = PNG.sync.read(readFileSync(join(cwd, "visual-report/1.png")));
  const end = sheet.data.length;
  assert.deepEqual(
    [...sheet.data.subarray(end - 8)],
    [163, 44, 123, 255, 24, 54, 99, 255],
  );
  assert.deepEqual(
    [...sheet.data.subarray(56, 64)],
    [24, 54, 99, 254, 24, 54, 99, 255],
  );
  for (const { image } of summary().slice(1)) {
    const panel = PNG.sync.read(
      readFileSync(join(cwd, "visual-report", image)),
    );
    assert.deepEqual([...panel.data.subarray(-4)], [163, 44, 123, 255]);
  }
  writeFileSync(join(head, "Card.png"), "invalid");
  assert.equal(run().status, 2);
});
