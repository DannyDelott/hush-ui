import { expect, test } from "@playwright/test";

test("card headings follow the document outline and the header action updates the body", async ({
  page,
}) => {
  await page.goto("/#Card");
  const basic = page.getByRole("region", { name: "Basic example" });
  await expect(
    basic.getByRole("heading", { name: "Balance", level: 2 }),
  ).toBeVisible();
  await expect(basic.getByText("Personal account")).toBeVisible();
  await expect(basic.getByText("Updated at 10:25 UTC")).toBeVisible();

  const example = page.getByRole("region", { name: "Header actions" });
  await expect(
    example.getByRole("heading", { name: "Savings", level: 3 }),
  ).toBeVisible();
  await example.getByRole("button", { name: "Hide balance" }).click();
  await expect(example.getByRole("status")).toHaveText("Hidden");
  await example.getByRole("button", { name: "Show balance" }).press("Enter");
  await expect(example.getByRole("status")).toHaveText("825.00 USD");
});

test("card footer actions submit and reset the form without losing its saved name", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 780 });
  await page.goto("/#Card/account-form");
  const example = page.getByRole("region", { name: "Account form" });
  const input = example.getByLabel("Account name");
  await input.fill("Savings");
  await example.getByRole("button", { name: "Save name" }).click();
  await expect(example.getByRole("button", { name: "Saved" })).toBeDisabled();
  await input.fill("Another account");
  await example.getByRole("button", { name: "Cancel" }).click();
  await expect(input).toHaveValue("Savings");
  expect(
    await example.evaluate((node) => node.scrollWidth <= node.clientWidth),
  ).toBe(true);
});

test("separate card sections expand while a plain card still accepts direct children", async ({
  page,
}) => {
  await page.goto("/#Card/expandable-details");
  const example = page.getByRole("region", { name: "Expandable details" });
  await expect(example.getByText("Network fee")).toBeHidden();
  await example.getByText("Fee details").press("Enter");
  await expect(example.getByText("Network fee")).toBeVisible();
  await expect(example.getByText("25.04 USDC")).toBeVisible();
  const plain = page.getByRole("region", { name: "Plain surface" });
  await expect(plain.getByText("1,000 USD")).toBeVisible();
});
