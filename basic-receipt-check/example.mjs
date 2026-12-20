import {inspectReference} from '../evidence.mjs';
console.log('Reference only', inspectReference({transactionId:'rcpt_example', amount:'1.00', currency:'USDC'}));
