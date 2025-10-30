# Playwright MCP PoC

## RPA Challenge Automation

This project automates the [RPA Challenge](https://rpachallenge.com/) using Playwright and spreadsheet-driven data entry. It supports:

- Dynamic field matching for shuffled forms
- Data-driven automation from `.xlsx` or `.csv` files
- Accessibility validation and reporting (axe-core, Playwright accessibility tree)
- Modular, test-driven architecture
- End-to-end smoke and workflow tests

### How it works

1. Presses Start on the RPA Challenge site
2. Fills out the form for each round using spreadsheet data
3. Handles dynamic field order and label matching
4. Submits the form for each round
5. Waits for the final results and captures accessibility snapshots

## Setup

- Node.js 20.x
- Playwright & Playwright Test
- axe-core, xlsx
- Docker (optional)

## Scripts

- `npm test` — run all tests
- `npx playwright test` — run Playwright tests
- `npx playwright test tests/rpa/rpachallenge-excel.spec.ts --headed` — run the RPA Challenge automation in headed mode

## Directory Structure

- `src/` — source code
  - `src/playwright/` — Playwright utilities
  - `src/services/` — shared services
  - `src/rpa/` — RPA-specific logic
- `tests/rpa/` — RPA and accessibility tests
- `data/` — input spreadsheets (e.g., `challenge.xlsx`)
- `docs/` — documentation
  - `docs/diagrams/` — architecture/process diagrams
  - `docs/adrs/` — architecture decision records

## Environment

- Copy `.env.example` to `.env` and configure as needed.

## Docker

- (Optional) Use Docker for isolated environment.

## CI/CD

- Add your CI/CD configuration here.
