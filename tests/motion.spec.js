import { test, expect } from "@playwright/test";
for (const reducedMotion of ["no-preference", "reduce"]) {
  test(
    "chart selection follows the pointer and keyboard with " + reducedMotion,
    async ({ page }) => {
      await page.emulateMedia({ reducedMotion });
      await page.goto("/#RadioGroup/chart-time-range");
      const group = page.getByRole("radiogroup", { name: "Chart time range" });
      await group.scrollIntoViewIfNeeded();
      const hour = group.getByRole("radio", { name: "1H" });
      const month = group.getByRole("radio", { name: "1M" });
      await expect(month).toBeChecked();
      const start = await month.boundingBox();
      const end = await hour.boundingBox();
      const pill = group.locator("input:checked + span > i");
      await hour.click();
      await expect(hour).toBeChecked();
      if (reducedMotion === "reduce") {
        expect(
          await group.evaluate(
            (n) => n.getAnimations({ subtree: true }).length,
          ),
        ).toBe(0);
      } else {
        const mid = await pill.evaluate((n) => {
          const animation = n.getAnimations()[0];
          animation.pause();
          animation.currentTime = 100;
          return n.getBoundingClientRect().x;
        });
        expect(mid).toBeGreaterThan(end.x);
        expect(mid).toBeLessThan(start.x);
      }
      await hour.press("ArrowRight");
      const day = group.getByRole("radio", { name: "1D" });
      await expect(day).toBeChecked();
      await page.setViewportSize({ width: 360, height: 800 });
      await expect
        .poll(async () =>
          Math.abs((await pill.boundingBox()).x - (await day.boundingBox()).x),
        )
        .toBeLessThan(0.1);
      await expect
        .poll(async () =>
          Math.abs(
            (await pill.boundingBox()).width - (await day.boundingBox()).width,
          ),
        )
        .toBeLessThan(0.1);
    },
  );
}

test("value updates preserve precision and respect reduced motion", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.clock.install();
  await page.goto("/#ValueChange");
  const basic = page.getByRole("region", { name: "Basic example" });
  const value = basic.locator("output");
  await expect(value).toHaveText("25");
  const animations = () =>
    value.evaluate((el) =>
      el
        .getAnimations({ subtree: true })
        .map((a) => a.effect.getTiming().duration),
    );
  expect(await animations()).toEqual([]);
  await basic.getByRole("button", { name: "Increase" }).click();
  await expect(value).toHaveText("26");
  expect(await animations()).toEqual([500]);
  await page.getByRole("button", { name: "Add one base unit" }).click();
  await expect(page.getByText("1.000000000000000001 ETH")).toBeVisible();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.clock.pauseAt(new Date(Date.now() + 10000));
  await basic.getByRole("button", { name: "Decrease" }).click();
  await expect(value).toHaveText("25");
  expect(await animations()).toEqual([]);
  const tint = value.locator('[aria-hidden="true"]');
  await page.clock.runFor(149);
  await expect(tint).toHaveCSS("opacity", "1");
  await page.clock.runFor(1);
  await expect(tint).toHaveCSS("opacity", "0");
});

test("controls use their measured transitions and stop them for reduced motion", async ({
  page,
}) => {
  for (const [name, selector, duration] of [
    ["Button", "button", "0.16s"],
    ["IconButton", "button", "0.15s"],
    ["Chip", ".sh-chip", "0.15s"],
    ["Input", "input", "0.15s"],
    ["AssetButton", "button", "0.15s"],
    ["AmountInput", ".sh-amount", "0.18s, 0.18s"],
    ["Skeleton", ".sh-skeleton", "2s"],
  ]) {
    await page.goto("/#" + name);
    const el = page
      .getByRole("region", { name: "Basic example" })
      .locator(".stage")
      .locator(selector)
      .first();
    const prop =
      name === "Skeleton" ? "animation-duration" : "transition-duration";
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await expect(el).toHaveCSS(prop, duration);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect(el).toHaveCSS(prop, "0s");
  }
});

test("legacy Badge keeps its motion settings", async ({ page }) => {
  await page.goto("/gallery.html");
  const badge = page
    .getByRole("region", { name: "dark" })
    .locator(".sh-badge")
    .first();
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(badge).toHaveCSS("transition-duration", "0.15s");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(badge).toHaveCSS("transition-duration", "0s");
});
