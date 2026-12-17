import { expect, test } from "@playwright/test";

test("stats pair exact values with labels and provide keyboard help", async ({
  page,
}) => {
  await page.goto("/#Stats");
  const summary = page.locator('dl[aria-label="Account summary"]');
  await expect(summary.locator("dt > span")).toHaveText([
    "Wallet Balance",
    "Position Value",
    "Position Funds",
    "Active Positions",
  ]);
  await expect(summary.locator("dd")).toHaveText([
    "$8.67",
    "$0.165426",
    "$0.00027002",
    "1",
  ]);
  const help = summary.getByRole("button", {
    name: "Wallet Balance information",
  });
  await help.focus();
  const tip = summary.getByRole("tooltip");
  await expect(tip).toHaveText("Public and private");
  await help.press("Escape");
  await expect(tip).toBeHidden();
  await expect(help).toBeFocused();
});

test("narrow stats keep values visible and distinguish zero from a pending result", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/#Stats");
  const balances = page.locator('dl[aria-label="Asset balances"]');
  await expect(balances.locator("dd")).toHaveText(["0.00012345", "0"]);
  const summary = page.locator('dl[aria-label="Transfer summary"]');
  await expect(
    summary.getByRole("status", { name: "Loading value" }),
  ).toBeVisible();
  await expect(summary.locator("dd").first()).toHaveText("14");
  const panel = page.locator('dl[aria-label="Network activity"]');
  const [first, second] = await panel
    .locator("dt")
    .evaluateAll((nodes) =>
      nodes.map((node) => node.getBoundingClientRect().top),
    );
  expect(second).toBeGreaterThan(first);
  expect(
    await page
      .locator("dl dd")
      .evaluateAll((nodes) =>
        nodes.every((node) => node.scrollWidth <= node.clientWidth),
      ),
  ).toBe(true);
});

test("asset and compact statistics preserve units and wrap within the available space", async ({
  page,
}) => {
  await page.goto("/#Stats");
  const assets = page.locator('dl[aria-label="Asset breakdown"]');
  const metrics = page.locator('dl[aria-label="Market details"]');
  await expect(assets.locator("img")).toHaveCount(2);
  await expect(assets.locator("dd").first()).toContainText("4,772.469430815");
  await expect(assets.locator("dd").last()).toContainText(
    "$135,178.21 · 34.55%",
  );
  await expect(metrics.locator("dd").first()).toContainText("USDCx per SOL");
  await expect(metrics.locator("dd").last()).toHaveText("1m ago");
  for (const width of [1280, 320]) {
    await page.setViewportSize({ width, height: 900 });
    const [a, b] = await assets
      .locator("dt")
      .evaluateAll((nodes) => nodes.map((n) => n.getBoundingClientRect().top));
    expect(b === a).toBe(width === 1280);
    for (const list of [assets, metrics])
      expect(await list.evaluate((n) => n.scrollWidth <= n.clientWidth)).toBe(
        true,
      );
  }
});

test("summary cells preserve desktop and phone spacing", async ({ page }) => {
  await page.goto("/#Stats");
  const summary = page.locator('dl[aria-label="Account summary"]');
  for (const [width, height, padding, gap] of [
    [1440, 102, "20px 24px", "8px"],
    [390, 213, "16px", "6px"],
  ]) {
    await page.setViewportSize({ width, height: 900 });
    await summary.evaluate(
      (el, w) => {
        el.style.width = w + "px";
        el.style.flexShrink = "0";
      },
      width === 390 ? 358 : 1040,
    );
    await expect(summary).toHaveCSS("height", height + "px");
    const cell = summary.locator("div").first();
    await expect(cell).toHaveCSS("padding", padding);
    await expect(cell).toHaveCSS("gap", gap);
  }
});

test("market summary adapts to phone, tablet and desktop", async ({ page }) => {
  await page.goto("/#Stats/market-summary");
  const grid = page.locator('dl[aria-label="Market summary"]');
  for (const [width, height, columns, font] of [
    [390, 147, 2, 18],
    [850, 159, 2, 20],
    [1280, 80, 4, 22],
  ]) {
    await page.setViewportSize({ width, height: 900 });
    await expect(grid).toHaveCSS("height", height + "px");
    expect(
      await grid.evaluate(
        (el) => getComputedStyle(el).gridTemplateColumns.split(" ").length,
      ),
    ).toBe(columns);
    await expect(grid.locator("dd > span").first()).toHaveCSS(
      "font-size",
      font + "px",
    );
  }
});
