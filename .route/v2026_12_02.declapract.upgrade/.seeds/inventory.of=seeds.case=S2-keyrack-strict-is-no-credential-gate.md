# seed S2 — keyrack strict is no credential gate

## .said

> your 3.1 block is no credential gate. iso-time.beav.feat-declapract-upgrade diagnosed the same halt today: the practice template tests-node jest.acceptance.prepare.ts:48 calls useKeyrack({ env: access, mode: "strict" }), which contradicts the practice own fulcrum F10 (strict only when awsAccountId is declared, issues 611/612), so strict demands role keys (OPENROUTER_API_KEY) no test reads. iso-time carries the local fix (its fulcrum F2: useKeyrack({ env: access })) and a reseed dream for the practice. outcome owed: the same local fix here under a fulcrum, unless this repo declares awsAccountId (then its strict is correct; say so), the suites run, and 3.1 driven on. withdraw the keyrack set ask.

## .settled

- the local acceptance halt is a template defect, not a host credential gap
- strict keyrack is correct only where `declapract.use.yml` declares `awsAccountId`
- the local fix is `useKeyrack({ env: access })`, under a fulcrum, as iso-time carries it
- the `rhx keyrack set` ask is withdrawn

## .landed

- `jest.acceptance.prepare.ts`
- `.fulcrums/inventory.of=fulcrums.case=F4-keyrack-mode-left-to-useKeyrack.md`
- `2.detect.hazards.yield.md` H3
