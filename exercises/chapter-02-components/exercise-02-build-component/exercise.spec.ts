import '../../../test-setup';

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { PriceDisplayComponent } from './exercise';

describe('Exercise 2: Build Component - PriceDisplay', () => {
  let component: PriceDisplayComponent;
  let fixture: ComponentFixture<PriceDisplayComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PriceDisplayComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(PriceDisplayComponent);
    component = fixture.componentInstance;
  });

  describe('Component setup', () => {
    it('should create the component', () => {
      expect(component).toBeDefined();
    });

    it('should have required price input', () => {
      // Check if price input exists
      expect(component.price).toBeDefined();
    });

    it('should have currency input with default USD', () => {
      fixture.componentRef.setInput('price', 100);
      fixture.detectChanges();
      expect(component.currency()).toBe('USD');
    });

    it('should have showSign input with default true', () => {
      fixture.componentRef.setInput('price', 100);
      fixture.detectChanges();
      expect(component.showSign()).toBe(true);
    });
  });

  describe('getFormattedPrice method', () => {
    it('should format positive USD price with sign', () => {
      fixture.componentRef.setInput('price', 178.52);
      fixture.componentRef.setInput('currency', 'USD');
      fixture.componentRef.setInput('showSign', true);
      fixture.detectChanges();

      expect(component.getFormattedPrice()).toBe('+$178.52');
    });

    it('should format negative price with sign', () => {
      fixture.componentRef.setInput('price', -45.0);
      fixture.componentRef.setInput('currency', 'EUR');
      fixture.componentRef.setInput('showSign', true);
      fixture.detectChanges();

      expect(component.getFormattedPrice()).toBe('-EUR 45.00');
    });

    it('should format price without sign when showSign is false', () => {
      fixture.componentRef.setInput('price', 100.0);
      fixture.componentRef.setInput('currency', 'USD');
      fixture.componentRef.setInput('showSign', false);
      fixture.detectChanges();

      expect(component.getFormattedPrice()).toBe('$100.00');
    });

    it('should format EUR currency correctly', () => {
      fixture.componentRef.setInput('price', 250.5);
      fixture.componentRef.setInput('currency', 'EUR');
      fixture.componentRef.setInput('showSign', false);
      fixture.detectChanges();

      expect(component.getFormattedPrice()).toBe('EUR 250.50');
    });

    it('should format to 2 decimal places', () => {
      fixture.componentRef.setInput('price', 100);
      fixture.componentRef.setInput('showSign', false);
      fixture.detectChanges();

      expect(component.getFormattedPrice()).toContain('100.00');
    });
  });
});
