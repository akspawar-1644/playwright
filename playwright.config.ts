import { defineConfig, devices } from '@playwright/test';

const authFile = 'playwright/.auth/user.json';
const baseURL = process.env.SAUCEDEMO_BASE_URL ?? 'https://www.saucedemo.com';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  reporter: process.env.CI
    ? [['github'], ['html', { open: 'never' }]]
    : [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL,
    trace: 'retain-on-failure',
    video: 'retain-on-failure',
  },

  projects: [
    {
      name: 'setup',
      testMatch: /auth\.setup\.ts/,
    },
    {
      name: 'chromium',
      dependencies: ['setup'],
      testMatch: '**/*.spec.ts',
      use: { ...devices['Desktop Chrome'], storageState: authFile },
    },
    {
      name: 'firefox',
      dependencies: ['setup'],
      testMatch: '**/*.spec.ts',
      use: { ...devices['Desktop Firefox'], storageState: authFile },
    },
    {
      name: 'webkit',
      dependencies: ['setup'],
      testMatch: '**/*.spec.ts',
      workers: 1,
      use: { ...devices['Desktop Safari'], storageState: authFile },
    },
  ],
});
