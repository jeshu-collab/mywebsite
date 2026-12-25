import { test, expect } from "@playwright/test";
import { snapshotDays } from "../src/data/snapshot.js";

test.beforeEach(async ({ page }) => {
  await page.route("https://fonts.**", (route) => route.abort());
  await page.route("https://github-contributions-api.jogruber.de/**", (route) =>
    route.fulfill({ json: { contributions: snapshotDays } }),
  );
  await page.goto("/");
  await expect(page.locator("#sync")).toContainText("GitHub contributions through");
});

test("hover previews a date without moving the selected day", async ({ page }) => {
  const cells = page.locator("#map span");
  const slider = page.locator("#date");
  await cells.nth(20).click();
  await cells.nth(90).hover();
  await expect(slider).toHaveValue("20");
  await slider.press("ArrowRight");
  await expect(slider).toHaveValue("21");
  await page.route("https://github-contributions-api.jogruber.de/**", (route) =>
    route.fulfill({ status: 503 }),
  );
  await page.locator("#reload").click();
  await expect(page.locator("#sync")).toContainText("Saved GitHub activity");
  await expect(slider).toHaveValue("21");
});

test("the palette opens a filtered-out project and its keyboard demo", async ({ page }) => {
  await page.getByRole("button", { name: "AI & Creative" }).click();
  await expect(page.locator("#projects article:visible")).toHaveCount(5);
  await page.keyboard.press("Control+k");
  await page.getByRole("combobox").fill("SixPad");
  await page.keyboard.press("Enter");
  await expect(page.locator("#projects-sixpad")).toBeVisible();
  await page.getByRole("button", { name: "F2", exact: true }).press("Enter");
  await expect(page.locator(".pad + output")).toContainText("F2");
});

test("theme persists and sections fit mobile through desktop", async ({ page }) => {
  await page.locator("#theme").click();
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await expect(page.locator("nav a")).toHaveCount(8);
  await expect(page.locator("#projects article")).toHaveCount(9);
  for (const width of [375, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 850 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
  }
});
