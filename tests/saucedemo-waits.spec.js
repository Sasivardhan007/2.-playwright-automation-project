
const { test, expect } = require('@playwright/test');

test('Verify product add to cart', async ({ page }) => {

  await page.goto('https://www.saucedemo.com/');

  // Login
  await page.locator('#user-name').fill('standard_user');
  await page.locator('#password').fill('secret_sauce');
  await page.locator('#login-button').click();

  // Wait for products heading
  await expect(page.locator('.title'))
    .toHaveText('Products');

  // Add first product to cart
  await page.getByRole('button', {
    name: 'Add to cart'
  }).first().click();

  // Verify button changes
  await expect(page.getByRole('button', {
    name: 'Remove'
  }).first()).toBeVisible();

  // Verify cart count
  await expect(page.locator('.shopping_cart_badge'))
    .toHaveText('1');

});
