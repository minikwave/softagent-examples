// Consume SoftPay-style receipt ref (public ref only)

function verifyEvidence({ receipt }) {
  if (!receipt?.transactionId || !receipt?.amount) {
    return { status: "FAILED", narrative: "Missing transactionId or amount" };
  }
  // SoftPay receipt IDs typically start with rcpt_
  const isSoftPayStyle = receipt.transactionId.startsWith("rcpt_");
  return {
    status: "PASSED",
    narrative: isSoftPayStyle
      ? "SoftPay-style receipt accepted"
      : "Receipt accepted",
  };
}

const result = verifyEvidence({
  receipt: {
    transactionId: "rcpt_example_123",
    amount: "1.50",
    currency: "USDC",
  },
});

console.log(result);
