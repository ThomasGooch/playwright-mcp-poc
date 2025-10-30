import { test, expect } from '@playwright/test';
import { detectAccessibilityIssues } from '../../src/rpa/accessibility-issues';

// Red: No implementation yet

test.describe('Accessibility Issue Detection', () => {
  test('should detect missing accessible name as an issue', async () => {
    const snapshot = { role: 'button', name: '' };
    const issues = detectAccessibilityIssues(snapshot);
    expect(issues).toContain('Button is missing accessible name');
  });
  test('should not report issue for valid button', async () => {
    const snapshot = { role: 'button', name: 'Submit' };
    const issues = detectAccessibilityIssues(snapshot);
    expect(issues).toEqual([]);
  });
});
