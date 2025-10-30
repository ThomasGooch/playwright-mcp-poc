import { test, expect } from '@playwright/test';
import { matchFields } from '../../src/rpa/field-matcher';

// Red: No implementation yet

test.describe('Field Matcher', () => {
  test('should match spreadsheet columns to form field labels', async () => {
    const columns = ['First Name', 'Last Name', 'Company Name'];
    const formLabels = ['Company Name', 'First Name', 'Last Name'];
    const mapping = matchFields(columns, formLabels);
    expect(mapping).toEqual({
      'First Name': 'First Name',
      'Last Name': 'Last Name',
      'Company Name': 'Company Name',
    });
  });
});
