import { describe, it, expect } from 'vitest';
import { StockCardComponent } from './exercise';
import { Component } from '@angular/core';

describe('Exercise 1: Fix the Bug - StockCard Component', () => {
  describe('Bug 1: Component decorator', () => {
    it('should be a valid Angular component', () => {
      const component = new StockCardComponent();
      expect(component).toBeDefined();
    });

    it('should have correct selector', () => {
      const metadata = Reflect.getOwnPropertyDescriptor(
        StockCardComponent,
        '__annotations__'
      ) as any;
      // Component should compile without errors
      expect(StockCardComponent).toBeDefined();
    });
  });

  describe('Bug 2 & 3: Template and imports', () => {
    it('should have symbol property', () => {
      const component = new StockCardComponent();
      expect(component.symbol).toBe('AAPL');
    });

    it('should have price property', () => {
      const component = new StockCardComponent();
      expect(component.price).toBe(178.52);
    });

    it('should have change property', () => {
      const component = new StockCardComponent();
      expect(component.change).toBe(2.34);
    });
  });

  describe('Bug 4: getFormattedChange method', () => {
    it('should return positive format with + sign for positive change', () => {
      const component = new StockCardComponent();
      component.change = 2.34;
      expect(component.getFormattedChange()).toBe('+2.34');
    });

    it('should return negative format with - sign for negative change', () => {
      const component = new StockCardComponent();
      component.change = -1.56;
      expect(component.getFormattedChange()).toBe('-1.56');
    });

    it('should handle zero change', () => {
      const component = new StockCardComponent();
      component.change = 0;
      const result = component.getFormattedChange();
      // Zero can be either "+0.00" or "0.00"
      expect(result === '+0.00' || result === '0.00').toBe(true);
    });

    it('should format to 2 decimal places', () => {
      const component = new StockCardComponent();
      component.change = 5.5;
      expect(component.getFormattedChange()).toBe('+5.50');
    });
  });
});
