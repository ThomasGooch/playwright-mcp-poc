import { test, expect } from '@playwright/test';
import { parseSpreadsheet } from '../../src/rpa/spreadsheet';

// Red: No implementation yet

test.describe('Spreadsheet Parser', () => {
  test('should parse a simple XLSX file and return records', async () => {
    // XLSX file buffer for: First Name | Last Name | Company Name |\nJohn | Doe | Acme Inc
    // For simplicity, generate XLSX buffer in-memory
    const XLSX = require('xlsx');
    const ws = XLSX.utils.aoa_to_sheet([
      ['First Name', 'Last Name', 'Company Name'],
      ['John', 'Doe', 'Acme Inc']
    ]);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');
    const xlsxBuffer = XLSX.write(wb, { type: 'buffer', bookType: 'xlsx' });
  const records = await parseSpreadsheet(xlsxBuffer, 'xlsx') as Record<string, string>[];
  expect(records).toBeDefined();
  expect(records.length).toBe(1);
  expect(records[0]['First Name']).toBe('John');
  expect(records[0]['Last Name']).toBe('Doe');
  expect(records[0]['Company Name']).toBe('Acme Inc');
  });
});
