import { describe, it, expect, beforeEach } from 'vitest';
import { PortfolioSummaryComponent, Holding } from './exercise';
import { TestBed, ComponentFixture } from '@angular/core/testing';

describe('Exercise 2: computed() - PortfolioSummary', () => {
  let component: PortfolioSummaryComponent;
  let fixture: ComponentFixture<PortfolioSummaryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PortfolioSummaryComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(PortfolioSummaryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  describe('totalValue computed', () => {
    it('should calculate total value of holdings', () => {
      // AAPL: 50 * 178.52 = 8926
      // MSFT: 25 * 378.91 = 9472.75
      // JPM:  30 * 195.42 = 5862.60
      // Total: 24261.35
      expect(component.totalValue()).toBeCloseTo(24261.35, 2);
    });

    it('should update when holdings change', () => {
      const initialValue = component.totalValue();
      component.updatePrice('AAPL', 200);
      // AAPL: 50 * 200 = 10000 (was 8926)
      // Difference: 1074
      expect(component.totalValue()).toBeCloseTo(initialValue + 1074, 0);
    });
  });

  describe('totalCost computed', () => {
    it('should calculate total cost of holdings', () => {
      // AAPL: 50 * 165 = 8250
      // MSFT: 25 * 350 = 8750
      // JPM:  30 * 180 = 5400
      // Total: 22400
      expect(component.totalCost()).toBeCloseTo(22400, 2);
    });
  });

  describe('totalProfit computed', () => {
    it('should calculate profit (value - cost)', () => {
      const expectedProfit = component.totalValue() - component.totalCost();
      expect(component.totalProfit()).toBeCloseTo(expectedProfit, 2);
    });

    it('should be positive when value > cost', () => {
      expect(component.totalProfit()).toBeGreaterThan(0);
    });

    it('should update when prices change', () => {
      // Set all prices below purchase prices
      component.updatePrice('AAPL', 100);
      component.updatePrice('MSFT', 200);
      component.updatePrice('JPM', 100);

      expect(component.totalProfit()).toBeLessThan(0);
    });
  });

  describe('profitPercent computed', () => {
    it('should calculate profit percentage', () => {
      const expectedPercent = (component.totalProfit() / component.totalCost()) * 100;
      expect(component.profitPercent()).toBeCloseTo(expectedPercent, 2);
    });

    it('should handle empty portfolio (no division by zero)', () => {
      component.holdings.set([]);
      expect(component.profitPercent()).toBe(0);
    });
  });

  describe('isProfit computed', () => {
    it('should be true when profit is positive', () => {
      expect(component.isProfit()).toBe(true);
    });

    it('should be false when profit is negative', () => {
      // Set all prices well below purchase prices
      component.updatePrice('AAPL', 50);
      component.updatePrice('MSFT', 100);
      component.updatePrice('JPM', 50);

      expect(component.isProfit()).toBe(false);
    });

    it('should be false when profit is zero', () => {
      // Set prices equal to purchase prices
      component.updatePrice('AAPL', 165);
      component.updatePrice('MSFT', 350);
      component.updatePrice('JPM', 180);

      expect(component.isProfit()).toBe(false);
    });
  });

  describe('Reactivity', () => {
    it('should update all computed values when adding holding', () => {
      const initialValue = component.totalValue();
      const initialCost = component.totalCost();

      component.addHolding({
        symbol: 'GOOGL',
        shares: 10,
        purchasePrice: 100,
        currentPrice: 150,
      });

      expect(component.totalValue()).toBe(initialValue + 1500);
      expect(component.totalCost()).toBe(initialCost + 1000);
    });
  });
});
