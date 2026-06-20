import { test, expect } from '@playwright/test';

test('user can register and then login successfully', async ({ page }) => {
  const randomId = Math.floor(Math.random() * 10000);
  const fullName = `Test User ${randomId}`;
  const email = `testuser${randomId}@example.com`;
  const password = '1234';

  // Step 1: Register
  await page.goto('/Register');

  await page.fill('input#username', fullName);
  await page.fill('input#email', email);
  await page.fill('input#password', password);
  await page.fill('input#passConfirm', password);

  await page.click('button:has-text("Crear cuenta")');

  // Step 2: Verify redirect to Login
  await expect(page).toHaveURL(/\/Login/i);

  // Step 3: Login
  await page.fill('input#email', email);
  await page.fill('input#password', password);

  await page.click('button:has-text("Ingresar")');

  // Step 4: Verify arrival at Home
  await expect(page).toHaveURL(/\/Home/i);
});
