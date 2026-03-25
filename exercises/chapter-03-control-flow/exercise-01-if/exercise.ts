/**
 * Exercise 1: @if Directive
 *
 * Fix the template to use @if correctly for conditional rendering.
 */

import { Component, input } from '@angular/core';

@Component({
  selector: 'app-stock-status',
  template: `
    <div class="stock-status">
      <span class="symbol">{{ symbol() }}</span>

      <!-- TODO: Fix the @if syntax below -->
      <!-- Requirements:
        1. change > 0: Show "Gaining" with class="gaining"
        2. change < 0: Show "Losing" with class="losing"
        3. change === 0: Show "Unchanged" with class="unchanged"
      -->
      @let changeVaulue = change();
      <span class="status">
        <!-- BUG: The syntax below is wrong. Fix it using @if / @else if / @else -->
        @if (changeVaulue > 0) {
          <span class="gaining">Gaining</span>
        } @else if (changeVaulue < 0) {
          <span class="losing">Losing</span>
        } @else {
          <span class="unchanged">Unchanged</span>
        }
      </span>

      <!-- TODO: Add conditional message -->
      <!-- Requirements:
        - If change > 5: Show <p class="alert hot">Hot stock!</p>
        - If change < -5: Show <p class="alert cold">Consider selling</p>
        - Otherwise: Show nothing
      -->
      @if (change() > 5) {
        <p class="alert hot">Hot stock!</p>
      } @else if (change() < -5) {
        <p class="alert cold">Consider selling</p>
      }
    </div>
  `,
  styles: [
    `
      .stock-status {
        padding: 8px;
        display: flex;
        gap: 16px;
        align-items: center;
      }
      .symbol {
        font-weight: bold;
      }
      .gaining {
        color: green;
      }
      .losing {
        color: red;
      }
      .unchanged {
        color: gray;
      }
      .alert {
        padding: 4px 8px;
        border-radius: 4px;
        font-size: 12px;
      }
      .hot {
        background: #ffeb3b;
      }
      .cold {
        background: #e3f2fd;
      }
    `,
  ],
})
export class StockStatusComponent {
  symbol = input.required<string>();
  change = input.required<number>();
}
