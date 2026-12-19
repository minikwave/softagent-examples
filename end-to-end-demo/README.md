# What this demo shows

An agent wants to pay for something.

1. It creates a run (a record of the task).
2. It gets approval for the amount.
3. SoftPay sends the payment and returns a receipt ID (like `rcpt_...`).
4. The run stores that receipt ID so anyone can later check it.

No real money moves in this demo. It only shows how the pieces connect.

Run it with:
```bash
node demo.mjs
```
