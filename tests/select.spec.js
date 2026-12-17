import { expect, test } from "@playwright/test";

for (const width of [390, 1280]) {
  test("select reserves space for the arrow at " + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/#Select");
    const sample = page.getByRole("region", { name: "Basic example" });
    const select = sample.getByRole("combobox", { name: "Window" });
    const icon = sample.locator(".stage svg[aria-hidden=true]");
    await expect(select).toHaveCSS("appearance", "none");
    await expect(icon).toHaveCSS("pointer-events", "none");
    await page.evaluate(() => document.fonts.ready);
    for (const dir of ["ltr", "rtl"]) {
      await sample.evaluate((element, dir) => (element.dir = dir), dir);
      const field = await select.boundingBox();
      const arrow = await icon.boundingBox();
      const inset =
        dir === "rtl"
          ? arrow.x - field.x
          : field.x + field.width - arrow.x - arrow.width;
      expect(inset).toBeCloseTo(width === 390 ? 17 : 15.4, 1);
      expect(arrow.y + arrow.height / 2).toBeCloseTo(
        field.y + field.height / 2,
        1,
      );
      const reserved = await select.evaluate((node) =>
        parseFloat(getComputedStyle(node).paddingInlineEnd),
      );
      expect(reserved + 1 - inset - arrow.width).toBeCloseTo(8, 1);
    }
    await select.focus();
    await select.press("c");
    await expect(select).toHaveValue("season");
    await page.emulateMedia({ forcedColors: "active" });
    await expect(icon).toBeHidden();
    await expect(select).toHaveCSS("appearance", "auto");
  });
}
