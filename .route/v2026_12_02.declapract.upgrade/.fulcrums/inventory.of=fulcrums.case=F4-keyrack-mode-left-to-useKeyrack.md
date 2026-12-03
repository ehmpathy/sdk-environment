# F4 — keyrack mode left to useKeyrack

## .the fork

- the template's `jest.acceptance.prepare.ts` calls `useKeyrack({ env: access, mode: 'strict' })`
- strict over this repo's manifest demands role keys no test reads (`OPENROUTER_API_KEY`), so the suite halts before a test runs
- options
  - keep `strict`: correct only where `declapract.use.yml` declares `awsAccountId`
  - drop the mode: `useKeyrack` itself picks strict where `awsAccountId` is declared, lenient elsewhere (`src/.test/useKeyrack.ts:261`)

## .taken, and why

- drop the mode: `useKeyrack({ env: access })`
- this repo's `declapract.use.yml` declares no `awsAccountId` (`useCase: npm-package`), so `strict` is the wrong mode here
- the practice's own rule is the same: strict only when `awsAccountId` is declared
- `jest.integration.prepare.ts` already calls `useKeyrack({ env: 'test' })` with no mode, and integration is green
- iso-time carries the identical local fix, and a reseed dream for the practice

## .rework

- clean: one argument in one file. a later practice release that fixes the template overwrites it with the same shape

## .confidence

- 95%. the residual risk: a future `awsAccountId` here would still get strict, through `useKeyrack`, so no guard is lost

## .where

- `jest.acceptance.prepare.ts`

## .verdict

- open, for the human's review at route end
