import { test, expect } from "@playwright/test";

for (const mode of ["dark", "light"]) {
  test(
    mode + " supports keyboard selection and decimal text",
    async ({ page }) => {
      await page.goto("/gallery.html");
      const scope = page.getByRole("region", { name: mode });
      await scope.getByRole("radio", { name: "Units", exact: true }).focus();
      await page.keyboard.press("ArrowRight");
      await expect(
        scope.getByRole("radio", { name: "Base units" }),
      ).toBeChecked();
      const input = scope.getByLabel("Quantity");
      await expect(input).toHaveAccessibleDescription(
        "125000000 base units available",
      );
      await input.fill("0.0000000000000000010");
      await expect(input).toHaveValue("0.0000000000000000010");
      await scope.getByRole("button", { name: "Clear amount" }).click();
      await expect(input).toHaveValue("");
      await expect(
        scope.getByRole("button", { name: "Clear amount" }),
      ).toBeDisabled();
    },
  );
}
test("small screens preserve touch targets and fit the viewport", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 760 });
  await page.goto("/gallery.html");
  await expect(page.getByLabel("Reset search").first()).toBeVisible();
  for (const button of await page.getByRole("button").all())
    expect((await button.boundingBox()).height).toBeGreaterThanOrEqual(44);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    320,
  );
});
