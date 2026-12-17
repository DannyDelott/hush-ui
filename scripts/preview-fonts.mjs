import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { build, preview } from "vite";

const directory = process.argv[2];
if (!directory)
  throw new Error("Specify the directory with the licensed font files.");
const outDir = ".private/font-preview";
const css = await readFile("src/fonts.css", "utf8");
await build({ build: { outDir, emptyOutDir: true } });
await mkdir(join(outDir, "fonts"), { recursive: true });
for (const [, name] of css.matchAll(/url\("\/fonts\/([^"]+)"\)/g)) {
  await copyFile(join(directory, name), join(outDir, "fonts", name));
}
await writeFile(join(outDir, "fonts.css"), css);
const index = join(outDir, "index.html");
await writeFile(
  index,
  (await readFile(index, "utf8")).replace(
    "</head>",
    '<link rel="stylesheet" href="/fonts.css"></head>',
  ),
);
const server = await preview({
  build: { outDir },
  preview: { host: "127.0.0.1" },
});
server.printUrls();
