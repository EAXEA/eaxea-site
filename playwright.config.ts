import { defineConfig, devices } from "@playwright/test";

// Layout tests run in a real browser against the production build, because
// the bugs they guard (a header that snaps sideways on scroll, a page that
// scrolls horizontally on a phone) only exist once CSS is actually laid out.
// Run `npm run build` first; `npm run test:e2e` then starts the server itself.
const port = 3211;

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? "github" : "list",
  use: {
    baseURL: `http://127.0.0.1:${port}`,
    trace: "retain-on-failure",
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: {
    command: `npm run start -- --hostname 127.0.0.1 --port ${port}`,
    url: `http://127.0.0.1:${port}`,
    // Never reuse: a leftover server from an earlier build answers with stale
    // pages (a brand-new case 404s) and the run looks broken for no reason.
    reuseExistingServer: false,
    timeout: 60_000,
  },
});
