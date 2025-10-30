


# Playwright MCP POC Constitution


## Core Principles

### I. Test Driven Development (TDD)
All new code MUST be developed using TDD: tests are written before implementation, must fail initially, and only then is code written to pass them. The Red-Green-Refactor cycle is strictly enforced for all features and bug fixes. Rationale: Ensures code correctness, prevents regressions, and enables safe refactoring.

### II. Testing Standards
All code MUST meet project-wide testing standards: unit, integration, and contract tests are required where applicable. Tests MUST be automated, repeatable, and included in CI. Coverage thresholds MUST be defined and enforced. Rationale: High test coverage and automation ensure reliability and maintainability.

### III. User Experience Consistency
User-facing features MUST provide a consistent and accessible experience. All UI/UX changes require review for adherence to established design patterns, accessibility standards, and usability best practices. Rationale: Consistency and accessibility drive user trust and reduce support burden.

### IV. Performance Requirements
All features MUST meet defined performance criteria (e.g., response time, resource usage). Performance regressions are not permitted without explicit review and justification. Rationale: Predictable performance is essential for user satisfaction and scalability.

### V. Code Quality and Maintainability
Code MUST be readable, modular, and adhere to project style guides. Refactoring is encouraged when it improves clarity or maintainability, provided all tests pass. Rationale: High code quality reduces defects and accelerates onboarding.

## Additional Constraints
All dependencies MUST be approved and tracked. Security best practices MUST be followed. Any deviation from these constraints requires explicit approval and documentation.

## Development Workflow
All code changes require peer review. Pull requests MUST pass all tests and meet coverage and performance gates before merge. Reviews MUST verify adherence to all principles above.


## Governance
This constitution supersedes all other project practices. Amendments require documentation, team approval, and a migration plan if breaking changes are introduced. All PRs and reviews MUST verify compliance with these principles. Versioning follows semantic rules: MAJOR for breaking/removal, MINOR for new/expanded principles, PATCH for clarifications. Use this document as the source of truth for all quality and workflow decisions.

**Version**: 1.0.0 | **Ratified**: 2025-10-30: Original ratification date unknown, please supply. | **Last Amended**: 2025-10-30
