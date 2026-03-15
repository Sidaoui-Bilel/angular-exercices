import { describe, it, expect, beforeEach } from 'vitest';
import { StockCounterComponent } from './exercise';
import { TestBed, ComponentFixture } from '@angular/core/testing';

describe('Exercise 1: signal() Basics - StockCounter', () => {
  let component: StockCounterComponent;
  let fixture: ComponentFixture<StockCounterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StockCounterComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(StockCounterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  describe('Initial state', () => {
    it('should have price signal with initial value 100', () => {
      expect(component.price()).toBe(100);
    });

    it('should have quantity signal with initial value 1', () => {
      expect(component.quantity()).toBe(1);
    });
  });

  describe('incrementQuantity', () => {
    it('should increase quantity by 1', () => {
      component.incrementQuantity();
      expect(component.quantity()).toBe(2);
    });

    it('should increase quantity multiple times', () => {
      component.incrementQuantity();
      component.incrementQuantity();
      component.incrementQuantity();
      expect(component.quantity()).toBe(4);
    });
  });

  describe('decrementQuantity', () => {
    it('should decrease quantity by 1', () => {
      component.incrementQuantity(); // quantity = 2
      component.decrementQuantity();
      expect(component.quantity()).toBe(1);
    });

    it('should not go below 0', () => {
      component.decrementQuantity(); // quantity = 0
      component.decrementQuantity(); // should stay at 0
      expect(component.quantity()).toBe(0);
    });
  });

  describe('setPrice', () => {
    it('should set price to new value', () => {
      component.setPrice(150);
      expect(component.price()).toBe(150);
    });

    it('should handle decimal prices', () => {
      component.setPrice(178.52);
      expect(component.price()).toBe(178.52);
    });
  });

  describe('reset', () => {
    it('should reset price to 100', () => {
      component.setPrice(200);
      component.reset();
      expect(component.price()).toBe(100);
    });

    it('should reset quantity to 1', () => {
      component.incrementQuantity();
      component.incrementQuantity();
      component.reset();
      expect(component.quantity()).toBe(1);
    });

    it('should reset both values together', () => {
      component.setPrice(500);
      component.incrementQuantity();
      component.incrementQuantity();
      component.reset();

      expect(component.price()).toBe(100);
      expect(component.quantity()).toBe(1);
    });
  });

  describe('Template rendering', () => {
    it('should display price in template', () => {
      const element = fixture.nativeElement;
      expect(element.textContent).toContain('100');
    });

    it('should display quantity in template', () => {
      const element = fixture.nativeElement;
      expect(element.querySelector('.quantity').textContent).toContain('1');
    });

    it('should update template when signals change', () => {
      component.setPrice(200);
      component.incrementQuantity();
      fixture.detectChanges();

      const element = fixture.nativeElement;
      expect(element.textContent).toContain('200');
      expect(element.querySelector('.quantity').textContent).toContain('2');
    });
  });
});
