# Chapter 6: HTTP & Data Fetching

Angular 21 introduces `httpResource()` for declarative data fetching with signals.

## httpResource() - Signal-based HTTP

```typescript
import { httpResource } from '@angular/common/http';

@Component({...})
export class StockListComponent {
  // Automatically fetches and manages loading state
  stocksResource = httpResource<Stock[]>({
    url: '/api/stocks',
  });

  // In template:
  // stocksResource.value()    - the data
  // stocksResource.isLoading() - loading state
  // stocksResource.error()     - error if any
}
```

### With parameters:
```typescript
symbol = signal('AAPL');

stockResource = httpResource<Stock>({
  url: () => `/api/stocks/${this.symbol()}`,
});

// Automatically refetches when symbol changes!
```

### POST/PUT/DELETE:
```typescript
// For mutations, use HttpClient
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class StockService {
  private http = inject(HttpClient);

  addStock(stock: Stock) {
    return this.http.post<Stock>('/api/stocks', stock);
  }
}
```

## Exercises

### Exercise 1: httpResource Basics (20 min)
Fetch and display data using httpResource

### Exercise 2: Error Handling (20 min)
Handle loading states and errors

### Exercise 3: POST Request (20 min)
Create data using HttpClient

## Running Tests

```bash
npm test -- exercises/chapter-06-http
```
