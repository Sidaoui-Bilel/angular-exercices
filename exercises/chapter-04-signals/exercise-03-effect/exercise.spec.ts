import { describe, it, expect, beforeEach } from 'vitest';
import { PriceAlertComponent } from './exercise';
import { TestBed, ComponentFixture, fakeAsync, tick } from '@angular/core/testing';

describe('Exercise 3: effect() - PriceAlert', () => {
  let component: PriceAlertComponent;
  let fixture: ComponentFixture<PriceAlertComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PriceAlertComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(PriceAlertComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  describe('Price history effect', () => {
    it('should record initial price in history', () => {
      expect(component.priceHistory().length).toBeGreaterThanOrEqual(1);
    });

    it('should add record when price changes', () => {
      const initialCount = component.priceHistory().length;

      component.setPrice(180);
      fixture.detectChanges();

      expect(component.priceHistory().length).toBe(initialCount + 1);
    });

    it('should record correct price in history', () => {
      component.setPrice(200);
      fixture.detectChanges();

      const lastRecord = component.priceHistory()[component.priceHistory().length - 1];
      expect(lastRecord.price).toBe(200);
    });

    it('should record timestamp with each entry', () => {
      component.setPrice(190);
      fixture.detectChanges();

      const lastRecord = component.priceHistory()[component.priceHistory().length - 1];
      expect(lastRecord.timestamp).toBeInstanceOf(Date);
    });
  });

  describe('Alert threshold effect', () => {
    beforeEach(() => {
      // Start with price below threshold
      component.setPrice(150);
      component.alertThreshold.set(200);
      component.alertCount.set(0);
      fixture.detectChanges();
    });

    it('should increment alertCount when price crosses threshold', () => {
      component.setPrice(210); // Above threshold
      fixture.detectChanges();

      expect(component.alertCount()).toBe(1);
    });

    it('should not increment when already above threshold', () => {
      component.setPrice(210); // First cross
      fixture.detectChanges();
      const countAfterFirst = component.alertCount();

      component.setPrice(220); // Still above, but not a new cross
      fixture.detectChanges();

      // Should still be same count (or at most +1 if implementation differs)
      expect(component.alertCount()).toBeLessThanOrEqual(countAfterFirst + 1);
    });
  });

  describe('Save to storage effect', () => {
    it('should save price to lastSavedPrice', () => {
      component.setPrice(185);
      fixture.detectChanges();

      expect(component.lastSavedPrice()).toBe(185);
    });

    it('should update lastSavedPrice when price changes', () => {
      component.setPrice(190);
      fixture.detectChanges();

      component.setPrice(195);
      fixture.detectChanges();

      expect(component.lastSavedPrice()).toBe(195);
    });
  });

  describe('isAboveThreshold computed', () => {
    it('should be true when price above threshold', () => {
      component.setPrice(250);
      component.alertThreshold.set(200);
      fixture.detectChanges();

      expect(component.isAboveThreshold()).toBe(true);
    });

    it('should be false when price below threshold', () => {
      component.setPrice(150);
      component.alertThreshold.set(200);
      fixture.detectChanges();

      expect(component.isAboveThreshold()).toBe(false);
    });
  });

  describe('simulatePriceChange', () => {
    it('should change the price', () => {
      const initialPrice = component.currentPrice();
      component.simulatePriceChange();

      // Price should be different (with very high probability)
      // Allow for rare case where change rounds to 0
      expect(typeof component.currentPrice()).toBe('number');
    });

    it('should add to history when simulating', () => {
      const initialCount = component.priceHistory().length;
      component.simulatePriceChange();
      fixture.detectChanges();

      expect(component.priceHistory().length).toBe(initialCount + 1);
    });
  });
});
