# Playwright MCP PoC

## Setup

- Node.js 20.x
- Playwright & Playwright Test
- MCP Server (https://github.com/microsoft/playwright-mcp)
- dotenv, cross-env, axe-core
- Docker (optional)

## Scripts

- `npm test` — run all tests
- `npx playwright test` — run Playwright tests

## Directory Structure

- `src/` — source code
- `src/models/` — data models
- `src/services/` — business logic/services
- `src/cli/` — CLI entry points
- `src/lib/` — shared libraries
- `tests/contract/` — contract tests
- `tests/integration/` — integration tests
- `tests/unit/` — unit tests

## Environment

- Copy `.env.example` to `.env` and configure as needed.

## Docker

- (Optional) Use Docker for isolated environment.

## CI/CD

- Add your CI/CD configuration here.
