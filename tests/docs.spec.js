import { test, expect } from "@playwright/test";

test("search opens a live example with code and a reset action", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/");
  const search = page.getByRole("searchbox");
  await expect(search).toBeVisible();
  await page.keyboard.press("Control+k");
  await expect(search).toBeFocused();
  await search.fill("amount");
  await search.press("Enter");
  await expect(page).toHaveURL(/#AmountInput$/);
  const input = page.getByLabel("Amount", { exact: true });
  await input.fill("15.20");
  await expect(input).toHaveValue("15.20");
  await page.getByRole("button", { name: "Reset example" }).click();
  await expect(input).toHaveValue("1.25");
  await page.getByRole("button", { name: "Code", exact: true }).click();
  await page.getByRole("button", { name: "Copy", exact: true }).click();
  await expect(page.locator("pre")).toHaveText(
    await page.evaluate(() => navigator.clipboard.readText()),
  );
  await page.goBack();
  await expect(page.locator("h1")).toHaveText("Components");
});

test("mobile navigation links to each example in both modes", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 780 });
  await page.goto("/");
  await expect(page.locator(".grid a")).toHaveCount(12);
  const links = await page
    .locator(".grid a")
    .evaluateAll((nodes) => nodes.map((n) => n.hash));
  for (const mode of ["dark", "light"]) {
    for (const hash of links) {
      await page.getByRole("button", { name: "Toggle navigation" }).click();
      await page.locator('nav a[href="' + hash + '"]').click();
      await expect(page.locator(".stage")).toBeVisible();
      await expect(page.locator("tbody tr").first()).toBeVisible();
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBe(360);
    }
    await page
      .getByRole("button", {
        name: mode === "dark" ? "Use light theme" : "Use dark theme",
        exact: true,
      })
      .first()
      .click();
  }
});
