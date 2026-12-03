# F5 — the acceptance env pins no config

## .the fork

- the template's `jest.acceptance.env.ts` writes `process.env.ACCESS` and `process.env.CONFIG` in every worker
- its purpose is a service repo: align a consumer's config with its access before the first import. the practice added it for issue #675: jest forces `NODE_ENV=test`, so a prep run with no `CONFIG` would derive test config
- in this repo the suite under test IS sdk-environment. each test sets `ACCESS` to exercise the parser, and saves and restores only `ACCESS`
- a pinned `CONFIG=test` then beats the `ACCESS=prod` a test sets: 12 acceptance tests failed with `config must start with 'prod' when access is 'prod'. got: "test"`
- options
  - clear `CONFIG` in each affected test: patches the symptom in 4 suites, and every new test inherits the trap
  - drop the writes from the env file: removes the cause, at one place

## .taken, and why

- drop the writes. the harness now only reads `ACCESS`, for the testdb-port check
- the block's own comment names `src/utils/environment`, which does not exist here — it was written for another repo shape

## .rework

- clean: restore three lines in `jest.acceptance.env.ts`

## .confidence

- 90%. the residual risk: a future cloud acceptance run here, with `ACCESS=prep`, would no longer get `CONFIG` aligned. this package has no deployed fleet, so no such run exists

## .where

- `jest.acceptance.env.ts`

## .verdict

- open, for the human's review at route end
