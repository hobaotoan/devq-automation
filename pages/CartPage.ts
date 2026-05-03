import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  get cartItems() { return this.page.locator('#cart_info_table tbody tr'); }
  get proceedToCheckoutBtn() { return this.page.locator('text=Proceed To Checkout'); }
  
  async getCartItemDetails(index: number = 0) {
    const row = this.cartItems.nth(index);
    return {
      description: await row.locator('.cart_description h4 a').innerText(),
      price: await row.locator('.cart_price p').innerText(),
      quantity: await row.locator('.cart_quantity button').innerText(),
      total: await row.locator('.cart_total p').innerText()
    };
  }
}
