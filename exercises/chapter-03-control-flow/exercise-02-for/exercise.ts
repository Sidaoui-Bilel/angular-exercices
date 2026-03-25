/**
 * Exercise 2: @for Directive
 *
 * Create a stock list using the @for directive.
 */

import { Component, input } from '@angular/core';

export interface Stock {
  symbol: string;
  name: string;
  price: number;
}

@Component({
  selector: 'app-stock-list',
  template: `
    <div class="stock-list">
      <h2>Stock Watchlist</h2>

      <!-- TODO: Replace this with @for loop -->
      <!-- Requirements:
        1. Loop through stocks() array
        2. Track by stock.symbol
        3. Use $index to show row number (starting from 1)
        4. Use $odd/$even to apply alternating row colors
        5. Add @empty block to show "No stocks available" message
      -->

      <!-- Current broken code - FIX THIS -->
      @for (stock of stocks(); track stock.symbol) {
        {{ stock.symbol }}
      } @empty {
        <p class="empty-message">No stocks available</p>
      }

      <!-- Expected output for each stock:
        <div class="stock-row odd/even">
          <span class="row-num">1.</span>
          <span class="symbol">AAPL</span>
          <span class="name">Apple Inc.</span>
          <span class="price">$178.52</span>
        </div>
      -->
      @for (
        stock of stocks();
        track stock.symbol;
        let i = $index;
        let odd = $odd;
        let even = $even
      ) {
        <div class="stock-row" [class.odd]="odd" [class.even]="even">
          <span class="row-num">{{ i + 1 }}.</span>
          <span class="symbol">{{ stock.symbol }}</span>
          <span class="name">{{ stock.name }}</span>
          <span class="price">{{ stock.price.toFixed(2) }}</span>
        </div>
      }
    </div>
  `,
  styles: [
    `
      .stock-list {
        border: 1px solid #ddd;
        border-radius: 8px;
        padding: 16px;
      }
      .stock-row {
        display: flex;
        gap: 16px;
        padding: 8px;
        align-items: center;
      }
      .odd {
        background-color: #f5f5f5;
      }
      .even {
        background-color: #ffffff;
      }
      .row-num {
        width: 30px;
        color: #666;
      }
      .symbol {
        font-weight: bold;
        width: 60px;
      }
      .name {
        flex: 1;
      }
      .price {
        font-family: monospace;
      }
      .empty-message {
        text-align: center;
        color: #666;
        padding: 20px;
      }
    `,
  ],
})
export class StockListComponent {
  stocks = input<Stock[]>([]);
}
