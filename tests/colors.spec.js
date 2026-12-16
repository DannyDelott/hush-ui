import { test, expect } from "@playwright/test";
import { readFileSync } from "node:fs";
const palette = JSON.parse(readFileSync("tests/colors.json", "utf8"));
test("all color utilities resolve to the approved tokens in both modes", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/#Colors");
  await expect(page.locator("main > h1")).toHaveText("Colors");
  const tiles = page.locator("main button[title]");
  await expect(tiles).toHaveCount(Object.keys(palette).length * 2);
  const actual = await tiles.evaluateAll((nodes) =>
    nodes.map((node) => {
      const token = node.title.slice(5);
      const sample = node.firstElementChild;
      const probe = document.createElement("div");
      probe.style.backgroundColor = "var(" + token + ")";
      node.append(probe);
      const matches =
        getComputedStyle(probe).backgroundColor ===
        getComputedStyle(sample).backgroundColor;
      probe.remove();
      return [
        token,
        getComputedStyle(node).getPropertyValue(token).trim(),
        matches,
      ];
    }),
  );
  expect(actual).toEqual(
    Object.entries(palette).flatMap(([name, values]) =>
      values.map((value) => ["--sh-" + name, value, true]),
    ),
  );
  await page
    .getByRole("button", { name: "Copy light --sh-canvas", exact: true })
    .click();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    "--sh-canvas",
  );
  await page.setViewportSize({ width: 320, height: 780 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    320,
  );
});
