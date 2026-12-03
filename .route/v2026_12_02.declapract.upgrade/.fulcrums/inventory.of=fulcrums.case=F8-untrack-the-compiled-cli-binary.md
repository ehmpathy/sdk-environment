# F8 — untrack the compiled cli binary

## .the fork

- the upgraded `.husky/check.timestamps.sh` rejects the commit at `bin/run.bun.sdk-environment.bc:8`, a bun-compiled binary that main tracks
- the hook forbids exemptions, and `check.timestamps.lock.sh` pins it to the practice, so the hook cannot change here
- options
  - keep the binary tracked: no commit can land while the hook reads its bytes
  - untrack it: `bin/*.bc` in `.gitignore`, the tracked copy deleted

## .taken, and why

- untrack it. the binary is a build output: `build:clean:bun` deletes it, `build:compile:bun` makes it, and the publish job plus four ci jobs (types, integration shards, acceptance shards, evaluation) run `npm run build` first. the unit job does not, which surfaced as C3 and led to F9
- `files` lists `/bin`, and a root ignore does not override `files`, so the package still ships it. proven by an `npm pack` preview after a build
- it also ends hazard H10: every local acceptance run rebuilt the tracked binary and dirtied the tree

## .rework

- clean: drop the `.gitignore` line and re-add the file

## .confidence

- 85%. the residual risks
  - main tracked it on purpose (#9). a consumer that installs from git, not npm, gets no binary until it builds. npm consumers are unaffected
  - `.gitignore` may be practice-checked; a `declapract plan` would show a diff on the added line

## .where

- `.gitignore`, `bin/run.bun.sdk-environment.bc`

## .verdict

- open, for the human's review at route end
