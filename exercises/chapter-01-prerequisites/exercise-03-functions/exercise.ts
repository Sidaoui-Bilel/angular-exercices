/**
 * Exercise 3: Functions
 *
 * Complete the function implementations below.
 */

interface Stock {
  symbol: string;
  price: number;
  change: number;
}

// TODO 1: Implement calculateProfit
// Parameters: buyPrice (number), sellPrice (number), shares (number)
// Returns: number (the total profit: (sellPrice - buyPrice) * shares)
// Example: calculateProfit(100, 150, 10) should return 500

function calculateProfit(buyPrice: number, sellPrice: number, shares: number): number {
  // Your code here
  return (sellPrice - buyPrice) * shares;
}

// TODO 2: Implement formatCurrency
// Parameters: amount (number), currency (string, optional, default "USD")
// Returns: string in format "USD 1234.56" (currency + space + amount with 2 decimals)
// Example: formatCurrency(1234.5) should return "USD 1234.50"
// Example: formatCurrency(1234.5, "EUR") should return "EUR 1234.50"

function formatCurrency(amount: number, currency: string = 'USD'): string {
  // Your code here
  // Hint: use amount.toFixed(2) to get 2 decimal places
  return `${currency} ${amount.toFixed(2)}`;
}

// TODO 3: Implement calculatePortfolioValue
// Parameters: stocks (array of Stock objects)
// Returns: number (sum of all stock prices)
// Example: calculatePortfolioValue([{symbol: "A", price: 100, change: 1}, {symbol: "B", price: 200, change: -1}])
//          should return 300

function calculatePortfolioValue(stocks: Stock[]): number {
  // Your code here
  // Hint: use a loop or reduce
  return stocks.reduce((total, stock) => total + stock.price, 0);
}

// TODO 4: Implement isStockProfitable
// Parameters: stock (Stock object)
// Returns: boolean (true if stock.change > 0, false otherwise)

function isStockProfitable(stock: Stock): boolean {
  // Your code here
  return stock.change > 0;
}

// DO NOT MODIFY BELOW THIS LINE - Used for testing
export { calculatePortfolioValue, calculateProfit, formatCurrency, isStockProfitable, Stock };
