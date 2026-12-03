# F11 — the reseed asks for a per-hook binary rule

## .the fork

- C1's reseed dream and open issue declapract-typescript-ehmpathy#862 item 2 point opposite ways: skip binaries, or scan every blob as text
- options for the dream's recommendation
  - one rule for both hooks, skip: the secrets hook would miss a key baked into a build output
  - one rule for both hooks, scan as text (#862): every repo that tracks a binary halts at the timestamp gate, which takes no exemption
  - split: the timestamp hook skips binaries, the secrets hook scans them

## .taken, and why

- split. the hooks guard different harms. a clock-shaped run inside a binary is noise; no human wrote it. a key inside a binary is a leak. so the cost of a false hit and the cost of a miss differ per hook, and so should the rule
- the dream names #862 and lays out all three, so the owner can rule

## .rework

- clean: the recommendation lives in one dream file in this repo; no code here depends on it, since F8 untracked the binary

## .confidence

- 80%. residual risks: a secrets scan over binaries may false-hit on random byte runs in large build outputs, which could push the owner to skip there too; and the owner may prefer one rule for simplicity

## .where

- `.dream/v2026_12_03.reseed.timestamps-hook-scans-binaries.md`

## .verdict

- open, for the practice owner via the reseed, and for the human's review at route end
