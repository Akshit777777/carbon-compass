# Contributing to Carbon Compass

## Coding Standards
- Maintain strict TypeScript compliance (`strict: true`, `noImplicitAny: true`, etc.). Do not use `any`.
- Keep components small and focused. 
- Do not mix UI markup with complex validation or business logic unless unavoidable.
- Accessibility is non-negotiable: semantic HTML, keyboard navigability, clear focus states, and aria labels where necessary.

## Testing Standards
- All core logic (`lib/` and `schemas/`) must have unit tests covering both positive and negative/malformed inputs.
- Integration tests must verify the full user flow and local storage resilience.
- Every PR must pass all testing gates: `npm run test`, `npx playwright test`, `npm run lint`, and `tsc --noEmit`.

## Review Expectations
- No PR will be merged with unresolved warnings, failing tests, or skipped tests.
- UI changes must be verified for accessibility and performance.
- Any change to storage must ensure graceful handling of old corrupted data.

## Dependency Discipline
- Keep the bundle and node_modules as small as possible.
- Justify every new dependency.
- Prefer built-in browser APIs and platform features over external libraries whenever possible.
