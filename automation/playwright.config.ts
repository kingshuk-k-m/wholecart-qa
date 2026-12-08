import { defineConfig } from '@playwright/test';

const BASE_URL = process.env.WC_BASE_URL || 'http://13.200.185.1/c/kingshuk-0d6041';

export default defineConfig({
  testDir: './tests',
  timeout: 30000,
  expect: {
    timeout: 8000,
  },
  fullyParallel: false,
  retries: 0,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: BASE_URL,
    headless: true,
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
    extraHTTPHeaders: {
      Accept: 'application/json',
    },
  },
});
