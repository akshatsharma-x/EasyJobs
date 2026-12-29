import { expect, test, type Page } from "@playwright/test";

const VIEWPORTS = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "mobile", width: 390, height: 844 },
] as const;
const THEMES = ["light", "dark"] as const;
/** W3: `SHOT_SET=before` → screenshots/before/, otherwise screenshots/after/. */
const OUT = process.env.SHOT_SET === "before" ? "screenshots/before" : "screenshots/after";

/** Scroll through the page so lazy logos/cards load, then return to the top. */
async function loadLazyImages(page: Page): Promise<void> {
  await page.evaluate(async () => {
    const step = Math.round(window.innerHeight * 0.75);
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 70));
    }
    window.scrollTo(0, 0);
  });
}

async function settle(page: Page, ready?: string): Promise<void> {
  await page.waitForLoadState("networkidle").catch(() => undefined);
  if (ready) await page.locator(ready).first().waitFor({ state: "visible", timeout: 15_000 }).catch(() => undefined);
  await page.evaluate(() => document.fonts.ready);
  await loadLazyImages(page);
  await page.waitForFunction(() => !document.querySelector(".skeleton"), null, { timeout: 10_000 }).catch(() => undefined);
  await page.waitForLoadState("networkidle").catch(() => undefined);
  await page.waitForTimeout(450);
}

async function seedSaved(page: Page): Promise<void> {
  await page.goto("/jobs");
  await settle(page, "[data-testid=job-card]");
  const buttons = page.locator("[data-testid=job-card] [data-testid=save-job]");
  for (let i = 0; i < 5; i++) await buttons.nth(i).click();
  await page.evaluate(() => {
    const raw = localStorage.getItem("easyjobs:saved");
    if (!raw) return;
    const data = JSON.parse(raw) as { state: { entries: Record<string, { status: string; notes: string }>; order: string[] } };
    const statuses = ["interviewing", "applied", "saved", "offer", "applied"];
    data.state.order.forEach((id, i) => {
      const entry = data.state.entries[id];
      if (!entry) return;
      entry.status = statuses[i] ?? "saved";
      if (i === 0) entry.notes = "Referral from Ananya · system design round on Friday";
    });
    localStorage.setItem("easyjobs:saved", JSON.stringify(data));
  });
}

for (const vp of VIEWPORTS) {
  for (const theme of THEMES) {
    test.describe(`${vp.name} ${theme}`, () => {
      test.use({ viewport: { width: vp.width, height: vp.height }, colorScheme: theme, deviceScaleFactor: 1 });
      const shot = (page: Page, name: string, fullPage = false) =>
        page.screenshot({ path: `${OUT}/${name}-${vp.name}-${theme}.png`, fullPage });

      test("home", async ({ page }) => {
        await page.goto("/");
        await settle(page, "[data-testid=live-strip]");
        await shot(page, "home", vp.name === "desktop");
      });

      test("jobs with filters", async ({ page }) => {
        await page.goto("/jobs?level=intern,fresher&mode=hybrid,remote&location=Bengaluru,Remote&sort=newest");
        await settle(page, "[data-testid=job-card]");
        await shot(page, "jobs");
      });

      test("job page", async ({ page }) => {
        await page.goto("/jobs?level=intern");
        await settle(page, "[data-testid=job-card]");
        const href = await page.locator("[data-testid=job-card] [data-testid=job-title]").first().getAttribute("href");
        await page.goto(href ?? "/jobs");
        await settle(page, "[data-testid=job-page]");
        await shot(page, "job", vp.name === "desktop");
      });

      test("companies", async ({ page }) => {
        await page.goto("/companies");
        await settle(page, "[data-testid=companies-grid]");
        await shot(page, "companies");
      });

      test("saved", async ({ page }) => {
        await seedSaved(page);
        await page.goto("/saved");
        await settle(page, "[data-testid=saved-row]");
        await shot(page, "saved");
      });

      test("empty state", async ({ page }) => {
        await page.goto("/jobs?q=zzzzqqq&location=Atlantis");
        await settle(page, "[data-testid=empty-state]");
        await shot(page, "empty");
      });

      test("not-found (error page)", async ({ page }) => {
        const res = await page.goto("/jobs/this-job-does-not-exist");
        expect(res?.status()).toBe(404);
        await settle(page);
        await shot(page, "not-found");
      });

      test("loading state", async ({ page }) => {
        // Hold the hydration scripts back for a moment: the saved tracker's server-rendered skeleton stays on
        // screen until the store rehydrates, which is exactly the loading state a slow connection would see.
        await page.route("**/_next/static/chunks/*.js", async (route) => {
          await new Promise((r) => setTimeout(r, 2500));
          await route.continue();
        });
        await page.goto("/saved", { waitUntil: "domcontentloaded" });
        await page.locator(".skeleton").first().waitFor({ state: "visible", timeout: 5000 }).catch(() => undefined);
        await page.evaluate(() => document.fonts.ready);
        await page.waitForTimeout(150);
        await shot(page, "loading");
        await page.unroute("**/_next/static/chunks/*.js");
      });
    });
  }
}
