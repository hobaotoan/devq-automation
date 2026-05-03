import { test, expect } from '../../utils/fixtures';

test.describe('DT-4: Shopping - Product Purchase and Checkout Workflow', () => {
  const email = process.env.VALID_USER_EMAIL || 'testautomationuser123@example.com';
  const password = process.env.VALID_USER_PASSWORD || 'SecretPassword123!';

  test('Checkout flow @smoke @functional @critical', async ({ homePage, loginPage, productsPage, cartPage, checkoutPage, paymentPage, page }) => {
    // Precondition: Login
    await homePage.navigate('/login');
    await loginPage.login(email, password);

    // Add product to cart directly to avoid ad iframes
    await homePage.navigate('/products');
    await productsPage.addToCart(0);
    
    // We must wait for the modal to pop up to ensure item is added to cart
    await expect(page.locator('text=Your product has been added to cart.')).toBeVisible();
    await page.locator('text=Continue Shopping').click();

    // The modal logic seems problematic if it fails occasionally, or cart interaction is faster via API, but let's navigate to view_cart directly
    await homePage.navigate('/view_cart');

    // Cart Verification
    await expect(page).toHaveURL(/.*view_cart/);
    const cartItemsCount = await cartPage.cartItems.count();
    expect(cartItemsCount).toBeGreaterThan(0);

    // Checkout
    await cartPage.proceedToCheckoutBtn.click();
    await expect(page).toHaveURL(/.*checkout/);
    
    await expect(checkoutPage.deliveryAddress).toBeVisible();
    await checkoutPage.placeOrder('Test automation order');

    // Payment
    await expect(page).toHaveURL(/.*payment/);
    await paymentPage.pay({
      name: 'Test Automation',
      cardNumber: '4111111111111',
      cvc: '123',
      month: '12',
      year: '2025'
    });

    // Success
    await expect(paymentPage.orderPlacedText).toBeVisible();
  });
});
