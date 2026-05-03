import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductDetailPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  get productName() { return this.page.locator('.product-information h2'); }
  get productCategory() { return this.page.locator('.product-information p', { hasText: 'Category:' }); }
  get productPrice() { return this.page.locator('.product-information span span'); }
  get productAvailability() { return this.page.locator('.product-information p', { hasText: 'Availability:' }); }
  get productCondition() { return this.page.locator('.product-information p', { hasText: 'Condition:' }); }
  get productBrand() { return this.page.locator('.product-information p', { hasText: 'Brand:' }); }
  
  get addToCartBtn() { return this.page.locator('button.cart'); }
}
