import { test, expect } from '../../utils/fixtures';

test.describe('DT-7: API - Product Search via Keyword Parameters', () => {

  const searchKeywords = ['top', 'tshirt', 'jean', 'TOP'];

  for (const keyword of searchKeywords) {
    test(`Search with keyword "${keyword}" @api @functional @high`, async ({ apiUtils }) => {
      const response = await apiUtils.searchProduct(keyword);
      expect(response.status()).toBe(200);
      
      const body = await response.json();
      expect(body.responseCode).toBe(200);
      expect(body.products).toBeDefined();
      expect(Array.isArray(body.products)).toBeTruthy();
      
      if (body.products.length > 0) {
        const product = body.products[0];
        expect(product).toHaveProperty('id');
        expect(product).toHaveProperty('name');
        expect(product).toHaveProperty('price');
        expect(product).toHaveProperty('brand');
        expect(product).toHaveProperty('category');
      }
    });
  }

  test('Search with missing keyword parameter @api @functional @medium', async ({ apiUtils }) => {
    const response = await apiUtils.searchProduct();
    // Assuming API returns 200 with error details or 400
    const body = await response.json();
    if(response.status() === 200) {
        expect(body.responseCode).toBe(400);
        expect(body.message).toContain('Bad request, search_product parameter is missing');
    } else {
        expect(response.status()).toBe(400);
    }
  });
});
