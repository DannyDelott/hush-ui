import { test, expect } from "@playwright/test";

test("rate controls preserve the units when flipped with the keyboard", async ({
  page,
}) => {
  for (const [hash, first, second, height] of [
    [
      "FormattedNumber/change-the-unit",
      "1 SOL = 80 USDC",
      "1 USDC = 0.0125 SOL",
      "20px",
    ],
    [
      "Disclosure/amount-details",
      "1 ETH = 2,000 USDC",
      "1 USDC = 0.0005 ETH",
      "44px",
    ],
  ]) {
    await page.goto("/#" + hash);
    const rate = page
      .locator(`[id="${hash}"]`)
      .getByRole("button", { name: /Invert rate/ });
    await expect(rate).toHaveCSS("height", height);
    await expect(rate).toContainText(first);
    await rate.press("Enter");
    await expect(rate).toContainText(second);
    await rate.press("Space");
    await expect(rate).toContainText(first);
  }
});

test("help text exposes the exact value on focus and dismisses on Escape", async ({
  page,
}) => {
  for (const [hash, button, text] of [
    ["Tooltip/full-precision", "≈ 1.23 BTC", "1.23456789 BTC"],
    ["Table/market-pairs", "0.05%", "Fee on each swap in this pool"],
  ]) {
    await page.goto("/#" + hash);
    const target = page
      .locator(`[id="${hash}"]`)
      .getByRole("button", { name: button, exact: true });
    await expect(target).toHaveCSS("cursor", "help");
    await target.focus();
    await expect(page.getByRole("tooltip")).toHaveText(text);
    await target.press("Escape");
    await expect(page.getByRole("tooltip")).toHaveCount(0);
  }
});
