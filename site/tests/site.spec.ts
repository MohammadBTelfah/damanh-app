import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { content, LANGS } from "../lib/content";

const NO_LINKS = "http://localhost:3202";

const opacity = (page: Page, selector: string) =>
  page.locator(selector).first().evaluate((el) => Number(getComputedStyle(el).opacity));

async function scrollThrough(page: Page) {
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < height; y += 700) {
    await page.evaluate((top) => window.scrollTo({ top, behavior: "instant" }), y);
    await page.waitForTimeout(60);
  }
}

for (const lang of LANGS) {
  const t = content[lang];

  test.describe(lang, () => {
    test("language, direction and search tags", async ({ page }) => {
      await page.goto(t.path);
      await expect(page.locator("html")).toHaveAttribute("lang", lang);
      await expect(page.locator("html")).toHaveAttribute("dir", t.dir);
      await expect(page).toHaveTitle(t.meta.title);
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", new RegExp(`${lang === "en" ? "/en" : ":3200/?"}$`));
      await expect(page.locator('link[hreflang="ar"]')).toHaveCount(1);
      await expect(page.locator('link[hreflang="en"]')).toHaveCount(1);
      const image = await page.locator('meta[property="og:image"]').first().getAttribute("content");
      expect((await page.request.get(new URL(image!).pathname)).status()).toBe(200);
    });

    test("no sideways scroll, no console or CSP errors", async ({ page }) => {
      const errors: string[] = [];
      page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
      page.on("pageerror", (e) => errors.push(e.message));
      await page.goto(t.path);
      await scrollThrough(page);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
      expect(await page.locator("img").evaluateAll((all) => all.filter((i) => !(i as HTMLImageElement).naturalWidth).length)).toBe(0);
      expect(errors).toEqual([]);
    });

    test("the drawing follows the scroll, forwards and back", async ({ page }) => {
      await page.goto(t.path);
      const to = async (selector: string) => {
        await page.locator(selector).first().evaluate((el) => window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - innerHeight * 0.2, behavior: "instant" }));
      };
      await to('[data-scene="stone"]');
      await expect.poll(() => opacity(page, '[data-scenes="stone total"]')).toBe(1);
      expect(await opacity(page, '[data-scenes="offers"]')).toBe(0);
      await to('[data-scene="end"]');
      await expect.poll(() => opacity(page, '[data-stage="4"] [data-piece]:last-child')).toBe(1);
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
      await expect.poll(() => opacity(page, '[data-stage="1"] [data-piece]')).toBe(0);
      await expect.poll(() => opacity(page, '[data-scenes="stone total"]')).toBe(0);
    });

    test("scripts only animate transform and opacity", async ({ page }) => {
      await page.goto(t.path);
      await scrollThrough(page);
      const used = await page.locator("[data-scenes], [data-plan], [data-piece]").evaluateAll((all) => [
        ...new Set(all.flatMap((el) => Array.from((el as SVGElement).style))),
      ]);
      const allowed = ["opacity", "transform", "transform-origin", "translate", "rotate", "scale", "visibility"];
      expect(used.filter((p) => !allowed.includes(p))).toEqual([]);
      expect(used).toContain("opacity");
    });

    test("reduced motion shows a still, complete page", async ({ browser }, info) => {
      const context = await browser.newContext({ ...info.project.use, reducedMotion: "reduce" });
      const page = await context.newPage();
      await page.goto(t.path);
      await expect(page.locator("svg.still")).toHaveCount(4);
      for (const figure of await page.locator("svg.still").all()) await expect(figure).toBeVisible();
      await expect(page.locator(".stage")).toHaveCSS("position", "static");
      await page.waitForTimeout(400);
      expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
      expect(await page.locator(".still [data-piece]").evaluateAll((all) => all.filter((e) => getComputedStyle(e).opacity !== "1").length)).toBe(0);
      expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
      await context.close();
    });

    test("accessibility", async ({ page }) => {
      await page.goto(t.path);
      await page.waitForTimeout(2000);
      expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
    });

    test("keyboard", async ({ page }) => {
      await page.goto(t.path);
      await page.keyboard.press("Tab");
      await expect(page.locator(".skip")).toBeFocused();
      await expect(page.locator(".skip")).toBeInViewport();
      await page.keyboard.press("Enter");
      await expect(page.locator("#main")).toBeFocused();
      await page.keyboard.press("Tab");
      await expect(page.locator(".hero .btn")).toBeFocused();
    });

    test("links show only when set", async ({ page }) => {
      await page.goto(t.path);
      await expect(page.locator(".btn")).toHaveCount(2);
      await expect(page.locator(".btn").first()).toHaveAttribute("href", "https://example.com/damanah.apk");
      await expect(page.locator('a[href*="github.com"]')).toHaveCount(2);
      await page.goto(NO_LINKS + t.path);
      await expect(page.locator(".btn")).toHaveCount(0);
      await expect(page.locator('a[href*="github.com"]')).toHaveCount(0);
      await expect(page.getByText(t.soon)).toBeVisible();
    });
  });
}

test("language switch", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "English" }).click();
  await expect(page).toHaveURL(/\/en$/);
  await page.getByRole("link", { name: "العربية" }).click();
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
});

test("security headers and addresses", async ({ request }) => {
  const res = await request.get("/");
  const h = res.headers();
  expect(h["strict-transport-security"]).toContain("max-age=63072000");
  expect(h["x-frame-options"]).toBe("DENY");
  expect(h["x-content-type-options"]).toBe("nosniff");
  expect(h["x-powered-by"]).toBeUndefined();
  const csp = h["content-security-policy"];
  expect(csp).toContain("frame-ancestors 'none'");
  expect(csp).not.toContain("unsafe-inline");
  expect(csp).not.toContain("unsafe-eval");
  expect((await request.get("/")).headers()["content-security-policy"]).not.toBe(csp); // a new nonce each time
  expect((await request.get("/ar", { maxRedirects: 0 })).status()).toBe(308);
  expect((await request.get("/fr")).status()).toBe(404);
  expect((await request.get("/robots.txt")).status()).toBe(200);
  expect(await (await request.get("/sitemap.xml")).text()).toContain("/en");
});
