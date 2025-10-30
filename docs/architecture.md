# RPA Automation Architecture Overview

This document provides a high-level overview of the architecture and design decisions for the RPA Challenge automation project.

## Purpose

Automate the [RPA Challenge](https://rpachallenge.com/) using Playwright, spreadsheet-driven data entry, and integrated accessibility validation.

## Key Features

- Dynamic field matching for shuffled forms
- Data-driven automation from `.xlsx` or `.csv` files
- Accessibility validation and reporting (axe-core, Playwright accessibility tree)
- Modular, test-driven architecture
- End-to-end smoke and workflow tests

## Architecture Principles

- Modular, reusable services and RPA-specific logic
- Strict TDD for all features and integration points
- Clear separation of Playwright utilities, shared services, and RPA logic
- Documentation and diagrams for onboarding and maintainability

## Directory Structure

- `src/` — source code
  - `src/playwright/` — Playwright utilities
  - `src/services/` — shared services
  - `src/rpa/` — RPA-specific logic
- `tests/rpa/` — RPA and accessibility tests
- `data/` — input spreadsheets (e.g., `challenge.xlsx`)
- `docs/` — documentation, diagrams, and ADRs

## See Also

- `docs/diagrams/` — Mermaid.js diagrams for onboarding and flow
- `docs/adrs/` — Architecture Decision Records (ADRs)
