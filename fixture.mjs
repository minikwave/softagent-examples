// Synthetic local inputs only. Never submit these as proof of a payment.
export const order = {
  orderId: 'demo_001', transactionHash: '0x' + 'a'.repeat(64),
  expectedPayer: '0x' + '1'.repeat(40), expectedPayee: '0x' + '2'.repeat(40),
  expectedAmountMinor: '5000', network: 'eip155:8453',
};

export async function simulatedTransfer(input) {
  const verified = ['transactionHash','expectedPayer','expectedPayee','expectedAmountMinor','network']
    .every(key => input[key] === order[key]);
  return {verified, reason:verified ? 'ok' : 'transfer_mismatch'};
}
