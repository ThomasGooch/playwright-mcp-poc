import { test, expect } from '@playwright/test';

// Simple smoke test for rpachallenge.com

test.describe('RPA Challenge Website Smoke Test', () => {
  test('should load the homepage and find the Start button', async ({ page }) => {
    await page.goto('https://rpachallenge.com/');
    const startButton = await page.locator('button:has-text("Start")');
    await expect(startButton).toBeVisible();
  });
});
