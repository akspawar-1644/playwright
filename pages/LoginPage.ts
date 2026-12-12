import { Page, expect } from '@playwright/test';

export class LoginPage {
  constructor(private readonly page: Page) {}

  async open() {
    await this.page.goto('/');
  }

  async login(username: string, password: string) {
    await this.page.getByPlaceholder('Username').fill(username);
    await this.page.getByPlaceholder('Password').fill(password);
    await this.page.getByRole('button', { name: 'Login' }).click();
  }

  async expectLoginError(message: string) {
    await expect(this.page.locator('[data-test="error"]')).toHaveText(message);
  }

  async expectLoggedIn() {
    await expect(this.page).toHaveURL(/\/inventory\.html$/);
    await expect(this.page.getByText('Products')).toBeVisible();
  }
}
