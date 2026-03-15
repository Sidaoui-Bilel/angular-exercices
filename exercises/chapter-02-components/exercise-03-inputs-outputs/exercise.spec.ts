import { describe, it, expect, beforeEach, vi } from 'vitest';
import { StockListItemComponent, Stock } from './exercise';
import { TestBed, ComponentFixture } from '@angular/core/testing';

describe('Exercise 3: Inputs & Outputs - StockListItem', () => {
  let component: StockListItemComponent;
  let fixture: ComponentFixture<StockListItemComponent>;

  const mockStock: Stock = {
    symbol: 'AAPL',
    name: 'Apple Inc.',
    price: 178.52,
    change: 2.34,
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StockListItemComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(StockListItemComponent);
    component = fixture.componentInstance;
  });

  describe('Inputs', () => {
    it('should have stock input', () => {
      expect((component as any).stock).toBeDefined();
    });

    it('should have isSelected input with default false', () => {
      fixture.detectChanges();
      expect(component.isSelected()).toBe(false);
    });

    it('should accept stock data', () => {
      fixture.componentRef.setInput('stock', mockStock);
      fixture.detectChanges();

      expect(component.stock()).toEqual(mockStock);
    });
  });

  describe('Outputs', () => {
    beforeEach(() => {
      fixture.componentRef.setInput('stock', mockStock);
      fixture.detectChanges();
    });

    it('should have selected output', () => {
      expect((component as any).selected).toBeDefined();
    });

    it('should have removed output', () => {
      expect((component as any).removed).toBeDefined();
    });

    it('should emit stock on select', () => {
      const selectedSpy = vi.fn();
      component.selected.subscribe(selectedSpy);

      component.onSelect();

      expect(selectedSpy).toHaveBeenCalledWith(mockStock);
    });

    it('should emit symbol on remove', () => {
      const removedSpy = vi.fn();
      component.removed.subscribe(removedSpy);

      component.onRemove();

      expect(removedSpy).toHaveBeenCalledWith('AAPL');
    });
  });

  describe('Template', () => {
    beforeEach(() => {
      fixture.componentRef.setInput('stock', mockStock);
      fixture.detectChanges();
    });

    it('should display stock symbol', () => {
      const element = fixture.nativeElement;
      expect(element.textContent).toContain('AAPL');
    });

    it('should display stock price', () => {
      const element = fixture.nativeElement;
      expect(element.textContent).toContain('178.52');
    });

    it('should have Select button', () => {
      const buttons = fixture.nativeElement.querySelectorAll('button');
      const selectButton = Array.from(buttons).find((b: any) =>
        b.textContent.toLowerCase().includes('select')
      );
      expect(selectButton).toBeDefined();
    });

    it('should have Remove button', () => {
      const buttons = fixture.nativeElement.querySelectorAll('button');
      const removeButton = Array.from(buttons).find((b: any) =>
        b.textContent.toLowerCase().includes('remove')
      );
      expect(removeButton).toBeDefined();
    });

    it('should apply selected class when isSelected is true', () => {
      fixture.componentRef.setInput('isSelected', true);
      fixture.detectChanges();

      const container = fixture.nativeElement.querySelector('.stock-item');
      expect(container.classList.contains('selected')).toBe(true);
    });

    it('should not have selected class when isSelected is false', () => {
      fixture.componentRef.setInput('isSelected', false);
      fixture.detectChanges();

      const container = fixture.nativeElement.querySelector('.stock-item');
      expect(container.classList.contains('selected')).toBe(false);
    });
  });
});
