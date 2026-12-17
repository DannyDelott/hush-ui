import { test, expect } from "@playwright/test";

test("field links its label, hint and current error to the input", async ({
  page,
}) => {
  await page.goto("/#Field");
  const input = page.getByRole("textbox", { name: "Referrer code" });
  await expect(input).toHaveAccessibleDescription(
    "Use three capital letters. Enter a code such as ABC.",
  );
  await expect(input).toHaveAttribute("aria-invalid", "true");
  await input.fill("ABC");
  await expect(input).toHaveAccessibleDescription("Use three capital letters.");
  await expect(input).not.toHaveAttribute("aria-invalid", "true");
  await page.getByRole("button", { name: "Max" }).click();
  await expect(page.getByLabel("Amount")).toHaveValue("125");
});

test("clear search restores results and focus", async ({ page }) => {
  await page.goto("/#SearchInput");
  const region = page.getByRole("region", { name: "Filter a list" });
  const input = region.getByRole("searchbox");
  const clear = region.getByRole("button", { name: "Clear search" });
  await expect(clear).toHaveCount(0);
  await region.locator(".sh-search > svg").click();
  await expect(input).toBeFocused();
  const width = (await input.boundingBox()).width;
  await input.fill("eth");
  expect((await input.boundingBox()).width).toBe(width);
  await expect(region.getByRole("listitem")).toHaveText(["ETHEthereum"]);
  await expect(clear).toHaveCSS("width", "44px");
  await expect(clear).toHaveCSS("height", "44px");
  await input.press("Tab");
  await expect(clear).toBeFocused();
  await clear.press("Enter");
  await expect(input).toBeFocused();
  await expect(input).toHaveValue("");
  await expect(region.getByRole("listitem")).toHaveCount(3);
});

test("select updates the order through a native choice", async ({ page }) => {
  await page.goto("/#Select");
  const region = page.getByRole("region", { name: "Sort a list" });
  const select = region.getByRole("combobox");
  await expect(select).toHaveCSS("height", "44px");
  await expect(select).toHaveCSS("border-radius", "20px");
  await select.selectOption("volume");
  await expect(region.getByRole("listitem")).toHaveText([
    "0x81…64$9,200",
    "0x32…16$6,400",
    "0x94…08$1,250",
  ]);
});

test("numeric edits preserve zeros and reject invalid precision without rounding", async ({
  page,
}) => {
  await page.goto("/#NumericInput");
  const input = page.getByRole("textbox", { name: "Price" });
  await input.fill("12345678901234567890,00");
  await expect(input).toHaveValue("12345678901234567890.00");
  await input.fill("8.123");
  await expect(input).toHaveValue("12345678901234567890.00");
  await input.fill("");
  await input.pressSequentially("2.0e");
  await expect(input).toHaveValue("2.0");
  const count = page.getByRole("textbox", { name: "Withdrawal percentage" });
  await count.fill("4.1");
  await expect(count).toHaveValue("3");
});

for (const width of [360, 1280]) {
  test(
    "checkbox alignment follows the label at " + width + "px",
    async ({ page }) => {
      await page.setViewportSize({ width, height: 840 });
      await page.goto("/#Checkbox");
      const top = page
        .getByRole("region", { name: "Basic example" })
        .getByRole("checkbox");
      const center = page.getByRole("checkbox", { name: "Claim reminders" });
      await expect(top).toBeVisible();
      await page.evaluate(() => document.fonts.ready);
      for (const control of [top, center]) {
        const { offset, space, lines } = await control.evaluate((input) => {
          const label = input.labels[0];
          const box = input.getBoundingClientRect();
          const row = label.getBoundingClientRect();
          return {
            offset: box.top - row.top,
            space: row.height - box.height,
            lines: Math.round(
              row.height / parseFloat(getComputedStyle(label).lineHeight),
            ),
          };
        });
        if (control === top) {
          expect(lines).toBeGreaterThan(1);
          expect(offset).toBe(0);
        } else {
          expect(lines).toBe(1);
          expect(Math.abs(offset - space / 2)).toBeLessThan(1);
        }
      }
    },
  );
}

for (const [component, role, initial] of [
  ["Checkbox", "checkbox", false],
  ["Switch", "switch", true],
]) {
  test(
    component + " responds to Space and respects disabled state",
    async ({ page }) => {
      await page.goto("/#" + component);
      const control = page
        .getByRole("region", { name: "Basic example" })
        .getByRole(role);
      await expect(control).toBeChecked({ checked: initial });
      await control.press("Space");
      await expect(control).toBeChecked({ checked: !initial });
      await expect(
        page.getByRole(role, {
          name: component === "Checkbox" ? "Price alerts" : "Play sound",
        }),
      ).toBeDisabled();
    },
  );
}

test("chips support independent keyboard selection", async ({ page }) => {
  await page.goto("/gallery.html");
  const controls = page.getByRole("region", { name: "dark" });
  const eth = controls.getByRole("button", { name: "ETH", exact: true });
  const sol = controls.getByRole("button", { name: "SOL", exact: true });
  await sol.press("Space");
  await expect(sol).toHaveAttribute("aria-pressed", "true");
  await expect(eth).toHaveAttribute("aria-pressed", "true");
  await eth.press("Enter");
  await expect(eth).toHaveAttribute("aria-pressed", "false");
});

test("theme switch toggles the preview with one focusable button", async ({
  page,
}) => {
  await page.goto("/#ThemeSwitch");
  const preview = page
    .getByRole("main")
    .getByRole("region", { name: "Basic example" })
    .locator(".stage");
  const button = preview.getByRole("switch", { name: "Dark mode" });
  await expect(button).toBeChecked();
  await expect(button).toHaveAttribute("title", "Switch to light mode");
  await expect(button).toHaveCSS("width", "80px");
  await expect(button).toHaveCSS("height", "44px");
  await expect(button).toHaveCSS("border-top-color", "rgba(0, 0, 0, 0)");
  await button.hover();
  await expect(button).toHaveCSS(
    "border-top-color",
    "rgba(255, 255, 255, 0.12)",
  );
  await button.press("Space");
  await expect(button).not.toBeChecked();
  await expect(button).toHaveAttribute("title", "Switch to dark mode");
  await expect(button).toHaveCSS("background-color", "rgb(245, 245, 245)");
  await expect(button).toBeFocused();
  await button.press("Enter");
  await expect(button).toBeChecked();
  await expect(button).toHaveAttribute("title", "Switch to light mode");
  await expect(button).toHaveCSS("background-color", "rgb(29, 27, 27)");
});

test("form controls respect reduced motion", async ({ page }) => {
  for (const [name, selector, pseudo, delay] of [
    ["ThemeSwitch", ".sh-theme-switch", "::before", "0.18s"],
    ["Switch", "input + span", "::before", "0.18s"],
    ["Chip", ".sh-chip", null, "0.15s"],
    ["SearchInput", ".sh-search", null, "0.15s"],
    ["SearchInput", ".sh-search button", null, "0.2s"],
  ]) {
    await page.goto("/#" + name);
    const controls = page
      .getByRole("main")
      .getByRole("region", { name: "Basic example" })
      .locator(selector);
    expect(await controls.count()).toBeGreaterThan(0);
    for (const control of await controls.all()) {
      const duration = () =>
        control.evaluate(
          (node, pseudo) => getComputedStyle(node, pseudo).transitionDuration,
          pseudo,
        );
      await page.emulateMedia({ reducedMotion: "no-preference" });
      expect(await duration()).toBe(delay);
      await page.emulateMedia({ reducedMotion: "reduce" });
      expect(await duration()).toBe("0s");
    }
  }
});

test("the compact theme control moves its thumb in the Appearance row", async ({
  page,
}) => {
  await page.goto("/#ThemeSwitch/appearance-preference");
  const toggle = page
    .getByRole("region", { name: "Appearance preference" })
    .locator(".stage")
    .getByRole("switch", { name: "Dark mode" });
  await expect(toggle).not.toBeChecked();
  await expect(toggle).toHaveCSS("width", "64px");
  await expect(toggle).toHaveCSS("height", "32px");
  await toggle.click();
  await expect(toggle).toBeChecked();
  await expect(toggle).toHaveAttribute("title", "Switch to light mode");
  expect(
    await toggle.evaluate((el) => getComputedStyle(el, "::before").transform),
  ).toBe("matrix(1, 0, 0, 1, 28, 0)");
});

test("each switch thumb follows clicks in both directions", async ({
  page,
}) => {
  await page.goto("/#Switch");
  const controls = page.getByRole("main").getByRole("switch");
  await expect(controls).toHaveCount(5);
  const travel = (control) =>
    control.evaluate((el) => {
      const transform = getComputedStyle(
        el.nextElementSibling,
        "::before",
      ).transform;
      return transform === "none" ? 0 : new DOMMatrix(transform).m41;
    });
  for (const dir of ["ltr", "rtl"]) {
    await page.locator("main").evaluate((el, dir) => (el.dir = dir), dir);
    const distance = dir === "rtl" ? -36 : 36;
    const alerts = controls.nth(3);
    for (const control of await controls.all()) {
      if (await control.isDisabled()) await alerts.click();
      const original = await control.isChecked();
      expect(await travel(control)).toBe(original ? distance : 0);
      await control.click({ position: { x: 16, y: 22 } });
      await expect(control).toBeChecked({ checked: !original });
      expect(await travel(control)).toBe(original ? 0 : distance);
      await control.click();
      expect(await travel(control)).toBe(original ? distance : 0);
    }
    await alerts.click();
  }
});

test("chips distinguish actions, selections and static statuses", async ({
  page,
}) => {
  await page.goto("/#Chip");
  const shortcuts = page.getByRole("group", { name: "Token shortcuts" });
  const sol = shortcuts.getByRole("button", { name: "SOL", exact: true });
  await expect(sol).not.toHaveAttribute("aria-pressed", /.+/);
  await sol.press("Enter");
  await expect(page.getByRole("status")).toHaveText("Selected token: SOL");
  const network = page.getByRole("group", { name: "Filter by chain" });
  await network.getByRole("button", { name: "Ethereum" }).click();
  await expect(network.getByRole("button", { pressed: true })).toHaveText(
    "Ethereum",
  );
  const fees = page.getByRole("group", { name: "Fee tier" });
  await fees.getByRole("button", { name: "1%", exact: true }).click();
  await expect(fees.getByRole("button", { pressed: true })).toHaveText("1%");
  await page.goto("/#Badge");
  const labels = page
    .getByRole("region", { name: "Status labels" })
    .locator(".stage");
  await expect(labels).toBeInViewport();
  await expect(labels.getByRole("button")).toHaveCount(0);
  await expect(labels.locator(".sh-chip")).toHaveText([
    "Active",
    "Revoked",
    "Expired",
  ]);
});
