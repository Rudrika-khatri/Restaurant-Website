let cart = JSON.parse(localStorage.getItem("cart")) || [];
let quantities = {};

function changeQty(item, val) {
  if (!quantities[item]) quantities[item] = 0;
  quantities[item] += val;
  if (quantities[item] < 0) quantities[item] = 0;

  document.getElementById("qty-" + item).innerText = quantities[item];
}

function addToCart(item, price) {
  let qty = quantities[item];
  if (!qty) return alert("Select quantity");

  cart.push({item, price, quantity: qty});
  localStorage.setItem("cart", JSON.stringify(cart));

  alert("Added to cart!");
}

function placeOrder() {
  localStorage.setItem("order", JSON.stringify(cart));
  localStorage.removeItem("cart");
  window.location.href = "order.html";
}