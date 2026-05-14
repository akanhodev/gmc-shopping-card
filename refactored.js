// ============================================================
//  Part 2 — Refactored Shopping Cart
//
//  Patterns applied:
//    • Module Pattern  — an IIFE encapsulates all cart state and
//      logic inside a closure. Nothing leaks to the global scope.
//    • Singleton Pattern — the IIFE executes exactly once, so
//      there is only ever one cart instance. Any code that imports
//      or references `ShoppingCart` gets the same object.
// ============================================================

const ShoppingCart = (() => {
  // ── Private State (hidden inside the closure) ──

  let cart = [];

  // ── Private Helpers ────────────────────────────

  function findItem(name) {
    return cart.find((item) => item.name === name);
  }

  function calculateTotal() {
    return cart.reduce((sum, item) => sum + item.quantity * item.price, 0);
  }

  // ── Public API (the only things exposed) ───────

  return {
    addItem(name, quantity, price) {
      const existing = findItem(name);
      if (existing) {
        existing.quantity += quantity;
        return;
      }
      cart.push({ name, quantity, price });
    },

    removeItem(name) {
      const index = cart.findIndex((item) => item.name === name);
      if (index === -1) {
        console.log(`"${name}" is not in the cart.`);
        return;
      }
      cart.splice(index, 1);
    },

    viewCart() {
      if (cart.length === 0) {
        console.log("The cart is empty.");
        return;
      }

      for (const item of cart) {
        const subtotal = item.quantity * item.price;
        console.log(`${item.name} (x${item.quantity}) - ${subtotal.toFixed(2)} TND`);
      }
      console.log(`Total: ${calculateTotal().toFixed(2)} TND`);
    },

    clearCart() {
      cart = [];
      console.log("Cart cleared.");
    },

    // Extra getter so external code can read the total
    // without parsing console output.
    getTotal() {
      return calculateTotal();
    },

    getItemCount() {
      return cart.length;
    },
  };
})(); // ← IIFE runs immediately → single instance

// ── Demo ────────────────────────────────────────

console.log("=== Refactored Shopping Cart (Module + Singleton) ===\n");

ShoppingCart.addItem("Apple", 2, 1.5);
ShoppingCart.addItem("Orange", 3, 2.0);
console.log("After adding Apple and Orange:");
ShoppingCart.viewCart();

console.log("\nAfter removing Apple:");
ShoppingCart.removeItem("Apple");
ShoppingCart.viewCart();

console.log("\nAfter clearing the cart:");
ShoppingCart.clearCart();
ShoppingCart.viewCart();

// ── Prove it's a Singleton ──────────────────────

console.log("\n--- Singleton proof ---");
const cartA = ShoppingCart;
const cartB = ShoppingCart;
console.log(`cartA === cartB? ${cartA === cartB}`); // true — same instance
cartA.addItem("Mango", 1, 3.0);
console.log(`Items visible through cartB: ${cartB.getItemCount()}`); // 1
