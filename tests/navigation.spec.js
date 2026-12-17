import { expect, test } from "@playwright/test";

test("arrow keys skip disabled tabs, wrap and focus the selected tab", async ({
  page,
}) => {
  await page.goto("/#Tabs/disabled-tab");
  const group = page.getByRole("region", { name: "Disabled tab" });
  const open = group.getByRole("tab", { name: "Open" });
  const closed = group.getByRole("tab", { name: "Closed" });
  await expect(group.getByRole("tab", { name: "Drafts" })).toBeDisabled();
  await open.press("ArrowRight");
  await expect(closed).toBeFocused();
  await expect(closed).toHaveAttribute("aria-selected", "true");
  const panel = group.getByRole("tabpanel", { name: "Closed" });
  await expect(panel).toHaveText("12 requests");
  await expect(closed).toHaveAttribute(
    "aria-controls",
    await panel.getAttribute("id"),
  );
  await closed.press("ArrowRight");
  await expect(open).toBeFocused();
  await open.press("End");
  await expect(closed).toBeFocused();
  await closed.press("Home");
  await expect(open).toBeFocused();
  await open.press("ArrowLeft");
  await expect(closed).toBeFocused();
});

test("tab changes keep field drafts and preserve a single visible panel", async ({
  page,
}) => {
  await page.goto("/#Tabs/preserve-drafts");
  const section = page.getByRole("region", { name: "Preserve drafts" });
  await section.getByLabel("New Position amount").fill("1.25");
  await section.getByRole("tab", { name: "Increase" }).click();
  await expect(section.getByRole("tabpanel")).toHaveCount(1);
  await expect(section.getByLabel("Increase amount")).toHaveValue("");
  await section.getByRole("tab", { name: "New Position" }).click();
  await expect(section.getByLabel("New Position amount")).toHaveValue("1.25");
});

test("disclosures open by keyboard and a named group keeps one open", async ({
  page,
}) => {
  await page.goto("/#Disclosure/accordion");
  const group = page.getByRole("region", { name: "Accordion" });
  await group.getByText("What is a symbol?").press("Enter");
  await expect(
    group.getByText("A short label", { exact: false }),
  ).toBeVisible();
  await group.getByText("What is an address?").press("Space");
  await expect(group.getByText("A short label", { exact: false })).toBeHidden();
  await expect(
    group.getByText("An identifier", { exact: false }),
  ).toBeVisible();
});

test("an optional external destination adds a safe new-tab link only when available", async ({
  page,
}) => {
  await page.goto("/#ExternalLink/optional-destination");
  const scope = page.getByRole("region", { name: "Optional destination" });
  await expect(scope.getByText("Ethereum", { exact: true })).toBeVisible();
  await expect(scope.getByRole("link", { name: /Ethereum/ })).toHaveCount(0);
  await scope.getByRole("checkbox").check();
  const link = scope.getByRole("link", {
    name: /Ethereum.*opens in a new tab/,
  });
  await expect(link).toHaveAttribute("href", "https://ethereum.org/");
  await expect(link).toHaveAttribute("target", "_blank");
  await expect(link).toHaveAttribute("rel", /noopener/);
  await expect(link).toHaveAttribute("rel", /noreferrer/);
});

test("underline tabs mark only the active label and follow the selection", async ({
  page,
}) => {
  await page.goto("/#Tabs/underline-tabs");
  const group = page.getByRole("region", { name: "Underline tabs" });
  const history = group.getByRole("tab", { name: "Trade History" });
  const mine = group.getByRole("tab", { name: "Your Trades" });
  const marker = (tab) =>
    tab.evaluate((node) => {
      const range = document.createRange();
      range.selectNodeContents(node.lastChild);
      const label = range.getBoundingClientRect();
      const style = getComputedStyle(node.querySelector("i"));
      return {
        height: style.height,
        matches:
          Math.abs(parseFloat(style.width) - label.width) < 1 &&
          Math.abs(
            parseFloat(style.left) +
              node.getBoundingClientRect().left -
              label.left,
          ) < 1,
      };
    });
  await expect(history).toHaveCSS("font-size", "13px");
  await history.focus();
  await expect(history).toHaveCSS("outline", "2px solid rgb(255, 255, 255)");
  await expect(history).toHaveCSS("outline-offset", "3px");
  expect(await marker(history)).toEqual({ height: "1px", matches: true });
  await mine.click();
  await expect(group.getByRole("tabpanel")).toHaveText("2 trades today");
  expect(await marker(mine)).toEqual({ height: "1px", matches: true });
  expect(
    await history
      .locator("i")
      .evaluate((node) => getComputedStyle(node).backgroundColor),
  ).toBe("rgba(0, 0, 0, 0)");
  await expect(mine.locator("i")).not.toHaveCSS(
    "background-color",
    "rgba(0, 0, 0, 0)",
  );
  expect(
    await mine.locator("i").evaluate((node) => node.getAnimations().length),
  ).toBe(0);
});

test("plain tabs have no rule and keyboard focus reveals the last label on a phone", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 780 });
  await page.goto("/#Tabs/plain-tabs");
  const group = page.getByRole("region", { name: "Plain tabs" });
  const list = group.getByRole("tablist");
  await expect(list).toHaveCSS("border-bottom-width", "0px");
  await group.getByRole("tab", { name: "Liquidity Positions" }).press("End");
  const last = group.getByRole("tab", { name: "Pending Claims" });
  await expect(last).toBeFocused();
  await expect(last.locator("i")).toHaveCount(0);
  await expect(last).toHaveCSS("font-size", "15px");
  await expect(last).toBeInViewport({ ratio: 0.99 });
  expect(
    await last.evaluate((node) => getComputedStyle(node, "::after").content),
  ).toBe("none");
  await expect(group.getByRole("tabpanel")).toHaveText("No pending claims");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    360,
  );
});

test("the underline reverses from its current position and settles after resize", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/#Tabs/underline-tabs");
  const group = page.getByRole("region", { name: "Underline tabs" });
  const first = group.getByRole("tab", { name: "Trade History" });
  const last = group.getByRole("tab", { name: "Your Trades" });
  await first.scrollIntoViewIfNeeded();
  const start = (await first.locator("i").boundingBox()).x;
  const end = (await last.locator("i").boundingBox()).x;
  await last.click();
  const mid = await last.locator("i").evaluate((node) => {
    const animation = node.getAnimations()[0];
    animation.pause();
    animation.currentTime = 100;
    return node.getBoundingClientRect().left;
  });
  expect(mid).toBeGreaterThan(start);
  expect(mid).toBeLessThan(end);
  await first.click();
  const reversal = await first.locator("i").evaluate((node) => {
    const animation = node.getAnimations()[0];
    animation.pause();
    animation.currentTime = 0;
    return node.getBoundingClientRect().left;
  });
  expect(Math.abs(reversal - mid)).toBeLessThan(1);
  await page.setViewportSize({ width: 390, height: 780 });
  await expect
    .poll(() =>
      first.locator("i").evaluate((node) => node.getAnimations().length),
    )
    .toBe(0);
  expect(
    Math.abs(
      (await first.boundingBox()).x -
        (await first.locator("i").boundingBox()).x,
    ),
  ).toBeLessThan(1);
});
