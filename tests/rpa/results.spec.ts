import { test, expect } from '@playwright/test';
import { summarizeResults } from '../../src/rpa/workflow';

// Red: No implementation yet

test.describe('RPA Workflow Results', () => {
  test('should summarize workflow results with success count and errors', () => {
    const results = [
      { success: true },
      { success: true },
      { success: false, error: 'Field mismatch' },
      { success: true }
    ];
    const summary = summarizeResults(results);
    expect(summary.total).toBe(4);
    expect(summary.successes).toBe(3);
    expect(summary.failures).toBe(1);
    expect(summary.errors).toEqual(['Field mismatch']);
  });
});
