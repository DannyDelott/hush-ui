import { expect, test } from "@playwright/test";

test("a wide table scrolls by keyboard without widening the page", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 780 });
  await page.goto("/#Table/horizontal-scroll");
  const region = page.getByRole("region", { name: "Transfer history" });
  await expect(
    region.getByRole("table", { name: "Transfer history" }),
  ).toBeVisible();
  await expect(region.getByRole("columnheader")).toHaveCount(6);
  await region.focus();
  await page.keyboard.press("ArrowRight");
  await expect
    .poll(() => region.evaluate((node) => node.scrollLeft))
    .toBeGreaterThan(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    360,
  );
});

test("empty rows and optional columns keep the table structure", async ({
  page,
}) => {
  await page.goto("/#Table");
  const filter = page.getByRole("searchbox", { name: "Filter assets" });
  await filter.fill("xyz");
  await expect(
    page.getByRole("table", { name: "Filtered assets" }).getByRole("status"),
  ).toHaveText("No matching assets");
  await filter.fill("sol");
  await expect(
    page
      .getByRole("table", { name: "Filtered assets" })
      .getByRole("cell", { name: "Solana" }),
  ).toBeVisible();
  const requests = page.getByRole("table", { name: "Requests" });
  await page.getByRole("checkbox", { name: "Show date" }).uncheck();
  await expect(requests.getByRole("columnheader")).toHaveText([
    "Request",
    "Status",
  ]);
  await expect(requests.getByRole("cell")).toHaveText(["Pending", "Complete"]);
});

test("a sort change moves aria-sort and orders rows by the chosen column", async ({
  page,
}) => {
  await page.goto("/#SortHeader/multiple-columns");
  const table = page.getByRole("table", { name: "Asset directory" });
  const symbol = table.getByRole("columnheader", { name: "Symbol" });
  await expect(
    table.getByRole("columnheader", { name: "Name" }),
  ).toHaveAttribute("aria-sort", "ascending");
  await symbol.getByRole("button").press("Enter");
  await expect(table.locator("[aria-sort]")).toHaveCount(1);
  await expect(symbol).toHaveAttribute("aria-sort", "ascending");
  await expect(table.getByRole("cell")).toHaveText(["ADA", "BTC", "ETH"]);
  await symbol.getByRole("button").press("Space");
  await expect(symbol).toHaveAttribute("aria-sort", "descending");
  await expect(table.getByRole("cell")).toHaveText(["ETH", "BTC", "ADA"]);
  const reference = page.getByRole("button", { name: "Reference" });
  await expect(reference).toBeDisabled();
  await page.getByRole("checkbox", { name: "Lock order" }).uncheck();
  await expect(reference).toBeEnabled();
});

test("pagination respects both bounds and a one-page result", async ({
  page,
}) => {
  await page.goto("/#Pagination");
  const basic = page.getByRole("region", { name: "Basic example" });
  const button = (name) => basic.getByRole("button", { name });
  await button("Last page").click();
  await expect(basic.getByRole("status")).toContainText("Page 8 of 8");
  await expect(button("Next page")).toBeDisabled();
  await button("First page").click();
  await expect(button("Previous page")).toBeDisabled();
  await button("Next page").click();
  await expect(basic.getByRole("status")).toContainText("Page 2 of 8");
  const size = page.getByRole("region", { name: "Rows per page" });
  await size.getByRole("combobox").selectOption("50");
  await expect(size.getByRole("navigation")).toHaveCount(0);
  await expect(size.getByRole("status")).toHaveText("1–42 of 42 rows");
});

test("cursor navigation restores the prior batch without assuming a total", async ({
  page,
}) => {
  await page.goto("/#Pagination/cursor-navigation");
  const cursor = page.getByRole("region", { name: "Cursor navigation" });
  await expect(cursor.getByRole("button", { name: "Last page" })).toHaveCount(
    0,
  );
  const next = cursor.getByRole("button", { name: "Next page" });
  await next.click();
  await next.click();
  await expect(cursor).toContainText("March");
  await expect(next).toBeDisabled();
  await cursor.getByRole("button", { name: "Previous page" }).click();
  await expect(cursor).toContainText("February");
  await next.click();
  await cursor.getByRole("button", { name: "First page" }).click();
  await expect(cursor).toContainText("January");
});

test("a phone shows labelled cells in pairs with an accessible sort control", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 780 });
  await page.goto("/#Table/mobile-grid");
  const table = page.getByRole("table", { name: "Monthly totals" });
  const first = table.locator("tbody tr").first();
  const cells = first.locator("th,td");
  const positions = await cells.evaluateAll((nodes) =>
    nodes.map((node) => node.getBoundingClientRect()),
  );
  expect(positions[0].y).toBe(positions[1].y);
  expect(positions[2].y).toBeGreaterThan(positions[0].y);
  expect(
    await cells
      .nth(2)
      .evaluate((node) => getComputedStyle(node, "::before").content),
  ).toContain("Received");
  await table.getByRole("button", { name: "Account" }).click();
  await expect(first).toContainText("Savings");
  await page.setViewportSize({ width: 1280, height: 780 });
  await expect(first).toHaveCSS("display", "table-row");
});

test("an action in a table targets its own row and returns focus", async ({
  page,
}) => {
  await page.goto("/#Table/row-actions");
  const table = page.getByRole("table", { name: "Account preferences" });
  const button = table.getByRole("button", { name: "Manage Savings" });
  await button.press("ArrowDown");
  await page.getByRole("menuitem", { name: "Set as primary" }).click();
  await expect(button).toBeFocused();
  await expect(table.getByRole("rowheader", { name: /Savings/ })).toContainText(
    "Primary",
  );
  await expect(
    table.getByRole("rowheader", { name: /Daily/ }),
  ).not.toContainText("Primary");
});

for (const reducedMotion of ["no-preference", "reduce"]) {
  test(
    "new trades highlight only the inserted row with " + reducedMotion,
    async ({ page }) => {
      await page.emulateMedia({ reducedMotion });
      await page.goto("/#Table/new-rows");
      const sample = page.getByRole("region", { name: "New rows" });
      const rows = sample.locator("tbody tr");
      await expect(rows).toHaveCount(1);
      const timing = (row) =>
        row
          .locator("td")
          .first()
          .evaluate((el) => {
            const style = getComputedStyle(el, "::after");
            return [style.animationDuration, style.animationTimingFunction];
          });
      expect((await timing(rows.first()))[0]).toBe("0s");
      await sample.getByRole("button", { name: "Add trade" }).click();
      await expect(rows.first()).toContainText("#22");
      expect(await timing(rows.first())).toEqual(
        reducedMotion === "reduce"
          ? ["0.15s", "steps(1)"]
          : ["0.6s", "cubic-bezier(0.22, 1, 0.36, 1)"],
      );
      expect((await timing(rows.last()))[0]).toBe("0s");
      await expect
        .poll(() =>
          rows
            .first()
            .evaluate((el) => el.getAnimations({ subtree: true }).length),
        )
        .toBe(0);
    },
  );
}

test("market pairs keep compact headers and reflow metrics on phones", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/#Table/market-pairs");
  const market = page.getByRole("table", { name: "Liquidity pools" });
  const sort = market.getByRole("button", { name: "TVL" });
  const row = market.locator("tbody tr").first();
  await expect(sort).toHaveCSS("height", "44px");
  await expect(sort).toHaveCSS("font-size", "12px");
  await expect(sort).toHaveCSS("line-height", "18px");
  await expect(sort.locator("svg")).toHaveCSS("width", "14px");
  await expect(row.locator("td").first()).toHaveCSS("padding-block", "12px");
  await expect(row.locator("td > div").first()).toHaveCSS("height", "44px");
  await sort.click();
  await expect(row).toContainText("SOL / USDCx");
  await page.setViewportSize({ width: 390, height: 844 });
  const boxes = await row
    .locator("td")
    .evaluateAll((cells) => cells.map((cell) => cell.getBoundingClientRect()));
  expect(boxes[0].width).toBeGreaterThan(3 * boxes[2].width);
  expect(boxes[0].y).toBe(boxes[2].y);
  expect(boxes[1].y).toBe(boxes[3].y);
  expect(boxes[1].height).toBeGreaterThanOrEqual(42);
  const label = await row
    .locator("td")
    .nth(1)
    .evaluate((el) => {
      const style = getComputedStyle(el, "::before");
      return { content: style.content, lineHeight: style.lineHeight };
    });
  expect(label.content).toContain("TVL");
  expect(label.lineHeight).toBe("18px");
  expect(boxes[4].y).toBe(boxes[5].y);
  await expect(market.getByRole("button", { name: "0.30%" })).toHaveCSS(
    "line-height",
    "18px",
  );
});
