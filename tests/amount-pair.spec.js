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

test("amount field clicks respect child controls and restore the picker trigger", async ({
  page,
}) => {
  await page.goto("/#AmountInput");
  const example = page.getByRole("region", { name: "Basic example" });
  const input = example.getByRole("textbox", { name: "Amount" });
  const row = example.locator(".sh-amount");
  await row.click({ position: { x: 14, y: 14 } });
  await expect(input).toBeFocused();
  const trigger = example.getByRole("button", { name: "ETH", exact: true });
  await trigger.click();
  const search = page.getByRole("searchbox", { name: "Search tokens" });
  await expect(search).toBeFocused();
  await page.emulateMedia({ reducedMotion: "no-preference" });
  const result = page
    .getByRole("dialog")
    .getByRole("button", { name: /Bitcoin/ });
  const balance = result.getByText("0.75");
  await result.hover();
  await expect(result).toHaveCSS("transition-property", "none");
  await expect(balance).toHaveCSS("color", "rgb(255, 255, 255)");
  await search.hover();
  await expect(result).toHaveCSS("transition-duration", "0.4s");
  await expect(balance).toHaveCSS("transition-duration", "0.4s");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(balance).toHaveCSS("transition-duration", "0s");
  await search.press("Escape");
  await expect(trigger).toBeFocused();
  await row.evaluate((element) => {
    const slot = document.createElement("span");
    slot.setAttribute("role", "combobox");
    slot.tabIndex = 0;
    slot.textContent = "Custom control";
    element.append(slot);
  });
  const combo = row.getByRole("combobox");
  await combo.click();
  await expect(combo).toBeFocused();
});
