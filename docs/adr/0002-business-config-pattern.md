# Business Config as Compile-Time TypeScript Constant

All business-specific content (name, contact, hours, services, brand) lives in a single file: `business/config.ts`, exported as a typed constant. Components never hardcode business data — they import through `src/lib/config-loader.ts`, which validates invariants at load time and re-exports the typed config.

The goal is replicability: to deploy this site for a second pharmacy, a developer changes one file. TypeScript's type system makes it impossible to produce a broken deployment from a misconfigured config object — the compiler catches missing required fields before the build runs.

## Considered Options

- **Headless CMS (Contentful, Sanity)**: Provides a content editor UI, which is valuable if non-developers need to update content frequently. Rejected because: (1) a small pharmacy's content changes at most quarterly, (2) a CMS adds a paid external dependency and authentication complexity, (3) TypeScript compile-time validation is strictly stronger than runtime CMS validation. The escape hatch: `config-loader.ts` is the single integration point — if a CMS becomes necessary, one module changes.
- **JSON config + JSON Schema**: Portable, editable without TypeScript knowledge. Rejected because it loses type inference in components and requires a runtime validator.

## Consequences

Non-developer stakeholders cannot edit content without a developer. Acceptable for the target market (small pharmacy owners who communicate changes via phone or email).
