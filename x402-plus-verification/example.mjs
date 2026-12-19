// Combine x402-evidence-check result with verification-core style decision
// Independent example.

import { checkX402Settlement } from "../../x402-evidence-check/src/index.js";

// Simulated verification decision (mirrors verification-core PASSED/FAILED)
function decideFromX402(result) {
  if (result.verified) {
    return { status: "PASSED", narrative: "On-chain settlement confirmed" };
  }
  return { status: "FAILED", narrative: result.reason || "Settlement not confirmed" };
}

async function main() {
  // Replace with real values for a live demo
  const result = await checkX402Settlement({
    transactionHash: "0x0000000000000000000000000000000000000000000000000000000000000000",
    expectedPayer: "0x0000000000000000000000000000000000000000",
    expectedPayee: "0x0000000000000000000000000000000000000000",
    expectedAmountMinor: "1000",
  }).catch(() => ({ verified: false, reason: "demo_placeholder" }));

  const decision = decideFromX402(result);
  console.log("x402 result:", result);
  console.log("Verification decision:", decision);
}

main();
