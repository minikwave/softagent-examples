// End-to-end demo: Run → Approval → SoftPay-style receipt ref
// Independent example. No SoftAgent / SoftPay core required.
// Amount is string. Evidence is public ref only.

const run = {
  id: "run_demo_001",
  agent_id: "agent_demo",
  intent: "Pay for API access",
  status: "awaiting_approval",
  evidence_refs: [],
};

const approval = {
  id: "appr_demo_001",
  run_id: run.id,
  amount: "0.005",
  currency: "USDC",
  status: "approved",
};

// Simulate SoftPay returning a public receipt ref
const receiptRef = "rcpt_demo_abc123";

// Attach receipt to run
run.evidence_refs.push(receiptRef);
run.status = "completed";
run.decision_status = "PASSED";
run.narrative = "Payment settled and receipt attached";

console.log("=== End-to-end Demo ===");
console.log("Run:", run);
console.log("Approval:", approval);
console.log("Receipt ref attached:", receiptRef);
console.log("Decision:", run.decision_status);
