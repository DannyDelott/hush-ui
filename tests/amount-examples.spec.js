import { test, expect } from "@playwright/test";
for (const width of [360, 1280]) {
  test(
    "amount controls keep asset artwork and balances at " + width + "px",
    async ({ page }) => {
      await page.setViewportSize({ width, height: 840 });
      await page.goto("/#SearchInput");
      const searchSize = await page
        .getByRole("searchbox", { name: "Search markets" })
        .first()
        .evaluate((input) => getComputedStyle(input).fontSize);
      await page.goto("/#AmountInput");
      const example = (id) =>
        page.locator('section[id="AmountInput/' + id + '"] .stage');
      for (const slug of [
        "decimal-precision",
        "read-only-amount",
        "disabled-amount",
      ]) {
        const sample = example(slug);
        await expect(sample.locator("img").first()).toBeVisible();
        await expect
          .poll(() =>
            sample
              .locator("img")
              .first()
              .evaluate((img) => img.naturalWidth),
          )
          .toBeGreaterThan(0);
        expect(
          await sample.evaluate((el) => el.scrollWidth - el.clientWidth),
        ).toBe(0);
      }
      const to = example("read-only-amount");
      const amount = to.getByRole("textbox");
      await expect(amount).toHaveValue("0.0625");
      await expect(amount).not.toBeEditable();
      const asset = to.getByRole("button", { name: "BTC", exact: true });
      await expect(asset.locator("img")).toBeVisible();
      await expect(asset.locator("svg")).toBeVisible();
      await asset.press("Enter");
      const dialog = page.getByRole("dialog");
      const search = dialog.getByRole("searchbox");
      await expect(search).toHaveCSS("font-size", searchSize);
      await search.fill("Ethereum");
      await dialog.getByRole("button", { name: /ETH/ }).click();
      await expect(
        to.getByRole("button", { name: "ETH", exact: true }),
      ).toBeFocused();
      await expect(amount).toHaveValue("2.5");
      await expect(amount).not.toBeEditable();
      await expect(to).toContainText("12.345678");
      const preset = example("balance-presets");
      await preset.getByRole("button", { name: "75%" }).click();
      await expect(preset.getByRole("textbox")).toHaveValue("93.75");
      const range = example("disabled-amount");
      await expect(range.getByRole("textbox")).toBeDisabled();
      await range.getByText("Full Range").click();
      await expect(range.getByRole("textbox")).toBeEditable();
    },
  );
}
