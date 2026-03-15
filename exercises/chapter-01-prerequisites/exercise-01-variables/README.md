# Exercise 1: Variables & Types

## Objective
Learn how to declare variables with proper TypeScript types.

## Background

In TypeScript, we declare variables using `let` or `const` and can specify their type:

```typescript
// String - text values
let companyName: string = "Finaxys";

// Number - numeric values (integers and decimals)
let stockPrice: number = 150.25;

// Boolean - true or false
let isMarketOpen: boolean = true;

// Array - list of values
let symbols: string[] = ["AAPL", "MSFT", "GOOGL"];
let prices: number[] = [150.25, 378.91, 141.80];
```

### const vs let
- `const` - value cannot be reassigned
- `let` - value can be reassigned

```typescript
const TAX_RATE: number = 0.15;  // Cannot change
let currentPrice: number = 100; // Can change
currentPrice = 105; // OK
```

## Your Task

Open `exercise.ts` and complete the TODO items:

1. Declare a variable `stockSymbol` of type `string` with value `"AAPL"`
2. Declare a variable `currentPrice` of type `number` with value `178.52`
3. Declare a variable `isPositive` of type `boolean` with value `true`
4. Declare a variable `watchlist` as an array of strings with `["AAPL", "MSFT", "JPM"]`
5. Declare a constant `MAX_STOCKS` of type `number` with value `10`

## Run Tests

```bash
npm test -- exercises/chapter-01-prerequisites/exercise-01-variables
```
