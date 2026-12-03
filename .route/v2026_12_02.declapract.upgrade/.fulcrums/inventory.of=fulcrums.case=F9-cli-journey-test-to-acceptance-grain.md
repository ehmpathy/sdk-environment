# F9 — move the cli journey test into the acceptance grain

## .the fork

- after F8, ci's unit job fails: `blackbox/cli/get-commit.journey.test.ts` spawns `bin/run`, which needs the compiled binary, and the unit job has no build step (exit 127)
- options
  - add `npm run build` to the unit job: the workflow is practice-owned, so a local edit drifts from the template
  - re-track the binary: undoes F8, and the timestamp hook halts every commit again
  - rename the test to `*.acceptance.test.ts`: the acceptance job builds first, and the test is a blackbox journey over the shipped cli, which is what the acceptance grain is for

## .taken, and why

- rename it. the test calls the built contract from outside, so the acceptance grain is its true home (`rule.require.acceptance.blackbox`). no workflow or template edit is needed

## .rework

- clean: rename it back, or add a build step to the unit job

## .confidence

- 90%. residual risk: the unit job loses a fast cli smoke check; the acceptance job, which builds, now carries it

## .where

- `blackbox/cli/get-commit.journey.acceptance.test.ts`

## .verdict

- open, for the human's review at route end
