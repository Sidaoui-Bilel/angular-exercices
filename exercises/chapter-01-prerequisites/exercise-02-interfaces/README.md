# Exercise 2: Interfaces

## Objective
Learn how to define the shape of objects using interfaces.

## Background

An **interface** describes what properties an object should have:

```typescript
// Define the shape
interface Car {
  brand: string;
  year: number;
  isElectric: boolean;
}

// Use the interface
let myCar: Car = {
  brand: "Tesla",
  year: 2024,
  isElectric: true
};
```

### Optional Properties
Use `?` to mark a property as optional:

```typescript
interface User {
  name: string;
  email: string;
  phone?: string;  // Optional - can be undefined
}

let user1: User = { name: "John", email: "john@email.com" }; // OK
let user2: User = { name: "Jane", email: "jane@email.com", phone: "123456" }; // Also OK
```

### Nested Interfaces
Interfaces can contain other interfaces:

```typescript
interface Address {
  street: string;
  city: string;
}

interface Company {
  name: string;
  address: Address;  // Nested interface
}
```

## Your Task

Open `exercise.ts` and:

1. Define a `Stock` interface with:
   - `symbol`: string
   - `name`: string
   - `price`: number
   - `change`: number

2. Define a `PortfolioItem` interface with:
   - `stock`: Stock (nested interface)
   - `shares`: number
   - `purchasePrice`: number
   - `notes`: string (optional)

3. Create a variable `appleStock` of type `Stock` with sample data

4. Create a variable `myHolding` of type `PortfolioItem` using the `appleStock`

## Run Tests

```bash
npm test -- exercises/chapter-01-prerequisites/exercise-02-interfaces
```
