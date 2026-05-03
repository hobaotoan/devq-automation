import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductsPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  get searchInput() { return this.page.locator('#search_product'); }
  get searchButton() { return this.page.locator('#submit_search'); }
  get searchedProductsHeader() { return this.page.locator('text=Searched Products'); }
  get productCards() { return this.page.locator('.features_items .col-sm-4'); }
  
  async search(keyword: string) {
    await this.searchInput.fill(keyword);
    await this.searchButton.click();
  }

  async viewProduct(index: number = 0) {
    const product = this.productCards.nth(index);
    await product.locator('a:has-text("View Product")').click();
  }

  async addToCart(index: number = 0) {
    const product = this.productCards.nth(index);
    await product.scrollIntoViewIfNeeded();
    await product.locator('.add-to-cart').first().click({ force: true });
  }

  get continueShoppingBtn() { return this.page.locator('button:has-text("Continue Shopping")'); }
  get viewCartModalLink() { return this.page.locator('a:has-text("View Cart")'); }
}
