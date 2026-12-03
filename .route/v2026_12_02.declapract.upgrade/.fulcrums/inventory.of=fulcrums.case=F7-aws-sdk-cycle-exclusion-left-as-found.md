# F7 — the aws-sdk cycle exclusion is left as found

## .the fork

- `.dpdmrc.yaml` excludes `@aws-sdk` and `@aws-crypto` from the cycle gate. the exclusion is on `origin/main`, unchanged by this route
- measured with the excludes emptied: exactly one cycle hides there, `@aws-sdk/nested-clients@3.997.6` `sts/STSClient.js ↔ sts/auth/httpAuthSchemeProvider.js`
- it reaches this repo through `@aws-sdk/client-account@3.1042.0` → `credential-provider-node` → `credential-provider-ini`
- options
  - bump `@aws-sdk/client-account` and `client-iam` to latest, in hope the cycle is gone in `nested-clients@3.998.x`. no evidence it is; it churns the lockfile across five installed `nested-clients` copies
  - leave the exclusion as found, record the measurement, catch the work as a dream

## .taken, and why

- leave it. the cycle is third-party, pre-existent, and inside a peer dependency a consumer installs itself; this package ships no copy of it
- `rule.forbid.dpdm-exclude-change` forbids an edit to the excludes in this route; the stone's own instructions name a pre-existent cycle as a quirk to document

## .rework

- dirty, so it is a dream: `dreams/v2026_12_02.fix.measure-aws-sdk-cycle-at-latest.md`

## .confidence

- 80%. the residual risk: the self-review's guide treats any prod-graph cycle as zero-exception, and a human may want the bump tried in this route

## .where

- `.dpdmrc.yaml`

## .verdict

- open, for the human's review at route end
