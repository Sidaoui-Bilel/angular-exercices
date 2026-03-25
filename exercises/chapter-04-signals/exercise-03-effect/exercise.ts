/**
 * Exercise 3: effect() Side Effects
 *
 * Use effect() to react to signal changes.
 */

import { Component, computed, effect, signal } from '@angular/core';

export interface PriceRecord {
  price: number;
  timestamp: Date;
}

@Component({
  selector: 'app-price-alert',
  template: `
    <div class="price-alert">
      <h2>{{ symbol() }} Price Monitor</h2>

      <div class="current-price">
        <span>Current: </span>
        <span class="price">\${{ currentPrice() }}</span>
        <button (click)="simulatePriceChange()">Simulate Change</button>
      </div>

      <div class="threshold">
        <span>Alert Threshold: \${{ alertThreshold() }}</span>
        @if (isAboveThreshold()) {
          <span class="alert">ALERT!</span>
        }
      </div>

      <div class="history">
        <h3>Price History ({{ priceHistory().length }} records)</h3>
        @for (record of priceHistory(); track record.timestamp) {
          <div class="history-item">
            \${{ record.price.toFixed(2) }} - {{ record.timestamp.toLocaleTimeString() }}
          </div>
        }
      </div>

      <div class="alerts">
        <h3>Alerts Triggered: {{ alertCount() }}</h3>
      </div>
    </div>
  `,
  styles: [
    `
      .price-alert {
        padding: 16px;
        border: 1px solid #ddd;
        border-radius: 8px;
      }
      .current-price {
        font-size: 24px;
        margin: 16px 0;
      }
      .alert {
        color: red;
        font-weight: bold;
        margin-left: 16px;
      }
      .history {
        margin-top: 16px;
        max-height: 200px;
        overflow-y: auto;
      }
      .history-item {
        padding: 4px;
        border-bottom: 1px solid #eee;
      }
    `,
  ],
})
export class PriceAlertComponent {
  // Basic signals
  symbol = signal('AAPL');
  currentPrice = signal(178.52);
  alertThreshold = signal(200);

  // Signals to track side effects
  priceHistory = signal<PriceRecord[]>([]);
  alertCount = signal(0);
  lastSavedPrice = signal<number | null>(null);

  // Computed
  isAboveThreshold = computed(() => this.currentPrice() > this.alertThreshold());

  constructor() {
    // TODO: Create an effect that logs price changes to priceHistory
    // Every time currentPrice changes, add a new PriceRecord to priceHistory
    // Hint: use priceHistory.update(history => [...history, newRecord])
    effect(() => {
      const newRecord: PriceRecord = {
        price: this.currentPrice(),
        timestamp: new Date(),
      };
      this.priceHistory.update((history) => [...history, newRecord]);
    });

    // TODO: Create an effect that increments alertCount when price goes above threshold
    // Only increment when isAboveThreshold() is true AND it's a NEW alert
    // (not when it was already above threshold)
    effect(() => {
      if (this.isAboveThreshold()) {
        this.alertCount.update((count) => count + 1);
      }
    });

    // TODO: Create an effect that "saves" the price to lastSavedPrice
    // This simulates saving to localStorage
    // Just set lastSavedPrice to the current price
    effect(() => {
      this.lastSavedPrice.set(this.currentPrice());
    });
  }

  // Helper method to simulate price changes
  simulatePriceChange(): void {
    const change = (Math.random() - 0.5) * 20; // -10 to +10
    this.currentPrice.update((p) => Number((p + change).toFixed(2)));
  }

  // Helper to set price directly (for testing)
  setPrice(price: number): void {
    this.currentPrice.set(price);
  }
}
