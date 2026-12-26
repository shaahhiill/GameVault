import {defineConfig, devices} from '@playwright/test';

/** Tests run against the built site in out/, with the same headers as the real host. Run `npm run build` first. */
export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  workers: 3,
  retries: process.env.CI ? 1 : 0,
  timeout: 120_000,
  // A busy computer can take several seconds per page, WebKit most of all.
  expect: {timeout: 15_000},
  reporter: [['list']],
  use: {baseURL: 'http://127.0.0.1:4321', trace: 'on-first-retry'},
  webServer: {command: 'node scripts/serve.mjs 4321', url: 'http://127.0.0.1:4321', reuseExistingServer: !process.env.CI},
  projects: [
    {name: 'chromium', use: devices['Desktop Chrome']},
    {name: 'firefox', use: devices['Desktop Firefox'], testMatch: 'flows.spec.ts'},
    {name: 'webkit', use: devices['Desktop Safari'], testMatch: 'flows.spec.ts'},
    {name: 'iphone', use: devices['iPhone 14'], testMatch: 'flows.spec.ts'},
  ],
});
