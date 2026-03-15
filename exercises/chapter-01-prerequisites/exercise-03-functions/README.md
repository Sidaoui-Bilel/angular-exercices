# Exercise 3: Functions

## Objective
Learn how to write functions with typed parameters and return values.

## Background

In TypeScript, we can specify types for function parameters and return values:

```typescript
// Function with typed parameters and return type
function add(a: number, b: number): number {
  return a + b;
}

// Arrow function syntax
const multiply = (a: number, b: number): number => {
  return a * b;
};

// Shorter arrow function (implicit return)
const divide = (a: number, b: number): number => a / b;
```

### Optional Parameters
Use `?` for optional parameters (must come after required ones):

```typescript
function greet(name: string, title?: string): string {
  if (title) {
    return `Hello, ${title} ${name}`;
  }
  return `Hello, ${name}`;
}

greet("John");           // "Hello, John"
greet("John", "Mr.");    // "Hello, Mr. John"
```

### Default Parameters
Provide default values:

```typescript
function calculateTax(amount: number, rate: number = 0.2): number {
  return amount * rate;
}

calculateTax(100);       // 20 (uses default rate 0.2)
calculateTax(100, 0.15); // 15 (uses provided rate)
```

### Functions with Objects
Functions can take and return objects:

```typescript
interface Stock {
  symbol: string;
  price: number;
}

function formatStock(stock: Stock): string {
  return `${stock.symbol}: $${stock.price}`;
}
```

## Your Task

Open `exercise.ts` and complete:

1. `calculateProfit(buyPrice, sellPrice, shares)` - Returns total profit
2. `formatCurrency(amount, currency?)` - Formats number as currency string
3. `calculatePortfolioValue(stocks)` - Sum of all stock prices in array
4. `isStockProfitable(stock)` - Returns true if stock.change > 0

## Run Tests

```bash
npm test -- exercises/chapter-01-prerequisites/exercise-03-functions
```
