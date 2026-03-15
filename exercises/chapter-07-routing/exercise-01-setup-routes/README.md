# Exercise 1: Setup Routes

## Objective
Configure application routes.

## Background

Routes are defined in an array and provided to the app:

```typescript
// app.routes.ts
export const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'about', component: AboutComponent },
];

// app.config.ts
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';

export const appConfig = {
  providers: [provideRouter(routes)]
};
```

### Route properties:
- `path` - URL path (without leading slash)
- `component` - Component to render
- `redirectTo` - Redirect to another path
- `pathMatch` - 'full' or 'prefix'
- `children` - Nested routes
- `loadComponent` - Lazy load component

### Lazy loading:
```typescript
{
  path: 'stocks',
  loadComponent: () => import('./stocks.component')
    .then(m => m.StocksComponent)
}
```

## Your Task

Create routes for FinTrack:

1. `/` - Redirect to `/dashboard`
2. `/dashboard` - DashboardComponent
3. `/portfolio` - PortfolioComponent
4. `/stocks` - StockListComponent
5. `/stocks/:symbol` - StockDetailComponent
6. `**` - NotFoundComponent (wildcard for 404)

## Run Tests

```bash
npm test -- exercises/chapter-07-routing/exercise-01-setup-routes
```
