import { test as setup, expect } from '@playwright/test';
import path from 'path';
const { testUser } = require('../data/testData');


const authFile = path.join(__dirname, '../playwright/.auth/user.json');


setup('authenticate user1', async ({ page }) => {
  // Perform authentication steps. Replace these actions with your own.
  await page.goto('https://practicesoftwaretesting.com/');
  await page.getByRole('link', {name: 'Sign in'}).click();
  await page.getByPlaceholder('Your email').fill(testUser.email);
  await page.getByPlaceholder('Your password').fill(testUser.password);
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page.getByRole('heading', {name: 'My account'})).toBeVisible();

  // End of authentication steps.

  await page.context().storageState({ path: authFile });
});