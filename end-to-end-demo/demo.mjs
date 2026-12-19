// End-to-end demo: from intent to receipt
// No real money moves. Shows how the pieces connect.

console.log("An agent wants to pay for API access.\n");

const run = {
  id: "run_demo_001",
  intent: "Pay for API access",
  status: "waiting for approval",
};

console.log("1. Created a task record:", run.intent);

const approval = {
  amount: "0.005",
  currency: "USDC",
  status: "approved",
};

console.log("2. Got approval for", approval.amount, approval.currency);

const receiptId = "rcpt_demo_abc123";

console.log("3. Payment sent. Receipt ID:", receiptId);
console.log("   (Anyone can use this ID later to check the payment.)\n");

console.log("4. Task finished.");
console.log("   Result: Payment confirmed");
console.log("   Note: Paid 0.005 USDC for API access. Receipt saved.");
