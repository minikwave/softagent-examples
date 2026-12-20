import {inspectReference} from '../evidence.mjs';
console.log('Local policy for an unverified receipt',
  inspectReference({transactionId:'rcpt_example', amount:'0.005', currency:'USDC', status:'settled'}));
