import { expect, test } from "@playwright/test";

test("home page explains the website and exposes an accessible theme choice", async ({ page }) => {
  await page.goto("/");

  await expect(page).toHaveTitle(/Bynox Ecosystem Hub/);
  await expect(page.getByRole("heading", { level: 1, name: "The Bynox ecosystem, in one place." })).toBeVisible();
  await expect(page.getByLabel("Color theme")).toHaveValue("system");
});

test("theme selection persists and the compact shell does not overflow", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");

  const theme = page.getByRole("combobox", { name: "Color theme" });
  await expect(page.locator("html")).not.toHaveAttribute("data-theme");
  await theme.selectOption("light");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");

  await page.reload();
  await expect(theme).toHaveValue("light");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);

  await theme.selectOption("system");
  await expect(page.locator("html")).not.toHaveAttribute("data-theme");
});
