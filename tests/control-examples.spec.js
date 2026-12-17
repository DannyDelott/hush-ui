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

test("the XL size owns the same padding and press motion at either width", async ({
  page,
}) => {
  await page.goto("/#Button");
  const regular = page.getByRole("button", {
    name: "Extra large",
    exact: true,
  });
  const wide = page.getByRole("button", {
    name: "Connect Wallet",
    exact: true,
  });
  for (const button of [regular, wide]) {
    await expect(button).toHaveCSS("padding", "13px 18px");
    await expect(button).toHaveCSS("font-size", "15px");
    await expect(button).toHaveCSS("height", "48px");
    await button.hover();
    await page.mouse.down();
    await expect(button).toHaveCSS(
      "transform",
      "matrix(0.99, 0, 0, 0.99, 0, 0)",
    );
    await page.mouse.move(0, 0);
    await page.mouse.up();
  }
  expect((await regular.boundingBox()).width).toBeLessThan(
    (await wide.boundingBox()).width,
  );
  for (const width of [390, 1280]) {
    await page.setViewportSize({ width, height: 850 });
    const parent = await wide.locator("..").boundingBox();
    expect((await wide.boundingBox()).width).toBe(parent.width);
  }
  await page.goto("/#IconButton");
  const icon = page.getByRole("button", { name: "Add (xl)" });
  await expect(icon).toHaveCSS("width", "48px");
  await expect(icon).toHaveCSS("padding", "0px");
});
