import { expect, test } from "@playwright/test";

for (const width of [390, 1280]) {
  test("swap and pool controls at " + width + "px", async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/#Button");
    const action = page.getByRole("button", {
      name: "Connect Wallet",
      exact: true,
    });
    await expect(action).toHaveCSS("height", "48px");
    await expect(action).toHaveCSS("font-size", "15px");
    await expect(action).toHaveCSS("padding", "13px 18px");
    await action.click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.keyboard.press("Escape");

    await page.goto("/#IconButton");
    const reverse = page.getByRole("button", {
      name: "Reverse swap direction",
    });
    const size = width < 800 ? "44px" : "40px";
    await expect(reverse).toHaveCSS("width", size);
    await expect(reverse).toHaveCSS("height", size);
    await reverse.hover();
    await expect(reverse).toHaveCSS("background-color", "rgb(29, 27, 27)");
    const hoverBorder = await reverse.evaluate((button) => {
      const context = document.createElement("canvas").getContext("2d");
      context.fillStyle = getComputedStyle(button).borderTopColor;
      context.fillRect(0, 0, 1, 1);
      return Array.from(context.getImageData(0, 0, 1, 1).data);
    });
    expect(hoverBorder).toEqual([255, 255, 255, 61]);
    await page.mouse.down();
    await expect(reverse).toHaveCSS(
      "transform",
      "matrix(0.96, 0, 0, 0.96, 0, 0)",
    );
    await page.mouse.up();

    await page.goto("/#SearchInput/pool-search");
    const search = page.getByRole("region", { name: "Pool search" });
    const input = search.getByRole("searchbox");
    await expect(input).toHaveCSS("font-size", "14px");
    await expect(input).toHaveCSS("line-height", "20px");
    const field = search.locator(".sh-search");
    await expect(field).toHaveCSS("height", "44px");
    await expect(field).toHaveCSS("border-radius", "20px");
    await expect(field.locator(":scope > svg")).toHaveCSS("width", "18px");
    await input.fill("SOL");
    await search.getByRole("button", { name: "Clear search" }).click();
    await expect(input).toHaveValue("");
  });
}
