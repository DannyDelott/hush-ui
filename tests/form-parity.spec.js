import { expect, test } from "@playwright/test";

for (const width of [390, 1280]) {
  test("address, price and filter sizes at " + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 860 });
    const region = page.getByRole("region", { name: "Basic example" });
    for (const [component, role, name, desktopSize] of [
      ["Field", "textbox", "Recipient Address", "14px"],
      ["NumericInput", "textbox", "Price", "20px"],
      ["Input", "textbox", "User address", "10.8px"],
      ["Select", "combobox", "Window", "10.8px"],
    ]) {
      await page.goto("/#" + component);
      const control = region.getByRole(role, { name });
      await expect(control).toHaveCSS(
        "font-size",
        width === 390 ? "16px" : desktopSize,
      );
      if (component === "NumericInput" || component === "Field") {
        await expect(control).toHaveCSS("font-family", /Mono/);
      } else {
        await expect(control).toHaveCSS("height", "44px");
        expect(
          (await region.locator("label").boundingBox()).height,
        ).toBeLessThanOrEqual(44);
      }
    }
  });
}

test("details keep a clear hover surface and an external focus outline", async ({
  page,
}) => {
  await page.goto("/#Disclosure");
  const summary = page
    .locator("summary")
    .filter({ hasText: "Advanced addresses" });
  await summary.focus();
  await expect(summary).toHaveCSS("outline-offset", "2px");
  const details = page
    .locator("summary")
    .filter({ hasText: "Swap Details" })
    .last();
  await details.hover();
  await expect(details).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
});
