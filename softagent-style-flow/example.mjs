// SoftAgent-style flow (standalone, no SoftAgent dependency)

function verifyEvidence({ receipt, policy = "receipt-only" }) {
  if (!receipt?.transactionId || !receipt?.amount) {
    return {
      status: "FAILED",
      narrative: "Missing transactionId or amount",
    };
  }

  return {
    status: "PASSED",
    narrative: `Receipt present for ${receipt.amount} ${receipt.currency ?? ""}`.trim(),
  };
}

const evidence = {
  transactionId: "0x266847d9f6085e6756f04d791c8256c67749e89493a8da5671578caab733988d",
  amount: "0.005",
  currency: "USDC",
  status: "settled",
};

const result = verifyEvidence({
  receipt: evidence,
  policy: "receipt-only",
});

console.log({
  decision: result.status,
  narrative: result.narrative,
});
