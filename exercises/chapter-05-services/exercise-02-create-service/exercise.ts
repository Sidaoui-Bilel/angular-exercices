/**
 * Exercise 2: Create a Service
 *
 * Build a PortfolioService from scratch.
 */

import { Injectable, signal, computed } from '@angular/core';

export interface Holding {
  symbol: string;
  shares: number;
  purchasePrice: number;
}

// TODO: Add the @Injectable decorator with providedIn: 'root'

export class PortfolioService {
  // TODO: Create a private signal for holdings array
  // private holdings = signal<Holding[]>([]);

  // TODO: Create a readonly version for external access
  // readonly holdings$ = this.holdings.asReadonly();

  // TODO: Implement getHoldings() - returns the readonly signal
  getHoldings() {
    // Your code here
  }

  // TODO: Implement addHolding(symbol, shares, price)
  // Creates a new Holding and adds it to the array
  addHolding(symbol: string, shares: number, price: number): void {
    // Your code here
  }

  // TODO: Implement removeHolding(symbol)
  // Removes the holding with matching symbol
  removeHolding(symbol: string): void {
    // Your code here
  }

  // TODO: Implement updateShares(symbol, shares)
  // Updates the shares for an existing holding
  updateShares(symbol: string, shares: number): void {
    // Your code here
  }

  // TODO: Implement getTotalValue() as computed signal
  // Returns sum of (shares * purchasePrice) for all holdings
  getTotalValue() {
    // Your code here
    // Hint: return computed(() => ...)
  }

  // TODO: Implement getHoldingCount() as computed signal
  // Returns the number of holdings
  getHoldingCount() {
    // Your code here
  }
}
