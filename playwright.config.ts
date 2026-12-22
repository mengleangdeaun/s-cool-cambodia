import { defineConfig, devices } from "@playwright/test";

const PORT = Number(process.env.PORT ?? 3100);
const baseURL = process.env.BASE_URL ?? `http://localhost:${PORT}`;
// Optional: point Chromium-based projects at a preinstalled browser.
const executablePath = process.env.PW_CHROMIUM_PATH || undefined;

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: process.env.CI ? [["github"], ["html", { open: "never" }]] : [["list"]],
  // Visual baselines are platform-specific: run them only where asked (VISUAL=1).
  grepInvert: process.env.VISUAL ? undefined : /@visual/,
  use: {
    baseURL,
    trace: "on-first-retry",
  },
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"], launchOptions: { executablePath } } },
    { name: "mobile-chrome", use: { ...devices["Pixel 7"], launchOptions: { executablePath } } },
    { name: "mobile-safari", use: { ...devices["iPhone 14"] } },
  ],
  // Tests run against a production build, like the real site.
  webServer: process.env.BASE_URL
    ? undefined
    : {
        command: `npm run build && npx next start -p ${PORT}`,
        url: baseURL,
        timeout: 240_000,
        reuseExistingServer: !process.env.CI,
        env: { KEYSTATIC_LOCAL_EDITOR: "1", NEXT_TELEMETRY_DISABLED: "1" },
      },
});
