# x402 transfer check and a local policy

Run `node example.mjs` for a clearly labeled simulation. The interpreter maps a matching transfer to PASSED, a mismatch or revert to FAILED and missing or inconclusive evidence to NEEDS_ATTENTION. It does not call verification-core or SoftAgent.

For an optional read-only lookup, clone [x402-evidence-check](https://github.com/minikwave/x402-evidence-check) beside this repository and install its locked dependencies. Run `node example.mjs --lookup path/to/request.json` with the fields described in its README. This mode may query the Base RPC. The sample does not send a payment. Neither outcome proves ledger settlement.
