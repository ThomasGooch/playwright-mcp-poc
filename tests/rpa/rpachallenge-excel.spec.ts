import { test, expect } from '@playwright/test';

import { parseSpreadsheet } from '../../src/rpa/spreadsheet';
import { runRpaWorkflowWithAccessibility } from '../../src/rpa/workflow-accessibility';
import * as fs from 'fs';
import * as path from 'path';

// Path to the XLSX file for the challenge
const XLSX_PATH = path.resolve(__dirname, '../../data/challenge.xlsx');

test.describe('RPA Challenge Automation with CSV', () => {
  test('should complete all rounds using CSV data', async ({ page }) => {
    test.setTimeout(120_000); // 2 minutes for up to 10 rounds with delays
  // Parse the XLSX file
  const fileBuffer = fs.readFileSync(XLSX_PATH);
  const records = await parseSpreadsheet(fileBuffer, 'xlsx');
    expect(records.length).toBeGreaterThan(0);

    // Go to the RPA Challenge site
    await page.goto('https://rpachallenge.com/');
    const startButton = page.locator('button:has-text("Start")');
    await expect(startButton).toBeVisible();
    await startButton.click();
    const form = page.locator('form');
    await expect(form).toBeVisible();

    // Get all form field labels (dynamic order)
    const labelLocators = form.locator('label');
    const labelCount = await labelLocators.count();
    const formLabels: string[] = [];
    for (let i = 0; i < labelCount; i++) {
      formLabels.push(await labelLocators.nth(i).innerText());
    }
    // Debug: print form labels and record keys
    console.log('Form labels:', formLabels);
    if (records.length > 0) {
      console.log('Record keys:', Object.keys(records[0]));
    }

    // The challenge expects as many rounds as there are records in the uploaded file (or more). Reuse records if needed.
    const maxRounds = 10;
    for (let i = 0; i < maxRounds; i++) {
      const record = records[i % records.length] as Record<string, any>;
      // Build a normalized map of record keys (trimmed, case-insensitive)
      const normalizedRecord: Record<string, any> = {};
      for (const key of Object.keys(record)) {
        normalizedRecord[key.trim().toLowerCase()] = record[key];
      }
      for (const label of formLabels) {
        // Normalize label for lookup
        const normLabel = label.trim().toLowerCase();
        const value = normalizedRecord[normLabel];
        console.log(`Filling label: '${label}' with value:`, value);
        const input = form.locator(`label:text-is(\"${label}\")`).locator('..').locator('input, textarea');
        await input.fill(value !== undefined && value !== null ? String(value) : '');
        await new Promise(res => setTimeout(res, 300)); // 300ms delay
      }
      // Submit the form
      const submitButton = form.locator('input[type=\"submit\"], button[type=\"submit\"]');
      await expect(submitButton).toBeVisible();
  await new Promise(res => setTimeout(res, 300)); // 300ms delay before submit
      await submitButton.click();
  await new Promise(res => setTimeout(res, 300)); // 300ms delay after submit
    }

  // Wait for the congratulations message and success rate
  const congrats = page.locator('text=/congratulations/i');
  await expect(congrats).toBeVisible({ timeout: 20000 });
  // Check for the success rate message
  const successRate = page.locator('text=/success rate is/i');
  await expect(successRate).toBeVisible({ timeout: 10000 });
  // Capture a screenshot for debugging
  await page.screenshot({ path: 'final-screen.png', fullPage: true });
  // Pause for 3 seconds to allow observation of the final screen
  await new Promise(res => setTimeout(res, 3000));
  });
});
