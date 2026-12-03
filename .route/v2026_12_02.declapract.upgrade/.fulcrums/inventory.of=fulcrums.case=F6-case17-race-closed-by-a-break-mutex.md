# F6 — case17's race closed by a break mutex

## .the fork

- `withCacheAcrossProcesses [case17]` asserts exactly 1 fetch when 10 waiters see their lock holder killed
- it failed 3 of 5 full-suite runs on this host with 2 fetches, and passed alone. test and code both equal `origin/main`
- the race: waiter B reads dead pid P · waiter A breaks the lock, takes it, writes its own pid · B deletes by its earlier read of P, so B's delete removes A's fresh lock · B takes the lock and fetches a second time
- options
  - leave it: ci's `guard` goes red at random
  - loosen the assertion to 1..2 fetches: a test weakened to fit a defect
  - close the race in prod code, with the original test as the clamp

## .taken, and why

- close the race. `delLockIfAbandoned` now runs its judge and its delete under a break mutex at `<lock>.break`, taken by an atomic `mkdir`
  - one waiter at a time judges and breaks; the rest see `BUSY`, report the lock as live, and look again next poll
  - the next breaker re-reads the pid, so it finds no lock, or the new owner's live one, and never deletes it
  - a mutex older than the stale bound was left by a breaker that died; it is cleared, so a dead breaker never wedges the cache
  - an fs fault on the mutex returns `DENIED`, the path the lock already takes: the shared cache is skipped and the fetch runs direct
- case17 is unchanged from `origin/main`: `toEqual(1)`. a weakened assertion was tried first and reverted

## .rework

- clean: the change is local to `withCacheAcrossProcesses.ts`, three new private operations and one rewritten one. no export and no caller changed

## .confidence

- 85%. the residual risks
  - the race is a flake, so the clamp cannot be proven red on demand. before the fix: 2 fetches in 3 of 5 runs. after: 22 of 22 green in 6 suite runs, 4 of them concurrent, then the full integration suite
  - why the flake rose now is unproven. a dependency's pace (likely `test-fns` `genTempDir`) is the best guess, not a measured cause

## .where

- `src/domain.operations/parsers/access/withCacheAcrossProcesses.ts` — `isPathStale`, `delPathIfStale`, `setBreakLock`, `delLockIfAbandoned`

## .verdict

- open, for the human's review at route end
