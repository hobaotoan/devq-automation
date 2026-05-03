import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  get loginLink() { return this.page.locator('a[href="/login"]'); }
  get loggedInAsText() { return this.page.locator('text=Logged in as'); }
  get logoutLink() { return this.page.locator('a[href="/logout"]'); }
  get deleteAccountLink() { return this.page.locator('a[href="/delete_account"]'); }
  get productsLink() { return this.page.locator('a[href="/products"]'); }
  get contactUsLink() { return this.page.locator('a[href="/contact_us"]'); }
  get cartLink() { return this.page.locator('ul.nav >> a[href="/view_cart"]'); }

  async gotoLogin() {
    await this.loginLink.click();
  }
}
