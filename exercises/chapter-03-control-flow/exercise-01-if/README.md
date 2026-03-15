# Exercise 1: @if Directive

## Objective
Use the `@if` directive to conditionally show content.

## Background

The `@if` directive replaces `*ngIf`. It's more readable and supports `@else if`:

```html
@if (condition) {
  <p>Shown when true</p>
} @else {
  <p>Shown when false</p>
}
```

### With @else if:
```html
@if (score >= 90) {
  <span>A</span>
} @else if (score >= 80) {
  <span>B</span>
} @else if (score >= 70) {
  <span>C</span>
} @else {
  <span>F</span>
}
```

## Your Task

Fix the `StockStatus` component template to show:

1. If `change > 0`: Show "Gaining" with green color
2. If `change < 0`: Show "Losing" with red color
3. If `change === 0`: Show "Unchanged" with gray color

Also show an additional message:
- If `change > 5`: Show "Hot stock!"
- If `change < -5`: Show "Consider selling"

## Run Tests

```bash
npm test -- exercises/chapter-03-control-flow/exercise-01-if
```
