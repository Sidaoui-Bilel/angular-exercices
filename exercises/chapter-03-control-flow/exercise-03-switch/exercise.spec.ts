import { describe, it, expect, beforeEach } from 'vitest';
import { TrendIndicatorComponent } from './exercise';
import { TestBed, ComponentFixture } from '@angular/core/testing';

describe('Exercise 3: @switch Directive - TrendIndicator', () => {
  let component: TrendIndicatorComponent;
  let fixture: ComponentFixture<TrendIndicatorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TrendIndicatorComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TrendIndicatorComponent);
    component = fixture.componentInstance;
  });

  describe('Up trend', () => {
    beforeEach(() => {
      fixture.componentRef.setInput('symbol', 'AAPL');
      fixture.componentRef.setInput('change', 2.5);
      fixture.detectChanges();
    });

    it('should show up arrow icon', () => {
      const icon = fixture.nativeElement.querySelector('.icon');
      expect(icon.textContent.trim()).toBe('↑');
    });

    it('should have up class for green color', () => {
      const icon = fixture.nativeElement.querySelector('.icon.up');
      expect(icon).toBeTruthy();
    });

    it('should show "Rising" label', () => {
      const label = fixture.nativeElement.querySelector('.label');
      expect(label.textContent).toContain('Rising');
    });
  });

  describe('Down trend', () => {
    beforeEach(() => {
      fixture.componentRef.setInput('symbol', 'MSFT');
      fixture.componentRef.setInput('change', -1.5);
      fixture.detectChanges();
    });

    it('should show down arrow icon', () => {
      const icon = fixture.nativeElement.querySelector('.icon');
      expect(icon.textContent.trim()).toBe('↓');
    });

    it('should have down class for red color', () => {
      const icon = fixture.nativeElement.querySelector('.icon.down');
      expect(icon).toBeTruthy();
    });

    it('should show "Falling" label', () => {
      const label = fixture.nativeElement.querySelector('.label');
      expect(label.textContent).toContain('Falling');
    });
  });

  describe('Stable trend', () => {
    beforeEach(() => {
      fixture.componentRef.setInput('symbol', 'JPM');
      fixture.componentRef.setInput('change', 0);
      fixture.detectChanges();
    });

    it('should show dash icon', () => {
      const icon = fixture.nativeElement.querySelector('.icon');
      expect(icon.textContent.trim()).toBe('―');
    });

    it('should have stable class for gray color', () => {
      const icon = fixture.nativeElement.querySelector('.icon.stable');
      expect(icon).toBeTruthy();
    });

    it('should show "Stable" label', () => {
      const label = fixture.nativeElement.querySelector('.label');
      expect(label.textContent).toContain('Stable');
    });
  });

  describe('Symbol display', () => {
    it('should display the stock symbol', () => {
      fixture.componentRef.setInput('symbol', 'GOOGL');
      fixture.componentRef.setInput('change', 1.0);
      fixture.detectChanges();

      const symbol = fixture.nativeElement.querySelector('.symbol');
      expect(symbol.textContent).toContain('GOOGL');
    });
  });

  describe('Computed trend', () => {
    it('should compute trend as "up" for positive change', () => {
      fixture.componentRef.setInput('symbol', 'TEST');
      fixture.componentRef.setInput('change', 5);
      fixture.detectChanges();

      expect(component.trend()).toBe('up');
    });

    it('should compute trend as "down" for negative change', () => {
      fixture.componentRef.setInput('symbol', 'TEST');
      fixture.componentRef.setInput('change', -3);
      fixture.detectChanges();

      expect(component.trend()).toBe('down');
    });

    it('should compute trend as "stable" for zero change', () => {
      fixture.componentRef.setInput('symbol', 'TEST');
      fixture.componentRef.setInput('change', 0);
      fixture.detectChanges();

      expect(component.trend()).toBe('stable');
    });
  });
});
