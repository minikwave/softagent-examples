// Local teaching example. This module contains no authorization or payment method.
const decision = (status, reason) => ({ status, reason });
const hold = reason => decision('NEEDS_ATTENTION', reason);
const fail = reason => decision('FAILED', reason);

export function inspectReference(receipt) {
  if (typeof receipt?.transactionId !== 'string' || !/^(rcpt_[a-z0-9_-]+|0x[0-9a-f]{64})$/i.test(receipt.transactionId)
    || typeof receipt.amount !== 'string' || !/^(?:[1-9]\d*(?:\.\d+)?|0\.\d*[1-9]\d*)$/.test(receipt.amount)
    || typeof receipt.currency !== 'string' || !receipt.currency.trim()) return fail('invalid_reference');
  return hold('reference_only');
}

export function decideFromX402(result) {
  if (result?.verified === true && result.reason === 'ok') return decision('PASSED', 'transfer_matched');
  if (result?.verified === false && ['transfer_mismatch', 'tx_not_success'].includes(result.reason)) {
    return fail(result.reason);
  }
  return hold(result?.reason || 'unknown');
}

// Deduplicate in-flight requests and resume by querying the same order and transaction.
// State is in-memory for one process. Production systems need durable, atomic reservations.
export function createOrderMonitor({checkTransfer, lookupResponse}) {
  const orders = new Map();
  const receipts = new Map();
  return async function check(order) {
    const { orderId, transactionHash, expectedPayer, expectedPayee, expectedAmountMinor, network } = order;
    if (!orderId || typeof transactionHash !== 'string' || !/^0x[a-f0-9]{64}$/i.test(transactionHash)
      || /^0x0+$/.test(transactionHash) || network !== 'eip155:8453'
      || ![expectedPayer, expectedPayee].every(value => typeof value === 'string' && /^0x[a-f0-9]{40}$/i.test(value))
      || typeof expectedAmountMinor !== 'string' || !/^[1-9]\d*$/.test(expectedAmountMinor)) {
      return fail('invalid_order');
    }
    const hash = transactionHash.toLowerCase();
    const fingerprint = JSON.stringify([hash, expectedPayer, expectedPayee, expectedAmountMinor, network]);
    const previous = orders.get(orderId);
    if (previous && previous.fingerprint !== fingerprint) return fail('order_conflict');
    if (receipts.has(hash) && receipts.get(hash) !== orderId) return fail('transaction_reused');
    if (previous?.result) return previous.result;
    if (previous?.running) return previous.running;

    const state = previous ?? { fingerprint };
    orders.set(orderId, state);
    receipts.set(hash, orderId);
    const run = async () => {
      try {
        const transfer = await checkTransfer({transactionHash, expectedPayer, expectedPayee, expectedAmountMinor, network});
        const check = decideFromX402(transfer);
        if (check.status !== 'PASSED') return check;
        const response = await lookupResponse({orderId, transactionHash});
        if (!response) return hold('response_pending');
        if (response.orderId !== orderId || response.transactionHash !== transactionHash || response.valid !== true) {
          return fail('response_mismatch');
        }
        return decision('PASSED', 'transfer_and_response_matched');
      } catch {
        return hold('lookup_failed');
      }
    };
    state.running = Promise.resolve().then(run);
    const result = await state.running;
    state.running = undefined;
    if (result.status !== 'NEEDS_ATTENTION') state.result = Object.freeze(result);
    return result;
  };
}
