import { test, expect } from '@playwright/test';
import { runRpaWorkflowWithAccessibility } from '../../src/rpa/workflow-accessibility';

// This test will automate the real RPA Challenge site using the integrated workflow

test.describe('RPA Challenge Automation with Accessibility', () => {
  test('should complete one round of the challenge and capture accessibility issues', async ({ page }) => {
    // Go to the RPA Challenge site
    await page.goto('https://rpachallenge.com/');

    // Wait for the Start button and click it
    const startButton = page.locator('button:has-text("Start")');
    await expect(startButton).toBeVisible();
    await startButton.click();

    // Wait for the form to appear
    const form = page.locator('form');
    await expect(form).toBeVisible();

    // Get all form field labels (dynamic order)
    const labelLocators = form.locator('label');
    const labelCount = await labelLocators.count();
    const formLabels: string[] = [];
    for (let i = 0; i < labelCount; i++) {
      formLabels.push(await labelLocators.nth(i).innerText());
    }

    // Example record (should match the challenge's columns)
    const record = {
      'First Name': 'John',
      'Last Name': 'Doe',
      'Company Name': 'Acme Inc',
      'Role in Company': 'Developer',
      'Address': '123 Main St',
      'Email': 'john.doe@example.com',
      'Phone Number': '1234567890'
    };

    // Fill the form fields dynamically
    for (const label of formLabels) {
      const input = form.locator(`label:text-is(\"${label}\")`).locator('..').locator('input, textarea');
      // Type assertion to allow string index
      await input.fill((record as Record<string, string>)[label] || '');
    }

    // Submit the form
    const submitButton = form.locator('input[type="submit"], button[type="submit"]');
    await expect(submitButton).toBeVisible();
    await submitButton.click();

    // Capture accessibility snapshot and issues
    const { workflowResults, accessibilityIssues } = await runRpaWorkflowWithAccessibility(page, [record], 1);

    // Validate results
    expect(workflowResults.length).toBe(1);
    expect(accessibilityIssues[1]).toBeDefined();
  });
});
