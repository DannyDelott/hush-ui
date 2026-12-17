import { expect, test } from "@playwright/test";
test("the address copy action preserves the entire identifier", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/#Address");
  const basic = page.getByRole("region", { name: "Basic example" });
  await expect(basic.locator("bdi")).toHaveText("0x1234…5678");
  await basic.evaluate((node) => {
    document.addEventListener("click", () =>
      node.setAttribute("data-activated", "true"),
    );
  });
  await basic.getByRole("button", { name: "Copy address" }).click();
  await expect(basic).not.toHaveAttribute("data-activated", "true");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    "0x1234567890abcdef1234567890abcdef12345678",
  );
  await expect(basic.getByRole("status")).toHaveText("Copied");
});
test("the copy action announces denial", async ({ page, context }) => {
  await context.grantPermissions([]);
  await page.goto("/#CopyButton");
  const basic = page.getByRole("region", { name: "Basic example" });
  await basic.getByRole("button", { name: "Copy invitation code" }).click();
  await expect(basic.getByRole("status")).toHaveText("Copy failed");
});
test("amounts preserve precision and distinguish missing values, pending values and zero", async ({
  page,
}) => {
  await page.goto("/#FormattedNumber");
  await expect(
    page.getByText("1.000000000000000001 ETH", { exact: true }),
  ).toBeVisible();
  const states = page.getByRole("region", {
    name: "Missing and pending values",
  });
  await expect(
    states.getByRole("status", { name: "Loading value" }),
  ).toBeVisible();
  await expect(states.getByText("Zero during refresh")).toBeVisible();
  await expect(states.locator("dd")).toHaveText(["", "—", "$0"]);
});
test("a timer accepts a new deadline after expiry", async ({ page }) => {
  await page.clock.install();
  await page.goto("/#Countdown");
  const example = page.getByRole("region", { name: "Action after expiry" });
  const renew = example.getByRole("button", { name: "Request a new code" });
  await renew.click();
  await expect(example.getByRole("timer")).toHaveText("0:10");
  await page.clock.fastForward(11000);
  await expect(renew).toBeVisible();
});
test("asset artwork has a text fallback and an accessible network name", async ({
  page,
}) => {
  await page.goto("/#AssetIcon");
  await expect(
    page.getByRole("img", { name: "USDC on Ethereum" }),
  ).toBeVisible();
  const icon = page.getByRole("img", { name: "LINK" });
  await expect(icon).toHaveText("LI");
  await page.getByLabel("Include artwork").check();
  await expect(icon.locator("img")).toBeVisible();
});

test("market icons keep the first icon in front and match the row at each width", async ({
  page,
}) => {
  await page.goto("/#IconStack");
  const market = page.getByRole("table", { name: "Markets" });
  await expect(market.getByRole("cell")).toContainText("ETH / USDCx");
  await expect(market.getByRole("cell")).toContainText("0.05%");
  for (const [width, offset, gap] of [
    [1280, 19, 12],
    [390, 18, 8],
  ]) {
    await page.setViewportSize({ width, height: 800 });
    await market.scrollIntoViewIfNeeded();
    const icons = market.locator("img");
    await expect(icons).toHaveCount(2);
    const [a, b] = await icons.evaluateAll((nodes) =>
      nodes.map((node) => node.getBoundingClientRect()),
    );
    expect([a.width, a.height, b.width, b.height]).toEqual([24, 24, 24, 24]);
    expect(b.x - a.x).toBe(offset);
    const ticker = await market.getByText("ETH / USDCx").boundingBox();
    expect(ticker.x - b.right - 2).toBe(gap);
    const firstInFront = await icons.first().evaluate((icon) => {
      const box = icon.getBoundingClientRect();
      return (
        document.elementFromPoint(box.right - 2, box.y + box.height / 2) ===
        icon
      );
    });
    expect(firstInFront).toBe(true);
  }
});

test("a stack retains accessible names and AssetPair preserves its icon order", async ({
  page,
}) => {
  await page.goto("/#IconStack/inline-icons");
  const inline = page.getByRole("region", { name: "Inline icons" });
  await expect(inline.getByRole("img")).toHaveCount(3);
  await expect(inline.getByRole("img", { name: "DAI" })).toHaveText("DA");
  await page.goto("/#AssetPair/reverse-order");
  const sample = page.getByRole("region", { name: "Reverse order" });
  const icons = sample.getByRole("img");
  await expect(icons.first()).toHaveAccessibleName("BTC");
  await sample.getByRole("button", { name: "Reverse order" }).click();
  await expect(icons.first()).toHaveAccessibleName("ETH");
  const [left, right] = await icons.evaluateAll((nodes) =>
    nodes.map((node) => node.getBoundingClientRect()),
  );
  expect(left.right).toBeGreaterThan(right.left);
});

for (const width of [1280, 390]) {
  test(
    "asset and receipt layouts use the application scale at " + width,
    async ({ page, context }) => {
      await context.grantPermissions(["clipboard-read", "clipboard-write"]);
      await page.setViewportSize({ width, height: 860 });
      const desktop = width >= 800;
      const sample = page
        .getByRole("region", { name: "Basic example" })
        .locator(".stage");
      await page.goto("/#AssetLabel");
      const pill = sample.getByText("USDC", { exact: true });
      await expect(pill).toHaveCSS("height", "32px");
      await expect(pill).toHaveCSS("gap", "6px");
      await expect(pill).toHaveCSS("font-size", "14px");
      await page.goto("/#AssetPair");
      const title = sample.getByRole("heading");
      await expect(title).toHaveCSS("font-size", desktop ? "18px" : "22px");
      await expect(title).toHaveCSS("gap", desktop ? "7.2px" : "8px");
      await page.goto("/#ListRow");
      await expect(sample.getByText("ETH", { exact: true })).toHaveCSS(
        "font-size",
        desktop ? "12.6px" : "14px",
      );
      await expect(sample.getByText("0x1234…5678", { exact: true })).toHaveCSS(
        "font-size",
        desktop ? "10.8px" : "12px",
      );
      await page.goto("/#ExternalLink");
      const link = sample.getByRole("link").first();
      await expect(link).toHaveCSS("font-size", desktop ? "10.8px" : "12px");
      await expect(link).toHaveCSS("border-radius", "20px");
      await page.goto("/#Address");
      const address = sample.locator("bdi").locator("..");
      await expect(address).toHaveCSS("height", "44px");
      await address.click({ position: { x: 20, y: 22 } });
      await expect(sample.getByRole("status")).toHaveText("Copied");
      await page.goto("/#FormattedNumber");
      const loading = page.getByRole("status", { name: "Loading value" });
      await expect(loading).toHaveAttribute("aria-busy", "true");
      expect((await loading.locator("span").boundingBox()).height).toBeCloseTo(
        (desktop ? 14.4 : 16) * 0.85,
        1,
      );
    },
  );
}

test("asset rows support keyboard selection and restore the picker", async ({
  page,
}) => {
  await page.goto("/#AssetLabel/network-detail");
  const sample = page.getByRole("region", { name: "Network detail" });
  const trigger = sample.getByRole("button", { name: "USDC on Ethereum" });
  await trigger.press("Enter");
  const dialog = page.getByRole("dialog", { name: "Select asset" });
  const sol = dialog.getByRole("button", { name: "USDC on Solana" });
  await sol.press("Space");
  await expect(dialog).toBeHidden();
  await expect(
    sample.getByRole("button", { name: "USDC on Solana" }),
  ).toBeFocused();
});

test("copy fields show the same code they put on the clipboard", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/#CopyButton");
  const sample = page.getByRole("region", { name: "Basic example" });
  await sample.getByRole("button", { name: "Copy invitation code" }).click();
  await expect(sample.getByRole("status")).toHaveText("Copied");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toEqual(
    await sample.locator(".stage code").innerText(),
  );
});

test("static chips retain status colors and avatar placeholders stay circular", async ({
  page,
}) => {
  await page.goto("/#Chip/status-labels");
  const labels = page.getByRole("region", { name: "Status labels" });
  const color = (el) =>
    el.evaluate((node) => [
      getComputedStyle(node).color,
      getComputedStyle(node).backgroundColor,
    ]);
  const active = labels.getByText("Active", { exact: true });
  const expired = labels.getByText("Expired", { exact: true });
  const success = await color(active);
  const error = await color(expired);
  expect(success).not.toEqual(error);
  await active.hover();
  expect(await color(active)).toEqual(success);
  await expired.hover();
  expect(await color(expired)).toEqual(error);
  await page.goto("/#Skeleton/profile-placeholder");
  const avatar = page
    .getByRole("status", { name: "Loading asset details" })
    .locator('[aria-hidden="true"]')
    .first();
  const box = await avatar.boundingBox();
  expect(box.width).toBe(box.height);
  expect(
    await avatar.evaluate((el) =>
      parseFloat(getComputedStyle(el).borderRadius),
    ),
  ).toBeGreaterThanOrEqual(box.width / 2);
});

test("a shortened address offers the full value when clipboard access fails", async ({
  page,
  context,
}) => {
  await context.grantPermissions([]);
  await page.goto("/#shortenAddress/copy-the-full-address");
  const sample = page.getByRole("region", { name: "Copy the full address" });
  await sample.getByRole("button", { name: "Copy wallet address" }).click();
  const field = sample.getByRole("textbox");
  await expect(field).toBeFocused();
  expect(
    await field.evaluate((input) =>
      input.value.slice(input.selectionStart, input.selectionEnd),
    ),
  ).toBe("0x1234567890abcdef1234567890abcdef12345678");
});
