# Exercise 3: Inputs & Outputs

## Objective
Learn parent-child component communication using `input()` and `output()`.

## Background

### Inputs (Parent -> Child)
Data flows DOWN from parent to child via inputs:

```typescript
// Child component
import { Component, input } from '@angular/core';

@Component({
  selector: 'app-child',
  template: `<p>{{ message() }}</p>`
})
export class ChildComponent {
  message = input<string>('default');
}

// Parent template
<app-child [message]="'Hello from parent!'" />
```

### Outputs (Child -> Parent)
Events flow UP from child to parent via outputs:

```typescript
// Child component
import { Component, output } from '@angular/core';

@Component({
  selector: 'app-child',
  template: `<button (click)="handleClick()">Click me</button>`
})
export class ChildComponent {
  clicked = output<string>();

  handleClick() {
    this.clicked.emit('Button was clicked!');
  }
}

// Parent template
<app-child (clicked)="onChildClick($event)" />
```

## Your Task

Create a `StockListItem` component that:

1. **Receives** stock data from parent (input)
2. **Emits** events when user interacts (outputs)

### Inputs:
- `stock`: Stock object (required)
- `isSelected`: boolean (default: false)

### Outputs:
- `selected`: emits the Stock when clicked
- `removed`: emits the stock symbol when remove button clicked

### Template should:
- Display stock symbol and price
- Have a "Select" button that emits `selected`
- Have a "Remove" button that emits `removed`
- Apply 'selected' CSS class when `isSelected` is true

## Run Tests

```bash
npm test -- exercises/chapter-02-components/exercise-03-inputs-outputs
```
