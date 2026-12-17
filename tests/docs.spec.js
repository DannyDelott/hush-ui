import { readdirSync } from "node:fs";
const total = readdirSync("docs/examples").filter((name) =>
  name.endsWith(".jsx"),
).length;
import { test, expect } from "@playwright/test";

test("search opens a live example with code and a reset action", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/");
  const search = page.getByRole("searchbox");
  await expect(search).toBeVisible();
  await page.keyboard.press("Control+k");
  await expect(search).toBeFocused();
  await search.fill("amount");
  await search.press("Enter");
  await expect(page).toHaveURL(/#AmountInput$/);
  const basic = page.getByRole("region", { name: "Basic example" });
  const input = basic.getByLabel("Amount", { exact: true });
  await input.fill("15.20");
  await expect(input).toHaveValue("15.20");
  await basic.getByRole("button", { name: "Reset example" }).click();
  await expect(input).toHaveValue("1.25");
  await basic.getByRole("button", { name: "Code", exact: true }).click();
  await basic.getByRole("button", { name: "Copy", exact: true }).click();
  await expect(page.locator("pre")).toHaveText(
    await page.evaluate(() => navigator.clipboard.readText()),
  );
  await page.goBack();
  await expect(page.locator("main > h1")).toHaveText("Components");
});

test("mobile navigation links to each example in both modes", async ({
  page,
}) => {
  test.setTimeout(90000);
  await page.setViewportSize({ width: 360, height: 780 });
  await page.goto("/");
  await expect(page.locator(".catalog-grid .tile > a")).toHaveCount(total);
  const links = await page
    .locator(".catalog-grid .tile > a")
    .evaluateAll((nodes) => nodes.map((n) => n.hash));
  for (const mode of ["dark", "light"]) {
    for (const hash of links) {
      await page.getByRole("button", { name: "Toggle navigation" }).click();
      await page.locator('.sidebar a[href="' + hash + '"]').click();
      await expect(page.locator(".stage").first()).toBeVisible();
      if (hash === "#Select") {
        await expect(page.getByText(/no custom props/)).toBeVisible();
      } else {
        await expect(page.locator(".scroll tbody tr").first()).toBeVisible();
      }
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBe(360);
    }
    await page
      .getByRole("switch", {
        name: "Dark mode",
        checked: mode === "dark",
        exact: true,
      })
      .first()
      .click();
  }
});

test("button references list the API and defaults on each page", async ({
  page,
}) => {
  for (const [name, props] of Object.entries({
    Button: ["variant", "size", "fullWidth", "type"],
    IconButton: ["aria-label", "variant", "size", "type"],
    AssetButton: ["icon", "empty", "showChevron", "type"],
  })) {
    await page.goto("/#" + name);
    await expect(page.locator("main > h1")).toHaveText(
      name.replace(/(.)(Button)/, "$1 $2"),
    );
    const api = page.locator(".scroll").first();
    await expect(page.locator(".scroll")).toHaveCount(
      name === "Button" ? 2 : 1,
    );
    if (name === "Button") {
      const link = page.locator(".scroll").last();
      await expect(link.locator("th")).toHaveText(["Prop", "Type", "Default"]);
      await expect(link.locator(".prop-name > code")).toHaveText([
        "variant",
        "size",
        "fullWidth",
        "href",
      ]);
    }
    await expect(api.locator("th")).toHaveText(["Prop", "Type", "Default"]);
    await expect(api.locator(".prop-name > code")).toHaveText(props);
    await expect(
      api.locator("tbody tr").last().locator("td").last().locator("code"),
    ).toHaveText('"button"');
    const info = api.getByRole("button");
    await expect(info).toHaveCount(props.length);
    await info.first().click();
    await expect(page.locator(".scroll").getByRole("tooltip")).toBeVisible();
  }
});
test("asset selection uses a searchable dialog and updates the icon", async ({
  page,
}) => {
  await page.goto("/#AssetButton");
  const quick = page.getByRole("group", { name: "Quick selection" });
  const btc = quick.getByRole("button", { name: "BTC" });
  await btc.click();
  await expect(btc).toHaveAttribute("aria-pressed", "true");
  await expect(btc.locator("svg")).toHaveCount(0);
  await expect(page.getByRole("dialog")).toHaveCount(0);
  const basic = page.getByRole("region", { name: "With a picker" });
  const trigger = basic.getByRole("button", { name: "ETH", exact: true });
  const image = await trigger.locator("img").getAttribute("src");
  await trigger.click();
  const dialog = page.getByRole("dialog");
  const search = dialog.getByRole("searchbox");
  await expect(search).toBeFocused();
  await search.fill("bitcoin");
  await dialog.getByRole("button", { name: /BTC/ }).click();
  await expect(dialog).not.toBeVisible();
  const selected = basic.getByRole("button", { name: "BTC", exact: true });
  await expect(selected).toBeFocused();
  await expect(selected.locator("img")).not.toHaveAttribute("src", image);
  await selected.click();
  await expect(search).toHaveValue("");
  await page.keyboard.press("Escape");
  await expect(selected).toBeFocused();
});

test("each component has local API details and copyable variations", async ({
  page,
}) => {
  test.setTimeout(90000);
  await page.goto("/");
  await expect(page.locator(".tile > a")).toHaveCount(total);
  const links = await page
    .locator(".tile > a")
    .evaluateAll((nodes) =>
      nodes.map((n) => n.hash).filter((h) => /^#[A-Z]/.test(h)),
    );
  for (const hash of links) {
    await page.goto("/" + hash);
    const api = page.locator('h2[id="' + hash.slice(1) + '/api-reference"]');
    await expect(api).toHaveText("API Reference");
    await expect(page.locator("main")).not.toContainText(
      /…props|\.\.\.props|Default Required/,
    );
    const examples = page.locator(".variation");
    expect(await examples.count()).toBeGreaterThanOrEqual(3);
    for (const sample of await examples.all()) {
      await sample.getByRole("button", { name: "Code", exact: true }).click();
      const code = sample.locator("pre");
      await expect(code).toContainText('from "hush-ui"');
      await expect(code).not.toContainText(/style=|src\/index\.tsx/);
    }
  }
});
test("a variation has a direct link", async ({ page }) => {
  await page.goto("/#Button");
  await page
    .getByRole("link", { name: "Button sizes", exact: true })
    .first()
    .click();
  await expect(page).toHaveURL(/#Button\/button-sizes$/);
  await page.reload();
  await expect(
    page.getByRole("region", { name: "Button sizes" }),
  ).toBeInViewport();
});

test("form actions stay below the field and submit and reset its value", async ({
  page,
}) => {
  for (const width of [1344, 360]) {
    await page.setViewportSize({ width, height: 860 });
    await page.goto("/#Button/form-actions");
    const form = page
      .getByRole("region", { name: "Form actions" })
      .locator("form");
    const field = form.getByLabel("Account name");
    const apply = form.getByRole("button", { name: "Apply" });
    const reset = form.getByRole("button", { name: "Reset" });
    await field.fill("Travel");
    const input = await field.boundingBox();
    for (const action of [apply, reset]) {
      const box = await action.boundingBox();
      expect(box.y).toBeGreaterThan(input.y + input.height);
      expect(box.height).toBe(44);
    }
    await apply.click();
    await expect(form.locator("output")).toHaveText("Account: Travel");
    await reset.click();
    await expect(field).toHaveValue("");
    await expect(form.locator("output")).toBeEmpty();
  }
});

test("search finds component parts and prioritizes exact names over keywords", async ({
  page,
}) => {
  await page.goto("/");
  const search = page.getByRole("searchbox", { name: "Search docs" });
  for (const [query, name] of [
    ["Dropdown", "Dropdown"],
    ["Card.Header", "Card"],
    ["Tabs", "Tabs"],
    ["Text", "Text"],
  ]) {
    await search.fill(query);
    await search.press("Enter");
    await expect(page).toHaveURL(new RegExp("#" + name + "$"));
  }
});

test("icon setup is available from navigation, installation and search", async ({
  page,
}) => {
  await page.goto("/#Tabs");
  await expect(page.locator("main")).not.toContainText(
    "Install the example icons",
  );
  await page
    .locator("nav")
    .getByRole("link", { name: "Icons", exact: true })
    .click();
  await expect(page.locator("main h1")).toHaveText("Icons");
  await expect(page.locator("main")).toContainText("npm install lucide-react");
  await expect(page.locator("main")).toContainText(
    "npm install cryptocurrency-icons",
  );
  await expect(page.locator("main img")).toHaveCount(3);
  await page.goto("/#install");
  await page
    .locator("main")
    .getByRole("link", { name: "Icons", exact: true })
    .click();
  await expect(page).toHaveURL(/#Icons$/);
  await page.goto("/#components");
  const search = page.getByRole("searchbox");
  await search.fill("lucide");
  await search.press("Enter");
  await expect(page).toHaveURL(/#Icons$/);
});
