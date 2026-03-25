/**
 * Exercise 2: Route Parameters
 *
 * Read route parameters in a component.
 */

import { Component, input, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

// Mock stock data
const STOCKS: Record<string, { name: string; price: number; change: number }> = {
  AAPL: { name: 'Apple Inc.', price: 178.52, change: 2.34 },
  MSFT: { name: 'Microsoft Corporation', price: 378.91, change: -1.23 },
  GOOGL: { name: 'Alphabet Inc.', price: 141.8, change: 3.45 },
  JPM: { name: 'JPMorgan Chase', price: 195.42, change: 1.87 },
};

@Component({
  selector: 'app-stock-detail',
  imports: [RouterLink],
  template: `
    <div class="stock-detail">
      <!-- TODO: Display stock information based on the symbol parameter -->

      <!-- Requirements:
        1. Show the symbol (from route param)
        2. Show stock name, price, change (from STOCKS data)
        3. Handle case when stock not found
        4. Add a "Back to Stocks" link using routerLink
      -->

      <h1>Stock Detail</h1>

      <!-- TODO: Use @if to check if stock exists -->
      <!-- Show stock info or "Stock not found" message -->
      @let stockDataValue = stockData();
      @if (stockDataValue) {
        <p>Symbol from route: {{ symbol() }}</p>
        <div class="stock-info">
          <h2>{{ stockDataValue.name }}</h2>
          <p class="price">Price: {{ stockDataValue.price.toFixed(2) }}</p>
          <p
            class="change"
            [class.positive]="stockDataValue.change >= 0"
            [class.negative]="stockDataValue.change < 0"
          >
            Change: {{ stockDataValue.change >= 0 ? '+' : ''
            }}{{ stockDataValue.change.toFixed(2) }}
          </p>
        </div>
        <!-- TODO: Add back link -->
        <a routerLink="/stocks">Back to Stocks</a>
      } @else {
        <p class="not-found">Stock not found</p>
      }
    </div>
  `,
  styles: [
    `
      .stock-detail {
        padding: 16px;
      }
      .stock-info {
        background: #f5f5f5;
        padding: 16px;
        border-radius: 8px;
        margin: 16px 0;
      }
      .price {
        font-size: 32px;
        font-weight: bold;
      }
      .change {
        font-size: 18px;
      }
      .positive {
        color: green;
      }
      .negative {
        color: red;
      }
      .back-link {
        display: inline-block;
        margin-top: 16px;
        color: #1976d2;
      }
      .not-found {
        color: red;
        padding: 20px;
      }
    `,
  ],
})
export class StockDetailComponent implements OnInit {
  // TODO: Define signal-based input for route parameter
  symbol = input.required<string>();

  // Signal to hold the stock data
  stockData = signal<{ name: string; price: number; change: number } | null>(null);

  ngOnInit() {
    // TODO: Look up stock data based on symbol
    // this.stockData.set(STOCKS[this.symbol()] || null);
    const stock = STOCKS[this.symbol()];
    if (stock) {
      this.stockData.set(stock);
    } else {
      this.stockData.set(null);
    }
  }

  // Helper to check if stock exists
  get stockExists(): boolean {
    return this.stockData() !== null;
  }
}

// Export STOCKS for testing
export { STOCKS };
