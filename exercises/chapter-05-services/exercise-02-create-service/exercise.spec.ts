import { describe, it, expect, beforeEach } from 'vitest';
import { PortfolioService, Holding } from './exercise';
import { TestBed } from '@angular/core/testing';

describe('Exercise 2: PortfolioService', () => {
  let service: PortfolioService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [PortfolioService],
    });
    service = TestBed.inject(PortfolioService);
  });

  describe('Injectable', () => {
    it('should be injectable', () => {
      expect(service).toBeDefined();
    });
  });

  describe('addHolding', () => {
    it('should add a holding', () => {
      service.addHolding('AAPL', 50, 165.0);

      const holdings = service.getHoldings()();
      expect(holdings.length).toBe(1);
      expect(holdings[0].symbol).toBe('AAPL');
    });

    it('should add multiple holdings', () => {
      service.addHolding('AAPL', 50, 165.0);
      service.addHolding('MSFT', 25, 350.0);
      service.addHolding('JPM', 30, 180.0);

      const holdings = service.getHoldings()();
      expect(holdings.length).toBe(3);
    });

    it('should store correct data', () => {
      service.addHolding('AAPL', 50, 165.0);

      const holdings = service.getHoldings()();
      expect(holdings[0]).toEqual({
        symbol: 'AAPL',
        shares: 50,
        purchasePrice: 165.0,
      });
    });
  });

  describe('removeHolding', () => {
    beforeEach(() => {
      service.addHolding('AAPL', 50, 165.0);
      service.addHolding('MSFT', 25, 350.0);
      service.addHolding('JPM', 30, 180.0);
    });

    it('should remove holding by symbol', () => {
      service.removeHolding('MSFT');

      const holdings = service.getHoldings()();
      expect(holdings.length).toBe(2);
      expect(holdings.find((h) => h.symbol === 'MSFT')).toBeUndefined();
    });

    it('should keep other holdings', () => {
      service.removeHolding('MSFT');

      const holdings = service.getHoldings()();
      expect(holdings.find((h) => h.symbol === 'AAPL')).toBeDefined();
      expect(holdings.find((h) => h.symbol === 'JPM')).toBeDefined();
    });
  });

  describe('updateShares', () => {
    beforeEach(() => {
      service.addHolding('AAPL', 50, 165.0);
    });

    it('should update shares for existing holding', () => {
      service.updateShares('AAPL', 100);

      const holdings = service.getHoldings()();
      expect(holdings[0].shares).toBe(100);
    });

    it('should not change other properties', () => {
      service.updateShares('AAPL', 100);

      const holdings = service.getHoldings()();
      expect(holdings[0].purchasePrice).toBe(165.0);
      expect(holdings[0].symbol).toBe('AAPL');
    });
  });

  describe('getTotalValue', () => {
    it('should return 0 for empty portfolio', () => {
      expect(service.getTotalValue()()).toBe(0);
    });

    it('should calculate total value', () => {
      service.addHolding('AAPL', 50, 165.0); // 8250
      service.addHolding('MSFT', 25, 350.0); // 8750

      expect(service.getTotalValue()()).toBe(17000);
    });

    it('should update when holdings change', () => {
      service.addHolding('AAPL', 10, 100.0); // 1000
      expect(service.getTotalValue()()).toBe(1000);

      service.addHolding('MSFT', 10, 100.0); // +1000
      expect(service.getTotalValue()()).toBe(2000);
    });
  });

  describe('getHoldingCount', () => {
    it('should return 0 for empty portfolio', () => {
      expect(service.getHoldingCount()()).toBe(0);
    });

    it('should return correct count', () => {
      service.addHolding('AAPL', 50, 165.0);
      service.addHolding('MSFT', 25, 350.0);

      expect(service.getHoldingCount()()).toBe(2);
    });

    it('should update when holdings change', () => {
      service.addHolding('AAPL', 50, 165.0);
      expect(service.getHoldingCount()()).toBe(1);

      service.removeHolding('AAPL');
      expect(service.getHoldingCount()()).toBe(0);
    });
  });

  describe('getHoldings readonly', () => {
    it('should return a signal', () => {
      const holdingsSignal = service.getHoldings();
      expect(typeof holdingsSignal).toBe('function');
    });
  });
});
