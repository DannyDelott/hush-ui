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
  await expect(demo.getByText("Swapping ETH → USDCx")).toHaveCount(0);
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

test("Escape collapses the stack and restores focus to the front card", async ({
  page,
}) => {
  await page.goto("/#Toast/stack-of-messages");
  const demo = page.getByRole("region", { name: "Stack of messages" });
  const expand = demo.getByRole("button", { name: "Show all 3 notifications" });
  await expand.click();
  await demo.getByRole("button", { name: "Dismiss" }).first().focus();
  await page.keyboard.press("Escape");
  await expect(expand).toBeFocused();
  await expect(demo.getByRole("status")).toHaveText(["Received 25 USDCx"]);
  await expand.press("Enter");
  await demo.getByRole("button", { name: "Dismiss" }).first().press("Enter");
  await demo.getByRole("button", { name: "Dismiss" }).first().press("Enter");
  await expect(demo.getByRole("button", { name: "Dismiss" })).toBeFocused();
});

test("expanded messages scroll inside the stack on short screens", async ({
  page,
}) => {
  await page.setViewportSize({ width: 740, height: 320 });
  await page.goto("/#Toast/stack-of-messages");
  const demo = page.getByRole("region", { name: "Stack of messages" });
  await demo.getByRole("button", { name: "Show all 3 notifications" }).click();
  const list = demo.locator(".sh-toast-list");
  await expect(list).toHaveCSS("overflow-y", "auto");
  await demo.getByRole("button", { name: "Dismiss" }).last().focus();
  await expect
    .poll(() => list.evaluate((el) => el.scrollTop))
    .toBeGreaterThan(0);
});

test("the back cards move into place unless the user requests reduced motion", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/#Toast/stack-of-messages");
  const demo = page.getByRole("region", { name: "Stack of messages" });
  const expand = demo.getByRole("button", { name: "Show all 3 notifications" });
  await expand.click();
  await page.evaluate(() => {
    window.layers = [];
    document.addEventListener("transitionrun", (event) => {
      if (
        event.target.matches(".sh-toast-list") &&
        event.propertyName === "transform"
      )
        window.layers.push(event.pseudoElement);
    });
  });
  await page.keyboard.press("Escape");
  await expect
    .poll(() => page.evaluate(() => window.layers.sort()))
    .toEqual(["::after", "::before"]);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(
    demo
      .locator(".sh-toast-list")
      .evaluate(
        (list) => getComputedStyle(list, "::before").transitionDuration,
      ),
  ).resolves.toBe("0s");
});

test("dismissed messages fade down while the remaining cards move up", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/#Toast/stack-of-messages");
  const demo = page.getByRole("region", { name: "Stack of messages" });
  await demo.getByRole("button", { name: "Show all 3 notifications" }).click();
  const list = demo.locator(".sh-toast-list");
  await list.evaluate((list) => {
    const observer = new MutationObserver(() => {
      observer.disconnect();
      for (const animation of list.getAnimations({ subtree: true })) {
        if (animation.effect.getTiming().iterations === Infinity) continue;
        animation.pause();
        animation.currentTime = 68;
      }
    });
    observer.observe(list, { childList: true });
  });
  const first = demo.getByText("Swapping ETH → USDCx");
  const next = demo.getByText("Approve transaction in your wallet");
  await demo.getByRole("button", { name: "Dismiss" }).first().click();
  await expect(demo.getByRole("status")).toHaveCount(2);
  await expect(first).toBeVisible();
  const motion = (element) => {
    const style = getComputedStyle(element.closest(".sh-toast"));
    return {
      opacity: Number(style.opacity),
      y: parseFloat(style.translate.split(" ")[1]),
    };
  };
  const leaving = await first.evaluate(motion);
  expect(leaving.opacity).toBeCloseTo(0.52, 1);
  expect(leaving.y).toBeCloseTo(5.73, 1);
  expect((await next.evaluate(motion)).y).toBeGreaterThan(0);
  await list.evaluate((list) => {
    for (const animation of list.getAnimations({ subtree: true })) {
      if (animation.playState === "paused") animation.finish();
    }
  });
  await expect(first).toHaveCount(0);
});
