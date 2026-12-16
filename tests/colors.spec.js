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

for (const [index, mode] of ["dark", "light"].entries()) {
  test(
    "docs use the " + mode + " palette for navigation and code",
    async ({ page }) => {
      await page.addInitScript(
        (mode) => localStorage.setItem("mode", mode),
        mode,
      );
      await page.goto("/#AmountInput");
      const rgb = (name) => {
        const hex = palette[name][index].slice(1);
        return (
          "rgb(" +
          (hex.length === 3 ? hex.replace(/./g, "$&$&") : hex)
            .match(/../g)
            .map((pair) => parseInt(pair, 16))
            .join(", ") +
          ")"
        );
      };
      const selected = page.locator(".sidebar a[aria-current]");
      await expect(selected).toHaveCSS("color", rgb("strong"));
      await expect(selected).toHaveCSS("background-color", rgb("hover"));
      await expect(page.locator(".search")).toHaveCSS(
        "background-color",
        rgb("fill"),
      );
      const basic = page.getByRole("region", { name: "Basic example" });
      await basic.getByRole("button", { name: "Code", exact: true }).click();
      await expect(basic.locator(".token.keyword").first()).toHaveCSS(
        "color",
        rgb(mode === "dark" ? "danger-text" : "error"),
      );
      await expect(basic.locator(".token.string").first()).toHaveCSS(
        "color",
        rgb("warning"),
      );
      await expect(basic.locator("pre")).not.toContainText("TokenPicker.jsx");
    },
  );
}

for (const mode of ["dark", "light"]) {
  test(
    "code distinguishes JSX syntax in " + mode + " mode",
    async ({ page }) => {
      await page.addInitScript(
        (mode) => localStorage.setItem("mode", mode),
        mode,
      );
      await page.goto("/#Tooltip/full-precision");
      const example = page.getByRole("region", { name: "Full precision" });
      await example.getByRole("button", { name: "Code", exact: true }).click();
      const colors = new Set();
      for (const token of [
        "keyword",
        "class-name",
        "attr-name",
        "function",
        "string",
        "punctuation",
      ]) {
        const element = example.locator(".token." + token).first();
        colors.add(
          await element.evaluate((node) => getComputedStyle(node).color),
        );
      }
      expect(colors.size).toBe(6);
      await page.goto("/#install");
      await expect(
        page.locator(".source").first().locator(".token.function").first(),
      ).toHaveText("npm");
      await expect(
        page.locator(".source").nth(1).locator(".token.rule").first(),
      ).toHaveText("@import");
    },
  );
}
