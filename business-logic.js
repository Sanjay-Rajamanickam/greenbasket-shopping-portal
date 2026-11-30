// Business logic for GreenBasket shopping calculations.
// Used by the website (browser) and by the automated tests (Node.js).
 
// Quantity must be a positive whole number
function isValidQuantity(quantity) {
  return Number.isInteger(quantity) && quantity > 0;
}
 
// Product amount = unit price x quantity
function calculateAmount(price, quantity) {
  return price * quantity;
}
 
// Cart total = sum of all product amounts (empty cart returns 0)
function calculateCartTotal(amounts) {
  return amounts.reduce((sum, amount) => sum + amount, 0);
}
 
// Discount: 10% if subtotal is Rs. 500 or more, otherwise none
const DISCOUNT_THRESHOLD = 500;
const DISCOUNT_PERCENT = 10;
 
function calculateDiscount(subtotal) {
  if (subtotal >= DISCOUNT_THRESHOLD) {
    return (subtotal * DISCOUNT_PERCENT) / 100;
  }
  return 0;
}
 
// Final payable = subtotal minus discount
function calculateFinalPayable(subtotal) {
  return subtotal - calculateDiscount(subtotal);
}
 
// Export for Node.js tests. This is ignored in the browser.
if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    isValidQuantity,
    calculateAmount,
    calculateCartTotal,
    calculateDiscount,
    calculateFinalPayable
  };
}