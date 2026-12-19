// External x402 check → verification decision (standalone)

async function checkX402Settlement({ transactionHash, expectedAmountMinor }) {
  // Placeholder: in real use call the x402-evidence-check package
  return { verified: true, reason: "ok" };
}

function verifyEvidence({ receipt, externalCheck }) {
  if (!receipt?.transactionId || !receipt?.amount) {
    return { status: "FAILED", narrative: "Missing fields" };
  }
  if (externalCheck && !externalCheck.verified) {
    return { status: "FAILED", narrative: "On-chain settlement check failed" };
  }
  return { status: "PASSED", narrative: "Receipt + on-chain check passed" };
}

const evidence = {
  transactionId: "0x266847d9f6085e6756f04d791c8256c67749e89493a8da5671578caab733988d",
  amount: "0.005",
  currency: "USDC",
};

const onChain = await checkX402Settlement({
  transactionHash: evidence.transactionId,
  expectedAmountMinor: "5000",
});

const result = verifyEvidence({
  receipt: evidence,
  externalCheck: onChain,
});

console.log(result);
