# For Non-Developers

These examples show how an AI agent can work with payments in a way that others can check.

## What you will see

- A simulated transfer matches the order
- A missing provider response puts the order on hold
- The same transaction is checked again after the response arrives
- Duplicate requests reuse the saved result without initiating a payment

## Try this first

See the short list of things you can do right now:  
[Try these 3 things today](https://github.com/minikwave/blockwave-modules/blob/main/docs/try-today.md)

Or jump straight to the payment checker:
1. Open the [x402 Evidence Check demo](https://github.com/minikwave/x402-evidence-check)
2. Run it and open the page in your browser
3. Use the **한글** button if you prefer Korean
4. Click **Try with sample values** (form test only) or paste a real Base USDC transaction
5. Check whether a transfer matched or the result is inconclusive. A match still needs separate ledger and finality checks.

## Plain-language demos in this repo

- `end-to-end-demo` — shows the full story from intent to receipt (no real money). Run `node demo.mjs` for a clear step-by-step output.
- Other folders are more technical

No SoftAgent or SoftPay account is needed to look at these examples.

For writing clear notes and messages, see the [UX Writing Guide](https://github.com/minikwave/blockwave-modules/blob/main/docs/ux-writing-for-non-developers.md).

Full real-use checklist: [Real-Use Checklist](https://github.com/minikwave/blockwave-modules/blob/main/docs/real-use-checklist.md).
