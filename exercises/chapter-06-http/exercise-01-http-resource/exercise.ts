/**
 * Exercise 1: httpResource Basics
 *
 * Fetch stock data using httpResource.
 *
 * Note: Since we don't have a real API, we'll test the structure
 * and mock the HTTP calls in tests.
 */

import { httpResource } from '@angular/common/http';
import { Component } from '@angular/core';

export interface Stock {
  symbol: string;
  name: string;
  price: number;
  change: number;
}

@Component({
  selector: 'app-stock-quote',
  template: `
    <div class="stock-quote">
      <h2>Stock Quotes</h2>

      <!-- TODO: Show loading state -->
      <!-- Use @if with stocksResource.isLoading() -->
      <!-- Show: <div class="loading">Loading stocks...</div> -->

      <!-- TODO: Show error state -->
      <!-- Use @if with stocksResource.error() -->
      <!-- Show: <div class="error">Failed to load stocks</div> -->

      <!-- TODO: Show stocks when loaded -->
      <!-- Use @if with stocksResource.value() -->
      <!-- Loop through stocks with @for -->
      @if (stocksResource.value()) {
        <div class="stock-list">
          <!-- Your @for loop here -->
        </div>
      }
    </div>
  `,
  styles: [
    `
      .stock-quote {
        padding: 16px;
      }
      .loading {
        color: #666;
        padding: 20px;
        text-align: center;
      }
      .error {
        color: red;
        padding: 20px;
        text-align: center;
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
      .price {
        font-family: monospace;
      }
      .change {
        width: 80px;
        text-align: right;
      }
      .positive {
        color: green;
      }
      .negative {
        color: red;
      }
    `,
  ],
})
export class StockQuoteComponent {
  // TODO: Create httpResource to fetch from '/api/stocks'
  // stocksResource = httpResource<Stock[]>({
  //   url: '/api/stocks'
  // });
  stocksResource = httpResource<Stock[]>(() => ({ url: '/api/stocks', method: 'GET' }));

  // Placeholder - replace with actual httpResource
  // stocksResource = {
  //   value: signal<Stock[] | undefined>(undefined),
  //   isLoading: signal(false),
  //   error: signal<Error | undefined>(undefined),
  // };
}
