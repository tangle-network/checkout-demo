# Checkout demo

A small shop checkout used to try Tangle workflows. Run its tests with `npm test`; there is nothing to install.

- `src/cart.js` adds up a cart. Prices are in dollars.
- `src/invoice.js` writes the invoice a customer gets by email.
- `src/shipping.js` decides whether an order ships free (orders of $50 or more).
- `src/discount.js` takes a percentage off a total.
