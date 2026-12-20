import { test } from 'node:test';
import assert from 'node:assert/strict';
import { inspectReference, decideFromX402, createOrderMonitor } from './evidence.mjs';
import { order, simulatedTransfer } from './fixture.mjs';

test('a reference or self-reported status cannot establish success', () => {
  const ref = { transactionId:'rcpt_demo', amount:'0.005', currency:'USDC', status:'settled' };
  assert.equal(inspectReference(ref).status, 'NEEDS_ATTENTION');
  assert.equal(inspectReference({...ref, amount:0.005}).status, 'FAILED');
});
for (const reason of ['timeout','pending_or_unknown','invalid_receipt','lookup_failed','unsupported_network','demo_placeholder']) {
  test(reason + ' stays inconclusive', () => assert.equal(decideFromX402({verified:false,reason}).status, 'NEEDS_ATTENTION'));
}
test('mismatch, revert and contradictory outputs', () => {
  for (const reason of ['transfer_mismatch', 'tx_not_success']) {
    assert.equal(decideFromX402({verified:false,reason}).status, 'FAILED');
    assert.equal(decideFromX402({verified:true,reason}).status, 'NEEDS_ATTENTION');
  }
});
const validResponse = async request => ({...request, valid:true});
test('concurrent checks share one lookup, then recover without repeating payment', async () => {
  let transfers=0, responses=0;
  const check = createOrderMonitor({
    checkTransfer: request => { transfers++; return simulatedTransfer(request); },
    lookupResponse: request => ++responses === 1 ? null : validResponse(request),
  });
  const batch = await Promise.all([check(order), check(order), check(order)]);
  assert.ok(batch.every(result => result.reason === 'response_pending'));
  assert.equal(transfers, 1);
  assert.equal(responses, 1);
  assert.equal((await check(order)).status, 'PASSED');
  assert.equal((await check(order)).status, 'PASSED');
  assert.equal(transfers, 2);
  assert.equal(responses, 2);
  assert.equal((await check({...order, expectedAmountMinor:'1'})).reason, 'order_conflict');
  assert.equal((await check({...order, orderId:'other'})).reason, 'transaction_reused');
});
test('a missing lookup or invalid provider response never passes', async () => {
  const check = createOrderMonitor({checkTransfer:simulatedTransfer,lookupResponse: async () => ({valid:true})});
  assert.equal((await check(order)).reason,'response_mismatch');
  const unavailable = createOrderMonitor({checkTransfer: async () => { throw new Error(); },lookupResponse:validResponse});
  assert.equal((await unavailable(order)).reason,'lookup_failed');
});
test('network, amount or recipient mismatch prevents the result lookup', async () => {
  let count=0;
  for (const change of [{network:'solana'}, {expectedAmountMinor:'1'}, {expectedPayee:order.expectedPayer}]) {
    const check = createOrderMonitor({checkTransfer:simulatedTransfer,lookupResponse:() => { count++; }});
    assert.equal((await check({...order,...change})).status,'FAILED');
  }
  assert.equal(count,0);
});
