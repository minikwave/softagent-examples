# SoftAgent Examples

Standalone examples showing SoftAgent-style verification patterns.

No SoftAgent or SoftPay installation required.

## Examples
- `basic-receipt-check` — receipt-only policy
- `softagent-style-flow` — Plan → Verify → DecisionTrace style
- `x402-after-payment` — external x402 check → verification decision
- `softpay-receipt-ref` — consume SoftPay-style `rcpt_` public ref

All examples use public refs only and treat amount as a string.

## Related
- [verification-core](https://github.com/minikwave/verification-core)
- [x402-evidence-check](https://github.com/minikwave/x402-evidence-check)
- [blockwave-modules](https://github.com/minikwave/blockwave-modules)
