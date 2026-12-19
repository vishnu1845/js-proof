import { defineConfig, devices } from '@playwright/test';

// The smallest phone we support. A page that fits here fits everywhere.
const PHONE = { viewport: { width: 360, height: 780 } };

// END-TO-END CHECKS, against the real static build (run `npm run build` first),
// in the three engines readers use: V8 (Chromium), SpiderMonkey (Firefox), JavaScriptCore (WebKit)
export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env['CI'],
  // One retry everywhere: Firefox on Windows sometimes stalls opening or closing a browser context.
  // A test that passes only on retry is still reported as "flaky", so nothing is hidden.
  retries: 1,
  reporter: process.env['CI'] ? [['github'], ['line']] : 'line',
  use: {
    baseURL: 'http://localhost:4000',
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'], ...PHONE } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'], ...PHONE } },
    { name: 'webkit', use: { ...devices['Desktop Safari'], ...PHONE } },
  ],
  webServer: {
    command: 'node scripts/serve-static.mjs 4000',
    url: 'http://localhost:4000',
    reuseExistingServer: !process.env['CI'],
  },
});
