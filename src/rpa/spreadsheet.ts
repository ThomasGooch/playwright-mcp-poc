import * as XLSX from 'xlsx';

export async function parseSpreadsheet(file: Buffer, type: 'csv' | 'xlsx') {
  let workbook: XLSX.WorkBook;
  if (type === 'csv') {
    workbook = XLSX.read(file, { type: 'buffer', raw: false });
  } else {
    workbook = XLSX.read(file, { type: 'buffer' });
  }
  const sheetName = workbook.SheetNames[0];
  const sheet = workbook.Sheets[sheetName];
  const records = XLSX.utils.sheet_to_json(sheet);
  return records;
}
