# Research: RPA Challenge Workflow

## Decision 1: Language and Automation Tool
- **Decision:** Node.js with Playwright
- **Rationale:** Playwright offers robust, cross-browser automation, excellent support for dynamic web pages, and integrates well with Node.js. It is already set up in the current project and supports modern automation best practices. Node.js is fast, widely used for automation, and has strong ecosystem support.
- **Alternatives considered:**
  - Python with Selenium: More verbose, slower for rapid prototyping, but mature.
  - Node.js with Puppeteer: Good for Chrome, but less robust for cross-browser and dynamic content.

## Decision 2: Spreadsheet Parsing Library
- **Decision:** Support both CSV and XLSX using `xlsx` npm package
- **Rationale:** The `xlsx` package for Node.js can parse both CSV and Excel files, is well-maintained, and widely used in automation workflows.
- **Alternatives considered:**
  - csv-parse: Only supports CSV, not Excel.
  - pandas (Python): Powerful, but would require switching to Python.

## Decision 3: Mapping Spreadsheet Columns to Dynamic Form Fields
- **Decision:** Use label text matching and DOM analysis
- **Rationale:** The RPA Challenge form fields are labeled, and their positions change after each round. Matching spreadsheet columns to form field labels (using visible text) is robust to position changes. DOM analysis (e.g., using Playwright selectors) ensures correct field targeting.
- **Alternatives considered:**
  - Relying on field order: Not robust due to shuffling.
  - Hardcoding selectors: Not maintainable if the site changes.

## Summary
- Node.js with Playwright for automation
- `xlsx` npm package for spreadsheet parsing (CSV/XLSX)
- Label text matching for dynamic field mapping

All clarifications resolved. Ready for Phase 1 design.
