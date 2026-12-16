import { expect, test } from "@playwright/test";
const region = (page, name) => page.getByRole("region", { name, exact: true });

test("an error becomes a polite result after retry", async ({ page }) => {
  await page.goto("/#Alert");
  const sample = region(page, "Retry an action");
  await expect(sample.getByRole("alert")).toContainText(
    "Your balances could not be read.",
  );
  await sample.getByRole("button", { name: "Retry" }).click();
  await expect(sample.getByRole("status")).toHaveText("Balances updated.");
  await expect(sample.getByRole("alert")).toHaveCount(0);
});
test("the empty result action restores the list", async ({ page }) => {
  await page.goto("/#NonIdealState");
  const sample = region(page, "No search results");
  await sample.getByRole("button", { name: "Clear search" }).click();
  await expect(sample.getByRole("searchbox")).toHaveValue("");
  await expect(sample.getByRole("status")).toHaveText("Bitcoin, Ethereum");
});
test("the spinner names the task and respects reduced motion", async ({
  page,
}) => {
  await page.goto("/#Spinner");
  const spinner = region(page, "Basic example").getByRole("status");
  await expect(spinner).toHaveText("Retrying");
  await expect(spinner).toHaveCSS("animation-name", "none");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(spinner).not.toHaveCSS("animation-name", "none");
});
test("progress reports counts and distinguishes unknown values from zero", async ({
  page,
}) => {
  await page.goto("/#Progress");
  const upload = page.getByRole("progressbar", { name: "Wallet sync" });
  await page.getByRole("slider", { name: "Sync percentage" }).press("Home");
  await expect(upload).toHaveAttribute("value", "0");
  const ring = page.getByRole("progressbar", { name: "Confirmations" });
  await expect(ring).toHaveAttribute("aria-valuenow", "3");
  await expect(ring).toHaveAttribute("aria-valuemax", "4");
  await expect(
    page.getByRole("progressbar", { name: "Transaction preparation" }),
  ).not.toHaveAttribute("value");
});
test("status changes have a visible text label", async ({ page }) => {
  await page.goto("/#StatusDot");
  const sample = region(page, "Live status");
  await sample.getByRole("button", { name: "Show confirmation" }).click();
  await expect(sample.getByRole("status")).toHaveText("Confirmed");
});
test("retry preserves completed steps and advances the current step", async ({
  page,
}) => {
  await page.goto("/#StepList");
  const sample = region(page, "Retry a step");
  const steps = sample.getByRole("listitem");
  await expect(steps.first()).toContainText("1.25 ETH");
  await expect(steps.nth(1)).toContainText("error");
  await sample.getByRole("button", { name: "Retry collection" }).click();
  await expect(steps.first()).toContainText("1.25 ETH");
  await expect(steps.nth(1)).toContainText("complete");
  await expect(steps.last()).toHaveAttribute("aria-current", "step");
});

test("only the current step pulses and reduced motion stops the pulse", async ({
  page,
}) => {
  await page.goto("/#StepList");
  const steps = region(page, "Basic example").getByRole("listitem");
  const animatedSteps = () =>
    steps.evaluateAll((items) =>
      items.map((item) =>
        item
          .getAnimations({ subtree: true })
          .some(
            (animation) => animation.effect.getTiming().iterations === Infinity,
          ),
      ),
    );
  await expect(steps).toHaveCount(3);
  expect(await animatedSteps()).toEqual([false, false, false]);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect.poll(animatedSteps).toEqual([false, true, false]);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect.poll(animatedSteps).toEqual([false, false, false]);
});

test("the full state names the section and keeps decorative artwork out of the accessible name", async ({
  page,
}) => {
  await page.goto("/#NonIdealState");
  const state = region(page, "Scores are unavailable.");
  await expect(state.getByRole("heading", { level: 2 })).toHaveText(
    "Scores are unavailable.",
  );
  await expect(state.getByRole("status")).toContainText(
    "Configure a season and policy",
  );
  await expect(state.getByRole("img")).toHaveCount(0);
  await expect(state.locator("svg")).toBeVisible();
  await page.setViewportSize({ width: 360, height: 780 });
  await expect
    .poll(() =>
      state.evaluate((element) => element.scrollWidth <= element.clientWidth),
    )
    .toBe(true);
});

test("the retry action replaces the error state", async ({ page }) => {
  await page.goto("/#NonIdealState/retry-a-request");
  const sample = region(page, "Retry a request");
  await expect(sample.getByRole("alert")).toContainText(
    "This view could not be loaded.",
  );
  await sample.getByRole("button", { name: "Try again" }).click();
  await expect(sample.getByRole("alert")).toHaveCount(0);
  await expect(sample.getByRole("status")).toHaveText("View loaded");
});

test("submitted steps keep a steady dot until confirmation", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/#StepList/await-confirmation");
  const sample = region(page, "Await confirmation");
  const submitted = sample.getByRole("listitem").first();
  await expect(submitted).toContainText("submitted");
  const dot = submitted.locator(":scope > span");
  expect(
    await dot.evaluate((el) => getComputedStyle(el, "::after").width),
  ).not.toBe("auto");
  expect(
    await dot.evaluate((el) => el.getAnimations({ subtree: true }).length),
  ).toBe(0);
  await sample.getByRole("button", { name: "Confirm transaction" }).click();
  await expect(submitted).toContainText("complete");
  await expect(sample.getByRole("listitem").last()).toHaveAttribute(
    "aria-current",
    "step",
  );
});
