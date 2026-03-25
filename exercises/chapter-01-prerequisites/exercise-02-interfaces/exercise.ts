/**
 * Exercise 2: Interfaces
 *
 * Complete the TODO items below to practice defining interfaces.
 */

// TODO 1: Define a `Stock` interface with:
//   - symbol: string
//   - name: string
//   - price: number
//   - change: number
interface Stock {
  symbol: string;
  name: string;
  price: number;
  change: number;
}

// TODO 2: Define a `PortfolioItem` interface with:
//   - stock: Stock (use the interface you just created)
//   - shares: number
//   - purchasePrice: number
//   - notes: string (optional)
interface PortfolioItem {
  stock: Stock;
  shares: number;
  purchasePrice: number;
  notes?: string; // Optional property
}

// TODO 3: Create a variable `appleStock` of type Stock with these values:
//   symbol: "AAPL", name: "Apple Inc.", price: 178.52, change: 2.34
let appleStock: Stock = {
  symbol: 'AAPL',
  name: 'Apple Inc.',
  price: 178.52,
  change: 2.34,
};

// TODO 4: Create a variable `myHolding` of type PortfolioItem with:
//   stock: appleStock, shares: 50, purchasePrice: 165.00
//   (notes is optional, you can skip it)
let myHolding: PortfolioItem = {
  stock: appleStock,
  shares: 50,
  purchasePrice: 165.0,
};

// DO NOT MODIFY BELOW THIS LINE - Used for testing
export { appleStock, myHolding, PortfolioItem, Stock };
