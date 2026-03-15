/**
 * Exercise 1: Fix the Bug
 *
 * This component has 4 bugs. Find and fix them!
 *
 * Bug 1: The @Component decorator is missing a required property
 * Bug 2: The template has incorrect interpolation syntax
 * Bug 3: One of the imports is wrong
 * Bug 4: The getFormattedChange() method has a logic error
 */

// BUG 3: One of these imports is incorrect
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CurrencyPipe } from '@angular/forms'; // <-- Check this import

@Component({
  // BUG 1: Something is missing here for standalone components in Angular 21
  selector: 'app-stock-card',
  template: `
    <div class="stock-card">
      <h3>{ symbol }</h3>  <!-- BUG 2: Interpolation syntax is wrong -->
      <p class="price">{{ price | currency }}</p>
      <p class="change" [class.positive]="change > 0" [class.negative]="change < 0">
        {{ getFormattedChange() }}
      </p>
    </div>`,
  styles: [
    `
      .stock-card {
        padding: 16px;
        border: 1px solid #ddd;
        border-radius: 8px;
      }
      .positive {
        color: green;
      }
      .negative {
        color: red;
      }
    `,
  ],
  imports: [CommonModule],
})
export class StockCardComponent {
  symbol = 'AAPL';
  price = 178.52;
  change = 2.34;

  // BUG 4: This method has a logic error
  getFormattedChange(): string {
    // Should return "+2.34" for positive, "-2.34" for negative
    // Currently always returns positive format
    const sign = '+';
    return `${sign}${this.change.toFixed(2)}`;
  }
}
