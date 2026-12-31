# SoftAgent Examples

**What this proves:** a small, standalone set of SoftAgent-style verification
patterns — hold a missing payment result, check the same order again, and let
only a verified result pass — with no SoftAgent or SoftPay installation and no
network access.

**Runtime:** Node.js 22+. No packages, no network. Everything is synthetic.

**Not a developer?** Start with [For Non-Developers](./FOR-NON-DEVELOPERS.md).

## Quick start (from the repo root)

```bash
node --test evidence.test.mjs      # offline checks (test file lives at the repo root)
node end-to-end-demo/demo.mjs      # one-command story: hold, recover, reuse
```

The demo prints four steps and ends with `Simulation only. No approval is
issued and no money moves.`

## Where this sits: the three layers

| Layer | What it decides | Public artifact |
|---|---|---|
| 1 · **SoftAgent** | intent → policy → approval → execution → verification; `UNKNOWN` / `HOLD` goes to a person, only a pass runs once | **this repository** and `softagent-report-recovery` |
| 2 · **SoftLedger** | limits, budget reservation, idempotent kill switch, ledger, reconciliation — and the neutral verification core | `softledger-verify` |
| 3 · **PayChain v2** | the settlement rail and the shared receipt envelope (`x402 · MPP · A2A · UCP`); on top sits **SoftCard**, the corporate card for AI agents | `paychain-receipt-adapter` |

**SoftAccess** is the browser review surface that picks which verification a
developer session may run and blocks paid fallback. These examples are layer
1 only: they call local functions and never touch a private SoftAgent engine,
the SoftLedger ledger, keys, wallets or customer data.

## What you can look at

| Folder | What it shows |
|---|---|
| [`end-to-end-demo`](./end-to-end-demo/README.md) | holds a simulated order when the provider response is missing, then checks the same order again and reuses the recorded result |
| [`x402-plus-verification`](./x402-plus-verification/README.md) | interprets an x402 transfer result with a local policy and a separate `NEEDS_ATTENTION` state; optional read-only lookup via `x402-evidence-check` |
| `x402-after-payment` | simulation: transfer matched but the provider result is unavailable, so the order stays on hold |
| `basic-receipt-check` | a receipt reference alone is not proof — it is `NEEDS_ATTENTION` |
| `softagent-style-flow` | a self-reported `settled` status does not pass the local policy |
| `softpay-receipt-ref` | a SoftPay-style receipt reference is treated the same way (reference only) |
| [`pgvector-memory`](./pgvector-memory/README.md) | a note and link for pgvector agent memory (no SoftAgent dependency) |

All examples keep amounts as text and only store public receipt references.

## Offline checks

Use Node 22 to run `node --test evidence.test.mjs` (at the repo root) and
`node end-to-end-demo/demo.mjs`. No packages or network access are required.
Every example uses synthetic data by default. A receipt reference alone
results in `NEEDS_ATTENTION`.

For an optional read-only lookup, follow [the x402 instructions](x402-plus-verification/README.md).
The monitor accepts injected status and result lookups and has no payment
method. It rechecks a transaction when a result is delayed. A second
transaction on the same order, or a second order on the same hash, is blocked
within this process. Production adapters need durable atomic reservations,
authenticated status records, independent ledger checks and a separate
finality policy. No example asserts a live SoftAgent or verification-core
decision.

## Standards the patterns follow

The rules are the same ones the chain-agnostic
[`@softledgers/verify`](https://github.com/minikwave/softledger-verify) core
implements; these examples are standalone, so they restate the rule in a few
lines rather than importing the core.

| Pattern here | Standard / module it mirrors |
|---|---|
| A receipt reference or self-reported `settled` status is `NEEDS_ATTENTION`; contradictory evidence is `FAILED` | x402 Settlement Reference §5.3.3 (`x402-settlement`): nothing is normalized, a whitespace-only transaction is malformed, an unrecognized reference is unknown |
| Missing or inconclusive evidence holds the order and asks again later; it is never a pass and never a final refusal | WIMSE receiver verdict (`wimse-receiver-verdict`): `ALLOW` / `REFUSE` / `STALE` / `NOT_EVALUABLE` — unknown evidence is `NOT_EVALUABLE`, not an allow |
| One order, one transaction: a repeated delivery returns the recorded result, a second transaction on the same order is blocked | WIMSE attempt receipts (`wimse-attempt`): one attempt, one use, one effect; a retry returns the stored record |
| A late or failed lookup is not `0` results | SoftLedger finality (`softledger-finality`): `INDETERMINATE` is not `FAILED` — it may resolve by lookup |
| Recipient / amount are compared exactly, with no trimming | MPP expected recipient binding (`mpp-binding`) and x402 `payTo` readiness (`x402-payto`) |

**Post-quantum note (Node.js).** These examples need no cryptography. If you
build on them with native post-quantum keys, `node:crypto` gained ML-DSA keys
in Node.js v24.6.0 and ML-KEM keys in v24.7.0 (OpenSSL 3.5 on the 24.x line),
and from Node.js v26.0.0 PKCS#8 export writes the seed form when a seed is
present instead of the earlier `both` form. Pin the parameter set
(`ML_DSA_44` or `ML_DSA_65`) and the runtime version in any receipt you issue;
the `pqc-transition-guard` module in `@softledgers/verify` records the NIST
transition dates and the ML-DSA / JOSE composite `-07` version pins.

## Boundary and license

This repository is examples only. The SoftAgent engine, the SoftLedger ledger,
environment variables, internal URLs, keys and customer data are not part of
it. No license file is included yet — reuse terms await the maintainer's
license decision.
