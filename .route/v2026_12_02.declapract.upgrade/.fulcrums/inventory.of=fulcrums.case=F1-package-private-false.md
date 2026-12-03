# F1 — package private false

## .the fork

- the practice `provision-github.bad-practice.implicit-package-privacy` added `"private": true` to `package.json`
- the field now drives two things
  - `npm publish`, which refuses a private package
  - the repo `visibility` in `provision/github.repo/resources.ts`, fail-closed: public only on an explicit `false`
- options
  - keep `true`: publish breaks, and a provision apply flips the repo to private
  - set `false`: matches the live repo and the npm package

## .taken, and why

- set `"private": false`
- evidence: `gh repo view` reports `PUBLIC`, and `npm view sdk-environment version` reports `0.1.5`

## .rework

- clean: a one-line flip in `package.json`, no ripple

## .confidence

- 97%. the residual risk: a human may have meant to take the package private. no artifact suggests it

## .where

- `package.json` line 5

## .verdict

- open, for the human's review at route end
