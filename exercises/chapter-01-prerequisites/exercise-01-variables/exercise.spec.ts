import { describe, it, expect } from 'vitest';
import { stockSymbol, currentPrice, isPositive, watchlist, MAX_STOCKS } from './exercise';

describe('Exercise 1: Variables & Types', () => {
  it('should have stockSymbol as a string with value "AAPL"', () => {
    expect(typeof stockSymbol).toBe('string');
    expect(stockSymbol).toBe('AAPL');
  });

  it('should have currentPrice as a number with value 178.52', () => {
    expect(typeof currentPrice).toBe('number');
    expect(currentPrice).toBe(178.52);
  });

  it('should have isPositive as a boolean with value true', () => {
    expect(typeof isPositive).toBe('boolean');
    expect(isPositive).toBe(true);
  });

  it('should have watchlist as an array of strings', () => {
    expect(Array.isArray(watchlist)).toBe(true);
    expect(watchlist).toEqual(['AAPL', 'MSFT', 'JPM']);
    watchlist.forEach((item: string) => {
      expect(typeof item).toBe('string');
    });
  });

  it('should have MAX_STOCKS as a constant number with value 10', () => {
    expect(typeof MAX_STOCKS).toBe('number');
    expect(MAX_STOCKS).toBe(10);
  });
});
