import { expect, test } from "@playwright/test";

for (const width of [1280, 390, 320]) {
  test(`paired amounts retain both drafts and balance actions at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/#AmountInput/paired-amounts");
    const example = page.getByRole("region", { name: "Paired amounts" });
    const from = example.getByRole("textbox", { name: "From" });
    const to = example.getByRole("textbox", { name: "To" });
    const reverse = example.getByRole("button", { name: "Reverse amounts" });
    const maximum = example.getByRole("button", {
      name: "Use maximum ETH balance",
    });
    await expect(from).toHaveValue("1.25");
    await expect(to).toHaveValue("2,500");
    await expect(maximum).toHaveCSS("min-height", "44px");
    await expect(reverse).toHaveCSS("width", width === 1280 ? "40px" : "44px");
    await maximum.focus();
    await expect(example.getByRole("tooltip")).toHaveText("Private balance");
    await maximum.press("Escape");
    await expect(example.getByRole("tooltip")).toHaveCount(0);
    await maximum.press("Enter");
    await expect(from).toHaveValue("12.345678");
    await to.fill("12.75");
    await reverse.press("Space");
    await expect(to).toHaveValue("12.345678");
    await expect(from).toHaveValue("12.75");
    await expect(
      example.getByRole("button", { name: "Use maximum USDC balance" }),
    ).toBeVisible();
    await expect(maximum).toHaveCount(0);
    await example.getByRole("button", { name: "USDC", exact: true }).click();
    const dialog = page.getByRole("dialog", { name: "Select asset" });
    await expect(
      dialog.getByRole("button", { name: "ETH", exact: true }),
    ).toBeDisabled();
    await dialog.getByRole("button", { name: "BTC", exact: true }).click();
    await expect(from).toHaveValue("0.025");
    await expect(to).toHaveValue("12.345678");
    expect(
      await example.evaluate((el) => el.scrollWidth <= el.clientWidth),
    ).toBe(true);
  });
}
