// Order information
const businessName = "Duka ya Mama Neema Bakery, Goma";
const customerName = "Amani Mukendi";
const productName = "Mandazi";
const unitPrice = 0.5;
const quantity = 24;
const discountPercent = 10;
const deliveryFee = 2;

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
