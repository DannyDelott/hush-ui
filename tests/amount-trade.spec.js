import { expect, test } from "@playwright/test";

test("percentage shortcuts follow the active amount and preserve independent inputs", async ({
  page,
}) => {
  await page.goto("/#AmountInput/amount-with-total");
  const demo = page.getByRole("region", { name: "Amount with total" });
  const amount = demo.getByRole("textbox", { name: "You are buying" });
  const total = demo.getByRole("textbox", { name: "You pay" });
  await expect(amount).toHaveValue("2.5");
  await expect(total).toHaveValue("1,250");
  await total.focus();
  await expect(total).toHaveValue("1250");
  await total.press("Tab");
  const quarter = demo.getByRole("button", { name: "25%" });
  await expect(quarter).toBeFocused();
  await demo.getByRole("button", { name: "50%" }).click();
  await expect(total).toHaveValue("2,500");
  await demo.getByRole("radio", { name: "Sell" }).check();
  const selling = demo.getByRole("textbox", { name: "You are selling" });
  await selling.focus();
  await selling.press("Tab");
  await expect(quarter).toBeFocused();
  await quarter.press("Enter");
  await expect(selling).toHaveValue("2.5");
  await demo.getByRole("button", { name: "Max" }).click();
  await expect(selling).toHaveValue("10");
  await expect(demo.getByRole("textbox", { name: "You receive" })).toHaveValue(
    "2,500",
  );
});

test("the centered amount shares its text size with the symbol and respects precision", async ({
  page,
}) => {
  await page.goto("/#AmountInput/centered-amount");
  const demo = page.getByRole("region", { name: "Centered amount" });
  const amount = demo.getByRole("textbox", { name: "You are selling" });
  await expect(amount).toHaveAccessibleDescription("10 ETH available");
  await expect(amount).toHaveCSS("font-size", "32px");
  await amount.fill("123456789012345.123456");
  await expect(amount).toHaveValue("123456789012345.123456");
  await amount.press("7");
  await expect(amount).toHaveValue("123456789012345.123456");
  const size = await amount.evaluate((el) => getComputedStyle(el).fontSize);
  expect(parseFloat(size)).toBeLessThan(32);
  await expect(demo.getByText("ETH", { exact: true })).toHaveCSS(
    "font-size",
    size,
  );
  for (const [width, px] of [
    [390, 18],
    [340, 16],
  ]) {
    await page.setViewportSize({ width, height: 820 });
    await expect(amount).toHaveCSS("font-size", px + "px");
    await expect(amount).toHaveCSS("min-height", "44px");
    const widths = await demo
      .getByRole("button", { name: /^(25%|50%|75%|Max)$/ })
      .evaluateAll((nodes) =>
        nodes.map((n) => n.getBoundingClientRect().width),
      );
    expect(widths).toHaveLength(4);
    expect(Math.max(...widths) - Math.min(...widths)).toBeLessThan(1);
  }
});

for (const reducedMotion of ["no-preference", "reduce"]) {
  test(
    "side changes respect " + reducedMotion + " for presets and labels",
    async ({ page }) => {
      await page.emulateMedia({ reducedMotion });
      await page.goto("/#AmountInput/amount-with-total");
      const demo = page.getByRole("region", { name: "Amount with total" });
      await demo.getByRole("radio", { name: "Sell" }).check();
      const heading = demo.getByText("You are selling", { exact: true });
      await expect(heading).toBeVisible();
      const motion = await demo.evaluate((node) =>
        node
          .getAnimations({ subtree: true })
          .map((a) => [
            a instanceof CSSTransition
              ? a.transitionProperty
              : a.effect.target.tagName,
            a.effect.getTiming().duration,
          ]),
      );
      if (reducedMotion === "reduce") {
        expect(motion).toEqual([]);
      } else {
        expect(motion).toContainEqual(["grid-template-rows", 400]);
        expect(motion).toContainEqual(["opacity", 400]);
        expect(motion).toContainEqual(["LABEL", 600]);
      }
      await expect(demo.getByRole("button", { name: "50%" })).toHaveCount(1);
      await demo.getByRole("button", { name: "50%" }).click();
      await expect(
        demo.getByRole("textbox", { name: "You are selling" }),
      ).toHaveValue("5");
    },
  );
}
