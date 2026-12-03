# F10 — the commit snapshots mask the dirty suffix

## .the fork

- after F8, ci's integration and acceptance jobs fail: four commit snapshots pinned `<ref>@<hash>+`, and ci's checkout is now clean, so the slug has no `+`
- main's ci read dirty only because its build rewrote the tracked binary, so the `+` in the snapshot recorded that side effect, not a trait of the code
- options
  - resnap to the clean form: a local run with an edited tree then fails, so the snapshot still depends on the host
  - mask the suffix in the snapshot normalization: the snapshot pins only the shape `<ref>@<hash>`

## .taken, and why

- mask it. the named proof of each snapshot is glue: the slug's shape, `$ref@$hash`. the dirty suffix reports the host checkout's tree, which no test controls
- the dirty contract keeps its coverage: each test's explicit regex `^.+@[a-z0-9]+\+?$` is unchanged, and the journey test's `[t2]` asserts the `+` in a temp repo it dirties itself

## .rework

- clean: restore the `(\+?)` capture and the `$1` in the four normalizations, then resnap

## .confidence

- 90%. residual risk: a snapshot reader no longer sees the `+` form; the journey test is now the one place that pins it

## .where

- `getEnvCommitFromGit.integration.test.ts` (2 sites), `contract/cli/getCommit.integration.test.ts`, `getEnvironment.acceptance.test.ts`, and their snapshots

## .verdict

- open, for the human's review at route end
