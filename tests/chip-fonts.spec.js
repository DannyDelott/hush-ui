import { expect, test } from "@playwright/test";

for (const width of [1280, 390]) {
  test(
    "chip sizes, gaps and focus follow the theme at " + width,
    async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/#Chip");
      const desktop = width >= 800;
      const filters = page.getByRole("group", { name: "Filter by chain" });
      const all = filters.getByRole("button", { name: "All", exact: true });
      await expect(all).toHaveCSS("height", desktop ? "36px" : "44px");
      if (!desktop) await expect(all).toHaveCSS("min-width", "44px");
      await all.press("Tab");
      const next = filters.getByRole("button", { name: "Ethereum" });
      await expect(next).toBeFocused();
      await expect(next).toHaveCSS("outline", "2px solid rgb(255, 255, 255)");
      await expect(next).toHaveCSS("outline-offset", "3px");
      const icon = page
        .getByRole("group", { name: "Token shortcuts" })
        .locator("img")
        .first();
      await expect(icon).toHaveCSS("width", desktop ? "18px" : "20px");
      for (const [name, gap] of [
        ["Fee tier", 0.5],
        ["Withdrawal percentage", 0.375],
      ]) {
        const row = page.getByRole("group", { name }).locator("div").first();
        await expect(row).toHaveCSS(
          "gap",
          (gap * (desktop ? 14.4 : 16)).toFixed(1).replace(/\.0$/, "") + "px",
        );
        expect(
          (await row.getByRole("button").first().boundingBox()).height,
        ).toBeCloseTo(desktop ? 39.6 : 44, 1);
      }
    },
  );
}

test("the theme inherits application fonts and accepts overrides", async ({
  page,
}) => {
  await page.goto("/#DataText");
  const value = page.getByText("1.23456789 BTC", { exact: true });
  const text = page.locator("main h1").first();
  await expect(text).toHaveCSS("font-family", /Innovator Grotesk/);
  await expect(value).toHaveCSS("font-family", /ABC Diatype Mono/);
  await page.addStyleTag({
    content: ":root{--font-innovator:Arial;--font-diatype-mono:Courier}",
  });
  await expect(text).toHaveCSS("font-family", "Arial");
  await expect(value).toHaveCSS("font-family", "Courier");
  await page.addStyleTag({
    content: ".sh-theme.docs{--sh-font:serif;--sh-mono:monospace}",
  });
  await expect(text).toHaveCSS("font-family", "serif");
  await expect(value).toHaveCSS("font-family", "monospace");
});

test("time examples show the same units as market details and retries", async ({
  page,
}) => {
  await page.clock.install();
  await page.goto("/#TimeAgo");
  await expect(
    page.getByRole("region", { name: "Basic example" }).locator("time"),
  ).toHaveText("1m ago");
  await page.goto("/#Countdown");
  const timer = page
    .getByRole("region", { name: "Basic example" })
    .getByRole("timer");
  await expect(timer).toHaveText("60 seconds");
  await page.clock.fastForward(59000);
  await expect(timer).toHaveText("1 second");
});

test("installation explains licensing and loads the docs typeface", async ({
  page,
}) => {
  await page.goto("/#install");
  await expect(page.getByRole("note", { name: "Font setup" })).toContainText(
    "Innovator Grotesk VF",
  );
  const title = page.locator("main h1").first();
  await expect(title).toHaveCSS("font-family", /Innovator Grotesk/);
  expect(
    await title.evaluate(async (node) => {
      const faces = await document.fonts.load(
        getComputedStyle(node).font,
        node.textContent,
      );
      return faces.some(
        (face) =>
          face.family.includes("Innovator Grotesk") && face.status === "loaded",
      );
    }),
  ).toBe(true);
});
