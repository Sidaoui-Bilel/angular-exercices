import { describe, it, expect, beforeEach } from 'vitest';
import { StockStatusComponent } from './exercise';
import { TestBed, ComponentFixture } from '@angular/core/testing';

describe('Exercise 1: @if Directive - StockStatus', () => {
  let component: StockStatusComponent;
  let fixture: ComponentFixture<StockStatusComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StockStatusComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(StockStatusComponent);
    component = fixture.componentInstance;
  });

  describe('Basic status display', () => {
    it('should show "Gaining" for positive change', () => {
      fixture.componentRef.setInput('symbol', 'AAPL');
      fixture.componentRef.setInput('change', 2.5);
      fixture.detectChanges();

      const element = fixture.nativeElement;
      expect(element.textContent).toContain('Gaining');
      expect(element.querySelector('.gaining')).toBeTruthy();
    });

    it('should show "Losing" for negative change', () => {
      fixture.componentRef.setInput('symbol', 'MSFT');
      fixture.componentRef.setInput('change', -1.5);
      fixture.detectChanges();

      const element = fixture.nativeElement;
      expect(element.textContent).toContain('Losing');
      expect(element.querySelector('.losing')).toBeTruthy();
    });

    it('should show "Unchanged" for zero change', () => {
      fixture.componentRef.setInput('symbol', 'JPM');
      fixture.componentRef.setInput('change', 0);
      fixture.detectChanges();

      const element = fixture.nativeElement;
      expect(element.textContent).toContain('Unchanged');
      expect(element.querySelector('.unchanged')).toBeTruthy();
    });
  });

  describe('Alert messages', () => {
    it('should show "Hot stock!" when change > 5', () => {
      fixture.componentRef.setInput('symbol', 'AAPL');
      fixture.componentRef.setInput('change', 7.5);
      fixture.detectChanges();

      const element = fixture.nativeElement;
      expect(element.textContent).toContain('Hot stock!');
      expect(element.querySelector('.hot')).toBeTruthy();
    });

    it('should show "Consider selling" when change < -5', () => {
      fixture.componentRef.setInput('symbol', 'MSFT');
      fixture.componentRef.setInput('change', -8.0);
      fixture.detectChanges();

      const element = fixture.nativeElement;
      expect(element.textContent).toContain('Consider selling');
      expect(element.querySelector('.cold')).toBeTruthy();
    });

    it('should not show alert for moderate changes', () => {
      fixture.componentRef.setInput('symbol', 'JPM');
      fixture.componentRef.setInput('change', 2.0);
      fixture.detectChanges();

      const element = fixture.nativeElement;
      expect(element.textContent).not.toContain('Hot stock!');
      expect(element.textContent).not.toContain('Consider selling');
    });
  });

  describe('Symbol display', () => {
    it('should display the stock symbol', () => {
      fixture.componentRef.setInput('symbol', 'GOOGL');
      fixture.componentRef.setInput('change', 1.0);
      fixture.detectChanges();

      const element = fixture.nativeElement;
      expect(element.textContent).toContain('GOOGL');
    });
  });
});
