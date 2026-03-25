import { inputBinding } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { Stock, StockListComponent } from './exercise';

describe('Exercise 2: @for Directive - StockList', () => {
  let component: StockListComponent;
  let fixture: ComponentFixture<StockListComponent>;

  const mockStocks: Stock[] = [
    { symbol: 'AAPL', name: 'Apple Inc.', price: 178.52 },
    { symbol: 'MSFT', name: 'Microsoft Corporation', price: 378.91 },
    { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 141.8 },
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StockListComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(StockListComponent, {
      bindings: [inputBinding('stocks', () => mockStocks)],
    });
    component = fixture.componentInstance;
  });

  describe('Rendering stocks', () => {
    beforeEach(() => {
      fixture.componentRef.setInput('stocks', mockStocks);
      fixture.detectChanges();
    });

    it('should render all stocks', () => {
      const rows = fixture.nativeElement.querySelectorAll('.stock-row');
      expect(rows.length).toBe(3);
    });

    it('should display stock symbols', () => {
      const element = fixture.nativeElement;
      expect(element.textContent).toContain('AAPL');
      expect(element.textContent).toContain('MSFT');
      expect(element.textContent).toContain('GOOGL');
    });

    it('should display stock names', () => {
      const element = fixture.nativeElement;
      expect(element.textContent).toContain('Apple Inc.');
      expect(element.textContent).toContain('Microsoft Corporation');
    });

    it('should display stock prices', () => {
      const element = fixture.nativeElement;
      expect(element.textContent).toContain('178.52');
      expect(element.textContent).toContain('378.91');
    });
  });

  describe('Row numbering with $index', () => {
    beforeEach(() => {
      fixture.componentRef.setInput('stocks', mockStocks);
      fixture.detectChanges();
    });

    it('should show row numbers starting from 1', () => {
      const rowNums = fixture.nativeElement.querySelectorAll('.row-num');
      expect(rowNums[0].textContent).toContain('1');
      expect(rowNums[1].textContent).toContain('2');
      expect(rowNums[2].textContent).toContain('3');
    });
  });

  describe('Alternating row colors', () => {
    beforeEach(() => {
      fixture.componentRef.setInput('stocks', mockStocks);
      fixture.detectChanges();
    });

    it('should apply odd/even classes', () => {
      const rows = fixture.nativeElement.querySelectorAll('.stock-row');

      // First row (index 0) should be even
      expect(rows[0].classList.contains('even')).toBe(true);

      // Second row (index 1) should be odd
      expect(rows[1].classList.contains('odd')).toBe(true);

      // Third row (index 2) should be even
      expect(rows[2].classList.contains('even')).toBe(true);
    });
  });

  describe('@empty block', () => {
    it('should show empty message when stocks array is empty', () => {
      fixture.componentRef.setInput('stocks', []);
      fixture.detectChanges();

      const element = fixture.nativeElement;
      expect(element.textContent).toContain('No stocks available');
    });

    it('should not show empty message when stocks exist', () => {
      fixture.componentRef.setInput('stocks', mockStocks);
      fixture.detectChanges();

      const element = fixture.nativeElement;
      expect(element.textContent).not.toContain('No stocks available');
    });
  });
});
