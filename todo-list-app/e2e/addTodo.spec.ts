import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('http://localhost:4200/');
  await page.getByRole('textbox', { name: 'Todo title Todo title' }).click();
  await page.getByRole('textbox', { name: 'Todo title Todo title' }).fill('test playwright');
  await page.waitForTimeout(600);

  await page.screenshot({ path: 'screenshot.png', fullPage: true });

  await page.getByRole('textbox', { name: 'Todo title Todo title' }).press('Enter');
});
