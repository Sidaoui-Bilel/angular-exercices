# Exercise 3: @switch Directive

## Objective
Use the `@switch` directive to handle multiple conditions cleanly.

## Background

The `@switch` directive is perfect when you have multiple exclusive conditions:

```html
@switch (status) {
  @case ('loading') {
    <p>Loading...</p>
  }
  @case ('success') {
    <p>Data loaded!</p>
  }
  @case ('error') {
    <p>Something went wrong</p>
  }
  @default {
    <p>Unknown status</p>
  }
}
```

### When to use @switch vs @if
- Use `@switch` when comparing ONE value against MULTIPLE options
- Use `@if` when checking different conditions or boolean expressions

```html
<!-- Good for @switch -->
@switch (marketStatus) {
  @case ('open') { ... }
  @case ('closed') { ... }
  @case ('premarket') { ... }
}

<!-- Good for @if -->
@if (price > 100 && volume > 1000000) { ... }
```

## Your Task

Create a `TrendIndicator` component that shows different icons based on stock trend:

| Trend | Display |
|-------|---------|
| 'up' | Arrow up icon with green color |
| 'down' | Arrow down icon with red color |
| 'stable' | Dash icon with gray color |
| unknown | Question mark with gray color |

## Run Tests

```bash
npm test -- exercises/chapter-03-control-flow/exercise-03-switch
```
