import { test, expect } from '@playwright/test';
import { parseSpreadsheet } from '../../src/rpa/spreadsheet';

// Red: No implementation yet

test.describe('Spreadsheet Parser', () => {
  test('should parse a simple CSV file and return records', async () => {
    const csvContent = 'First Name,Last Name,Company Name\nJohn,Doe,Acme Inc';
    const records = await parseSpreadsheet(Buffer.from(csvContent), 'csv');
    expect(records).toBeDefined();
    expect(records.length).toBe(1);
    expect(records[0]['First Name']).toBe('John');
    expect(records[0]['Last Name']).toBe('Doe');
    expect(records[0]['Company Name']).toBe('Acme Inc');
  });
});
