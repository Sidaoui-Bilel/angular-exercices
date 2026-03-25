/**
 * Exercise 3: Inputs & Outputs
 *
 * Create a StockListItem component with parent-child communication.
 */

import { Component, input, output } from '@angular/core';

// Stock interface - DO NOT MODIFY
export interface Stock {
  symbol: string;
  name: string;
  price: number;
  change: number;
}

@Component({
  selector: 'app-stock-list-item',
  template: `
    <!-- TODO: Create the template -->
    <!-- Requirements:
      1. Display stock symbol and price
      2. Add [class.selected]="isSelected()" to the container div
      3. Add a "Select" button with (click) that calls onSelect()
      4. Add a "Remove" button with (click) that calls onRemove()
    -->
    <div class="stock-item" [class.selected]="isSelected()">
      <!-- Your template here -->
      <button (click)="onSelect()">Select</button>
      <button (click)="onRemove()">Remove</button>
    </div>
  `,
})
export class StockListItemComponent {
  // TODO: Define inputs
  stock = input.required<Stock>();
  isSelected = input<boolean>(false);

  // TODO: Define outputs
  selected = output<Stock>();
  removed = output<string>();

  // TODO: Implement onSelect method
  // Should emit the stock via 'selected' output
  onSelect(): void {
    this.selected.emit(this.stock());
  }

  // TODO: Implement onRemove method
  // Should emit the stock symbol via 'removed' output
  onRemove(): void {
    // Your code here
    this.removed.emit(this.stock().symbol);
  }
}
