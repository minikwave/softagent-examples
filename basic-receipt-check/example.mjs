function verifyEvidence({ receipt }) {
  if (!receipt?.transactionId || !receipt?.amount) {
    return { status: "FAILED", narrative: "Missing required fields" };
  }
  return { status: "PASSED", narrative: "Receipt accepted" };
}

const result = verifyEvidence({
  receipt: {
    transactionId: "rcpt_example",
    amount: "1.00",
    currency: "USDC",
  },
});

console.log(result);
