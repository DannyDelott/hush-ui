import { test, expect } from "@playwright/test";

test("the banner repeats without gaps and pauses on hover and keyboard focus", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/#AnnouncementBanner");
  const basic = page.getByRole("region", { name: "Basic example" });
  const link = basic.getByRole("link", { name: "View markets" });
  const track = basic.locator(".sh-announcement-track");
  await expect(track).toHaveCSS("animation-duration", "28s");
  await expect(track).toHaveCSS("animation-play-state", "running");
  await expect
    .poll(() =>
      track.evaluate(
        (el) =>
          el.clientWidth - el.firstElementChild.getBoundingClientRect().width >=
          el.parentElement.clientWidth,
      ),
    )
    .toBe(true);
  await link.hover();
  await expect(track).toHaveCSS("animation-play-state", "paused");
  await page.mouse.move(0, 0);
  await expect(track).toHaveCSS("animation-play-state", "running");
  await link.focus();
  await expect(track).toHaveCSS("animation-play-state", "paused");
  await page.keyboard.press("Tab");
  await expect(
    basic.getByRole("button", { name: "Dismiss announcement" }),
  ).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(link).toHaveCount(0);
  await basic.getByRole("button", { name: "Reset example" }).click();
  await link.click();
  await expect(page).toHaveURL(/#Table$/);
});
test("reduced motion shows one message and stacks phone actions", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#AnnouncementBanner");
  const banner = page.locator("main .sh-announcement").first();
  for (const width of [390, 1280]) {
    await page.setViewportSize({ width, height: 850 });
    await expect(banner).toHaveCSS("height", width === 390 ? "84px" : "24px");
    await expect(banner.locator("span:visible")).toHaveCount(1);
    await expect(banner.locator(".sh-announcement-track")).toHaveCSS(
      "animation-name",
      "none",
    );
  }
  await expect(
    page.locator('[id="AnnouncementBanner/persistent-notice"] .stage button'),
  ).toHaveCount(0);
  const restore = page.locator(
    '[id="AnnouncementBanner/restore-after-dismissal"]',
  );
  await restore.getByRole("button", { name: "Dismiss announcement" }).click();
  await restore.getByRole("button", { name: "Show announcement" }).click();
  await expect(
    restore.getByRole("button", { name: "Dismiss announcement" }),
  ).toBeVisible();
});
