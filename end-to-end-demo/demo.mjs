// End-to-end demo: from intent to receipt
// No real money moves. Shows how the pieces connect.
// Run with: node demo.mjs

console.log("=== SoftAgent-style flow (no real money) ===\n");
console.log("An agent wants to pay for API access.\n");

const run = {
  id: "run_demo_001",
  intent: "Pay for API access",
  status: "waiting for approval",
};

console.log("1. Created a task record");
console.log("   What: " + run.intent);
console.log("   Status: waiting for approval\n");

const approval = {
  amount: "0.005",
  currency: "USDC",
  status: "approved",
};

console.log("2. Approval received");
console.log("   Amount: " + approval.amount + " " + approval.currency);
console.log("   Status: approved\n");

const receiptId = "rcpt_demo_abc123";

console.log("3. Payment recorded");
console.log("   Receipt ID: " + receiptId);
console.log("   (Anyone can use this public ID later to check the payment.)\n");

console.log("4. Task finished");
console.log("   Result: Payment confirmed");
console.log("   Note: Paid 0.005 USDC for API access. Receipt saved.\n");

console.log("This is a demo only. No real money moved.");
console.log("To check a real Base USDC payment, use the x402 Evidence Check demo.");
