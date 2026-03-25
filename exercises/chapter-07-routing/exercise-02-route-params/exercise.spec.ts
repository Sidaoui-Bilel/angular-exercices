import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { beforeEach, describe, expect, it } from 'vitest';
import { StockDetailComponent, STOCKS } from './exercise';

describe('Exercise 2: Route Parameters - StockDetail', () => {
  let component: StockDetailComponent;
  let fixture: ComponentFixture<StockDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StockDetailComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(StockDetailComponent);
    component = fixture.componentInstance;

    fixture.componentRef.setInput('symbol', 'AAPL'); // Set default symbol for testing
    fixture.detectChanges();
  });

  describe('Component structure', () => {
    it('should create', () => {
      expect(component).toBeDefined();
    });

    it('should have symbol input/signal', () => {
      expect(component.symbol).toBeDefined();
      expect(typeof component.symbol).toBe('function');
    });

    it('should have stockData signal', () => {
      expect(component.stockData).toBeDefined();
    });
  });

  describe('Stock lookup', () => {
    it('should find AAPL stock', () => {
      fixture.componentRef.setInput('symbol', 'AAPL');
      fixture.detectChanges();
      component.ngOnInit();

      expect(component.stockData()).toBeDefined();
      expect(component.stockData()?.name).toBe('Apple Inc.');
    });

    it('should find MSFT stock', () => {
      fixture.componentRef.setInput('symbol', 'MSFT');
      fixture.detectChanges();
      component.ngOnInit();

      expect(component.stockData()?.name).toBe('Microsoft Corporation');
    });

    it('should return null for unknown symbol', () => {
      fixture.componentRef.setInput('symbol', 'UNKNOWN');
      fixture.detectChanges();
      component.ngOnInit();

      expect(component.stockData()).toBeNull();
    });
  });

  describe('Template rendering', () => {
    it('should display symbol', () => {
      fixture.componentRef.setInput('symbol', 'AAPL');
      fixture.detectChanges();

      const element = fixture.nativeElement;
      expect(element.textContent).toContain('AAPL');
    });

    it('should display stock name when found', () => {
      fixture.componentRef.setInput('symbol', 'AAPL');
      fixture.detectChanges();
      component.ngOnInit();
      fixture.detectChanges();

      const element = fixture.nativeElement;
      expect(element.textContent).toContain('Apple');
    });

    it('should display price when found', () => {
      fixture.componentRef.setInput('symbol', 'AAPL');
      fixture.detectChanges();
      component.ngOnInit();
      fixture.detectChanges();

      const element = fixture.nativeElement;
      expect(element.textContent).toContain('178.52');
    });

    it('should have back link', () => {
      fixture.componentRef.setInput('symbol', 'AAPL');
      fixture.detectChanges();

      const element = fixture.nativeElement;
      const backLink =
        element.querySelector('a[routerLink]') || element.querySelector('.back-link');
      expect(backLink || element.textContent.toLowerCase().includes('back')).toBeTruthy();
    });
  });

  describe('STOCKS data', () => {
    it('should have AAPL data', () => {
      expect(STOCKS['AAPL']).toBeDefined();
      expect(STOCKS['AAPL'].price).toBe(178.52);
    });

    it('should have MSFT data', () => {
      expect(STOCKS['MSFT']).toBeDefined();
    });

    it('should have price and change for all stocks', () => {
      Object.values(STOCKS).forEach((stock) => {
        expect(stock.price).toBeDefined();
        expect(stock.change).toBeDefined();
        expect(stock.name).toBeDefined();
      });
    });
  });
});
