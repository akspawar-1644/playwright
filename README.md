# SauceDemo Playwright Framework

Playwright end-to-end tests for the SauceDemo storefront, organized with Page Object Model classes, shared test data, reusable lifecycle hooks, and authenticated browser storage state.

## Requirements

- Node.js 20 or newer
- npm

## Install

```powershell
npm ci
npx playwright install
```

For Linux CI agents, install browser system dependencies with:

```bash
npx playwright install --with-deps
```

## Run

```powershell
npm run typecheck
npm test
```

`npm test` and `npm run test:all` run the suite on Chromium, Firefox, and WebKit. WebKit is limited to one worker for stability. Run one browser with `npm run test:chromium`, `npm run test:firefox`, or `npm run test:webkit`.

The default target is `https://www.saucedemo.com`. Set `SAUCEDEMO_BASE_URL` to test another compatible environment.

## Project layout

- `pages/` — page objects and UI interactions
- `fixtures/test.ts` — shared `beforeEach` and `afterEach` hooks; collects browser diagnostics and attaches them with a screenshot when a test fails
- `tests/` — authentication setup and test scenarios
- `utils/test-data.ts` — shared demo credentials and scenario data
- `playwright.config.ts` — browser projects, auth-state dependency, reporting, and failure trace/video settings

The setup project logs in with SauceDemo's public `standard_user` account and writes `playwright/.auth/user.json`. This generated state is git-ignored; do not commit it. Login validation tests explicitly use an empty storage state so they always exercise the login screen.

## Results

The HTML report is generated in `playwright-report/`:

```powershell
npm run report
```

Reports, test results, and generated authentication state are excluded from version control.
