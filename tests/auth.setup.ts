import { test as setup } from '../fixtures/test';
import { LoginPage } from '../pages/LoginPage';
import { credentials } from '../utils/test-data';

const authFile = 'playwright/.auth/user.json';

setup('authenticate standard user', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.login(credentials.standardUser.username, credentials.standardUser.password);
  await loginPage.expectLoggedIn();
  await page.context().storageState({ path: authFile });
});
