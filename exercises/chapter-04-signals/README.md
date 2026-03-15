# Chapter 4: Signals

Signals are Angular's new reactive primitive. They automatically track dependencies and trigger updates when values change.

## Core Concepts

### signal() - Writable state
```typescript
import { signal } from '@angular/core';

// Create a signal
const price = signal(100);

// Read the value (call it like a function)
console.log(price()); // 100

// Update the value
price.set(150);

// Update based on previous value
price.update(p => p + 10);
```

### computed() - Derived state
Automatically recalculates when dependencies change:

```typescript
import { signal, computed } from '@angular/core';

const price = signal(100);
const quantity = signal(5);

// Automatically updates when price or quantity changes
const total = computed(() => price() * quantity());

console.log(total()); // 500
price.set(120);
console.log(total()); // 600
```

### effect() - Side effects
Run code when signals change:

```typescript
import { signal, effect } from '@angular/core';

const price = signal(100);

effect(() => {
  console.log(`Price changed to: ${price()}`);
});

price.set(150); // Logs: "Price changed to: 150"
```

## Exercises

### Exercise 1: signal() Basics (15 min)
Create and manipulate writable signals

### Exercise 2: computed() Derived State (20 min)
Build computed values from other signals

### Exercise 3: effect() Side Effects (25 min)
React to signal changes

## Running Tests

```bash
npm test -- exercises/chapter-04-signals
```
