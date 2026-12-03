# inventory.of=fulcrums

| case | title | rework | status | confidence |
|---|---|---|---|---|
| `F1-package-private-false` | set `"private": false` over the practice's fail-closed `true` | clean | best-guessed | 97% |
| `F2-acceptance-proof-via-ci` | prove acceptance via the ci run, not a keyrack-skip run on this host | clean | moot — acceptance ran green locally after F4 | — |
| `F3-openrouter-key-is-a-host-gap` | read the local acceptance failure as a host credential gap | clean | overturned by the human — a template defect, see F4 | — |
| `F4-keyrack-mode-left-to-useKeyrack` | drop `mode: 'strict'` from the acceptance prepare; `useKeyrack` picks the mode | clean | best-guessed | 95% |
| `F5-acceptance-env-pins-no-config` | drop the `ACCESS`/`CONFIG` writes from `jest.acceptance.env.ts` | clean | best-guessed | 90% |
| `F6-case17-race-closed-by-a-break-mutex` | close case17's lock-break race in prod code; keep the test's `toEqual(1)` | clean | best-guessed | 85% |
| `F7-aws-sdk-cycle-exclusion-left-as-found` | leave the pre-existent `@aws-sdk` dpdm exclusion; it hides one aws-sdk-internal cycle | dirty | best-guessed, dream caught | 80% |
| `F8-untrack-the-compiled-cli-binary` | untrack `bin/*.bc`; the upgraded timestamp hook scans it and halts every commit | clean | best-guessed | 85% |
| `F9-cli-journey-test-to-acceptance-grain` | move the compiled-cli journey test into the acceptance grain, whose ci job builds first | clean | best-guessed | 90% |
| `F10-snapshot-masks-host-dirt` | mask the dirty `+` suffix in the commit snapshots; the regex assertions and journey `[t2]` keep its coverage | clean | best-guessed | 90% |
| `F11-binary-scan-split-per-hook` | the reseed asks the timestamp hook to skip binaries and the secrets hook to scan them, against #862's one rule | clean | best-guessed | 80% |
