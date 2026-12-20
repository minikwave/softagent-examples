import { readFile } from 'node:fs/promises';
import { decideFromX402 } from '../evidence.mjs';
import { order, simulatedTransfer } from '../fixture.mjs';

if (process.argv[2] === '--lookup') {
  const input = JSON.parse(await readFile(process.argv[3], 'utf8'));
  const {checkX402Settlement} = await import('../../x402-evidence-check/src/index.js');
  const result = await checkX402Settlement(input);
  console.log('Read-only x402 lookup. Local policy only.', decideFromX402(result));
} else {
  const result = await simulatedTransfer(order);
  console.log('Synthetic x402 response. Local policy only.', decideFromX402(result));
}
