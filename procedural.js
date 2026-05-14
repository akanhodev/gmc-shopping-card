// ============================================================
//  Part 1 — Procedural Shopping Cart
//
//  • Global variable holds the cart state.
//  • Standalone functions operate on that global directly.
// ============================================================

// ── Global State ────────────────────────────────

let cart = [];

// ── Functions ───────────────────────────────────

function addItem(name, quantity, price) {
  // If the item already exists, update its quantity.
  const existing = cart.find((item) => item.name === name);
  if (existing) {
    existing.quantity += quantity;
    return;
  }
  cart.push({ name, quantity, price });
}

function removeItem(name) {
  const index = cart.findIndex((item) => item.name === name);
  if (index === -1) {
    console.log(`"${name}" is not in the cart.`);
    return;
  }
  cart.splice(index, 1);
}

function viewCart() {
  if (cart.length === 0) {
    console.log("The cart is empty.");
    return;
  }

  let total = 0;
  for (const item of cart) {
    const subtotal = item.quantity * item.price;
    total += subtotal;
    console.log(`${item.name} (x${item.quantity}) - ${subtotal.toFixed(2)} TND`);
  }
  console.log(`Total: ${total.toFixed(2)} TND`);
}

function clearCart() {
  cart = [];
  console.log("Cart cleared.");
}

// ── Demo ────────────────────────────────────────

console.log("=== Procedural Shopping Cart ===\n");

addItem("Apple", 2, 1.5);
addItem("Orange", 3, 2.0);
console.log("After adding Apple and Orange:");
viewCart();

console.log("\nAfter removing Apple:");
removeItem("Apple");
viewCart();

console.log("\nAfter clearing the cart:");
clearCart();
viewCart();
