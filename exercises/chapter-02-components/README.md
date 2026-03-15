# Chapter 2: Angular Components

Components are the building blocks of Angular applications. Each component has:
- A **TypeScript class** with logic
- An **HTML template** for the view
- Optional **CSS styles**

## Component Anatomy

```typescript
import { Component } from '@angular/core';

@Component({
  selector: 'app-hello',           // HTML tag name
  template: `<h1>Hello!</h1>`,     // or templateUrl
  styles: [`h1 { color: blue; }`]  // or styleUrl
})
export class HelloComponent {
  // Component logic here
}
```

## Exercises

### Exercise 1: Fix the Bug (10 min)
Debug a broken `StockCard` component - find and fix the errors

### Exercise 2: Build a Component (20 min)
Create a `StockPrice` component from scratch

### Exercise 3: Inputs & Outputs (30 min)
Wire up parent-child communication with `input()` and `output()`

## Key Concepts

| Concept | Angular 21 Syntax |
|---------|-------------------|
| Input (receive data) | `price = input<number>()` |
| Required input | `symbol = input.required<string>()` |
| Output (emit events) | `selected = output<Stock>()` |
| Two-way binding | `model()` signal |

## Running Tests

```bash
npm test -- exercises/chapter-02-components
```
