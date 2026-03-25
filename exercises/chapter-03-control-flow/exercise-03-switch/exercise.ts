/**
 * Exercise 3: @switch Directive
 *
 * Create a trend indicator using @switch.
 */

import { Component, computed, input } from '@angular/core';

export type Trend = 'up' | 'down' | 'stable';

@Component({
  selector: 'app-trend-indicator',
  template: `
    <div class="trend-indicator">
      <span class="symbol">{{ symbol() }}</span>

      <!-- TODO: Use @switch to display the correct icon -->
      <!-- Requirements:
        - @case ('up'): Show <span class="icon up">↑</span>
        - @case ('down'): Show <span class="icon down">↓</span>
        - @case ('stable'): Show <span class="icon stable">―</span>
        - @default: Show <span class="icon unknown">?</span>
      -->

      <!-- FIX THIS - Currently using wrong syntax -->
      @switch (trend()) {
        @case ('up') {
          <span class="icon up">↑</span>
        }
        @case ('down') {
          <span class="icon down">↓</span>
        }
        @case ('stable') {
          <span class="icon stable">―</span>
        }
        @default {
          <span class="icon unknown">?</span>
        }
      }

      <span class="label">
        <!-- TODO: Also use @switch here to show the trend label -->
        <!-- 'up' -> "Rising", 'down' -> "Falling", 'stable' -> "Stable", default -> "Unknown" -->
        @switch (trend()) {
          @case ('up') {
            Rising
          }
          @case ('down') {
            Falling
          }
          @case ('stable') {
            Stable
          }
          @default {
            Unknown
          }
        }
      </span>
    </div>
  `,
  styles: [
    `
      .trend-indicator {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 8px;
      }
      .symbol {
        font-weight: bold;
        width: 60px;
      }
      .icon {
        font-size: 20px;
        width: 24px;
        text-align: center;
      }
      .up {
        color: #4caf50;
      }
      .down {
        color: #f44336;
      }
      .stable {
        color: #9e9e9e;
      }
      .unknown {
        color: #9e9e9e;
      }
      .label {
        font-size: 14px;
        color: #666;
      }
    `,
  ],
})
export class TrendIndicatorComponent {
  symbol = input.required<string>();
  change = input.required<number>();

  // Computed trend based on change value
  trend = computed<Trend | 'unknown'>(() => {
    const changeValue = this.change();
    if (changeValue > 0) return 'up';
    if (changeValue < 0) return 'down';
    if (changeValue === 0) return 'stable';
    return 'unknown';
  });
}
