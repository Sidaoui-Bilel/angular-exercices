/**
 * Exercise 2: Build a Component
 *
 * Create a PriceDisplay component from scratch.
 *
 * Requirements:
 * - Selector: 'app-price-display'
 * - Inputs:
 *   - price: number (required)
 *   - currency: string (default: 'USD')
 *   - showSign: boolean (default: true)
 * - Method: getFormattedPrice() that returns formatted string
 *
 * Example outputs:
 *   price=178.52, currency='USD', showSign=true  -> "+$178.52"
 *   price=-45, currency='EUR', showSign=true     -> "-EUR 45.00"
 *   price=100, currency='USD', showSign=false    -> "$100.00"
 */

import { Component, input } from '@angular/core';

// TODO: Create the PriceDisplay component
// Hint: Use @Component decorator with selector, template
// Hint: Use input() for optional inputs, input.required() for required inputs

@Component({
  selector: 'app-price-display',
  standalone: true,
  template: `
    <!-- TODO: Display the formatted price -->
    <!-- Hint: Use {{ getFormattedPrice() }} -->
    {{ getFormattedPrice() }}
  `,
})
export class PriceDisplayComponent {
  // TODO: Define inputs using signal-based syntax
  price = input.required<number>();
  currency = input<string>('USD');
  showSign = input<boolean>(true);

  // TODO: Implement getFormattedPrice() method
  // Should return formatted price string based on inputs
  // Examples:
  //   +$178.52 (positive USD with sign)
  //   -EUR 45.00 (negative EUR with sign)
  //   $100.00 (USD without sign)

  getFormattedPrice(): string {
    // Your code here
    const absPrice = Math.abs(this.price()).toFixed(2);
    const isUSD = this.currency() === 'USD';
    const symbol = isUSD ? '$' : `${this.currency()} `;

    if (this.showSign()) {
      const sign = this.price() >= 0 ? '+' : '-';
      return `${sign}${symbol}${absPrice}`;
    }
    return `${symbol}${absPrice}`;
  }
}
