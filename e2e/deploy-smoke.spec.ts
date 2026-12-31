import { test, expect } from '@playwright/test';

test('deployed site serves Home with zero uncaught errors', async ({ page }) => {
  const pageErrors: string[] = [];
  page.on('pageerror', (err) => pageErrors.push(err.message));

  const response = await page.goto('/', { waitUntil: 'domcontentloaded' });
  expect(response, 'Expected HTTP response from deployed URL').not.toBeNull();
  expect(response!.status()).toBeLessThan(400);
  await expect(page).toHaveTitle(/Joshua Muli/i);
  await expect(page.getByText(/Technology\. Finance\. Music\./i)).toBeVisible();
  expect(pageErrors).toEqual([]);
});
