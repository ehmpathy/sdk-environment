# F2 — acceptance proof via ci

## .the fork

- local acceptance halts at globalSetup: keyrack `strict` lacks `OPENROUTER_API_KEY` on this host
- options
  - run once locally with `CI=true`, so keyrack skips. that command is not paved, so a retry interrupts the human
  - let the ci run prove acceptance. ci skips keyrack by design, and its shards run `LOCALLY=true`

## .taken, and why

- the ci run. it proves the exact path that gates the merge, and costs the human no interrupt

## .rework

- clean: if the human prefers local proof, run `CI=true npm run test:acceptance:locally` once

## .confidence

- 85%. the residual risk: the proof lands later, at the cicd stone, rather than in this one

## .where

- stone 2 hazard H3; proven at stone 3.3

## .verdict

- moot. after F4, acceptance ran locally: 67 passed, 0 failed
