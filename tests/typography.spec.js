import { expect, test } from "@playwright/test";

test("heading level remains independent of visual size", async ({ page }) => {
  await page.goto("/#Heading");
  const scale = page.getByRole("region", { name: "Visual scale" });
  const headings = scale.getByRole("heading", { name: "Overview", level: 2 });
  await expect(headings).toHaveCount(3);
  await expect(headings.first()).toHaveCSS("font-weight", "500");
  for (const [width, sizes] of [
    [390, [40, 28, 20]],
    [1280, [36, 25.2, 18]],
  ]) {
    await page.setViewportSize({ width, height: 900 });
    for (const [index, size] of sizes.entries()) {
      await expect(headings.nth(index)).toHaveCSS("font-size", size + "px");
    }
  }
  await expect(
    page.getByRole("heading", { name: "Coming soon", level: 3 }),
  ).toHaveCSS("font-weight", "300");
});

test("text preserves paragraph and label semantics", async ({ page }) => {
  await page.goto("/#Text");
  const basic = page.getByRole("region", { name: "Basic example" });
  await expect(basic.getByRole("paragraph")).toContainText(
    "The signature is free and creates no transaction.",
  );
  const checkbox = page.getByRole("checkbox", {
    name: "I understand that withdrawals go to this address",
  });
  await page
    .getByText("I understand that withdrawals go to this address", {
      exact: true,
    })
    .click();
  await expect(checkbox).toBeChecked();
});

test("data text keeps precise digits and aligns numeric columns", async ({
  page,
}) => {
  await page.goto("/#DataText");
  await expect(page.getByText("1.23456789 BTC", { exact: true })).toHaveCSS(
    "font-family",
    /monospace/,
  );
  await expect(page.getByText("$184.25", { exact: true })).toHaveCSS(
    "font-variant-numeric",
    "tabular-nums",
  );
});

test("text tones follow the selected theme", async ({ page }) => {
  for (const [mode, label, muted, success] of [
    ["dark", "rgb(184, 182, 182)", "rgb(160, 158, 158)", "rgb(19, 188, 128)"],
    ["light", "rgb(91, 89, 89)", "rgb(112, 110, 110)", "rgb(11, 122, 82)"],
  ]) {
    await page.goto("/#Text");
    await page.evaluate((mode) => localStorage.setItem("mode", mode), mode);
    await page.reload();
    const basic = page.getByRole("region", { name: "Basic example" });
    await expect(basic.getByRole("paragraph")).toHaveCSS("color", label);
    await page.goto("/#DataText");
    const example = page.getByRole("region", { name: "Metric and time" });
    await expect(example.getByText("1 ALEO =")).toHaveCSS("color", muted);
    await expect(example.getByText("USDCx", { exact: true })).toHaveCSS(
      "color",
      muted,
    );
    await expect(example.getByText("+0.0021 USDCx")).toHaveCSS(
      "color",
      success,
    );
  }
});
