/**
 * Exercise 1: Setup Routes
 *
 * Configure the application routes.
 */

import { Component } from '@angular/core';
import { Routes } from '@angular/router';

// ============ COMPONENTS (pre-built for you) ============

@Component({
  selector: 'app-dashboard',
  template: `<h1>Dashboard</h1>
    <p>Welcome to FinTrack!</p>`,
})
export class DashboardComponent {}

@Component({
  selector: 'app-portfolio',
  template: `<h1>Portfolio</h1>
    <p>Your holdings</p>`,
})
export class PortfolioComponent {}

@Component({
  selector: 'app-stock-list',
  template: `<h1>Stocks</h1>
    <p>Browse all stocks</p>`,
})
export class StockListComponent {}

@Component({
  selector: 'app-stock-detail',
  template: `<h1>Stock Detail</h1>
    <p>Details for a specific stock</p>`,
})
export class StockDetailComponent {}

@Component({
  selector: 'app-not-found',
  template: `<h1>404</h1>
    <p>Page not found</p>`,
})
export class NotFoundComponent {}

// ============ YOUR TASK: Define Routes ============

// TODO: Create routes array with:
// 1. '' (empty) -> redirect to '/dashboard' (pathMatch: 'full')
// 2. 'dashboard' -> DashboardComponent
// 3. 'portfolio' -> PortfolioComponent
// 4. 'stocks' -> StockListComponent
// 5. 'stocks/:symbol' -> StockDetailComponent (note the :symbol parameter)
// 6. '**' -> NotFoundComponent (wildcard, must be last!)

export const routes: Routes = [
  // Your routes here
  { path: '', pathMatch: 'full', redirectTo: '/dashboard' },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'portfolio', component: PortfolioComponent },
  { path: 'stocks', component: StockListComponent },
  { path: 'stocks/:symbol', component: StockDetailComponent },
  { path: '**', component: NotFoundComponent },
];
