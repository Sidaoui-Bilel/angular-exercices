# Exercise 1: signal() Basics

## Objective
Learn to create and manipulate writable signals.

## Background

### Creating a signal
```typescript
import { signal } from '@angular/core';

// With initial value
const count = signal(0);
const name = signal('John');
const stocks = signal<string[]>([]);
```

### Reading a signal
Signals are functions - call them to get the value:
```typescript
console.log(count());  // 0
console.log(name());   // 'John'
```

### Updating a signal
```typescript
// set() - replace the value
count.set(10);

// update() - transform based on previous value
count.update(current => current + 1);

// For arrays/objects, use update to maintain immutability
stocks.update(list => [...list, 'AAPL']);
```

### In templates
```html
<p>Count: {{ count() }}</p>
<button (click)="count.set(count() + 1)">Increment</button>
```

## Your Task

Create a `StockCounter` component with:

1. A `price` signal initialized to 100
2. A `quantity` signal initialized to 1
3. Methods:
   - `incrementQuantity()` - adds 1 to quantity
   - `decrementQuantity()` - subtracts 1 (minimum 0)
   - `setPrice(newPrice)` - sets the price
   - `reset()` - resets both to initial values

## Run Tests

```bash
npm test -- exercises/chapter-04-signals/exercise-01-signal
```
