import { defineConfig } from "@playwright/test";

// Site tests. By default they start the production server on port 3100,
// so run `npm run build` first. To test another copy of the site instead, set
// PLAYWRIGHT_BASE_URL, e.g. PLAYWRIGHT_BASE_URL=https://upailabs.org npm test
// Locally they use the installed Google Chrome (channel "chrome"), so no browser
// download is needed; CI installs Chromium instead (see .github/workflows/site-tests.yml).
const external = process.env.PLAYWRIGHT_BASE_URL;
const channel = process.env.CI ? undefined : "chrome";

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["list"], ["html", { open: "never" }]] : "list",
  use: {
    baseURL: external ?? "http://localhost:3100",
    trace: "retain-on-failure",
    channel,
  },
  projects: [
    {
      name: "phone",
      use: {
        viewport: { width: 390, height: 844 },
        deviceScaleFactor: 2,
        isMobile: true,
        hasTouch: true,
        userAgent:
          "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Mobile Safari/537.36",
      },
    },
    { name: "desktop", use: { viewport: { width: 1440, height: 900 } } },
  ],
  webServer: external
    ? undefined
    : {
        command: "npm run start -- -p 3100",
        url: "http://localhost:3100",
        reuseExistingServer: !process.env.CI,
        timeout: 60_000,
      },
});
