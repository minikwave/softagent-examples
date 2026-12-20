# SoftAgent Examples

Small examples that show how agents can work with payments and verification.

No SoftAgent or SoftPay installation needed.

**Not a developer?** Start with [For Non-Developers](./FOR-NON-DEVELOPERS.md).

## What you can look at

- **end-to-end-demo** — holds a simulated order when a response is missing, then checks that same order again
- **x402-plus-verification** — interprets an x402 transfer result using a local policy with a separate review state
- Other folders — more technical patterns for developers

All examples keep amounts as text and only store public receipt references.

## Offline checks

Use Node 22 to run `node --test evidence.test.mjs` and `node end-to-end-demo/demo.mjs`. No packages or network access are required. Every example uses synthetic data by default. A receipt reference alone results in NEEDS_ATTENTION.

For an optional read-only lookup, follow [the x402 instructions](x402-plus-verification/README.md). The monitor accepts injected status and result lookups and has no payment method. It rechecks a transaction when a result is delayed. A second transaction on the same order, or a second order on the same hash, is blocked within this process. Production adapters need durable atomic reservations, authenticated status records, independent ledger checks and a separate finality policy. No example asserts a live SoftAgent or verification-core decision.
