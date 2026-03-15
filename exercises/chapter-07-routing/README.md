# Chapter 7: Routing

Angular's router enables navigation between views/pages in your app.

## Basic Setup

```typescript
// app.routes.ts
import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'stocks', component: StockListComponent },
  { path: 'stocks/:symbol', component: StockDetailComponent },
  { path: '**', component: NotFoundComponent },
];
```

## Route Parameters

```typescript
// In component
import { ActivatedRoute } from '@angular/router';

@Component({...})
export class StockDetailComponent {
  private route = inject(ActivatedRoute);

  // Signal-based (Angular 21)
  symbol = input.required<string>(); // from route params

  // Or traditional way
  ngOnInit() {
    this.route.params.subscribe(params => {
      console.log(params['symbol']);
    });
  }
}
```

## Navigation

```typescript
import { Router, RouterLink } from '@angular/router';

// In template
<a routerLink="/stocks">Stocks</a>
<a [routerLink]="['/stocks', stock.symbol]">{{ stock.name }}</a>

// Programmatic
router = inject(Router);
this.router.navigate(['/stocks', 'AAPL']);
```

## Exercises

### Exercise 1: Setup Routes (15 min)
Configure basic application routes

### Exercise 2: Route Parameters (15 min)
Read and use route parameters

## Running Tests

```bash
npm test -- exercises/chapter-07-routing
```
