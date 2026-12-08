import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('http://localhost:4200/');
  await page.locator('tr:nth-child(7) > td:nth-child(6) > .btn-solid').click();
});
