/**
 * Exercise 1: Fix DI Bug
 *
 * This file has 3 DI-related bugs. Find and fix them!
 *
 * Bug 1: The service class is missing something
 * Bug 2: The inject() function is used incorrectly
 * Bug 3: The service method name is wrong
 */

import { Component, inject, Injectable } from '@angular/core';

// ============ SERVICE ============

// BUG 1: This service is missing the @Injectable decorator
// Hint: Services need @Injectable({ providedIn: 'root' })

@Injectable({ providedIn: 'root' })
export class StockDataService {
  private stocks = [
    { symbol: 'AAPL', name: 'Apple Inc.', price: 178.52 },
    { symbol: 'MSFT', name: 'Microsoft', price: 378.91 },
    { symbol: 'JPM', name: 'JPMorgan', price: 195.42 },
  ];

  getAllStocks() {
    return this.stocks;
  }

  getStockBySymbol(symbol: string) {
    return this.stocks.find((s) => s.symbol === symbol);
  }
}

// ============ COMPONENT ============

@Component({
  selector: 'app-stock-dashboard',
  template: `
    <div class="dashboard">
      <h2>Stock Dashboard</h2>
      @for (stock of stocks; track stock.symbol) {
        <div class="stock-row">
          <span class="symbol">{{ stock.symbol }}</span>
          <span class="name">{{ stock.name }}</span>
          <span class="price">\${{ stock.price }}</span>
        </div>
      }
    </div>
  `,
  styles: [
    `
      .dashboard {
        padding: 16px;
      }
      .stock-row {
        display: flex;
        gap: 16px;
        padding: 8px;
        border-bottom: 1px solid #eee;
      }
      .symbol {
        font-weight: bold;
        width: 60px;
      }
      .name {
        flex: 1;
      }
    `,
  ],
})
export class StockDashboardComponent {
  // BUG 2: inject() needs the service class, not a string
  private stockService = inject(StockDataService);

  // BUG 3: The method name is wrong (typo)
  stocks = this.stockService.getAllStocks();
}
