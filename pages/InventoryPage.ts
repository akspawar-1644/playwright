import { Page, expect } from '@playwright/test';

export class InventoryPage {
  constructor(private readonly page: Page) {}

  async expectLoaded() {
    await expect(this.page).toHaveURL(/\/inventory\.html$/);
    await expect(this.page.getByText('Products')).toBeVisible();
  }

  async expectProductCount(count: number) {
    await expect(this.page.locator('.inventory_item')).toHaveCount(count);
  }

  async sortBy(option: 'az' | 'za' | 'lohi' | 'hilo') {
    await this.page.locator('[data-test="product-sort-container"]').selectOption(option);
  }

  async expectFirstProduct(name: string) {
    await expect(this.page.locator('.inventory_item_name').first()).toHaveText(name);
  }

  async addToCart(productName: string) {
    const product = this.page.locator('.inventory_item').filter({ hasText: productName });
    await product.getByRole('button', { name: 'Add to cart' }).click();
  }

  async expectCartBadge(count: number) {
    await expect(this.page.locator('.shopping_cart_badge')).toHaveText(String(count));
  }

  async openCart() {
    await this.page.locator('[data-test="shopping-cart-link"]').click();
  }

  async openMenu() {
    await this.page.locator('#react-burger-menu-btn').click();
  }
}
