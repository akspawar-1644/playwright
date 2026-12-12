import { Page, expect } from '@playwright/test';

export class CartPage {
  constructor(private readonly page: Page) {}

  async expectItem(itemName: string) {
    await expect(this.page).toHaveURL(/\/cart\.html$/);
    await expect(this.page.getByText(itemName)).toBeVisible();
  }

  async expectItemCount(count: number) {
    await expect(this.page.locator('.cart_item')).toHaveCount(count);
  }

  async removeItem(itemName: string) {
    const item = this.page.locator('.cart_item').filter({ hasText: itemName });
    await item.getByRole('button', { name: 'Remove' }).click();
  }

  async checkout() {
    await this.page.getByRole('button', { name: 'Checkout' }).click();
  }

  async continueShopping() {
    await this.page.getByRole('button', { name: 'Continue Shopping' }).click();
  }
}
