/**
 * Exercise 4: Classes
 *
 * Create a Portfolio class following the instructions below.
 */

// This interface is provided for you - DO NOT MODIFY
interface Holding {
  symbol: string;
  shares: number;
  purchasePrice: number;
}

// TODO: Create a Portfolio class with:
//
// Properties:
//   - name: string
//   - holdings: Holding[]
//
// Constructor:
//   - Takes 'name' as parameter
//   - Initializes 'holdings' as empty array
//
// Methods:
//   - addHolding(symbol: string, shares: number, price: number): void
//     Adds a new Holding to the holdings array
//
//   - removeHolding(symbol: string): void
//     Removes the holding with matching symbol from the array
//     Hint: use filter() or findIndex() + splice()
//
//   - getTotalValue(): number
//     Returns the sum of (shares * purchasePrice) for all holdings
//
//   - getHoldingCount(): number
//     Returns the number of holdings in the portfolio

class Portfolio {
  // Your code here
  name: string;
  holdings: Holding[];
  constructor(name: string) {
    this.name = name;
    this.holdings = [];
  }
  addHolding(symbol: string, shares: number, price: number): void {
    this.holdings.push({ symbol, shares, purchasePrice: price });
  }
  removeHolding(symbol: string): void {
    const index = this.holdings.findIndex((h) => h.symbol === symbol);
    if (index !== -1) {
      this.holdings.splice(index, 1);
    }
  }
  getTotalValue(): number {
    return this.holdings.reduce(
      (total, holding) => total + holding.shares * holding.purchasePrice,
      0,
    );
  }
  getHoldingCount(): number {
    return this.holdings.length;
  }
}

// DO NOT MODIFY BELOW THIS LINE - Used for testing
export { Holding, Portfolio };
