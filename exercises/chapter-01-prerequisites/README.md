# Chapter 1: Prerequisites - TypeScript Basics

Welcome to your first chapter! Before diving into Angular, we need to understand TypeScript - the language Angular is built with.

## What is TypeScript?

TypeScript is JavaScript with **types**. Types help catch errors before your code runs.

```typescript
// JavaScript - no error until runtime
let price = "hello";
price = price * 2; // NaN - oops!

// TypeScript - error at compile time
let price: number = 100;
price = "hello"; // Error: Type 'string' is not assignable to type 'number'
```

## Exercises

### Exercise 1: Variables & Types (10 min)
Learn the basic types: `string`, `number`, `boolean`, `array`

### Exercise 2: Interfaces (10 min)
Define the shape of objects with interfaces

### Exercise 3: Functions (10 min)
Write functions with typed parameters and return values

### Exercise 4: Classes (15 min)
Create classes with properties and methods

## Running Tests

```bash
# Test all exercises in this chapter
npm test -- exercises/chapter-01-prerequisites

# Test a specific exercise
npm test -- exercises/chapter-01-prerequisites/exercise-01
```

## Key Concepts

| Concept | Example |
|---------|---------|
| Type annotation | `let name: string = "AAPL"` |
| Interface | `interface Stock { symbol: string }` |
| Function type | `function add(a: number, b: number): number` |
| Array type | `let stocks: string[] = ["AAPL", "MSFT"]` |
| Optional property | `interface User { nickname?: string }` |
| Union type | `let id: string \| number` |

Good luck!
