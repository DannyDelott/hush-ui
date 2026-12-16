import { test, expect } from "@playwright/test";

test("progress persists and success dismisses after five seconds", async ({
  page,
}) => {
  await page.clock.install();
  await page.goto("/#Toast");
  const demo = page.getByRole("region", { name: "Progress and success" });
  await expect(demo.getByRole("status")).toHaveText("Swapping ETH → USDCx");
  await page.clock.fastForward(6000);
  await demo.getByRole("button", { name: "Simulate completion" }).click();
  await expect(demo.getByRole("status")).toHaveText("Received 2,500 USDCx");
  await page.clock.fastForward(3000);
  await demo.getByRole("button", { name: "Details" }).click();
  await expect(demo.getByText("Sold 1.25 ETH")).toBeVisible();
  await page.clock.fastForward(2100);
  await expect(demo.getByRole("status")).toHaveCount(0);
  await demo.getByRole("button", { name: "Start swap" }).click();
  await demo.getByRole("button", { name: "Simulate completion" }).click();
  await demo.getByRole("button", { name: "Dismiss" }).click();
  await expect(demo.getByRole("status")).toHaveCount(0);
});

test("retry updates the same toast and keeps details separate", async ({
  page,
}) => {
  await page.goto("/#Toast");
  const demo = page.getByRole("region", { name: "Retry after a failure" });
  await demo.getByRole("button", { name: "Simulate failure" }).click();
  await expect(demo.getByRole("alert")).toHaveText("Transaction rejected");
  await demo.getByRole("button", { name: "Details" }).click();
  await expect(demo.getByText(/Your wallet declined/)).toBeVisible();
  await demo.getByRole("button", { name: "Retry" }).click();
  await expect(demo.getByRole("alert")).toHaveCount(0);
  await expect(demo.getByRole("status")).toHaveText(
    "Waiting for wallet approval",
  );
  await expect(demo.getByRole("button", { name: "Dismiss" })).toHaveCount(1);
});

test("the stack reveals older messages and supports individual dismissal", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#Toast");
  const demo = page.getByRole("region", { name: "Stack of messages" });
  await expect(demo.locator(".sh-toast").last()).toHaveCSS(
    "animation-name",
    "none",
  );
  await expect(demo.getByRole("status")).toHaveText(["Received 25 USDCx"]);
  await demo
    .getByRole("button", { name: "Show all 3 notifications" })
    .press("Enter");
  await expect(demo.getByRole("status")).toHaveCount(3);
  await demo.getByRole("button", { name: "Dismiss" }).first().click();
  await expect(demo.getByRole("status")).toHaveCount(2);
  await demo.getByRole("button", { name: "Collapse notifications" }).click();
  await expect(demo.getByRole("status")).toHaveText(["Received 25 USDCx"]);
  await demo.getByRole("button", { name: "Dismiss" }).click();
  await expect(demo.getByRole("status")).toHaveText([
    "Approve transaction in your wallet",
  ]);
  await demo.getByRole("button", { name: "Dismiss" }).press("Enter");
  await expect(demo.getByRole("status")).toHaveCount(0);
  await demo.getByRole("button", { name: "Restore messages" }).click();
  await expect(demo.getByRole("status")).toHaveText(["Received 25 USDCx"]);
});

test("narrow screens keep the message and actions reachable", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await page.goto("/#Toast");
  const demo = page.getByRole("region", { name: "Unknown outcome" });
  await demo.getByRole("button", { name: "Details" }).click();
  await expect(demo.getByText(/The last update/)).toBeVisible();
  await expect(demo.getByRole("button", { name: "Dismiss" })).toBeInViewport();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    320,
  );
});

test("reduced motion hides the countdown ring and keeps dismiss available", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/#Toast");
  const demo = page.getByRole("region", { name: "Progress and success" });
  await demo.getByRole("button", { name: "Simulate completion" }).click();
  const dismiss = demo.getByRole("button", { name: "Dismiss" });
  const ring = dismiss.locator("svg:has(circle)");
  await expect(ring).toBeVisible();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(ring).toBeHidden();
  await dismiss.press("Space");
  await expect(demo.getByRole("status")).toHaveCount(0);
});
