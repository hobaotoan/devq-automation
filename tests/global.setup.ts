import { test as setup, expect } from '@playwright/test';
import { ApiUtils } from '../utils/ApiUtils';

setup('Setup default test user', async ({ request }) => {
  const email = process.env.VALID_USER_EMAIL || 'testautomationuser123@example.com';
  const password = process.env.VALID_USER_PASSWORD || 'SecretPassword123!';
  const name = process.env.VALID_USER_NAME || 'Test Automation';

  const apiUtils = new ApiUtils(request);
  
  // Try to create the user, ignore if already exists
  await apiUtils.createAccount({
    name: name,
    email: email,
    password: password,
    title: 'Mr',
    birth_date: '1',
    birth_month: '1',
    birth_year: '2000',
    firstname: 'Test',
    lastname: 'Automation',
    company: 'DevQ',
    address1: '123 Main St',
    country: 'United States',
    zipcode: '12345',
    state: 'NY',
    city: 'New York',
    mobile_number: '1234567890'
  });
});
