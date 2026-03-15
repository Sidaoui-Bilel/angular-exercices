# Chapter 3: Control Flow

Angular 21 uses built-in control flow syntax directly in templates. No more *ngIf or *ngFor!

## The New Syntax

### @if - Conditional rendering
```html
@if (isLoggedIn) {
  <p>Welcome back!</p>
} @else if (isGuest) {
  <p>Hello, Guest!</p>
} @else {
  <p>Please log in</p>
}
```

### @for - Loops
```html
@for (stock of stocks; track stock.symbol) {
  <div>{{ stock.symbol }}: {{ stock.price }}</div>
} @empty {
  <p>No stocks found</p>
}
```

**Important**: `track` is required! It helps Angular track items efficiently.

### @switch - Multiple conditions
```html
@switch (status) {
  @case ('loading') {
    <p>Loading...</p>
  }
  @case ('error') {
    <p>Error occurred</p>
  }
  @default {
    <p>Ready</p>
  }
}
```

## Exercises

### Exercise 1: @if Directive (15 min)
Show different content based on stock performance

### Exercise 2: @for Directive (15 min)
Render a list of stocks with tracking

### Exercise 3: @switch Directive (15 min)
Display different icons based on market trend

## Running Tests

```bash
npm test -- exercises/chapter-03-control-flow
```
