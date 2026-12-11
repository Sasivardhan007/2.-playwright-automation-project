const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');

test('Login using environment variables', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.open();

  await loginPage.login(
    process.env.SAUCE_USERNAME,
    process.env.SAUCE_PASSWORD
  );

  await expect(page).toHaveURL(/inventory/);
});