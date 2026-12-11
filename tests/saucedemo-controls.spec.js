
const { test, expect } = require('@playwright/test');

// Test 1: Dropdown
test('Verify dropdown selection', async ({ page }) => {

  await page.goto('https://the-internet.herokuapp.com/dropdown');

  await page.locator('#dropdown').selectOption('1');

  await expect(page.locator('#dropdown'))
    .toHaveValue('1');

});

// Test 2: Checkbox
test('Verify checkbox selection', async ({ page }) => {

  await page.goto('https://the-internet.herokuapp.com/checkboxes');

  const checkbox = page.locator('#checkboxes input').first();

  await checkbox.check();

  await expect(checkbox).toBeChecked();

});

// Test 3: Radio button
test('Verify radio button selection', async ({ page }) => {

  await page.goto('https://demoqa.com/automation-practice-form');

  const radio = page.locator('#gender-radio-1');

  await page.locator('label[for="gender-radio-1"]').click();

  await expect(radio).toBeChecked();

});
