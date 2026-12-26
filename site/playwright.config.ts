import { defineConfig, devices } from "@playwright/test";

const server = (port: number, env: Record<string, string>) => ({
  command: `npx next start -p ${port}`,
  port,
  env: { APK_URL: "", GITHUB_URL: "", SITE_URL: "", ...env },
  reuseExistingServer: false,
});

// Run "npm run build" first. 3201 has both links set, 3202 has none.
export default defineConfig({
  testDir: "tests",
  fullyParallel: true,
  workers: 4,
  use: { baseURL: "http://localhost:3201" },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } } },
    { name: "mobile", use: { ...devices["Pixel 7"] } },
  ],
  webServer: [
    server(3201, { APK_URL: "https://example.com/damanah.apk", GITHUB_URL: "https://github.com/example/damanah" }),
    server(3202, {}),
  ],
});
