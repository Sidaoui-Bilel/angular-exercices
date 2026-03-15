# Exercise 1: httpResource Basics

## Objective
Learn to fetch data using Angular's httpResource.

## Background

`httpResource()` creates a reactive resource that:
- Fetches data automatically
- Provides loading/error states
- Refetches when dependencies change

```typescript
import { httpResource } from '@angular/common/http';

// Simple GET
const stocks = httpResource<Stock[]>({
  url: '/api/stocks'
});

// Reading the resource
stocks.value()      // Stock[] | undefined
stocks.isLoading()  // boolean
stocks.error()      // Error | undefined
stocks.status()     // 'idle' | 'loading' | 'success' | 'error'
```

### With reactive URL:
```typescript
selectedSymbol = signal('AAPL');

stockDetail = httpResource<Stock>({
  url: () => `/api/stocks/${this.selectedSymbol()}`
});

// When selectedSymbol changes, resource refetches!
```

## Your Task

Create a `StockQuote` component that:

1. Uses `httpResource` to fetch stock data from `/api/stocks`
2. Displays loading state while fetching
3. Displays the stock list when loaded
4. Has a `selectedSymbol` signal for filtering (bonus)

Note: We'll use mock data since there's no real API.

## Run Tests

```bash
npm test -- exercises/chapter-06-http/exercise-01-http-resource
```
