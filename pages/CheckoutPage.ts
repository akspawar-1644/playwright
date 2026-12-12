import { Page, expect } from '@playwright/test';

export class CheckoutPage {
  constructor(private readonly page: Page) {}

  async enterCustomerInformation(firstName: string, lastName: string, postalCode: string) {
    await this.page.getByPlaceholder('First Name').fill(firstName);
    await this.page.getByPlaceholder('Last Name').fill(lastName);
    await this.page.getByPlaceholder('Zip/Postal Code').fill(postalCode);
    await this.page.getByRole('button', { name: 'Continue' }).click();
  }

  async continueWithoutCustomerInformation() {
    await this.page.getByRole('button', { name: 'Continue' }).click();
  }

  async expectCustomerInformationError(message: string) {
    await expect(this.page.locator('[data-test="error"]')).toHaveText(message);
  }

  async expectOverview(paymentMethod: string, total: string) {
    await expect(this.page).toHaveURL(/\/checkout-step-two\.html$/);
    await expect(this.page.getByText(paymentMethod)).toBeVisible();
    await expect(this.page.getByText(total)).toBeVisible();
  }

  async finish() {
    await this.page.getByRole('button', { name: 'Finish' }).click();
  }

  async cancel() {
    await this.page.getByRole('button', { name: 'Cancel' }).click();
  }
}
