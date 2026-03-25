/**
 * Exercise 1: signal() Basics
 *
 * Create a component with writable signals.
 */

import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-stock-counter',
  template: `
    <div class="stock-counter">
      <div class="price-section">
        <label>Price: </label>
        <span class="price">\${{ price() }}</span>
      </div>

      <div class="quantity-section">
        <button (click)="decrementQuantity()">-</button>
        <span class="quantity">{{ quantity() }}</span>
        <button (click)="incrementQuantity()">+</button>
      </div>

      <button (click)="reset()">Reset</button>
    </div>
  `,
  styles: [
    `
      .stock-counter {
        padding: 16px;
        display: flex;
        gap: 16px;
        align-items: center;
      }
      .quantity-section {
        display: flex;
        gap: 8px;
        align-items: center;
      }
      button {
        padding: 4px 12px;
      }
    `,
  ],
})
export class StockCounterComponent {
  // TODO: Create a 'price' signal with initial value 100
  price = signal(100);

  // TODO: Create a 'quantity' signal with initial value 1
  quantity = signal(1);

  // TODO: Implement incrementQuantity()
  // Should add 1 to the quantity
  incrementQuantity(): void {
    // Your code here
    this.quantity.update((x) => x + 1);
  }

  // TODO: Implement decrementQuantity()
  // Should subtract 1 from quantity, but not go below 0
  decrementQuantity(): void {
    // Your code here
    this.quantity.update((x) => Math.max(0, x - 1));
  }

  // TODO: Implement setPrice()
  // Should set the price to the new value
  setPrice(newPrice: number): void {
    // Your code here
    this.price.set(newPrice);
  }

  // TODO: Implement reset()
  // Should reset price to 100 and quantity to 1
  reset(): void {
    // Your code here
    this.price.set(100);
    this.quantity.set(1);
  }
}
