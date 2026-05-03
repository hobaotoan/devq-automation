import { test, expect } from '../../utils/fixtures';

test.describe('DT-3: Products - Product Search and Detail Information', () => {

  test('Search and view product @functional @high', async ({ homePage, productsPage, productDetailPage, page }) => {
    await homePage.navigate('/');
    // Navigate directly since clicking often triggers google ads iframe which breaks url matching
    await homePage.navigate('/products');

    await expect(page).toHaveURL(/.*products/);
    await expect(productsPage.productCards.first()).toBeVisible();

    const searchTerm = 'top';
    await productsPage.search(searchTerm);
    await expect(productsPage.searchedProductsHeader).toBeVisible();

    // Check if products are filtered
    const count = await productsPage.productCards.count();
    expect(count).toBeGreaterThan(0);

    // View product details
    await productsPage.viewProduct(0);
    
    await expect(productDetailPage.productName).toBeVisible();
    await expect(productDetailPage.productCategory).toBeVisible();
    await expect(productDetailPage.productPrice).toBeVisible();
    await expect(productDetailPage.productAvailability).toBeVisible();
    await expect(productDetailPage.productCondition).toBeVisible();
    await expect(productDetailPage.productBrand).toBeVisible();
  });
});
