# Exercise 2: POST Request

## Objective
Learn to send data to an API using HttpClient.

## Background

For mutations (POST, PUT, DELETE), use `HttpClient`:

```typescript
import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class StockService {
  private http = inject(HttpClient);

  addStock(stock: Stock) {
    return this.http.post<Stock>('/api/stocks', stock);
  }

  updateStock(symbol: string, data: Partial<Stock>) {
    return this.http.put<Stock>(`/api/stocks/${symbol}`, data);
  }

  deleteStock(symbol: string) {
    return this.http.delete(`/api/stocks/${symbol}`);
  }
}
```

### Subscribing to HTTP calls:
```typescript
// In component
this.stockService.addStock(newStock).subscribe({
  next: (result) => console.log('Added:', result),
  error: (err) => console.error('Failed:', err),
});
```

### Using async/await with firstValueFrom:
```typescript
import { firstValueFrom } from 'rxjs';

async addStock(stock: Stock) {
  const result = await firstValueFrom(
    this.http.post<Stock>('/api/stocks', stock)
  );
  return result;
}
```

## Your Task

Create a `StockService` with methods:

1. `addToWatchlist(symbol)` - POST to add stock
2. `removeFromWatchlist(symbol)` - DELETE to remove stock
3. `updateNotes(symbol, notes)` - PUT to update notes

## Run Tests

```bash
npm test -- exercises/chapter-06-http/exercise-02-post-request
```
