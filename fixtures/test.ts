import { Page, test as base, expect } from '@playwright/test';

const browserDiagnostics = new WeakMap<Page, string[]>();

base.beforeEach(async ({ page }) => {
  const messages: string[] = [];
  browserDiagnostics.set(page, messages);

  page.on('console', (message) => {
    if (message.type() === 'error') {
      messages.push(`Console error: ${message.text()}`);
    }
  });
  page.on('pageerror', (error) => {
    messages.push(`Uncaught page error: ${error.stack ?? error.message}`);
  });
});

base.afterEach(async ({ page }, testInfo) => {
  console.log(`Test status: ${testInfo.status}, expected: ${testInfo.expectedStatus}`);
  if (testInfo.status === testInfo.expectedStatus) {
    return;
  }

  const messages = browserDiagnostics.get(page) ?? [];
  if (messages.length > 0) {
    await testInfo.attach('browser-diagnostics.txt', {
      body: messages.join('\n\n'),
      contentType: 'text/plain',
    });
  }

  if (!page.isClosed()) {
    await testInfo.attach('failure-screenshot.png', {
      body: await page.screenshot({ fullPage: true }),
      contentType: 'image/png',
    });
  }
});

export const test = base;
export { expect };
