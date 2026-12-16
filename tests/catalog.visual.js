import { readdirSync } from "node:fs";
import { expect, test } from "@playwright/test";

const components = readdirSync(new URL("../docs/examples/", import.meta.url))
  .filter((file) => /^[A-Za-z][A-Za-z0-9]*\.jsx$/.test(file))
  .map((file) => file.slice(0, -4))
  .sort();

async function capture(region, name) {
  await region.evaluate(async (element) => {
    element.scrollIntoView({ block: "center", behavior: "instant" });
    await document.fonts.ready;
    await Promise.all(
      [...element.querySelectorAll("img")].map((image) => image.decode()),
    );
  });
  await expect.soft(region).toHaveScreenshot(name + ".png", {
    animations: "disabled",
    caret: "hide",
    threshold: 0,
    maxDiffPixels: 0,
  });
}

test.beforeEach(async ({ page }, testInfo) => {
  await page.clock.setFixedTime(new Date("2026-01-15T12:00:00Z"));
  await page.addInitScript(
    (mode) => localStorage.setItem("mode", mode),
    testInfo.project.use.colorScheme,
  );
});

test("every catalog link has a visual test", async ({ page }) => {
  await page.goto("./");
  const links = page.locator(".catalog-grid .tile > a");
  await expect(links).toHaveCount(components.length);
  const routes = await links.evaluateAll((nodes) =>
    nodes.map((node) => node.hash.slice(1)).sort(),
  );
  expect(routes).toEqual(components);
});

for (const name of components) {
  test(name, async ({ page }, testInfo) => {
    await page.goto("./#" + name);
    await expect(page.locator(".docs")).toHaveAttribute(
      "data-mode",
      testInfo.project.use.colorScheme,
    );
    const basic = page
      .getByRole("region", { name: "Basic example" })
      .locator(".stage");
    const example = (id) => page.locator(`section[id="${name}/${id}"] .stage`);
    await capture(basic, name);
    const variations = readdirSync(
      new URL("../docs/examples/" + name + "/", import.meta.url),
    ).filter((file) => file.endsWith(".jsx"));
    await expect(page.locator("section.variation")).toHaveCount(
      variations.length,
    );
    for (const file of variations) {
      const id = file
        .replace(/^\d+-/, "")
        .replace(/\.jsx$/, "")
        .toLowerCase();
      const filename =
        name === "Dialog" && id === "bottom-sheet"
          ? "Dialog-bottom-sheet-trigger"
          : name + "-" + id;
      await capture(example(id), filename);
    }

    if (name === "Dialog" || name === "AssetButton") {
      const trigger = name === "Dialog" ? basic : example("with-a-picker");
      await trigger.getByRole("button").click();
      await capture(page.getByRole("dialog"), name + "-open");
      if (name === "Dialog") {
        await page.keyboard.press("Escape");
        await example("bottom-sheet").getByRole("button").click();
        await capture(
          page.getByRole("dialog", { name: "Display currency" }),
          "Dialog-bottom-sheet",
        );
      }
    }
    if (["Dropdown", "Popover", "Tooltip"].includes(name)) {
      const button = basic.getByRole("button");
      if (name === "Tooltip") await button.focus();
      else await button.click();
      await capture(basic.locator(":popover-open"), name + "-open");
    }
    if (name === "AssetIcon") {
      const help = page.getByRole("button", {
        name: "About network",
        exact: true,
      });
      await help.focus();
      await capture(page.getByRole("tooltip"), "AssetIcon-network-help");
    }
    if (name === "Dialog") {
      await page.keyboard.press("Escape");
      await example("transfer-review").getByRole("button").click();
      await capture(page.getByRole("dialog"), "Dialog-transfer-review-open");
    }
    if (name === "Popover" || name === "Dropdown" || name === "Tooltip") {
      await page.keyboard.press("Escape");
      const id =
        name === "Popover"
          ? "wallet-summary"
          : name === "Dropdown"
            ? "activity-period"
            : "fee-tier";
      const region = example(id);
      await region.getByRole("button").first().click();
      await capture(region.locator(":popover-open"), name + "-" + id + "-open");
    }
    if (name === "AmountInput") {
      const trade = example("amount-with-total");
      await trade.getByRole("radio", { name: "Sell" }).check();
      await capture(trade, "AmountInput-sell");
    }
    if (name === "Accordion") {
      await basic.locator("summary").first().click();
      await capture(basic, "Accordion-open");
      await example("confirmation-dialog").getByRole("button").click();
      const dialog = page.getByRole("dialog");
      await dialog.locator("summary").first().click();
      await capture(dialog, "Accordion-receipt");
    }
    if (name === "Disclosure") {
      await basic.locator("summary").click();
      await capture(basic, "Disclosure-open");
      for (const id of ["amount-details", "advanced-fields", "receipt"]) {
        const section = example(id);
        await section.locator("summary").click();
        await capture(section, "Disclosure-" + id + "-open");
      }
    }
    if (name === "Theme" || name === "ThemeSwitch") {
      await basic.getByRole("switch", { name: "Dark mode" }).click();
      await capture(basic, name + "-light");
    }
  });
}
