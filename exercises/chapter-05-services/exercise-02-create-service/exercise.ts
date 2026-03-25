/**
 * Exercise 2: Create a Service
 *
 * Build a PortfolioService from scratch.
 */

import { computed, Injectable, signal } from '@angular/core';

export interface Holding {
  symbol: string;
  shares: number;
  purchasePrice: number;
}

// TODO: Add the @Injectable decorator with providedIn: 'root'
@Injectable({ providedIn: 'root' })
export class PortfolioService {
  // TODO: Create a private signal for holdings array
  // private holdings = signal<Holding[]>([]);
  private holdings = signal<Holding[]>([]);

  // TODO: Create a readonly version for external access
  // readonly holdings$ = this.holdings.asReadonly();
  readonly holdings$ = this.holdings.asReadonly();

  // TODO: Implement getHoldings() - returns the readonly signal
  getHoldings() {
    // Your code here
    return this.holdings;
  }

  // TODO: Implement addHolding(symbol, shares, price)
  // Creates a new Holding and adds it to the array
  addHolding(symbol: string, shares: number, price: number): void {
    // Your code here
    const newHolding: Holding = { symbol, shares, purchasePrice: price };
    this.holdings.update((holdings) => [...holdings, newHolding]);
  }

  // TODO: Implement removeHolding(symbol)
  // Removes the holding with matching symbol
  removeHolding(symbol: string): void {
    // Your code here
    this.holdings.update((holdings) => holdings.filter((h) => h.symbol !== symbol));
  }

  // TODO: Implement updateShares(symbol, shares)
  // Updates the shares for an existing holding
  updateShares(symbol: string, shares: number): void {
    // Your code here
    this.holdings.update((holdings) =>
      holdings.map((h) => (h.symbol === symbol ? { ...h, shares } : h)),
    );
  }

  // TODO: Implement getTotalValue() as computed signal
  // Returns sum of (shares * purchasePrice) for all holdings
  getTotalValue() {
    return computed(() => {
      // Your code here
      return this.holdings().reduce((total, h) => total + h.shares * h.purchasePrice, 0);
    });
  }

  // TODO: Implement getHoldingCount() as computed signal
  // Returns the number of holdings
  getHoldingCount() {
    return computed(() => {
      // Your code here
      return this.holdings().length;
    });
  }
}
