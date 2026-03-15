import { describe, it, expect, beforeEach } from 'vitest';
import { Portfolio } from './exercise';

describe('Exercise 4: Classes - Portfolio', () => {
  let portfolio: Portfolio;

  beforeEach(() => {
    portfolio = new Portfolio('My Portfolio');
  });

  describe('constructor', () => {
    it('should set the portfolio name', () => {
      expect(portfolio.name).toBe('My Portfolio');
    });

    it('should initialize with empty holdings', () => {
      expect(portfolio.holdings).toEqual([]);
      expect(portfolio.getHoldingCount()).toBe(0);
    });
  });

  describe('addHolding', () => {
    it('should add a holding to the portfolio', () => {
      portfolio.addHolding('AAPL', 50, 165.0);

      expect(portfolio.holdings.length).toBe(1);
      expect(portfolio.holdings[0]).toEqual({
        symbol: 'AAPL',
        shares: 50,
        purchasePrice: 165.0,
      });
    });

    it('should add multiple holdings', () => {
      portfolio.addHolding('AAPL', 50, 165.0);
      portfolio.addHolding('MSFT', 25, 350.0);
      portfolio.addHolding('JPM', 30, 180.0);

      expect(portfolio.getHoldingCount()).toBe(3);
    });
  });

  describe('removeHolding', () => {
    beforeEach(() => {
      portfolio.addHolding('AAPL', 50, 165.0);
      portfolio.addHolding('MSFT', 25, 350.0);
      portfolio.addHolding('JPM', 30, 180.0);
    });

    it('should remove a holding by symbol', () => {
      portfolio.removeHolding('MSFT');

      expect(portfolio.getHoldingCount()).toBe(2);
      expect(portfolio.holdings.find((h) => h.symbol === 'MSFT')).toBeUndefined();
    });

    it('should keep other holdings intact', () => {
      portfolio.removeHolding('MSFT');

      expect(portfolio.holdings.find((h) => h.symbol === 'AAPL')).toBeDefined();
      expect(portfolio.holdings.find((h) => h.symbol === 'JPM')).toBeDefined();
    });

    it('should handle removing non-existent symbol gracefully', () => {
      portfolio.removeHolding('GOOGL');
      expect(portfolio.getHoldingCount()).toBe(3);
    });
  });

  describe('getTotalValue', () => {
    it('should return 0 for empty portfolio', () => {
      expect(portfolio.getTotalValue()).toBe(0);
    });

    it('should calculate total value correctly', () => {
      portfolio.addHolding('AAPL', 50, 165.0); // 8250
      portfolio.addHolding('MSFT', 25, 350.0); // 8750
      portfolio.addHolding('JPM', 30, 180.0); // 5400

      expect(portfolio.getTotalValue()).toBe(22400);
    });

    it('should handle single holding', () => {
      portfolio.addHolding('AAPL', 10, 100.0);
      expect(portfolio.getTotalValue()).toBe(1000);
    });
  });

  describe('getHoldingCount', () => {
    it('should return 0 for empty portfolio', () => {
      expect(portfolio.getHoldingCount()).toBe(0);
    });

    it('should return correct count', () => {
      portfolio.addHolding('AAPL', 50, 165.0);
      portfolio.addHolding('MSFT', 25, 350.0);

      expect(portfolio.getHoldingCount()).toBe(2);
    });
  });
});
