# Exercise 2: Build a Component

## Objective
Create an Angular component from scratch.

## Background

In Angular 21, components use **signal-based inputs** instead of decorators:

```typescript
import { Component, input } from '@angular/core';

@Component({
  selector: 'app-greeting',
  template: `<h1>Hello, {{ name() }}!</h1>`
})
export class GreetingComponent {
  // Signal-based input (new in Angular 21)
  name = input<string>('Guest');  // 'Guest' is default value

  // Required input (no default)
  userId = input.required<number>();
}
```

### Using the component:
```html
<app-greeting [name]="'John'" [userId]="123" />
```

## Your Task

Create a `PriceDisplay` component that shows a stock price with styling.

### Requirements:

1. **Selector**: `app-price-display`

2. **Inputs** (use signal-based inputs):
   - `price`: number (required)
   - `currency`: string (default: 'USD')
   - `showSign`: boolean (default: true)

3. **Template** should display:
   - The formatted price (e.g., "$178.52" or "EUR 178.52")
   - A + or - sign if `showSign` is true

4. **Method**:
   - `getFormattedPrice()`: returns the formatted price string

### Example output:
```
+$178.52    (USD, positive, showSign=true)
-EUR 45.00  (EUR, negative, showSign=true)
$100.00     (USD, positive, showSign=false)
```

## Run Tests

```bash
npm test -- exercises/chapter-02-components/exercise-02-build-component
```
