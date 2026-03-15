import { describe, it, expect } from 'vitest';
import { Stock, PortfolioItem, appleStock, myHolding } from './exercise';

describe('Exercise 2: Interfaces', () => {
  describe('Stock interface', () => {
    it('should have appleStock with correct properties', () => {
      expect(appleStock).toBeDefined();
      expect(appleStock.symbol).toBe('AAPL');
      expect(appleStock.name).toBe('Apple Inc.');
      expect(appleStock.price).toBe(178.52);
      expect(appleStock.change).toBe(2.34);
    });

    it('should have all required Stock properties as correct types', () => {
      expect(typeof appleStock.symbol).toBe('string');
      expect(typeof appleStock.name).toBe('string');
      expect(typeof appleStock.price).toBe('number');
      expect(typeof appleStock.change).toBe('number');
    });
  });

  describe('PortfolioItem interface', () => {
    it('should have myHolding with correct properties', () => {
      expect(myHolding).toBeDefined();
      expect(myHolding.shares).toBe(50);
      expect(myHolding.purchasePrice).toBe(165.0);
    });

    it('should have nested stock property', () => {
      expect(myHolding.stock).toBeDefined();
      expect(myHolding.stock.symbol).toBe('AAPL');
    });

    it('should allow optional notes property', () => {
      // notes should be either undefined or a string
      expect(myHolding.notes === undefined || typeof myHolding.notes === 'string').toBe(true);
    });
  });

  describe('Type checking (compile-time)', () => {
    it('should enforce Stock type structure', () => {
      // This test verifies the interface is correctly defined
      const testStock: Stock = {
        symbol: 'TEST',
        name: 'Test Company',
        price: 100,
        change: 1,
      };
      expect(testStock).toBeDefined();
    });

    it('should enforce PortfolioItem type structure', () => {
      const testItem: PortfolioItem = {
        stock: { symbol: 'TEST', name: 'Test', price: 100, change: 0 },
        shares: 10,
        purchasePrice: 95,
      };
      expect(testItem).toBeDefined();
    });
  });
});
