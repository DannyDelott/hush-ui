import { test, expect } from "@playwright/test";

for (const width of [1280, 390]) {
  const phone = width === 390;
  test(
    "token selector keeps search and shortcuts above the list at " + width,
    async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/#AssetButton/with-a-picker");
      const example = page.getByRole("region", { name: "With a picker" });
      await example.getByRole("button", { name: "ETH", exact: true }).click();
      const dialog = page.getByRole("dialog", { name: "Select Token" });
      await expect(dialog).toHaveCSS("width", phone ? "390px" : "440px");
      if (phone) await expect(dialog).toHaveCSS("height", "900px");
      const title = dialog.getByRole("heading", { name: "Select Token" });
      await expect(title).toHaveCSS("font-size", "22px");
      const search = dialog.getByRole("searchbox");
      await expect(search).toBeFocused();
      const field = search.locator("..");
      await expect(field).toHaveCSS("height", "44px");
      await expect(field).toHaveCSS("border-radius", "20px");
      const shortcuts = dialog.getByRole("group", { name: "Popular assets" });
      const shortcut = shortcuts.getByRole("button", { name: "BTC" });
      await expect(shortcut).toHaveCSS("height", phone ? "44px" : "36px");
      await expect(shortcut.locator("img")).toHaveCSS(
        "width",
        phone ? "20px" : "18px",
      );
      await search.fill("Ethereum");
      await expect(shortcuts).toBeHidden();
      await expect(dialog.getByRole("button", { name: /Bitcoin/ })).toHaveCount(
        0,
      );
      await search.clear();
      await shortcut.click();
      await expect(dialog).toBeHidden();
      await expect(
        example.getByRole("button", { name: "BTC", exact: true }),
      ).toBeFocused();
    },
  );
  test(
    "slippage settings keep presets and tolerance aligned at " + width,
    async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/#Popover/slippage-settings");
      const example = page.getByRole("region", { name: "Slippage settings" });
      const trigger = example.getByRole("button", {
        name: "Slippage",
        exact: true,
      });
      await expect(trigger).toHaveCSS("width", phone ? "44px" : "36px");
      await expect(trigger).toHaveCSS("height", phone ? "44px" : "36px");
      await trigger.click();
      const preset = example.getByRole("button", { name: "0.50%" });
      await expect(preset).toHaveCSS("width", "80px");
      await expect(preset).toHaveCSS("height", "44px");
      const field = example.getByRole("textbox", {
        name: "Slippage tolerance",
      });
      await expect(field).toHaveAccessibleDescription(
        "Allowed range 0.01%–50%.",
      );
      await preset.click();
      await expect(field).toHaveValue("0.5");
      await expect(preset).toHaveAttribute("aria-pressed", "true");
      await field.fill("51");
      await expect(example.getByRole("alert")).toHaveText(
        "Enter a value from 0.01% to 50%.",
      );
      await field.fill("2");
      await expect(example.getByRole("alert")).toHaveCount(0);
      await expect(example.getByRole("status")).toHaveText("2.00%");
    },
  );
}
