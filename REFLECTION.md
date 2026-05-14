# Reflection Report — Shopping Cart Refactoring

## Challenges During the Refactor

The procedural version was quick to write because every function simply reached
for the global `cart` array. The main challenge when refactoring was deciding
what should stay private and what should be exposed. In the procedural code,
helper logic like finding an item or computing the total was inlined directly
inside the public functions; extracting those into private helpers required
thinking about the boundary between "internal mechanics" and "public contract."
Another subtle difficulty was ensuring the Singleton guarantee: the IIFE must
execute exactly once, and no constructor or factory should allow a second
instance — a constraint that does not even exist in procedural code.

## How the Design Pattern Improved the Code

Applying the Module + Singleton pattern brought three concrete improvements.
First, encapsulation: the `cart` array and every helper function live inside a
closure, so external code cannot corrupt the state by accident — there is no
global variable to overwrite. Second, a clear public API: consumers interact
only through `addItem`, `removeItem`, `viewCart`, `clearCart`, `getTotal`, and
`getItemCount`, which makes the module self-documenting. Third, the Singleton
guarantee means every part of the application shares the same cart state by
default, preventing the subtle bugs that arise when two independent cart arrays
drift out of sync.

## When to Choose a Design Pattern Over Procedural Code

Procedural code is perfectly fine for small, throwaway scripts or isolated
utilities where the logic fits in a single file and will not grow. Design
patterns earn their place when the codebase will be read and maintained by
others, when state needs to be protected from accidental mutation, or when the
system will scale in complexity — for example when multiple modules must
coordinate around shared data like a shopping cart. In short: choose patterns
when the cost of disorganization tomorrow outweighs the simplicity today.
