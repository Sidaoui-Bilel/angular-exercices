import { describe, it, expect } from 'vitest';
import {
  calculateProfit,
  formatCurrency,
  calculatePortfolioValue,
  isStockProfitable,
  Stock,
} from './exercise';

describe('Exercise 3: Functions', () => {
  describe('calculateProfit', () => {
    it('should calculate profit correctly', () => {
      expect(calculateProfit(100, 150, 10)).toBe(500);
    });

    it('should handle loss (negative profit)', () => {
      expect(calculateProfit(150, 100, 10)).toBe(-500);
    });

    it('should handle zero profit', () => {
      expect(calculateProfit(100, 100, 10)).toBe(0);
    });

    it('should handle decimal prices', () => {
      expect(calculateProfit(165.0, 178.52, 50)).toBeCloseTo(676, 0);
    });
  });

  describe('formatCurrency', () => {
    it('should format with default USD currency', () => {
      expect(formatCurrency(1234.5)).toBe('USD 1234.50');
    });

    it('should format with custom currency', () => {
      expect(formatCurrency(1234.5, 'EUR')).toBe('EUR 1234.50');
    });

    it('should handle whole numbers', () => {
      expect(formatCurrency(100)).toBe('USD 100.00');
    });

    it('should handle small decimals', () => {
      expect(formatCurrency(0.5, 'GBP')).toBe('GBP 0.50');
    });
  });

  describe('calculatePortfolioValue', () => {
    it('should sum all stock prices', () => {
      const stocks: Stock[] = [
        { symbol: 'AAPL', price: 178.52, change: 2.34 },
        { symbol: 'MSFT', price: 378.91, change: -1.23 },
        { symbol: 'JPM', price: 195.42, change: 1.87 },
      ];
      expect(calculatePortfolioValue(stocks)).toBeCloseTo(752.85, 2);
    });

    it('should return 0 for empty array', () => {
      expect(calculatePortfolioValue([])).toBe(0);
    });

    it('should handle single stock', () => {
      const stocks: Stock[] = [{ symbol: 'AAPL', price: 178.52, change: 0 }];
      expect(calculatePortfolioValue(stocks)).toBe(178.52);
    });
  });

  describe('isStockProfitable', () => {
    it('should return true for positive change', () => {
      const stock: Stock = { symbol: 'AAPL', price: 178.52, change: 2.34 };
      expect(isStockProfitable(stock)).toBe(true);
    });

    it('should return false for negative change', () => {
      const stock: Stock = { symbol: 'MSFT', price: 378.91, change: -1.23 };
      expect(isStockProfitable(stock)).toBe(false);
    });

    it('should return false for zero change', () => {
      const stock: Stock = { symbol: 'GOOGL', price: 141.8, change: 0 };
      expect(isStockProfitable(stock)).toBe(false);
    });
  });
});
