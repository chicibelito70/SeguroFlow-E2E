import type { PlaywrightTestConfig } from '@playwright/test';

const config: PlaywrightTestConfig = {
  testDir: './tests/specs',
  timeout: 60_000,
  expect: {
    timeout: 10_000
  },
  use: {
    headless: false,
    viewport: { width: 390, height: 844 },
    actionTimeout: 15_000,
    ignoreHTTPSErrors: true,
    baseURL: 'https://unit.com.do'
  },
  reporter: [['list'], ['html', { outputFolder: 'playwright-report' }]]
};

export default config;
