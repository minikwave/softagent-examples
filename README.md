# SoftAgent Examples

Standalone examples showing SoftAgent-style verification patterns.

No SoftAgent or SoftPay installation required.

## Infrastructure note
Production SoftAgent and SoftPay run on **Railway** with **Aiven Postgres**.  
These examples themselves need no hosting.

## Examples
- `basic-receipt-check` — receipt-only policy
- `softagent-style-flow` — Plan → Verify → DecisionTrace style
- `x402-after-payment` — external x402 check → verification decision
- `softpay-receipt-ref` — consume SoftPay-style `rcpt_` public ref
- `end-to-end-demo` — Run → Approval → Receipt connection demo
- `x402-plus-verification` — x402 check combined with PASSED/FAILED decision

All examples use public refs only and treat amount as a string.

## Related
- [verification-core](https://github.com/minikwave/verification-core)
- [x402-evidence-check](https://github.com/minikwave/x402-evidence-check)
- [blockwave-modules](https://github.com/minikwave/blockwave-modules)
