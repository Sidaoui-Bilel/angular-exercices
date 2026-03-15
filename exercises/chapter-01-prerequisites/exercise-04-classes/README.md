# Exercise 4: Classes

## Objective
Learn how to create classes with properties, constructors, and methods.

## Background

A **class** is a blueprint for creating objects. It bundles data (properties) and behavior (methods) together.

```typescript
class BankAccount {
  // Properties
  accountNumber: string;
  balance: number;

  // Constructor - runs when creating a new instance
  constructor(accountNumber: string, initialBalance: number) {
    this.accountNumber = accountNumber;
    this.balance = initialBalance;
  }

  // Methods
  deposit(amount: number): void {
    this.balance += amount;
  }

  withdraw(amount: number): boolean {
    if (amount <= this.balance) {
      this.balance -= amount;
      return true;
    }
    return false;
  }

  getBalance(): number {
    return this.balance;
  }
}

// Creating an instance
const myAccount = new BankAccount("123456", 1000);
myAccount.deposit(500);
console.log(myAccount.getBalance()); // 1500
```

### Shorthand Constructor
TypeScript allows a shorter syntax using access modifiers:

```typescript
class BankAccount {
  // Properties declared directly in constructor
  constructor(
    public accountNumber: string,
    private balance: number
  ) {}

  // Methods...
}
```

### Access Modifiers
- `public` - accessible from anywhere (default)
- `private` - only accessible within the class
- `protected` - accessible within class and subclasses

## Your Task

Open `exercise.ts` and create a `Portfolio` class:

1. Properties:
   - `name` (string) - portfolio name
   - `holdings` (array) - list of holdings (use provided interface)

2. Constructor that takes `name` and initializes empty `holdings`

3. Methods:
   - `addHolding(symbol, shares, price)` - adds a new holding
   - `removeHolding(symbol)` - removes holding by symbol
   - `getTotalValue()` - returns sum of (shares * price) for all holdings
   - `getHoldingCount()` - returns number of holdings

## Run Tests

```bash
npm test -- exercises/chapter-01-prerequisites/exercise-04-classes
```
