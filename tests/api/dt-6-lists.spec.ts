import { test, expect } from '../../utils/fixtures';

test.describe('DT-6: API - Product and Brand Listings Retrieval', () => {

  test('GET products list @api @functional @high', async ({ apiUtils }) => {
    const response = await apiUtils.getProductsList();
    expect(response.status()).toBe(200);
    
    const body = await response.json();
    expect(body.products).toBeDefined();
    expect(Array.isArray(body.products)).toBeTruthy();
    expect(body.products.length).toBeGreaterThan(0);
    
    // Validate schema
    const product = body.products[0];
    expect(product).toHaveProperty('id');
    expect(product).toHaveProperty('name');
    expect(product).toHaveProperty('price');
    expect(product).toHaveProperty('brand');
    expect(product).toHaveProperty('category');
  });

  test('GET brands list @api @functional @high', async ({ apiUtils }) => {
    const response = await apiUtils.getBrandsList();
    expect(response.status()).toBe(200);
    
    const body = await response.json();
    expect(body.brands).toBeDefined();
    expect(Array.isArray(body.brands)).toBeTruthy();
    expect(body.brands.length).toBeGreaterThan(0);
  });

  test('Invalid method for products list @api @functional @low', async ({ request }) => {
    const response = await request.post('/api/productsList');
    // NOTE: The API might return 200 with an error code inside JSON based on the system behavior
    // Adjusting based on common API behavior for this app
    const body = await response.json();
    if(response.status() === 200) {
        expect(body.responseCode).toBe(405);
        expect(body.message).toContain('This request method is not supported');
    } else {
        expect(response.status()).toBe(405);
    }
  });
});
