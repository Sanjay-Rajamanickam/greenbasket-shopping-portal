// ---------- Footer year (all pages) ----------
const yearElement = document.getElementById("year");
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}
 
// ---------- Cart storage (kept across pages) ----------
const CART_KEY = "greenbasket-cart";
 
function loadCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch (e) {
    return [];
  }
}
 
function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}
 
// ---------- Products page: Add to cart ----------
const addButtons = document.querySelectorAll(".add-btn");
const messageElement = document.getElementById("message");
 
addButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const card = button.closest(".product-card");
    const name = card.dataset.name;
    const price = Number(card.dataset.price);
    const quantity = Number(card.querySelector(".qty").value);
 
    if (!isValidQuantity(quantity)) {
      messageElement.textContent = "Please enter a positive whole number for quantity.";
      messageElement.className = "message error";
      return;
    }
 
    const cart = loadCart();
    const existing = cart.find((item) => item.name === name);
    if (existing) {
      existing.quantity += quantity;
    } else {
      cart.push({ name, price, quantity });
    }
    saveCart(cart);
 
    messageElement.textContent = quantity + " x " + name + " added to cart.";
    messageElement.className = "message success";
  });
});
 // ---------- Cart page: show items, discount and final amount ----------
const cartContent = document.getElementById("cart-content");
 
if (cartContent) {
  const cart = loadCart();
 
  if (cart.length === 0) {
    cartContent.innerHTML =
      '<p>Your cart is empty</p>' +
      '<a class="btn" href="products.html">Continue shopping</a>';
  } else {
    const amounts = cart.map((item) => calculateAmount(item.price, item.quantity));
    const subtotal = calculateCartTotal(amounts);
    const discount = calculateDiscount(subtotal);
    const finalPayable = calculateFinalPayable(subtotal);
 
    let rows = "";
    cart.forEach((item, i) => {
      rows +=
        "<tr><td>" + item.name + "</td>" +
        "<td>Rs. " + item.price + "</td>" +
        "<td>" + item.quantity + "</td>" +
        "<td>Rs. " + amounts[i] + "</td></tr>";
    });
 
    cartContent.innerHTML =
      '<p class="offer">Special offer: 10% off orders of Rs. 500 or more</p>' +
      '<table class="cart-table">' +
      "<tr><th>Product</th><th>Price</th><th>Quantity</th><th>Amount</th></tr>" +
      rows +
      "</table>" +
      '<p class="summary">Shopping subtotal: Rs. ' + subtotal + "</p>" +
      '<p class="summary">Discount: Rs. ' + discount + "</p>" +
      '<p class="total">Final payable: Rs. ' + finalPayable + "</p>" +
      '<a class="btn" href="products.html">Continue shopping</a> ' +
      '<button class="btn" id="clear-btn">Clear cart</button>';
 
    document.getElementById("clear-btn").addEventListener("click", () => {
      saveCart([]);
      location.reload();
    });
  }
}
