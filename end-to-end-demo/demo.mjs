import {createOrderMonitor} from '../evidence.mjs';
import {order, simulatedTransfer} from '../fixture.mjs';

console.log('Simulation only. No approval is issued and no money moves.');
let response;
const check = createOrderMonitor({checkTransfer:simulatedTransfer, lookupResponse: async () => response});
console.log('1. Check the synthetic transfer for 0.005 USDC.', order.orderId);
console.log('2. The result is missing. Hold the order.', await check(order));
response = {orderId:order.orderId, transactionHash:order.transactionHash, valid:true};
console.log('3. Look up the same order after recovery.', await check(order));
console.log('4. Repeated delivery reads the recorded result.', await check(order));
