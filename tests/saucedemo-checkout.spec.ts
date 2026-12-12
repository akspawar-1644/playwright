import { expect, test } from '../fixtures/test';
import { CartPage } from '../pages/CartPage';
import { CheckoutCompletePage } from '../pages/CheckoutCompletePage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { InventoryPage } from '../pages/InventoryPage';
import { LoginPage } from '../pages/LoginPage';
import {
  checkoutValidationCases,
  customer,
  credentials,
  loginErrors,
  products,
} from '../utils/test-data';

test.describe('SauceDemo login validation', () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  test.beforeEach(async ({ page }) => {
    await new LoginPage(page).open();
  });

  test('standard user can log in', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.login(credentials.standardUser.username, credentials.standardUser.password);
    await loginPage.expectLoggedIn();
  });

  test('requires a username', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.login('', credentials.standardUser.password);
    await loginPage.expectLoginError(loginErrors.usernameRequired);
  });

  test('requires a password', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.login(credentials.standardUser.username, '');
    await loginPage.expectLoginError(loginErrors.passwordRequired);
  });

  test('rejects invalid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.login(credentials.invalid.username, credentials.invalid.password);
    await loginPage.expectLoginError(loginErrors.invalidCredentials);
  });

  test('prevents a locked-out user from logging in', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.login(credentials.lockedOutUser.username, credentials.lockedOutUser.password);
    await loginPage.expectLoginError(loginErrors.lockedOut);
  });
});

test.describe('SauceDemo authenticated shopping flows', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/inventory.html');
    await new InventoryPage(page).expectLoaded();
  });

  test('shows all products and sorts prices in both directions', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.expectProductCount(6);

    await inventoryPage.sortBy('az');
    await inventoryPage.expectFirstProduct('Sauce Labs Backpack');

    await inventoryPage.sortBy('za');
    await inventoryPage.expectFirstProduct('Test.allTheThings() T-Shirt (Red)');

    await inventoryPage.sortBy('lohi');
    await inventoryPage.expectFirstProduct('Sauce Labs Onesie');

    await inventoryPage.sortBy('hilo');
    await inventoryPage.expectFirstProduct('Sauce Labs Fleece Jacket');
  });

  test('adds and removes a selected product from the cart', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);

    await inventoryPage.addToCart(products.backpack.name);
    await inventoryPage.expectCartBadge(1);
    await inventoryPage.openCart();
    await cartPage.expectItem(products.backpack.name);
    await cartPage.expectItemCount(1);

    await cartPage.removeItem(products.backpack.name);
    await cartPage.expectItemCount(0);
    await expect(page.locator('.shopping_cart_badge')).toHaveCount(0);
  });

  for (const validationCase of checkoutValidationCases) {
    test(`requires ${validationCase.field} before checkout can continue`, async ({ page }) => {
      const inventoryPage = new InventoryPage(page);
      const cartPage = new CartPage(page);
      const checkoutPage = new CheckoutPage(page);

      await inventoryPage.addToCart(products.backpack.name);
      await inventoryPage.openCart();
      await cartPage.checkout();
      await checkoutPage.enterCustomerInformation(
        validationCase.firstName,
        validationCase.lastName,
        validationCase.postalCode,
      );
      await checkoutPage.expectCustomerInformationError(validationCase.error);
    });
  }

  test('can cancel checkout and return to the cart', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await inventoryPage.addToCart(products.backpack.name);
    await inventoryPage.openCart();
    await cartPage.checkout();
    await checkoutPage.cancel();

    await cartPage.expectItem(products.backpack.name);
    await cartPage.expectItemCount(1);
  });

  test('completes checkout with the correct order total', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);
    const completionPage = new CheckoutCompletePage(page);

    await inventoryPage.addToCart(products.backpack.name);
    await inventoryPage.openCart();
    await cartPage.expectItem(products.backpack.name);
    await cartPage.checkout();

    await checkoutPage.enterCustomerInformation(
      customer.firstName,
      customer.lastName,
      customer.postalCode,
    );
    await checkoutPage.expectOverview('SauceCard #31337', products.backpack.totalWithTax);
    await expect(page.getByText('Item total: $29.99')).toBeVisible();
    await expect(page.getByText('Tax: $2.40')).toBeVisible();

    await checkoutPage.finish();
    await completionPage.expectSuccess();
    await completionPage.expectBackHomeButton();
  });

  test('logs out and redirects protected inventory to login', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.openMenu();
    await page.locator('#logout_sidebar_link').click();

    await expect(page).toHaveURL('/');
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();

    await page.goto('/inventory.html');
    await expect(page).toHaveURL('/');
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
  });
});
