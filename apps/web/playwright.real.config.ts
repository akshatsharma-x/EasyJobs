import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { defineConfig, devices } from "@playwright/test";

/**
 * E2E against the REAL API (W2): builds the app with NEXT_PUBLIC_USE_MOCKS=0 pointed at E2E_API_URL (default: the
 * root .env API_URL, else http://localhost:4000) and starts it on E2E_PORT. The API must be running
 * (`pnpm dev`, or `pnpm --filter @easyjobs/api dev`) with real data (`pnpm scrape:once`).
 *   pnpm --filter @easyjobs/web e2e:real
 * Runs the data-agnostic mock-mode specs (e2e/) plus the real-data specs (e2e-real/).
 *
 * The default port is the port of WEB_ORIGIN in the root .env (the only browser origin the API's CORS accepts,
 * e.g. http://localhost:3010) — on any other port every browser fetch to the API is blocked and the data-driven
 * specs fail. Set E2E_PORT to override.
 */
function defaultPort(): number {
  try {
    const env = readFileSync(fileURLToPath(new URL("../../.env", import.meta.url)), "utf8");
    const origin = /^WEB_ORIGIN=(.+)$/m.exec(env)?.[1]?.trim().replace(/^["']|["']$/g, "").split(",")[0]?.trim();
    const port = origin ? new URL(origin).port : "";
    if (port) return Number(port);
  } catch {
    /* no root .env readable: fall back to the old default */
  }
  return 3011;
}
const port = Number(process.env.E2E_PORT ?? defaultPort());
const baseURL = process.env.E2E_BASE_URL ?? `http://localhost:${port}`;
const apiURL = (process.env.E2E_API_URL ?? process.env.API_URL ?? "http://localhost:4000").replace(/\/+$/, "");
process.env.E2E_API_URL = apiURL;

export default defineConfig({
  testDir: ".",
  testMatch: ["e2e/**/*.spec.ts", "e2e-real/**/*.spec.ts"],
  testIgnore: ["e2e/screens/**"],
  outputDir: "./test-results/e2e-real",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  workers: Number(process.env.E2E_WORKERS ?? (process.env.CI ? 2 : 4)),
  timeout: 90_000,
  // The UI total is compared against the live API over a real database; on a loaded or cold machine a first
  // filtered query can take seconds, so the assertion timeout is tunable for real-API runs.
  expect: { timeout: Number(process.env.E2E_EXPECT_TIMEOUT ?? 15_000) },
  reporter: [["list"], ["html", { open: "never", outputFolder: "playwright-report-real" }]],
  use: { baseURL, trace: "retain-on-failure", screenshot: "only-on-failure" },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } }, testIgnore: ["e2e/screens/**", "**/*.mobile.spec.ts"] },
    { name: "mobile", use: { ...devices["Pixel 7"], browserName: "chromium" }, testMatch: ["**/*.mobile.spec.ts"] },
  ],
  webServer: process.env.E2E_BASE_URL
    ? undefined
    : {
        command: `pnpm exec next build && pnpm exec next start --port ${port}`,
        url: baseURL,
        reuseExistingServer: !process.env.CI,
        timeout: 600_000,
        env: { NEXT_PUBLIC_USE_MOCKS: "0", NEXT_PUBLIC_API_URL: apiURL, API_URL: apiURL, NEXT_PUBLIC_SITE_URL: baseURL },
      },
});
