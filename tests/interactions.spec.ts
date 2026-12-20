import { test, expect } from "@playwright/test";
import { isContactCategory } from "../lib/contact";

test.describe("phone only", () => {
  test.skip(({ isMobile }) => !isMobile, "phone layout");

  test("menu opens, locks the page, and closes with Escape", async ({ page }) => {
    await page.goto("/");
    const button = page.locator('button[aria-controls="mobile-menu"]');
    await expect(button).toHaveAttribute("aria-expanded", "false");
    await button.tap();
    await expect(button).toHaveAttribute("aria-expanded", "true");
    const menu = page.locator("#mobile-menu");
    await expect(menu.getByRole("link", { name: "Events" })).toBeVisible();
    expect(await page.evaluate(() => document.body.style.overflow)).toBe("hidden");
    await page.keyboard.press("Escape");
    await expect(button).toHaveAttribute("aria-expanded", "false");
    await expect(menu).toHaveCount(0);
    expect(await page.evaluate(() => document.body.style.overflow)).toBe("");
  });

  test("footer and policy links are easy to tap (44px)", async ({ page }) => {
    await page.goto("/");
    const heights = await page
      .locator("footer nav a")
      .evaluateAll((links) => links.map((a) => [a.textContent?.trim(), a.getBoundingClientRect().height] as const));
    const small = heights.filter(([, h]) => h < 44);
    expect(small, "footer links shorter than 44px").toEqual([]);
  });

  for (const path of ["/events", "/governance"]) {
    test(`tables on ${path} fit the screen`, async ({ page }) => {
      await page.goto(path);
      const tooWide = await page
        .locator("table")
        .evaluateAll((tables) => tables.filter((t) => t.getBoundingClientRect().width > window.innerWidth).length);
      expect(tooWide).toBe(0);
      const scrollers = await page
        .locator("table")
        .evaluateAll((tables) =>
          tables.filter((t) => t.parentElement && t.parentElement.scrollWidth > t.parentElement.clientWidth + 1).length
        );
      expect(scrollers, "tables that scroll sideways").toBe(0);
    });
  }
});

test("FAQ answers are in the HTML and open and close", async ({ page, request }) => {
  const html = await (await request.get("/faqs")).text();
  expect(html).toContain("Section 8 not-for-profit company");
  await page.goto("/faqs");
  const first = page.locator("main button[aria-expanded]").first();
  await expect(first).toHaveAttribute("aria-expanded", "false");
  await first.click();
  await expect(first).toHaveAttribute("aria-expanded", "true");
  const panel = page.locator(`#${await first.getAttribute("aria-controls")}`);
  await expect(panel).toBeVisible();
  await first.click();
  await expect(first).toHaveAttribute("aria-expanded", "false");
  await expect(panel).toBeHidden();
});

test("contact form refuses an empty message without sending anything", async ({ page }) => {
  let sent = false;
  page.on("request", (r) => {
    if (r.url().includes("/api/contact")) sent = true;
  });
  await page.goto("/contact_us");
  await page.getByRole("button", { name: /send message/i }).click();
  const invalid = await page.locator("form :invalid").evaluateAll((els) => els.map((e) => (e as HTMLInputElement).name));
  expect(invalid).toEqual(expect.arrayContaining(["name", "email", "message"]));
  expect(sent).toBe(false);
});

test("contact API rejects bad input", async ({ request }) => {
  const empty = await request.post("/api/contact", { data: {} });
  expect(empty.status()).toBe(400);
  const badEmail = await request.post("/api/contact", { data: { name: "Test", email: "nope", message: "hello there" } });
  expect(badEmail.status()).toBe(400);
  // Valid JSON that is not an object used to crash the route with a 500.
  for (const body of ["null", "[]", '"text"', "42"]) {
    const res = await request.post("/api/contact", { data: body, headers: { "Content-Type": "application/json" } });
    expect(res.status(), `body ${body}`).toBe(400);
  }
});

test("contact topics accept only the listed categories", () => {
  expect(isContactCategory("partnership")).toBe(true);
  for (const value of ["toString", "__proto__", "constructor", "", null, 1]) {
    expect(isContactCategory(value), String(value)).toBe(false);
  }
});

test("keyboard users see where focus is", async ({ page, isMobile }) => {
  test.skip(isMobile, "keyboard test runs on desktop");
  await page.goto("/");
  for (let i = 0; i < 6; i++) {
    await page.keyboard.press("Tab");
    const visible = await page.evaluate(() => {
      const el = document.activeElement as HTMLElement | null;
      if (!el || el === document.body) return true;
      const s = getComputedStyle(el);
      return (s.outlineStyle !== "none" && parseFloat(s.outlineWidth) > 0) || s.boxShadow !== "none";
    });
    expect(visible, `focus ring on tab stop ${i + 1}`).toBe(true);
  }
});
