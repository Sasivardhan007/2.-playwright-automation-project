import { test, expect } from '@playwright/test';

test('SauceDemo login test', async ({ page }) => {

    // Open SauceDemo
    await page.goto('https://www.saucedemo.com/');

    // Enter username
    await page.locator('#user-name').fill('standard_user');

    // Enter password
    await page.locator('#password').fill('secret_sauce');

    // Click login
    await page.locator('#login-button').click();

    // Verify successful login
    await expect(page).toHaveURL(/inventory/);

});


test('Invalid login test', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.locator('#user-name').fill('invalid_user');

    await page.locator('#password').fill('wrong_password');

    await page.locator('#login-button').click();

    await expect(page.locator('[data-test="error"]'))
        .toBeVisible();

});