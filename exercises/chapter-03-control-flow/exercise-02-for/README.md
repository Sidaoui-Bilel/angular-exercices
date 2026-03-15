# Exercise 2: @for Directive

## Objective
Use the `@for` directive to render lists.

## Background

The `@for` directive replaces `*ngFor`. Key features:

```html
@for (item of items; track item.id) {
  <div>{{ item.name }}</div>
}
```

### Track expression (REQUIRED)
`track` tells Angular how to identify items for efficient updates:

```html
<!-- Track by unique property -->
@for (stock of stocks; track stock.symbol) {
  <div>{{ stock.symbol }}</div>
}

<!-- Track by index (use when no unique ID) -->
@for (item of items; track $index) {
  <div>{{ item }}</div>
}
```

### Built-in variables
```html
@for (item of items; track item.id; let i = $index; let first = $first; let last = $last) {
  <div [class.first]="first" [class.last]="last">
    {{ i + 1 }}. {{ item.name }}
  </div>
}
```

Available: `$index`, `$first`, `$last`, `$even`, `$odd`, `$count`

### @empty block
Show content when the array is empty:

```html
@for (stock of stocks; track stock.symbol) {
  <div>{{ stock.symbol }}</div>
} @empty {
  <p>No stocks in your watchlist</p>
}
```

## Your Task

Create a `StockList` component that:

1. Renders a list of stocks using `@for`
2. Shows row number using `$index`
3. Applies alternating row colors using `$odd`/`$even`
4. Shows "No stocks available" when the list is empty

## Run Tests

```bash
npm test -- exercises/chapter-03-control-flow/exercise-02-for
```
