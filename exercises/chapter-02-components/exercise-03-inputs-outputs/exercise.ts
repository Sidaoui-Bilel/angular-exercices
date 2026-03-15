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
    <div class="stock-item">
      <!-- Your template here -->
    </div>
  `,
  styles: [
    `
      .stock-item {
        padding: 12px;
        border: 1px solid #ddd;
        margin: 4px 0;
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
      .selected {
        background-color: #e3f2fd;
        border-color: #2196f3;
      }
      button {
        margin-left: 8px;
        padding: 4px 8px;
      }
    `,
  ],
})
export class StockListItemComponent {
  // TODO: Define inputs
  // stock = input.required<Stock>();
  // isSelected = input<boolean>(false);

  // TODO: Define outputs
  // selected = output<Stock>();
  // removed = output<string>();

  // TODO: Implement onSelect method
  // Should emit the stock via 'selected' output
  onSelect(): void {
    // Your code here
  }

  // TODO: Implement onRemove method
  // Should emit the stock symbol via 'removed' output
  onRemove(): void {
    // Your code here
  }
}
