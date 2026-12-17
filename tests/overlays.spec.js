import { expect, test } from "@playwright/test";

test("dialog restores focus after Escape and closes from the backdrop", async ({
  page,
}) => {
  await page.goto("/#Dialog");
  const trigger = page.getByRole("button", {
    name: "View details",
    exact: true,
  });
  const dialog = page.getByRole("dialog", { name: "Account details" });
  await trigger.click();
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("button", { name: "Close" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
  await trigger.click();
  await page.mouse.click(5, 5);
  await expect(dialog).toBeHidden();
});

test("tooltip follows focus, Escape and hover", async ({ page }) => {
  await page.goto("/#Tooltip");
  const button = page.getByRole("button", { name: "Gross amount" });
  const tooltip = page.getByRole("tooltip");
  await button.focus();
  await expect(tooltip).toHaveText("The total before fees.");
  await expect(button).toHaveAccessibleDescription("The total before fees.");
  await page.keyboard.press("Escape");
  await expect(tooltip).toBeHidden();
  await button.hover();
  await expect(tooltip).toBeVisible();
});

test("popover closes on Escape or outside click", async ({ page }) => {
  await page.goto("/#Popover");
  const button = page.getByRole("button", { name: "View breakdown" });
  await button.click();
  await expect(button).toHaveAttribute("aria-expanded", "true");
  await expect(page.getByText("Subtotal", { exact: true })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(button).toHaveAttribute("aria-expanded", "false");
  await button.click();
  await page.mouse.click(5, 5);
  await expect(page.getByText("Subtotal", { exact: true })).toBeHidden();
});

test("a popover accepts a replacement trigger without a remount", async ({
  page,
}) => {
  await page.goto("/tests/fixture.html?popover");
  const change = page.getByRole("button", { name: "Change trigger" });
  const panel = page.getByText("Account information");
  for (const name of ["View details", "Details", "View details"]) {
    const trigger = page.getByRole("button", { name, exact: true });
    await trigger.click();
    await expect(panel).toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await page.keyboard.press("Escape");
    await expect(panel).toBeHidden();
    await change.click();
  }
});

test("menu wraps with arrow keys and returns focus after selection", async ({
  page,
}) => {
  await page.goto("/#Dropdown");
  const trigger = page
    .getByRole("region", { name: "Basic example" })
    .locator(".stage")
    .getByRole("button");
  await trigger.press("ArrowUp");
  await expect(page.getByRole("menuitem", { name: "BTC/USDCx" })).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await expect(page.getByRole("menuitem", { name: "SOL/USDCx" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(trigger).toBeFocused();
  await expect(trigger).toContainText("SOL/USDCx");
  await trigger.click();
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
  await expect(page.getByRole("menu")).toBeHidden();
});

test("disabled menu actions do not receive focus", async ({ page }) => {
  await page.goto("/#Dropdown");
  await page.getByRole("button", { name: "Unpinned" }).click();
  await expect(
    page.getByRole("menuitem", { name: "Pin", exact: true }),
  ).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await expect(
    page.getByRole("menuitem", { name: "Toggle pin" }),
  ).toBeFocused();
});

test("a toast can be dismissed and errors have the alert role", async ({
  page,
}) => {
  await page.goto("/#Toast");
  const basic = page.getByRole("region", { name: "Basic example" });
  await expect(basic.getByRole("status")).toHaveText("Received 25 USDCx");
  await basic.getByRole("button", { name: "Dismiss" }).click();
  await expect(basic.getByRole("status")).toHaveCount(0);
  await expect(page.getByRole("alert")).toHaveText("Transaction rejected");
});

test("dialog footer actions cancel or confirm the change", async ({ page }) => {
  await page.goto("/#Dialog/confirm-a-reset");
  const reset = page.getByRole("button", { name: "Reset", exact: true });
  await reset.click();
  const dialog = page.getByRole("dialog", { name: "Reset the count?" });
  await expect(dialog).toContainText("The count will return to zero.");
  await dialog.getByRole("button", { name: "Cancel" }).click();
  await expect(reset).toBeEnabled();
  await reset.click();
  await dialog.getByRole("button", { name: "Confirm" }).click();
  await expect(reset).toBeDisabled();
});

test("an info icon names the topic and describes it on focus", async ({
  page,
}) => {
  await page.goto("/#Tooltip/help-icon");
  const icon = page.getByRole("button", { name: "About network fees" });
  await icon.focus();
  await expect(icon).toHaveAccessibleDescription(
    "The network charges this fee to process a transfer.",
  );
  await expect(page.getByRole("tooltip")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("tooltip")).toHaveCount(0);
});

test("a brief hover or Escape cancels a pending tooltip", async ({ page }) => {
  await page.clock.install();
  await page.goto("/#Tooltip");
  const trigger = page.getByRole("button", { name: "Gross amount" });
  const tooltip = page.getByRole("tooltip");
  await trigger.hover();
  await page.mouse.move(0, 0);
  await page.clock.fastForward(300);
  await expect(tooltip).toBeHidden();
  await trigger.hover();
  await page.keyboard.press("Escape");
  await page.clock.fastForward(300);
  await expect(tooltip).toBeHidden();
  await page.mouse.move(0, 0);
  await trigger.hover();
  await page.clock.fastForward(220);
  await expect(tooltip).toBeVisible();
});

test("the menu opens with motion only when requested by the system", async ({
  page,
}) => {
  await page.goto("/#Dropdown");
  const button = page
    .getByRole("region", { name: "Basic example" })
    .locator(".stage")
    .getByRole("button");
  const menu = page.getByRole("menu");
  await button.click();
  await expect(menu).toBeVisible();
  await expect(menu).toHaveCSS("transition-duration", "0s");
  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.evaluate(() => {
    window.menuMotion = [];
    document.addEventListener("transitionrun", (event) => {
      if (event.target.getAttribute("role") === "menu")
        window.menuMotion.push(event.propertyName);
    });
  });
  await button.click();
  await expect
    .poll(() => page.evaluate(() => window.menuMotion))
    .toEqual(expect.arrayContaining(["opacity", "transform"]));
  await expect(menu).toHaveCSS("opacity", "1");
  await page.keyboard.press("Escape");
  await expect(button).toBeFocused();
  await expect(menu).toBeHidden();
});

for (const [button, title] of [
  ["Currency · USD", "Display currency"],
  ["Edit Main account", "Edit account"],
]) {
  test(
    title + " changes from a centered dialog to a mobile panel",
    async ({ page }) => {
      await page.setViewportSize({ width: 800, height: 844 });
      await page.goto("/#Dialog");
      await page.getByRole("button", { name: button, exact: true }).click();
      const panel = page.getByRole("dialog", { name: title });
      await expect(panel).toBeVisible();
      expect(await panel.boundingBox()).toMatchObject({ width: 440, x: 180 });
      await page.setViewportSize({ width: 390, height: 844 });
      await expect(panel).toHaveCSS("width", "390px");
      const { height, y } = await panel.boundingBox();
      expect(y + height).toBeCloseTo(844);
      if (title === "Edit account") expect(y).toBe(0);
      else expect(y).toBeGreaterThan(0);
    },
  );
}

test("a tooltip keeps its child's action, focus and accessible description", async ({
  page,
}) => {
  await page.goto("/#Tooltip/button-action");
  const sample = page
    .getByRole("region", { name: "Button action" })
    .locator(".stage");
  const trigger = sample.getByRole("button", { name: "Reverse direction" });
  await expect(sample.getByRole("button")).toHaveCount(1);
  await expect(trigger).toHaveAccessibleDescription("Reverse the pair");
  await expect(sample.locator("span").first()).toHaveText("ETH");
  await trigger.press("Enter");
  await expect(sample.locator("span").first()).toHaveText("USDC");
  await expect(trigger).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(sample.getByRole("tooltip")).toBeHidden();
});

test("help toggles on each click and keyboard activation", async ({ page }) => {
  await page.goto("/#Tooltip/help-icon");
  const help = page.getByRole("button", { name: "About network fees" });
  const tip = page.getByRole("tooltip");
  await help.click();
  await expect(tip).toBeVisible();
  await help.click();
  await expect(tip).toBeHidden();
  await help.press("Enter");
  await expect(tip).toBeVisible();
  await help.press("Space");
  await expect(tip).toBeHidden();
});

test("short menus keep a gap and close only for external scroll or resize", async ({
  page,
}) => {
  await page.setViewportSize({ width: 740, height: 320 });
  await page.goto("/#Dropdown");
  const trigger = page
    .getByRole("region", { name: "Basic example" })
    .locator(".stage")
    .getByRole("button");
  await page.evaluate(() => document.fonts.ready);
  await trigger.evaluate((el) =>
    window.scrollBy(0, el.getBoundingClientRect().top - 138),
  );
  await trigger.click();
  const menu = page.getByRole("menu");
  await expect(menu).toBeVisible();
  const button = await trigger.boundingBox();
  const box = await menu.boundingBox();
  expect(
    Math.max(box.y - button.y - button.height, button.y - box.y - box.height),
  ).toBeCloseTo(8, 0);
  await expect(menu.getByRole("menuitem").first()).toBeFocused();
  await menu.evaluate((el) => (el.scrollTop = 30));
  await expect
    .poll(() => menu.evaluate((el) => el.scrollTop))
    .toBeGreaterThan(0);
  await page.evaluate(() => window.scrollBy(0, 40));
  await expect(menu).toBeHidden();
  await trigger.click();
  await expect(menu).toBeVisible();
  await page.setViewportSize({ width: 730, height: 330 });
  await expect(menu).toBeHidden();
});

for (const reducedMotion of ["reduce", "no-preference"]) {
  test("dialog step motion with " + reducedMotion, async ({ page }) => {
    await page.emulateMedia({ reducedMotion });
    await page.goto("/#Dialog/transfer-review");
    await page.getByRole("button", { name: "Review transfer" }).click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    const original = await dialog.boundingBox();
    await dialog.evaluate(async (el) => {
      await Promise.all(
        el.getAnimations({ subtree: true }).map((a) => a.finished),
      );
      window.motion = [];
      const collect = () => {
        for (const a of el.getAnimations({ subtree: true })) {
          if (a.effect.getTiming().iterations === 1)
            window.motion.push(a.effect.getTiming().duration);
        }
        if (el.open) requestAnimationFrame(collect);
      };
      collect();
    });
    await dialog
      .getByRole("button", { name: "Simulate wallet request" })
      .click();
    await expect(dialog).toHaveAccessibleName("Awaiting wallet approval");
    await expect
      .poll(async () => (await dialog.boundingBox()).height)
      .toBeLessThan(original.height - 30);
    if (reducedMotion === "reduce")
      expect(await page.evaluate(() => window.motion)).toEqual([]);
    else
      await expect
        .poll(() => page.evaluate(() => window.motion))
        .toEqual(expect.arrayContaining([180, 240]));
  });
}
