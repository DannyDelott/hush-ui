import { expect, test } from "@playwright/test";

test("accordion supports independent and exclusive rows, including a receipt in a dialog", async ({
  page,
}) => {
  await page.goto("/#Accordion");
  const basic = page.getByRole("region", { name: "Basic example" });
  const rows = basic.locator("details");
  await rows.first().locator("summary").press("Enter");
  await expect(rows.first()).toHaveJSProperty("open", true);
  await rows.last().locator("summary").press("Space");
  await expect(rows.last()).toHaveJSProperty("open", true);
  await expect(rows.first()).toHaveJSProperty("open", false);
  const independent = page
    .getByRole("region", { name: "Multiple open" })
    .locator("details");
  await independent.last().locator("summary").press("Enter");
  await expect(independent.first()).toHaveJSProperty("open", true);
  await expect(independent.last()).toHaveJSProperty("open", true);
  await page.getByRole("button", { name: "Review transfer" }).click();
  const dialog = page.getByRole("dialog");
  await dialog.getByText("Transfer details").click();
  await expect(dialog.getByText("Network fee")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});

for (const [name, duration, fade] of [
  ["Disclosure", 200, 200],
  ["Accordion", 240, 180],
]) {
  test(
    name + " opens and closes with the measured height and opacity transitions",
    async ({ page }) => {
      await page.emulateMedia({ reducedMotion: "no-preference" });
      await page.goto("/#" + name);
      const row = page
        .getByRole("region", { name: "Basic example" })
        .locator("details")
        .first();
      await row.scrollIntoViewIfNeeded();
      for (const open of [true, false]) {
        const frames = await row.evaluate(async (el, open) => {
          const start = el.offsetHeight;
          const content = getComputedStyle(el, "::details-content");
          const times = content.transitionDuration
            .split(",")
            .map((value) => parseFloat(value) * 1000);
          const arrow = el.querySelector("summary > svg");
          const rotate = getComputedStyle(arrow).transitionDuration;
          el.querySelector("summary").click();
          const until = performance.now() + 1000;
          let mid;
          while (performance.now() < until) {
            await new Promise(requestAnimationFrame);
            const opacity = Number(content.opacity);
            if (opacity > 0 && opacity < 1 && Math.abs(opacity - 0.5) < 0.35)
              mid = el.offsetHeight;
            if (
              opacity === Number(open) &&
              (open || content.contentVisibility === "hidden")
            )
              break;
          }
          return { start, mid, end: el.offsetHeight, times, rotate };
        }, open);
        expect(frames.times).toEqual([duration, fade, duration]);
        if (name === "Disclosure") expect(frames.rotate).toBe("0.15s");
        expect(frames.mid).toBeGreaterThan(Math.min(frames.start, frames.end));
        expect(frames.mid).toBeLessThan(Math.max(frames.start, frames.end));
        expect(frames.end > frames.start).toBe(open);
      }
      await page.emulateMedia({ reducedMotion: "reduce" });
      expect(
        await row.evaluate(
          (el) => getComputedStyle(el, "::details-content").transitionDuration,
        ),
      ).toBe("0s");
      await row.locator("summary").press("Enter");
      await expect(row).toHaveJSProperty("open", true);
      expect(
        await row.evaluate((el) => el.getAnimations({ subtree: true }).length),
      ).toBe(0);
    },
  );
}
test("closed advanced fields leave the keyboard order", async ({ page }) => {
  await page.goto("/#Disclosure/advanced-fields");
  const row = page.getByRole("region", { name: "Advanced fields" });
  const trigger = row.locator("summary");
  await trigger.press("Enter");
  await page.keyboard.press("Tab");
  await expect(row.getByRole("textbox")).toBeFocused();
  await trigger.press("Space");
  await page.keyboard.press("Tab");
  await expect(row.locator("input")).not.toBeFocused();
});
