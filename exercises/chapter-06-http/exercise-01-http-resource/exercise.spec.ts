import { describe, it, expect, beforeEach } from 'vitest';
import { StockQuoteComponent, Stock } from './exercise';
import { TestBed, ComponentFixture } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';

describe('Exercise 1: httpResource - StockQuote', () => {
  let component: StockQuoteComponent;
  let fixture: ComponentFixture<StockQuoteComponent>;
  let httpMock: HttpTestingController;

  const mockStocks: Stock[] = [
    { symbol: 'AAPL', name: 'Apple Inc.', price: 178.52, change: 2.34 },
    { symbol: 'MSFT', name: 'Microsoft', price: 378.91, change: -1.23 },
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StockQuoteComponent],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    httpMock = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(StockQuoteComponent);
    component = fixture.componentInstance;
  });

  describe('Component structure', () => {
    it('should create', () => {
      expect(component).toBeDefined();
    });

    it('should have stocksResource', () => {
      expect(component.stocksResource).toBeDefined();
    });

    it('stocksResource should have value method', () => {
      expect(typeof component.stocksResource.value).toBe('function');
    });

    it('stocksResource should have isLoading method', () => {
      expect(typeof component.stocksResource.isLoading).toBe('function');
    });

    it('stocksResource should have error method', () => {
      expect(typeof component.stocksResource.error).toBe('function');
    });
  });

  describe('Template states', () => {
    it('should show loading state when isLoading is true', () => {
      // Set loading state manually for template test
      (component.stocksResource.isLoading as any).set?.(true) ||
        ((component.stocksResource as any).isLoading = () => true);
      fixture.detectChanges();

      const element = fixture.nativeElement;
      expect(element.querySelector('.loading') || element.textContent.includes('Loading')).toBeTruthy();
    });

    it('should show stock list when data is loaded', () => {
      // Set value manually for template test
      (component.stocksResource.value as any).set?.(mockStocks) ||
        ((component.stocksResource as any).value = () => mockStocks);
      (component.stocksResource.isLoading as any).set?.(false) ||
        ((component.stocksResource as any).isLoading = () => false);
      fixture.detectChanges();

      const element = fixture.nativeElement;
      expect(element.textContent).toContain('AAPL');
      expect(element.textContent).toContain('MSFT');
    });
  });

  describe('Stock display', () => {
    beforeEach(() => {
      (component.stocksResource.value as any).set?.(mockStocks) ||
        ((component.stocksResource as any).value = () => mockStocks);
      (component.stocksResource.isLoading as any).set?.(false) ||
        ((component.stocksResource as any).isLoading = () => false);
      fixture.detectChanges();
    });

    it('should display stock symbols', () => {
      const element = fixture.nativeElement;
      expect(element.textContent).toContain('AAPL');
      expect(element.textContent).toContain('MSFT');
    });

    it('should display stock names', () => {
      const element = fixture.nativeElement;
      expect(element.textContent).toContain('Apple');
      expect(element.textContent).toContain('Microsoft');
    });

    it('should display prices', () => {
      const element = fixture.nativeElement;
      expect(element.textContent).toContain('178.52');
    });
  });
});
