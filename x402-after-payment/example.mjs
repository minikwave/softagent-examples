import {createOrderMonitor} from '../evidence.mjs';
import {order, simulatedTransfer} from '../fixture.mjs';

const check = createOrderMonitor({
  checkTransfer: simulatedTransfer,
  lookupResponse: async () => undefined,
});
console.log('Simulation. Transfer matched, provider result unavailable.', await check(order));
