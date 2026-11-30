const test = require("node:test");
const assert = require("node:assert/strict");
const {
  calculateAmount,
  calculateCartTotal,
  calculateFinalPayable
} = require("../business-logic.js");
 
test("TC-01: price Rs. 120 x quantity 2 gives Rs. 240", () => {
  assert.equal(calculateAmount(120, 2), 240);
});
 
test("TC-02: cart amounts 240, 60, 120 give total Rs. 420", () => {
  assert.equal(calculateCartTotal([240, 60, 120]), 420);
});
 
test("TC-03: empty cart gives total Rs. 0", () => {
  assert.equal(calculateCartTotal([]), 0);
});
 
test("TC-04: final payable for subtotal 600 with 10% discount is Rs. 540", () => {
  assert.equal(calculateFinalPayable(600), 540);
});