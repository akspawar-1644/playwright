import { Page, expect } from '@playwright/test';

export class CheckoutCompletePage {
  constructor(private readonly page: Page) {}

  async expectSuccess() {
    await expect(this.page).toHaveURL(/\/checkout-complete\.html$/);
    await expect(this.page.getByRole('heading', { name: 'Thank you for your order!' })).toBeVisible();
  }

  async expectBackHomeButton() {
    await expect(this.page.getByRole('button', { name: 'Back Home' })).toBeVisible();
  }
}
