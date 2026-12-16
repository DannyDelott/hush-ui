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
  const input = page.getByLabel("Amount", { exact: true });
  await input.fill("15.20");
  await expect(input).toHaveValue("15.20");
  await page.getByRole("button", { name: "Reset example" }).click();
  await expect(input).toHaveValue("1.25");
  await page.getByRole("button", { name: "Code", exact: true }).click();
  await page.getByRole("button", { name: "Copy", exact: true }).click();
  await expect(page.locator("pre")).toHaveText(
    await page.evaluate(() => navigator.clipboard.readText()),
  );
  await page.goBack();
  await expect(page.locator("h1")).toHaveText("Components");
});

test("mobile navigation links to each example in both modes", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 780 });
  await page.goto("/");
  await expect(page.locator(".grid a")).toHaveCount(12);
  const links = await page
    .locator(".grid a")
    .evaluateAll((nodes) => nodes.map((n) => n.hash));
  for (const mode of ["dark", "light"]) {
    for (const hash of links) {
      await page.getByRole("button", { name: "Toggle navigation" }).click();
      await page.locator('nav a[href="' + hash + '"]').click();
      await expect(page.locator(".stage")).toBeVisible();
      if (["#Card", "#Skeleton", "#Input"].includes(hash)) {
        await expect(page.getByText(/no custom props/)).toBeVisible();
      } else {
        await expect(page.locator("tbody tr").first()).toBeVisible();
      }
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBe(360);
    }
    await page
      .getByRole("button", {
        name: mode === "dark" ? "Use light theme" : "Use dark theme",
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
    Button: ["variant", "size", "type"],
    IconButton: ["aria-label", "variant", "size", "type"],
    AssetButton: ["icon", "type"],
  })) {
    await page.goto("/#" + name);
    await expect(page.locator("h1")).toHaveText(
      name.replace(/(.)(Button)/, "$1 $2"),
    );
    await expect(page.locator("th")).toHaveText(["Prop", "Type", "Default"]);
    await expect(page.locator("summary code")).toHaveText(props);
    await expect(
      page.locator("tbody tr").last().locator("td").last().locator("code"),
    ).toHaveText('"button"');
    await page.locator("summary").first().click();
    await expect(page.locator("details[open] div")).toBeVisible();
  }
});
test("asset selection uses a searchable dialog and updates the icon", async ({
  page,
}) => {
  await page.goto("/#AssetButton");
  const trigger = page.getByRole("button", { name: "ETH", exact: true });
  const image = await trigger.locator("img").getAttribute("src");
  await trigger.click();
  const dialog = page.getByRole("dialog");
  const search = dialog.getByRole("searchbox");
  await expect(search).toBeFocused();
  await search.fill("bitcoin");
  await dialog.getByRole("button", { name: /BTC/ }).click();
  await expect(dialog).not.toBeVisible();
  const selected = page.getByRole("button", { name: "BTC", exact: true });
  await expect(selected).toBeFocused();
  await expect(selected.locator("img")).not.toHaveAttribute("src", image);
  await selected.click();
  await expect(search).toHaveValue("");
  await page.keyboard.press("Escape");
  await expect(selected).toBeFocused();
});
