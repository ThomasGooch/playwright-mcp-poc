import { Page } from '@playwright/test';

export async function getAccessibilitySnapshot(page: Page) {
  return await page.accessibility.snapshot();
}