# Recover a missing response

Run `node demo.mjs`. A simulated payment check matches, but the provider result is missing. The monitor holds the order. A later lookup of the same transaction can recover the result. Repeated requests reuse that decision.

All inputs and callbacks are synthetic. There is no payment, order fulfillment or private service involved.
