import { expect, test } from "@playwright/test";

async function referenceLayout(page) {
  return page.locator(".scroll tr, .variation").evaluateAll((nodes) =>
    nodes.map((node) => {
      const box = node.getBoundingClientRect();
      return [box.x + scrollX, box.y + scrollY, box.width, box.height];
    }),
  );
}

const networkDescription = "Places a small network icon over the asset icon.";

test("prop help preserves the table and example positions on hover and click", async ({
  page,
}) => {
  await page.goto("/#AssetIcon/api-reference");
  const info = page.getByRole("button", { name: "About network", exact: true });
  await info.scrollIntoViewIfNeeded();
  await page.evaluate(() => document.fonts.ready);
  const before = await referenceLayout(page);
  const tip = page.getByRole("tooltip");
  await info.hover();
  await expect(tip).toHaveText(networkDescription);
  await expect(info).toHaveAccessibleDescription(networkDescription);
  await expect(tip).toBeInViewport({ ratio: 1 });
  expect(await referenceLayout(page)).toEqual(before);
  await page.mouse.move(0, 0);
  await expect(tip).toBeHidden();
  await info.click();
  await expect(tip).toBeVisible();
  expect(await referenceLayout(page)).toEqual(before);
  await page.keyboard.press("Escape");
  await expect(tip).toBeHidden();
  await expect(info).toBeFocused();
  expect(await referenceLayout(page)).toEqual(before);
});

test("keyboard focus shows help for a compound component prop", async ({
  page,
}) => {
  await page.goto("/#Card/api-reference");
  const info = page.getByRole("button", { name: "About level", exact: true });
  await info.focus();
  const tip = page.getByRole("tooltip");
  await expect(tip).toHaveText(
    "Choose a heading level that fits the surrounding document.",
  );
  await page.keyboard.press("Escape");
  await expect(tip).toBeHidden();
  await expect(info).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(info).not.toBeFocused();
});

test.describe("narrow touch screens", () => {
  test.use({ hasTouch: true, viewport: { width: 320, height: 720 } });
  test("tap opens prop help within the viewport without moving rows", async ({
    page,
  }) => {
    await page.goto("/#AssetIcon/api-reference");
    const info = page.getByRole("button", {
      name: "About network",
      exact: true,
    });
    await info.scrollIntoViewIfNeeded();
    await page.evaluate(() => document.fonts.ready);
    const before = await referenceLayout(page);
    await info.tap();
    const tip = page.getByRole("tooltip");
    await expect(tip).toHaveText(networkDescription);
    await expect(tip).toBeInViewport({ ratio: 1 });
    expect(await referenceLayout(page)).toEqual(before);
    await info.tap();
    await expect(tip).toBeHidden();
    await info.tap();
    await expect(tip).toBeVisible();
    await page.locator(".scroll").getByText("network", { exact: true }).tap();
    await expect(tip).toBeHidden();
  });
});
