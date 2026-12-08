import { test, expect } from '@playwright/test';

test('Services > Explore Our Client Work shows Client Work', async ({ page }) => {
  await page.goto('https://www.epam.com/');
  await page.getByRole('button', { name: 'Accept All' }).click().catch(() => {});
  await page.getByRole('link', { name: 'Services' }).nth(1).click();
  await page.getByRole('link', { name: 'Explore Our Client Work' }).click();
  await expect(page.getByRole('heading', { name: 'Client Work' })).toBeVisible();
});
