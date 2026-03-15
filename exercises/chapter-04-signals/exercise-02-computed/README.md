# Exercise 2: computed() Derived State

## Objective
Learn to create computed signals that derive from other signals.

## Background

`computed()` creates a read-only signal that automatically updates when its dependencies change:

```typescript
import { signal, computed } from '@angular/core';

const firstName = signal('John');
const lastName = signal('Doe');

// Computed signal - automatically updates
const fullName = computed(() => `${firstName()} ${lastName()}`);

console.log(fullName()); // "John Doe"

firstName.set('Jane');
console.log(fullName()); // "Jane Doe" - automatically updated!
```

### Key points:
1. **Read-only** - You can't `.set()` or `.update()` a computed signal
2. **Lazy** - Only recalculated when read AND dependencies changed
3. **Cached** - Same value returned if dependencies haven't changed
4. **Auto-tracking** - Dependencies tracked automatically

### Complex computations
```typescript
const items = signal([
  { name: 'AAPL', price: 178 },
  { name: 'MSFT', price: 378 },
]);

const total = computed(() =>
  items().reduce((sum, item) => sum + item.price, 0)
);

const average = computed(() =>
  items().length > 0 ? total() / items().length : 0
);
```

## Your Task

Create a `PortfolioSummary` component with computed signals for:

1. `totalValue` - sum of (shares * price) for all holdings
2. `totalCost` - sum of (shares * purchasePrice) for all holdings
3. `totalProfit` - totalValue - totalCost
4. `profitPercent` - (totalProfit / totalCost) * 100
5. `isProfit` - true if totalProfit > 0

## Run Tests

```bash
npm test -- exercises/chapter-04-signals/exercise-02-computed
```
