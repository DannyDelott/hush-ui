import { expect, test } from "@playwright/test";

for (const [device, width, hasTouch] of [
  ["mobile", 390, true],
  ["desktop", 960, false],
]) {
  test.describe(device, () => {
    test.use({ viewport: { width, height: 844 }, hasTouch });
    for (const mode of ["dark", "light"]) {
      test(`${mode} controls`, async ({ page }) => {
        await page.goto(`/tests/fixture.html?mode=${mode}`);
        await expect(page.getByLabel("Amount")).toBeVisible();
        const main = page.getByRole("main");
        await expect(main).toBeInViewport({ ratio: 1 });
        expect(await main.evaluate((node) => node.scrollWidth)).toBe(width);
        await expect(main).toHaveScreenshot(`${device}-${mode}.png`, {
          threshold: 0,
          maxDiffPixels: 0,
        });
      });
    }
  });
}
