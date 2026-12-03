# F3 — the openrouter key is a host gap

## .the fork

- local acceptance fails: `ehmpathy.test.OPENROUTER_API_KEY status: absent`
- options
  - an upgrade regression: the new `jest.acceptance.prepare.ts` demands a key that main did not
  - a host gap: main demanded the same key, and this host never had it

## .taken, and why

- a host gap
  - main's `jest.acceptance.env.ts` called `keyrack.source({ env: 'test', mode: 'strict' })` over the same manifest
  - main's own comment names `OPENROUTER_API_KEY` as a role key that no acceptance test reads
  - `.agent/keyrack.yml` is unchanged in this diff

## .rework

- clean: no code changed on this read. to repair the host, a human runs `rhx keyrack set --owner ehmpath --key OPENROUTER_API_KEY --env test --vault <vault>`

## .confidence

- 90%. main was not run on this host to observe the same failure directly

## .where

- `jest.acceptance.prepare.ts` → `src/.test/useKeyrack.ts`

## .verdict

- overturned by the human. the halt is a template defect: strict keyrack where no `awsAccountId` is declared. the `keyrack set` repair is withdrawn. the fix is F4
