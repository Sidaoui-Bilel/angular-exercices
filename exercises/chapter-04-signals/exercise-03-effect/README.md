# Exercise 3: effect() Side Effects

## Objective
Learn to use `effect()` for running side effects when signals change.

## Background

`effect()` runs code whenever its tracked signals change:

```typescript
import { signal, effect } from '@angular/core';

const price = signal(100);

// Effect runs immediately, then whenever price changes
effect(() => {
  console.log(`Price is now: ${price()}`);
});

price.set(150); // Console: "Price is now: 150"
```

### Important rules:

1. **Runs in injection context** - Must be called in constructor or with `inject()`
2. **Auto-cleanup** - Destroyed when component is destroyed
3. **Track carefully** - Only signals READ inside the effect are tracked

```typescript
@Component({...})
export class MyComponent {
  count = signal(0);

  constructor() {
    // Must be in constructor
    effect(() => {
      console.log(this.count());
    });
  }
}
```

### Common use cases:
- Logging/debugging
- Syncing with localStorage
- Analytics tracking
- DOM manipulation

### Cleanup function:
```typescript
effect((onCleanup) => {
  const timer = setInterval(() => {...}, 1000);

  onCleanup(() => {
    clearInterval(timer);
  });
});
```

## Your Task

Create a `PriceAlert` component that:

1. Uses `effect()` to log price changes to a `priceHistory` array
2. Tracks when price goes above a threshold (alert)
3. Stores the last price in localStorage (simulated)

## Run Tests

```bash
npm test -- exercises/chapter-04-signals/exercise-03-effect
```
