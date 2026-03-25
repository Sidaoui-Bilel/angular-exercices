/**
 * Exercise 2: computed() Derived State
 *
 * Create computed signals for portfolio calculations.
 */

import { Component, computed, signal } from '@angular/core';

export interface Holding {
  symbol: string;
  shares: number;
  purchasePrice: number; // Price when bought
  currentPrice: number; // Current market price
}

@Component({
  selector: 'app-portfolio-summary',
  template: `
    <div class="portfolio-summary">
      <h2>Portfolio Summary</h2>

      <div class="holdings">
        @for (holding of holdings(); track holding.symbol) {
          <div class="holding-row">
            <span>{{ holding.symbol }}</span>
            <span>{{ holding.shares }} shares</span>
            <span>@ \${{ holding.currentPrice }}</span>
          </div>
        }
      </div>

      <div class="summary">
        <div class="summary-row">
          <span>Total Value:</span>
          <span>\${{ totalValue().toFixed(2) }}</span>
        </div>
        <div class="summary-row">
          <span>Total Cost:</span>
          <span>\${{ totalCost().toFixed(2) }}</span>
        </div>
        <div class="summary-row" [class.profit]="isProfit()" [class.loss]="!isProfit()">
          <span>Profit/Loss:</span>
          <span>\${{ totalProfit().toFixed(2) }} ({{ profitPercent().toFixed(1) }}%)</span>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .portfolio-summary {
        padding: 16px;
        border: 1px solid #ddd;
        border-radius: 8px;
      }
      .holding-row {
        display: flex;
        gap: 16px;
        padding: 4px 0;
      }
      .summary {
        margin-top: 16px;
        padding-top: 16px;
        border-top: 1px solid #ddd;
      }
      .summary-row {
        display: flex;
        justify-content: space-between;
        padding: 4px 0;
      }
      .profit {
        color: green;
      }
      .loss {
        color: red;
      }
    `,
  ],
})
export class PortfolioSummaryComponent {
  // Writable signal for holdings
  holdings = signal<Holding[]>([
    { symbol: 'AAPL', shares: 50, purchasePrice: 165.0, currentPrice: 178.52 },
    { symbol: 'MSFT', shares: 25, purchasePrice: 350.0, currentPrice: 378.91 },
    { symbol: 'JPM', shares: 30, purchasePrice: 180.0, currentPrice: 195.42 },
  ]);

  // TODO: Create computed signal for totalValue
  // Sum of (shares * currentPrice) for all holdings
  totalValue = computed(() => {
    // Your code here
    return this.holdings().reduce(
      (total, holding) => total + holding.shares * holding.currentPrice,
      0,
    );
  });

  // TODO: Create computed signal for totalCost
  // Sum of (shares * purchasePrice) for all holdings
  totalCost = computed(() => {
    // Your code here
    return this.holdings().reduce(
      (total, holding) => total + holding.shares * holding.purchasePrice,
      0,
    );
  });

  // TODO: Create computed signal for totalProfit
  // totalValue - totalCost
  totalProfit = computed(() => {
    // Your code here
    return this.totalValue() - this.totalCost();
  });

  // TODO: Create computed signal for profitPercent
  // (totalProfit / totalCost) * 100
  // Handle division by zero (return 0 if totalCost is 0)
  profitPercent = computed(() => {
    // Your code here
    return this.totalCost() === 0 ? 0 : (this.totalProfit() / this.totalCost()) * 100;
  });

  // TODO: Create computed signal for isProfit
  // true if totalProfit > 0
  isProfit = computed(() => {
    // Your code here
    return this.totalProfit() > 0;
  });

  // Helper method to add a holding (for testing)
  addHolding(holding: Holding): void {
    this.holdings.update((h) => [...h, holding]);
  }

  // Helper method to update a holding's current price
  updatePrice(symbol: string, newPrice: number): void {
    this.holdings.update((holdings) =>
      holdings.map((h) => (h.symbol === symbol ? { ...h, currentPrice: newPrice } : h)),
    );
  }
}
