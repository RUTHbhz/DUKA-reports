// Order information
const businessName = "Sweet Crumbs Bakery";
const customerName = "Maya Cohen";
const productName = "Chocolate Croissant";
const unitPrice = 12.5;
const quantity = 6;
const discountPercent = 10;
const deliveryFee = 15;

// Calculations
const subtotal = unitPrice * quantity;
const discountAmount = subtotal * (discountPercent / 100);
const total = subtotal - discountAmount + deliveryFee;

// Receipt
console.log(`
===== ${businessName} =====
Customer: ${customerName}
Product:  ${productName}
Unit price: $${unitPrice.toFixed(2)}
Quantity:   ${quantity}
-----------------------------
Subtotal:   $${subtotal.toFixed(2)}
Discount (${discountPercent}%): -$${discountAmount.toFixed(2)}
Delivery:   $${deliveryFee.toFixed(2)}
-----------------------------
TOTAL:      $${total.toFixed(2)}
Thank you, ${customerName}!
`);
