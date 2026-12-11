# Nukkad

Nukkad is a static grocery ordering website for Jabalpur. Open `index.html` for the customer site and `shop.html` for the shopkeeper app. Both pages use `products.js` and run without a backend.

## Before taking orders

In `products.js`, fill in the confirmed WhatsApp number (country code `91` plus 10 digits), delivery charge, and minimum order. Checkout stays blocked until all three are set. Do not enter example details.

Each product has an `inStock` value in `products.js`. Set it to `false` to show **Out of stock** on the customer site. Because the site has no server, the shopkeeper app cannot publish stock changes to customers' separate devices; update the shared file and republish it instead.

The customer cart and address form are saved only in that customer's browser. Orders open WhatsApp with the order text; the customer must press Send there. The shopkeeper app stores its order list on the shopkeeper's device.

The listed delivery areas and sample product prices were already in the site. Confirm them before publishing. Replace the bracketed About, Contact, Delivery areas, Refunds, and Privacy details with your confirmed business information.