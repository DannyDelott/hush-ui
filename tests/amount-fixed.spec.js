import { expect, test } from "@playwright/test";

test("fixed token keeps the balance action separate from amount edits", async ({
  page,
}) => {
  await page.goto("/#AmountInput/fixed-asset");
  const example = page.getByRole("region", { name: "Fixed asset" });
  const input = example.getByRole("textbox", { name: "USDC amount" });
  const maximum = example.getByRole("button", {
    name: "Use maximum USDC balance",
  });
  await maximum.focus();
  await expect(example.getByRole("tooltip")).toHaveText(
    "Use all available USDC",
  );
  await maximum.press("Escape");
  await expect(example.getByRole("tooltip")).toBeHidden();
  await maximum.click();
  await expect(maximum).toBeFocused();
  await expect(input).toHaveValue("1,250.05");
  await example.getByText("USDC", { exact: true }).click();
  await expect(input).toBeFocused();
  await expect(input).toHaveValue("1250.05");
  await input.fill("0.000001");
  await input.press("7");
  await expect(input).toHaveValue("0.000001");
  await input.blur();
  await input.locator("..").click({ position: { x: 5, y: 5 } });
  await expect(input).toBeFocused();
});

test("fixed amount pairs describe each field and fit long values on phones", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/#AmountInput/paired-deposits");
  const example = page.getByRole("region", { name: "Paired deposits" });
  const first = example.getByRole("textbox", { name: "ETH deposit" });
  const second = example.getByRole("textbox", { name: "USDC deposit" });
  await expect(first).toHaveAccessibleDescription("Available 2.50 ETH");
  await expect(second).toHaveAccessibleDescription("Minimum 100 USDC");
  await expect(second).toHaveAttribute("aria-invalid", "true");
  await expect(example.getByRole("alert")).toHaveText("Minimum 100 USDC");
  await second.fill("100.001");
  await expect(second).toHaveAccessibleDescription("Minimum met");
  await expect(example.getByRole("alert")).toHaveCount(0);
  await expect(first).toHaveValue("1.25");
  await expect(first).toHaveCSS("font-size", "30px");
  await first.fill("1234567890.123456");
  await expect
    .poll(() =>
      first.evaluate((el) => parseFloat(getComputedStyle(el).fontSize)),
    )
    .toBeLessThan(30);
  await first.fill("1");
  await expect(first).toHaveCSS("font-size", "30px");
  expect(await example.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(
    true,
  );
});

test("custom percentage keeps presets and validation in sync", async ({
  page,
}) => {
  await page.goto("/#NumericInput/custom-percentage");
  const region = page.getByRole("region", { name: "Custom percentage" });
  const preset = region.getByRole("button", { name: "75%" });
  const input = region.getByRole("textbox", { name: "Custom percentage" });
  await preset.click();
  await expect(input).toHaveValue("75");
  await expect(preset).toHaveAttribute("aria-pressed", "true");
  for (const value of ["75.5", "0", "101"]) {
    await input.fill(value);
    await expect(input).toHaveAccessibleDescription(
      "Enter a whole number from 1% to 100%.",
    );
    await expect(preset).toHaveAttribute("aria-pressed", "false");
  }
  await input.fill("100");
  await expect(region.getByRole("alert")).toHaveCount(0);
  await expect(region.getByRole("button", { name: "100%" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
});

test("range bounds preserve independent values and stack on phones", async ({
  page,
}) => {
  await page.goto("/#NumericInput/paired-range-bounds");
  const group = page.getByRole("group", { name: "Range relative to 100" });
  const min = group.getByRole("textbox", { name: "Min" });
  const max = group.getByRole("textbox", { name: "Max" });
  await min.fill("95.000000000001");
  await expect(group.getByText("-4.999999999999%")).toBeVisible();
  await expect(max).toHaveValue("110");
  await expect(group.getByText("+10%")).toBeVisible();
  for (const width of [1280, 360]) {
    await page.setViewportSize({ width, height: 800 });
    const [a, b] = await group
      .getByRole("textbox")
      .evaluateAll((inputs) =>
        inputs.map((input) => input.getBoundingClientRect().y),
      );
    expect(a === b).toBe(width === 1280);
    expect(await group.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(
      true,
    );
  }
});
