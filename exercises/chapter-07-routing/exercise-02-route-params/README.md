# Exercise 2: Route Parameters

## Objective
Read and use route parameters in components.

## Background

### Reading route params (Signal-based - Angular 21):
```typescript
import { Component, input } from '@angular/core';

@Component({
  selector: 'app-stock-detail',
  template: `<h1>Stock: {{ symbol() }}</h1>`
})
export class StockDetailComponent {
  // Automatically bound from route param :symbol
  symbol = input.required<string>();
}

// Route config - enable withComponentInputBinding
provideRouter(routes, withComponentInputBinding())
```

### Reading route params (Traditional):
```typescript
import { ActivatedRoute } from '@angular/router';
import { inject } from '@angular/core';

@Component({...})
export class StockDetailComponent {
  private route = inject(ActivatedRoute);

  symbol = '';

  ngOnInit() {
    // Snapshot (one-time read)
    this.symbol = this.route.snapshot.params['symbol'];

    // Or Observable (reactive)
    this.route.params.subscribe(params => {
      this.symbol = params['symbol'];
    });
  }
}
```

### Navigation with params:
```html
<a [routerLink]="['/stocks', 'AAPL']">Apple</a>
```

```typescript
this.router.navigate(['/stocks', 'AAPL']);
```

## Your Task

Create a `StockDetail` component that:

1. Reads the `symbol` parameter from the route
2. Displays the stock symbol
3. Has a "Back to list" link
4. Uses signal-based input for the route param

## Run Tests

```bash
npm test -- exercises/chapter-07-routing/exercise-02-route-params
```
