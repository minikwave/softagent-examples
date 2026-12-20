import {inspectReference} from '../evidence.mjs';
console.log('Example SoftPay reference', inspectReference({transactionId:'rcpt_example_123', amount:'1.50', currency:'USDC'}));
