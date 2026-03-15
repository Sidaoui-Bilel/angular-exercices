# Exercise 2: Create a Service

## Objective
Build a complete Angular service from scratch.

## Background

Services should:
- Handle business logic (not components)
- Be stateless when possible, or manage shared state
- Be testable in isolation

### Service with state using signals:
```typescript
@Injectable({ providedIn: 'root' })
export class CartService {
  private items = signal<CartItem[]>([]);

  // Expose as readonly
  readonly items$ = this.items.asReadonly();

  addItem(item: CartItem) {
    this.items.update(list => [...list, item]);
  }

  removeItem(id: string) {
    this.items.update(list => list.filter(i => i.id !== id));
  }

  getTotal = computed(() =>
    this.items().reduce((sum, i) => sum + i.price, 0)
  );
}
```

## Your Task

Create a `PortfolioService` that manages a user's stock portfolio:

### Methods:
1. `getHoldings()` - returns readonly signal of holdings
2. `addHolding(symbol, shares, price)` - adds new holding
3. `removeHolding(symbol)` - removes holding by symbol
4. `updateShares(symbol, shares)` - updates shares for a holding
5. `getTotalValue()` - computed signal of total portfolio value
6. `getHoldingCount()` - computed signal of number of holdings

### Holding interface:
```typescript
interface Holding {
  symbol: string;
  shares: number;
  purchasePrice: number;
}
```

## Run Tests

```bash
npm test -- exercises/chapter-05-services/exercise-02-create-service
```
