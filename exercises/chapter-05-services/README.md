# Chapter 5: Services & Dependency Injection

Services are classes that handle business logic, data access, and shared state. Angular's Dependency Injection (DI) system provides services to components.

## Creating a Service

```typescript
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'  // Available app-wide
})
export class StockService {
  private stocks: Stock[] = [];

  getStocks(): Stock[] {
    return this.stocks;
  }

  addStock(stock: Stock): void {
    this.stocks.push(stock);
  }
}
```

## Using a Service

```typescript
import { Component, inject } from '@angular/core';
import { StockService } from './stock.service';

@Component({...})
export class StockListComponent {
  // Modern way: inject()
  private stockService = inject(StockService);

  stocks = this.stockService.getStocks();
}
```

## Exercises

### Exercise 1: Fix DI Bug (15 min)
Debug injection errors in a component

### Exercise 2: Create a Service (25 min)
Build a PortfolioService from scratch

### Exercise 3: Injection Tokens (20 min)
Configure services with tokens

## Key Concepts

| Concept | Description |
|---------|-------------|
| `@Injectable()` | Marks class as injectable |
| `providedIn: 'root'` | Singleton for entire app |
| `inject()` | Modern way to inject dependencies |
| `InjectionToken` | Custom token for non-class dependencies |

## Running Tests

```bash
npm test -- exercises/chapter-05-services
```
